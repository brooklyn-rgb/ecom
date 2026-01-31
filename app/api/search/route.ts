// app/api/search/suggest/route.ts
import { NextRequest, NextResponse } from 'next/server';
import Product from '@/lib/models/Product';
import { Category } from '@/lib/models/Category';
import connectDB from '@/lib/db/mongodb';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get('q') || '';
    
    if (!query || query.length < 2) {
      return NextResponse.json({ suggestions: [] });
    }
    
    const searchRegex = new RegExp(query, 'i');
    
    // Search products
    const products = await Product.find({
      $or: [
        { name: searchRegex },
        { brand: searchRegex },
        { tags: searchRegex },
        { 'specifications.type': searchRegex }
      ],
      status: 'active'
    }).limit(5).select('name slug category brand');
    
    // Search categories
    const categories = await Category.find({
      name: searchRegex
    }).limit(3).select('name slug');
    
    // Transform data
    const suggestions = [
      ...products.map(p => ({
        id: p.slug,
        name: p.name,
        category: 'Products',
        type: 'product' as const
      })),
      ...categories.map(c => ({
        id: c.slug,
        name: c.name,
        category: 'Categories',
        type: 'category' as const
      }))
    ];
    
    return NextResponse.json({ suggestions });
    
  } catch (error) {
    console.error('Search suggestion error:', error);
    return NextResponse.json({ suggestions: [] });
  }
}