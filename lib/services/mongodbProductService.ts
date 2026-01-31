import { cache } from 'react';
import { getDatabase } from '@/lib/db/mongodb';
import { Product } from '@/types/product';
import { ProductFilters, PaginatedResponse } from './productService';
// FIX: Use different names for imports to avoid collisions with local exports
import { 
  transformProductForDisplay, 
  transformProductsForDisplay
} from '@/lib/utils/transformProduct'; 

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Helper to ensure consistent product data across SCE omnichannel
 */
const enhanceProductData = (products: Product[]): Product[] => {
  return products.map(product => ({
    ...product,
    images: product.images || ['/images/auto-parts-placeholder.jpg'],
    shortDescription: product.shortDescription || product.description?.split('.')[0] + '.' || '',
    features: product.features || [],
    shipping: product.shipping || {
      weight: 1000,
      freeShipping: product.price > 500
    },
    warranty: product.warranty || {
      period: '2 Years',
      type: 'Manufacturer'
    },
  }));
};

/**
 * Core Database Fetchers
 * Renamed to match the aggregator imports (FromMongoDB)
 */
export const getProductsFromMongoDB = cache(async (): Promise<Product[]> => {
  try {
    const db = await getDatabase();
    if (!db) throw new Error("DB connection failed");
    const products = await db.collection('products')
      .find({ status: 'active' })
      .sort({ createdAt: -1 })
      .limit(100)
      .toArray();
    
    return enhanceProductData(transformProductsForDisplay(products));
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
});

export const getFeaturedProductsFromMongoDB = cache(async (): Promise<Product[]> => {
  try {
    const db = await getDatabase();
    if (!db) throw new Error("DB connection failed");
    const products = await db.collection('products')
      .find({ status: 'active', isFeatured: true })
      .sort({ rating: -1 })
      .limit(8)
      .toArray();
    
    return enhanceProductData(transformProductsForDisplay(products));
  } catch (error) {
    return [];
  }
});

export const getTrendingProductsFromMongoDB = cache(async (): Promise<Product[]> => {
  try {
    const db = await getDatabase();
    if (!db) throw new Error("DB connection failed");
    const products = await db.collection('products')
      .find({ status: 'active' })
      .sort({ sales: -1, rating: -1 })
      .limit(12)
      .toArray();
    
    return enhanceProductData(transformProductsForDisplay(products));
  } catch (error) {
    return [];
  }
});

export const getDailyDealsFromMongoDB = cache(async (): Promise<Product[]> => {
  try {
    const db = await getDatabase();
    if (!db) throw new Error("DB connection failed");
    const products = await db.collection('products')
      .find({ 
        status: 'active', 
        discount: { $gte: 15 } 
      })
      .sort({ discount: -1 })
      .limit(8)
      .toArray();
    
    const now = new Date();
    return enhanceProductData(transformProductsForDisplay(products)).map(p => ({
      ...p,
      endTime: p.endTime || new Date(now.getTime() + 86400000),
      itemsLeft: p.itemsLeft || 10,
      totalItems: p.totalItems || 100
    }));
  } catch (error) {
    return [];
  }
});
