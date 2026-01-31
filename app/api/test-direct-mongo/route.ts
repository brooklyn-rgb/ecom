// app/api/test-direct-mongo/route.ts
import { NextResponse } from 'next/server';
import { getMongoClient } from '@/lib/services/productService';
import mongoose from 'mongoose';
import Product from '@/lib/models/Product';

export async function GET() {
  try {
    // Test 1: Direct MongoDB query
    const client = await getMongoClient();
    const db = client.db();
    
    const directProducts = await db.collection('products')
      .find({ isFeatured: true })
      .toArray();
    
    // Test 2: Mongoose query
    await mongoose.connect(process.env.MONGODB_URI!);
    const mongooseProducts = await Product.find({ isFeatured: true }).lean();
    
    return NextResponse.json({
      success: true,
      directQuery: {
        count: directProducts.length,
        firstProduct: directProducts[0] ? {
          id: directProducts[0]._id?.toString(),
          name: directProducts[0].name,
          isFeatured: directProducts[0].isFeatured,
          typeOfIsFeatured: typeof directProducts[0].isFeatured
        } : null
      },
      mongooseQuery: {
        count: mongooseProducts.length,
        firstProduct: mongooseProducts[0] ? {
          id: mongooseProducts[0]._id?.toString(),
          name: mongooseProducts[0].name,
          isFeatured: mongooseProducts[0].isFeatured,
          typeOfIsFeatured: typeof mongooseProducts[0].isFeatured
        } : null
      },
      comparison: {
        sameCount: directProducts.length === mongooseProducts.length,
        notes: 'If counts differ, Mongoose might be transforming the data'
      }
    });
    
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      error: error.message
    }, { status: 500 });
  }
}