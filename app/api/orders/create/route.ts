// app/api/orders/create/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db/mongodb';
import Order from '@/lib/models/Order';
import Product from '@/lib/models/Product';
import { CartItem } from '@/lib/types/api';

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    
    const body = await request.json();
    
    // Validate required fields
    if (!body.items || !body.shippingInfo || !body.orderSummary) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    // Generate unique order number
    const orderNumber = generateOrderNumber();
    
    // Prepare order items and validate stock
    const orderItems = [];
    const productUpdates = [];
    
    for (const item of body.items as CartItem[]) {
      // Check product availability
      const product = await Product.findById(item.productId);
      
      if (!product) {
        return NextResponse.json(
          { success: false, error: `Product ${item.name} not found` },
          { status: 404 }
        );
      }
      
      if (product.stock < item.quantity) {
        return NextResponse.json(
          { 
            success: false, 
            error: `Insufficient stock for ${item.name}. Available: ${product.stock}, Requested: ${item.quantity}` 
          },
          { status: 400 }
        );
      }
      
      orderItems.push({
        productId: product._id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image || product.images?.[0] || ''
      });
      
      // Prepare stock update
      productUpdates.push({
        updateOne: {
          filter: { _id: product._id },
          update: { 
            $inc: { 
              stock: -item.quantity,
              sales: item.quantity 
            }
          }
        }
      });
    }
    
    // Create the order
    const order = new Order({
      orderNumber,
      user: body.userId || null, // Allow guest orders
      items: orderItems,
      subtotal: body.orderSummary.subtotal,
      shipping: body.orderSummary.shipping,
      totalAmount: body.orderSummary.total,
      shippingAddress: {
        street: body.shippingInfo.address,
        city: body.shippingInfo.city,
        province: body.shippingInfo.province,
        postalCode: body.shippingInfo.postalCode,
        recipientName: body.shippingInfo.fullName,
        phoneNumber: body.shippingInfo.phone,
        country: 'South Africa'
      },
      deliveryMethod: body.deliveryMethod || 'courier',
      paymentMethod: body.paymentMethod || 'payfast',
      payment: {
        method: body.paymentMethod || 'payfast',
        status: 'pending',
      },
      status: 'pending_payment',
      notes: body.notes || '',
      metadata: {
        source: 'web_checkout',
        ipAddress: request.headers.get('x-forwarded-for') || 'unknown',
        userAgent: request.headers.get('user-agent') || '',
        createdAt: new Date().toISOString()
      }
    });
    
    // Save order to database
    await order.save();
    
    // Update product stock (reserve stock for this order)
    if (productUpdates.length > 0) {
      await Product.bulkWrite(productUpdates);
    }
    
    // Send order confirmation email (optional)
    if (body.shippingInfo.email) {
      await sendOrderConfirmationEmail(order, body.shippingInfo.email);
    }
    
    return NextResponse.json({
      success: true,
      data: {
        orderId: order._id,
        orderNumber: order.orderNumber,
        total: order.totalAmount,
        status: order.status,
        paymentStatus: order.payment.status,
        createdAt: order.createdAt,
        items: order.items.map(item => ({
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          total: item.price * item.quantity
        })),
        shippingAddress: order.shippingAddress,
        paymentUrl: body.paymentMethod === 'payfast' ? 
          `/api/payfast/generate-payment?orderId=${order._id}` : null
      }
    });
    
  } catch (error) {
    console.error('Order creation error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create order',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

// Generate unique order number
function generateOrderNumber(): string {
  const date = new Date();
  const year = date.getFullYear().toString().slice(-2);
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  
  return `ORD-${year}${month}${day}-${random}`;
}

// Email confirmation (simplified - implement with your email service)
async function sendOrderConfirmationEmail(order: any, email: string): Promise<void> {
  try {
    console.log(`Order confirmation email would be sent to: ${email}`);
    console.log(`Order #${order.orderNumber} created successfully`);
    
    // In production, use Resend, SendGrid, etc.
    /*
    await fetch('/api/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to: email,
        subject: `Order Confirmation #${order.orderNumber}`,
        template: 'order-confirmation',
        data: {
          orderNumber: order.orderNumber,
          customerName: order.shippingAddress.recipientName,
          orderDate: new Date(order.createdAt).toLocaleDateString(),
          total: order.totalAmount,
          items: order.items
        }
      })
    });
    */
    
  } catch (error) {
    console.error('Failed to send confirmation email:', error);
    // Don't throw - email failure shouldn't fail order creation
  }
}

// GET endpoint to retrieve order details
export async function GET(request: NextRequest) {
  try {
    await connectDB();
    
    const searchParams = request.nextUrl.searchParams;
    const orderId = searchParams.get('orderId');
    const orderNumber = searchParams.get('orderNumber');
    
    if (!orderId && !orderNumber) {
      return NextResponse.json(
        { success: false, error: 'Order ID or Order Number required' },
        { status: 400 }
      );
    }
    
    let query = {};
    if (orderId) {
      query = { _id: orderId };
    } else if (orderNumber) {
      query = { orderNumber };
    }
    
    const order = await Order.findOne(query)
      .populate('items.productId', 'name sku images')
      .lean();
    
    if (!order) {
      return NextResponse.json(
        { success: false, error: 'Order not found' },
        { status: 404 }
      );
    }
    
    // Remove sensitive data
    const { __v, metadata, ...safeOrder } = order;
    
    return NextResponse.json({
      success: true,
      data: safeOrder
    });
    
  } catch (error) {
    console.error('Order retrieval error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to retrieve order' },
      { status: 500 }
    );
  }
}