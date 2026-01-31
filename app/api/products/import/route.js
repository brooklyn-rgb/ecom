// app/api/products/import/route.js
import { NextResponse } from 'next/server';
import { parse } from 'papaparse';
import fs from 'fs/promises';
import path from 'path';

// For saving to database (example using Prisma)
// import prisma from '@/lib/prisma';

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file');

    if (!file) {
      return NextResponse.json(
        { error: 'No file uploaded' },
        { status: 400 }
      );
    }

    // Read file content
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const csvContent = buffer.toString('utf-8');

    // Parse CSV
    const results = parse(csvContent, {
      header: true,
      skipEmptyLines: true
    });

    const products = results.data;

    // Validate and transform data
    const validatedProducts = products.map(product => ({
      name: product.name || product.title || '',
      price: parseFloat(product.price) || 0,
      description: product.description || '',
      category: product.category || '',
      stock: parseInt(product.stock) || 0,
      sku: product.sku || '',
      image: product.image || product.imageUrl || ''
      // Add more fields as needed
    })).filter(product => product.name); // Remove empty products

    // Save to database (example)
    // for (const product of validatedProducts) {
    //   await prisma.product.create({
    //     data: product
    //   });
    // }

    // For now, return the parsed data
    return NextResponse.json({
      message: 'CSV parsed successfully',
      count: validatedProducts.length,
      products: validatedProducts.slice(0, 10), // Return first 10 for preview
      // total: validatedProducts.length
    });

  } catch (error) {
    console.error('Error processing CSV:', error);
    return NextResponse.json(
      { error: 'Failed to process CSV file' },
      { status: 500 }
    );
  }
}