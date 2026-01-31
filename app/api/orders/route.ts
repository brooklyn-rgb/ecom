// app/api/orders/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db/mongodb';
import Order from '@/lib/models/Order';
import Product from '@/lib/models/Product';
import { generateOrderNumber } from '@/lib/utils/orderUtils';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const status = searchParams.get('status');
    const customerEmail = searchParams.get('customerEmail');
    
    const skip = (page - 1) * limit;
    
    // Build filter query
    const filter: any = {};
    
    if (status) {
      filter.status = status;
    }
    
    if (customerEmail) {
      filter['customer.email'] = customerEmail;
    }
    
    const [orders, total] = await Promise.all([
      Order.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Order.countDocuments(filter),
    ]);
    
    return NextResponse.json({
      success: true,
      data: orders,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
    
  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch orders' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    
    const body = await request.json();
    
    // Validate required fields
    if (!body.customer || !body.items || body.items.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Customer info and items are required' },
        { status: 400 }
      );
    }
    
    // Check product availability
    for (const item of body.items) {
      const product = await Product.findById(item.productId);
      if (!product) {
        return NextResponse.json(
          { success: false, error: `Product ${item.productId} not found` },
          { status: 400 }
        );
      }
      
      if (product.stock < item.quantity) {
        return NextResponse.json(
          { success: false, error: `Insufficient stock for ${product.name}` },
          { status: 400 }
        );
      }
    }
    
    // Generate order number
    const orderNumber = generateOrderNumber();
    
    // Calculate totals
    const subtotal = body.items.reduce((sum: number, item: any) => 
      sum + (item.price * item.quantity), 0);
    const shipping = body.shippingCost || 150;
    const tax = subtotal * 0.15; // 15% VAT
    const total = subtotal + shipping + tax;
    
    // Create order
    const order = await Order.create({
      orderNumber,
      customer: {
        name: body.customer.name,
        email: body.customer.email,
        phone: body.customer.phone,
        shippingAddress: body.customer.shippingAddress,
      },
      items: body.items,
      subtotal,
      shipping,
      tax,
      total,
      payment: {
        method: body.paymentMethod || 'payfast',
        status: 'pending',
      },
      status: 'pending',
      notes: body.notes || '',
    });
    
    // Update product stock
    for (const item of body.items) {
      await Product.findByIdAndUpdate(item.productId, {
        $inc: { 
          stock: -item.quantity,
          sales: item.quantity,
        },
      });
    }
    
    // TODO: Send confirmation email
    // TODO: Trigger payment if needed
    
    return NextResponse.json({
      success: true,
      data: order,
      message: 'Order created successfully',
    }, { status: 201 });
    
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create order' },
      { status: 500 }
    );
  }
}