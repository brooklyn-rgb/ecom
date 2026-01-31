// app/api/payfast/webhook/route.ts
import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import connectDB from '@/lib/db/mongodb';
import Order, { IOrder } from '@/lib/models/Order';
import Product from '@/lib/models/Product';
import User from '@/lib/models/User';

interface PayFastWebhookData {
  [key: string]: string;
}

// Track processed notifications (in production, use Redis or database)
const processedNotifications = new Set<string>();

export async function POST(request: NextRequest) {
  let notificationId: string | null = null;
  
  try {
    await connectDB();
    
    // Parse form data from PayFast ITN
    const body = await request.formData();
    const data: PayFastWebhookData = {};
    
    // Convert FormData to string-only object
    for (const [key, value] of body.entries()) {
      if (typeof value === 'string') {
        data[key] = value;
      }
    }
    
    // Log incoming webhook for debugging
    console.log('🔔 PayFast Webhook Received:', {
      timestamp: new Date().toISOString(),
      paymentStatus: data.payment_status,
      orderNumber: data.m_payment_id,
      amount: data.amount_gross,
      pfPaymentId: data.pf_payment_id
    });
    
    // Basic validation
    if (!data.m_payment_id || !data.payment_status) {
      console.error('Missing required fields:', data);
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    // Get notification ID for duplicate check
    notificationId = data.pf_payment_id;
    if (notificationId && processedNotifications.has(notificationId)) {
      console.log('Duplicate notification, already processed:', notificationId);
      return NextResponse.json(
        { success: true, message: 'Already processed' },
        { status: 200 }
      );
    }
    
    // Verify PayFast signature
    const isValid = verifyPayFastSignature(data);
    if (!isValid) {
      console.error('Invalid PayFast signature:', data);
      return NextResponse.json(
        { success: false, error: 'Invalid signature' },
        { status: 400 }
      );
    }
    
    const orderNumber = data.m_payment_id;
    const paymentStatus = data.payment_status.toUpperCase();
    
    // Find the order with your model structure
    const order = await Order.findOne({ orderNumber }).populate('user');
    
    if (!order) {
      console.error('Order not found:', orderNumber);
      return NextResponse.json(
        { success: false, error: 'Order not found' },
        { status: 404 }
      );
    }
    
    console.log(`Processing order ${orderNumber} with status: ${paymentStatus}`);
    
    // Update order based on payment status
    const updateResult = await processPaymentStatus(order, paymentStatus, data);
    
    // Mark notification as processed
    if (notificationId) {
      processedNotifications.add(notificationId);
    }
    
    // Log successful processing
    console.log('✅ Payment processed successfully:', {
      orderNumber,
      paymentStatus,
      newOrderStatus: order.status,
      newPaymentStatus: order.payment.status,
      updateResult
    });
    
    // Return success to PayFast (they expect 200 OK)
    return new NextResponse('', {
      status: 200,
      headers: {
        'Content-Type': 'text/plain',
      }
    });
    
  } catch (error) {
    console.error('❌ PayFast webhook error:', error);
    
    // Still return 200 to PayFast to prevent retries
    return new NextResponse('', {
      status: 200,
      headers: {
        'Content-Type': 'text/plain',
      }
    });
  }
}

// Verify PayFast signature
function verifyPayFastSignature(data: PayFastWebhookData): boolean {
  try {
    const passphrase = process.env.PAYFAST_PASSPHRASE || '';
    const signature = data.signature;
    
    if (!signature) {
      console.error('No signature provided');
      return false;
    }
    
    // Remove signature from data for verification
    const dataCopy = { ...data };
    delete dataCopy.signature;
    
    // Create parameter string (PayFast specific format)
    const paramString = Object.keys(dataCopy)
      .sort()
      .filter(key => dataCopy[key] !== '') // Remove empty values
      .map(key => `${key}=${encodeURIComponent(dataCopy[key]).replace(/%20/g, '+')}`)
      .join('&');
    
    // Add passphrase if exists (PayFast requirement)
    const checkString = passphrase 
      ? `${paramString}&passphrase=${encodeURIComponent(passphrase).replace(/%20/g, '+')}`
      : paramString;
    
    // Generate MD5 hash
    const calculatedSignature = crypto
      .createHash('md5')
      .update(checkString)
      .digest('hex');
    
    const isValid = calculatedSignature === signature;
    
    if (!isValid) {
      console.error('Signature mismatch:', {
        calculated: calculatedSignature,
        received: signature,
        checkString
      });
    }
    
    return isValid;
    
  } catch (error) {
    console.error('Signature verification error:', error);
    return false;
  }
}

// Process different payment statuses for YOUR order model
async function processPaymentStatus(
  order: IOrder, 
  paymentStatus: string, 
  data: PayFastWebhookData
): Promise<{
  updated: boolean;
  actions: string[];
  orderStatus: string;
  paymentStatus: string;
}> {
  const actions: string[] = [];
  let updated = false;
  
  switch (paymentStatus) {
    case 'COMPLETE':
      if (order.payment.status !== 'completed') {
        // Update payment info
        order.payment = {
          ...order.payment,
          status: 'completed',
          transactionId: data.pf_payment_id || order.payment.transactionId,
          paymentDate: data.payment_date ? new Date(data.payment_date) : new Date()
        };
        
        // Update order status based on your model
        if (order.status === 'pending_payment') {
          order.status = 'pending'; // Move from pending_payment to pending
        }
        
        // Update product stock
        if (order.items && order.items.length > 0) {
          await updateProductStock(order.items);
          actions.push('stock_updated');
        }
        
        // Update user's order history
        if (order.user) {
          await updateUserOrderHistory(order);
          actions.push('user_updated');
        }
        
        updated = true;
      }
      break;
      
    case 'FAILED':
      if (order.payment.status !== 'failed') {
        order.payment.status = 'failed';
        
        // Optional: Update order status to cancelled on payment failure
        if (order.status !== 'cancelled') {
          order.status = 'cancelled';
          order.updatedAt = new Date();
        }
        
        actions.push('payment_failed');
        updated = true;
      }
      break;
      
    case 'CANCELLED':
      if (order.payment.status !== 'cancelled') {
        order.payment.status = 'cancelled';
        order.status = 'cancelled';
        order.updatedAt = new Date();
        
        actions.push('payment_cancelled');
        updated = true;
      }
      break;
      
    case 'PENDING':
      if (order.payment.status !== 'pending') {
        order.payment.status = 'pending';
        order.status = 'pending_payment';
        actions.push('payment_pending');
        updated = true;
      }
      break;
      
    default:
      console.warn(`Unknown payment status: ${paymentStatus}`);
      order.payment.status = 'pending'; // Default to pending for unknown
      updated = true;
  }
  
  if (updated) {
    order.updatedAt = new Date();
    await order.save();
  }
  
  return { 
    updated, 
    actions, 
    orderStatus: order.status,
    paymentStatus: order.payment.status 
  };
}

// Update product stock after successful payment
async function updateProductStock(items: IOrder['items']): Promise<void> {
  try {
    for (const item of items) {
      await Product.findByIdAndUpdate(
        item.productId,
        { 
          $inc: { 
            stock: -item.quantity,
            // Add sales field if your Product model has it
            ...('sales' in Product.schema.paths ? { sales: item.quantity } : {})
          },
          $set: { updatedAt: new Date() }
        }
      );
    }
    console.log(`Updated stock for ${items.length} products`);
  } catch (error) {
    console.error('Failed to update product stock:', error);
    // Don't throw - we don't want to fail the whole webhook
  }
}

// Update user's order history
async function updateUserOrderHistory(order: IOrder): Promise<void> {
  try {
    await User.findByIdAndUpdate(
      order.user,
      {
        $push: { 
          orders: order._id,
          // Add orderHistory if your User model supports it
          ...('orderHistory' in User.schema.paths ? {
            orderHistory: {
              orderId: order._id,
              orderNumber: order.orderNumber,
              date: new Date(),
              amount: order.totalAmount,
              status: order.status
            }
          } : {})
        },
        $inc: { 
          // Update these fields if they exist in your User model
          ...('totalOrders' in User.schema.paths ? { totalOrders: 1 } : {}),
          ...('totalSpent' in User.schema.paths ? { totalSpent: order.totalAmount } : {})
        }
      }
    );
    console.log(`Updated order history for user ${order.user}`);
  } catch (error) {
    console.error('Failed to update user order history:', error);
  }
}

// GET endpoint for testing/verification
export async function GET(request: NextRequest) {
  return NextResponse.json({
    status: 'active',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
    webhookUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/api/payfast/webhook`,
    instructions: 'Configure this URL in PayFast merchant portal as ITN URL',
    model: {
      name: 'Order',
      fields: ['orderNumber', 'payment.status', 'status', 'payment.transactionId']
    }
  });
}