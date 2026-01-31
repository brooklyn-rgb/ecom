// lib/products.js
import fs from 'fs';
import path from 'path';
import { parse } from 'papaparse';

export async function getProductsFromCSV() {
  try {
    // Path to your CSV file
    const csvPath = path.join(process.cwd(), 'data', 'products.csv');
    const fileContent = fs.readFileSync(csvPath, 'utf-8');
    
    const results = parse(fileContent, {
      header: true,
      skipEmptyLines: true    });
    
    return results.data.map(product => ({
      id: product.id || product.sku,
      name: product.name,
      slug: product.name.toLowerCase().replace(/\s+/g, '-'),
      price: parseFloat(product.price),
      description: product.description,
      category: product.category,
      image: product.image,
      // Add other fields as needed
    }));
  } catch (error) {
    console.error('Error reading CSV:', error);
    return [];
  }
}