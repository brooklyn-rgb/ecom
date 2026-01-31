// app/api/categories/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db/mongodb';
import Category from '@/lib/models/Category';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    
    const categories = await Category.find({ status: 'active' })
      .sort({ order: 1, name: 1 })
      .lean();
    
    return NextResponse.json({
      success: true,
      data: categories,
    });
    
  } catch (error) {
    console.error('Error fetching categories:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch categories' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    
    const body = await request.json();
    
    if (!body.name) {
      return NextResponse.json(
        { success: false, error: 'Category name is required' },
        { status: 400 }
      );
    }
    
    // Generate slug from name
    const slug = body.slug || body.name.toLowerCase().replace(/[^\w\s]/gi, '').replace(/\s+/g, '-');
    
    const category = await Category.create({
      name: body.name,
      slug,
      description: body.description || '',
      image: body.image || '',
      parent: body.parent || null,
      status: body.status || 'active',
      order: body.order || 0,
      featured: body.featured || false,
    });
    
    return NextResponse.json({
      success: true,
      data: category,
      message: 'Category created successfully',
    }, { status: 201 });
    
  } catch (error) {
    console.error('Error creating category:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create category' },
      { status: 500 }
    );
  }
}