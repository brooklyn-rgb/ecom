// app/api/cart/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db/mongodb';
import Product from '@/lib/models/Product';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    
    const searchParams = request.nextUrl.searchParams;
    const productIds = searchParams.get('ids')?.split(',') || [];
    
    if (productIds.length === 0) {
      return NextResponse.json({
        success: true,
        data: [],
      });
    }
    
    const products = await Product.find({
      _id: { $in: productIds },
      status: 'active',
    })
    .select('name price images stock sku')
    .lean();
    
    return NextResponse.json({
      success: true,
      data: products,
    });
    
  } catch (error) {
    console.error('Error fetching cart products:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch cart items' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    
    const body = await request.json();
    const { productId, quantity } = body;
    
    if (!productId || !quantity) {
      return NextResponse.json(
        { success: false, error: 'Product ID and quantity are required' },
        { status: 400 }
      );
    }
    
    const product = await Product.findById(productId);
    
    if (!product) {
      return NextResponse.json(
        { success: false, error: 'Product not found' },
        { status: 404 }
      );
    }
    
    // Check stock availability
    if (product.stock < quantity) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Insufficient stock',
          available: product.stock,
        },
        { status: 400 }
      );
    }
    
    return NextResponse.json({
      success: true,
      data: {
        id: product._id,
        name: product.name,
        price: product.price,
        stock: product.stock,
        image: product.images?.[0] || '',
        sku: product.sku,
      },
      message: 'Product added to cart',
    });
    
  } catch (error) {
    console.error('Error adding to cart:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to add to cart' },
      { status: 500 }
    );
  }
}