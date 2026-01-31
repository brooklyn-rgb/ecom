// app/api/products/bulk-import/route.js
import { NextResponse } from 'next/server';
import { parse } from 'papaparse';

// Example with MongoDB
import clientPromise from '@/lib/mongodb';

export async function POST(request) {
  try {
    const client = await clientPromise;
    const db = client.db('your-database');
    const productsCollection = db.collection('products');

    const formData = await request.formData();
    const file = formData.get('file');
    
    const text = await file.text();
    const results = parse(text, { header: true, skipEmptyLines: true });

    // Transform and validate
    const products = results.data
      .map(row => ({
        name: row.name?.trim(),
        price: parseFloat(row.price) || 0,
        description: row.description?.trim() || '',
        category: row.category?.trim() || 'Uncategorized',
        stock: parseInt(row.stock) || 0,
        sku: row.sku?.trim() || '',
        images: row.images ? row.images.split(',') : [],
        createdAt: new Date(),
        updatedAt: new Date()
      }))
      .filter(p => p.name && p.sku); // Basic validation

    // Insert into MongoDB
    if (products.length > 0) {
      const result = await productsCollection.insertMany(products);
      return NextResponse.json({
        success: true,
        insertedCount: result.insertedCount,
        message: `Successfully imported ${result.insertedCount} products`
      });
    }

    return NextResponse.json({
      success: false,
      message: 'No valid products to import'
    }, { status: 400 });

  } catch (error) {
    console.error('Bulk import error:', error);
    return NextResponse.json(
      { error: 'Failed to import products' },
      { status: 500 }
    );
  }
}