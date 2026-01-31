// app/api/payments/create/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db/mongodb';
import { Order } from '@/lib/models/Order'; // Use named export for Model<IOrder>
import type { IOrder } from '@/lib/models/Order';

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    
    const body = await request.json();
    
    // Validate required fields
    if (!body.orderId || !body.amount || !body.method) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: orderId, amount, method' },
        { status: 400 }
      );
    }
    
    const { orderId, amount, method, paymentDetails } = body;
    
    // Find the order - using lean<IOrder> for plain object access
    const order = await Order.findById(orderId).lean<IOrder>();
    
    if (!order) {
      return NextResponse.json(
        { success: false, error: 'Order not found' },
        { status: 404 }
      );
    }
    
    // Verify amount matches order total
    if (Math.abs(order.totalAmount - amount) > 0.01) {
      return NextResponse.json(
        { 
          success: false, 
          error: `Amount mismatch. Order total: R${order.totalAmount}, Provided: R${amount}` 
        },
        { status: 400 }
      );
    }
    
    // Process payment based on method
    let paymentResult: any;
    let paymentStatus: 'pending' | 'completed' | 'failed' | 'cancelled' = 'pending';
    
    switch (method) {
      case 'credit-card':
        paymentResult = await processCreditCardPayment(order, paymentDetails);
        paymentStatus = paymentResult.success ? 'completed' : 'failed';
        break;
        
      case 'eft':
        paymentResult = await generateEFTInstructions(order);
        paymentStatus = 'pending';
        break;
        
      case 'mobicred':
        paymentResult = await processMobicredPayment(order, paymentDetails);
        paymentStatus = paymentResult.success ? 'pending' : 'failed';
        break;
        
      default:
        return NextResponse.json(
          { success: false, error: `Unsupported payment method: ${method}` },
          { status: 400 }
        );
    }
    
    if (!paymentResult.success) {
      await Order.findByIdAndUpdate(orderId, {
        'payment.status': 'failed',
        status: 'cancelled',
        updatedAt: new Date(),
        metadata: {
          ...order.metadata,
          paymentError: paymentResult.error,
          paymentAttempt: (Number(order.metadata?.paymentAttempt) || 0) + 1
        }
      });
      
      return NextResponse.json(paymentResult);
    }
    
    // Update order with payment details
    const updatedOrder = await Order.findByIdAndUpdate(
      orderId,
      {
        'payment': {
          method: method,
          status: paymentStatus,
          transactionId: paymentResult.transactionId || null,
          paymentDate: paymentStatus === 'completed' ? new Date() : null,
          gatewayResponse: paymentResult.gatewayResponse || null
        },
        status: paymentStatus === 'completed' ? 'pending' : order.status,
        updatedAt: new Date(),
        metadata: {
          ...order.metadata,
          paymentProcessedAt: new Date().toISOString(),
          paymentGateway: method,
          paymentReference: paymentResult.reference || null
        }
      },
      { new: true }
    ).lean<IOrder>(); // Ensure the result is typed and lean
    
    // FIX: Guard clause for TypeScript 2025 strict null check
    if (!updatedOrder) {
      return NextResponse.json(
        { success: false, error: 'Failed to retrieve updated order' },
        { status: 500 }
      );
    }
    
    // Send payment confirmation (if exists)
    if (paymentStatus === 'completed') {
       // await sendPaymentConfirmation(updatedOrder); // Uncomment when implemented
    }
    
    return NextResponse.json({
      success: true,
      data: {
        orderId: updatedOrder._id,
        orderNumber: updatedOrder.orderNumber,
        paymentStatus: updatedOrder.payment.status,
        orderStatus: updatedOrder.status,
        paymentMethod: updatedOrder.payment.method,
        transactionId: updatedOrder.payment.transactionId,
        paymentDate: updatedOrder.payment.paymentDate,
        nextSteps: getNextSteps(updatedOrder.payment.method, updatedOrder.payment.status),
        instructions: paymentResult.instructions || null,
        reference: paymentResult.reference || null
      }
    });
    
  } catch (error) {
    console.error('Payment processing error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Payment processing failed',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

// Helpers
function getNextSteps(method: string, status: string): string {
  if (status === 'completed') return 'Your order is being processed.';
  if (method === 'eft') return 'Please complete the EFT transfer using the provided reference.';
  return 'Please follow the gateway instructions.';
}

// Mock credit card payment processor
async function processCreditCardPayment(order: any, paymentDetails: any) {
  if (!paymentDetails?.cardNumber) return { success: false, error: 'Missing card details' };
  await new Promise(resolve => setTimeout(resolve, 1000));
  return {
    success: true,
    transactionId: `TXN-${Date.now()}`,
    gatewayResponse: { status: 'AUTHORIZED' }
  };
}

// Generate EFT payment instructions
async function generateEFTInstructions(order: any) {
  const reference = `EFT-${order.orderNumber}`;
  return {
    success: true,
    reference,
    instructions: { bank: 'Standard Bank', reference }
  };
}

// Mock Mobicred payment processor
async function processMobicredPayment(order: any, paymentDetails: any) {
  if (!paymentDetails?.accountId) return { success: false, error: 'Mobicred ID required' };
  return { success: true, transactionId: `MC-${Date.now()}` };
}
