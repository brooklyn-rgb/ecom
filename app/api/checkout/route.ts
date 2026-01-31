import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db/mongodb';
import Order, { IOrder } from '@/lib/models/Order';
import Product from '@/lib/models/Product';
import { generateOrderNumber } from '@/lib/utils/orderUtils';
import { createPayFastPayment, PayFastPaymentData } from '@/lib/utils/payfast';
import mongoose from 'mongoose';

interface CheckoutRequestBody {
  customer: {
    name: string;
    email: string;
    phone?: string;
  };
  items: Array<{
    productId: string;
    quantity: number;
  }>;
  shipping: {
    address: string;
    city: string;
    province: string;
    postalCode: string;
    cost?: number;
  };
  payment: {
    method: string;
  };
}

interface OrderItem {
  productId: mongoose.Types.ObjectId;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  sku?: string;
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    
    const body: CheckoutRequestBody = await request.json();
    
    // Validate required fields
    if (!body.customer?.name || !body.customer?.email) {
      return NextResponse.json(
        { success: false, error: 'Customer name and email are required' },
        { status: 400 }
      );
    }
    
    if (!body.items || !Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Order items are required' },
        { status: 400 }
      );
    }
    
    if (!body.shipping?.address || !body.shipping?.city || !body.shipping?.province || !body.shipping?.postalCode) {
      return NextResponse.json(
        { success: false, error: 'Complete shipping address is required' },
        { status: 400 }
      );
    }
    
    // Check product availability and prepare items
    const orderItems: OrderItem[] = [];
    let subtotal = 0;
    
    for (const cartItem of body.items) {
      const product = await Product.findById(cartItem.productId);
      
      if (!product) {
        return NextResponse.json(
          { success: false, error: `Product ${cartItem.productId} not found` },
          { status: 400 }
        );
      }
      
      if (product.stock < cartItem.quantity) {
        return NextResponse.json(
          { 
            success: false, 
            error: `Insufficient stock for ${product.name}`,
            available: product.stock,
          },
          { status: 400 }
        );
      }
      
      orderItems.push({
        productId: new mongoose.Types.ObjectId(cartItem.productId),
        name: product.name,
        price: product.price,
        quantity: cartItem.quantity,
        image: product.images?.[0] || '',
        sku: product.sku,
      });
      
      subtotal += product.price * cartItem.quantity;
    }
    
    // Calculate totals
    const shipping = body.shipping.cost || 150;
    const tax = subtotal * 0.15; // 15% VAT
    const total = subtotal + shipping + tax;
    
    // Generate order number
    const orderNumber = generateOrderNumber();
    
    // Create order data with proper typing
    const orderData = {
      orderNumber,
      customer: {
        name: body.customer.name,
        email: body.customer.email,
        phone: body.customer.phone || '',
        shippingAddress: {
          address: body.shipping.address,
          city: body.shipping.city,
          province: body.shipping.province,
          postalCode: body.shipping.postalCode,
          country: 'South Africa',
        },
      },
      items: orderItems,
      subtotal: Number(subtotal.toFixed(2)),
      shipping: Number(shipping.toFixed(2)),
      tax: Number(tax.toFixed(2)),
      total: Number(total.toFixed(2)),
      payment: {
        method: body.payment.method || 'payfast',
        status: 'pending' as const,
      },
      status: 'pending' as const,
    };
    
    // Create order
    const order = await Order.create(orderData);
    
    // Update product stock
    for (const item of orderItems) {
      await Product.findByIdAndUpdate(item.productId, {
        $inc: { 
          stock: -item.quantity,
          sales: item.quantity,
        },
      });
    }
    
    // Create PayFast payment if payment method is payfast
    let paymentUrl = null;
    if (body.payment.method === 'payfast') {
      // Create a summary string from items array
      const itemSummary = orderItems
        .map(item => `${item.name} (x${item.quantity})`)
        .join(', ');
      
      // Prepare PayFast payment data
      const payfastData: PayFastPaymentData = {
        orderId: order._id.toString(),
        orderNumber: order.orderNumber,
        amount: total,
        customer: {
          name: body.customer.name,
          email: body.customer.email,
          phone: body.customer.phone,
        },
        itemName: `Order #${order.orderNumber}`,
        itemDescription: itemSummary.substring(0, 255), // PayFast limit is 255 chars
      };
      
      paymentUrl = await createPayFastPayment(payfastData);
    }
    
    // TODO: Send order confirmation email
    // TODO: Clear cart
    
    return NextResponse.json({
      success: true,
      data: {
        orderId: order._id,
        orderNumber: order.orderNumber,
        total: order.total,
        paymentUrl,
      },
      message: 'Order created successfully',
    }, { status: 201 });
    
  } catch (error: any) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || 'Checkout failed',
        details: process.env.NODE_ENV === 'development' ? error.stack : undefined
      },
      { status: 500 }
    );
  }
}