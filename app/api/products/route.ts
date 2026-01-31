// app/api/products/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db/mongodb';
import Product, { IProduct } from '@/lib/models/Product';

// Define the request body interface
interface CreateProductRequest {
  name: string;
  description?: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  images?: string[];
  category?: string;
  subcategory?: string;
  brand?: string;
  sku?: string;
  stock?: number;
  featured?: boolean;
  specifications?: Record<string, any>; // Use Record type
  status?: 'active' | 'inactive' | 'draft';
  [key: string]: any; // Allow other properties
}

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '12');
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const minPrice = parseFloat(searchParams.get('minPrice') || '0');
    const maxPrice = parseFloat(searchParams.get('maxPrice') || '999999');
    const sortBy = searchParams.get('sortBy') || 'createdAt';
    const sortOrder = searchParams.get('sortOrder') || 'desc';
    
    const skip = (page - 1) * limit;
    
    // Build filter query
    const filter: any = {
      status: 'active',
      price: { $gte: minPrice, $lte: maxPrice },
    };
    
    if (category) {
      filter.category = category;
    }
    
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } },
      ];
    }
    
    // Build sort object
    const sort: any = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;
    
    const [products, total] = await Promise.all([
      Product.find(filter)
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .lean(),
      Product.countDocuments(filter),
    ]);
    
    return NextResponse.json({
      success: true,
      data: products,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
      filters: {
        category,
        search,
        minPrice,
        maxPrice,
        sortBy,
        sortOrder,
      },
    });
    
  } catch (error: any) {
    console.error('Error fetching products:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch products',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    
    const body: CreateProductRequest = await request.json();
    
    // Validate required fields
    if (!body.name || !body.price) {
      return NextResponse.json(
        { success: false, error: 'Name and price are required' },
        { status: 400 }
      );
    }
    
    // Generate SKU if not provided
    if (!body.sku) {
      body.sku = `PROD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    }
    
    // Prepare product data with proper typing
    const productData: any = {
      name: body.name,
      description: body.description || '',
      price: body.price,
      originalPrice: body.originalPrice,
      discount: body.discount || 0,
      images: body.images || [],
      category: body.category,
      subcategory: body.subcategory,
      brand: body.brand,
      sku: body.sku,
      stock: body.stock || 0,
      featured: body.featured || false,
      specifications: body.specifications || {},
      status: body.status || 'active',
      ratings: {
        average: 0,
        count: 0,
      },
      sales: 0,
    };
    
    // Clean up specifications if needed
    if (productData.specifications && typeof productData.specifications === 'object') {
      // Ensure specifications is a proper Record
      productData.specifications = productData.specifications as Record<string, any>;
    }
    
    // Create product with type assertion if needed
    const product = await Product.create(productData);
    
    return NextResponse.json({
      success: true,
      data: product,
      message: 'Product created successfully',
    }, { status: 201 });
    
  } catch (error: any) {
    console.error('Error creating product:', error);
    
    // Handle duplicate SKU error
    if (error.code === 11000 && error.keyPattern?.sku) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'SKU already exists',
          details: 'Please use a different SKU'
        },
        { status: 400 }
      );
    }
    
    // Handle validation errors
    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Validation failed',
          details: error.message
        },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create product',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      },
      { status: 500 }
    );
  }
}