// app/api/debug/mongodb/route.ts
import { NextResponse } from 'next/server';
import { getMongoClient } from '@/lib/services/productService';

export async function GET() {
  try {
    const client = await getMongoClient();
    const db = client.db();
    
    // List all collections
    const collections = await db.listCollections().toArray();
    const collectionNames = collections.map(c => c.name);
    
    // Get stats for products collection
    let productsStats = {};
    let sampleProduct = null;
    
    if (collectionNames.includes('products')) {
      const count = await db.collection('products').countDocuments();
      productsStats = { count };
      
      sampleProduct = await db.collection('products').findOne({});
    }
    
    return NextResponse.json({
      success: true,
      database: db.databaseName,
      collections: collectionNames,
      products: productsStats,
      sampleProduct,
      sampleFields: sampleProduct ? Object.keys(sampleProduct) : []
    });
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      error: error.message,
      stack: error.stack
    }, { status: 500 });
  }
}