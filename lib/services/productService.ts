// lib/services/productService.ts - SIMPLIFIED VERSION
import connectDB from '@/lib/db/mongodb';
import ProductModel from '@/lib/models/Product';
import mongoose from 'mongoose';

// Cache object
const cache = {
  featuredProducts: null as any[] | null,
  trendingProducts: null as any[] | null,
  dailyDeals: null as any[] | null,
  lastFetch: 0,
  CACHE_DURATION: 5 * 60 * 1000, // 5 minutes
};

export const clearProductCache = () => {
  cache.featuredProducts = null;
  cache.trendingProducts = null;
  cache.dailyDeals = null;
  cache.lastFetch = 0;
};

/**
 * RAW DATA FETCHING FUNCTIONS - NO TRANSFORMATION
 */

export const getFeaturedProducts = async (): Promise<any[]> => {
  try {
    const now = Date.now();
    if (cache.featuredProducts && now - cache.lastFetch < cache.CACHE_DURATION) {
      return cache.featuredProducts;
    }
    
    await connectDB();
    
    const products = await ProductModel.find({ 
      isFeatured: true, 
      status: 'active',
      stock: { $gt: 0 }
    })
    .sort({ rating: -1, sales: -1 })
    .limit(8)
    .lean();
    
    cache.featuredProducts = products;
    cache.lastFetch = now;
    
    return products;
  } catch (error) {
    console.error('Error in getFeaturedProducts:', error);
    return [];
  }
};

export const getTrendingProducts = async (): Promise<any[]> => {
  try {
    const now = Date.now();
    if (cache.trendingProducts && now - cache.lastFetch < cache.CACHE_DURATION) {
      return cache.trendingProducts;
    }
    
    await connectDB();
    
    const products = await ProductModel.find({ 
      status: 'active',
      stock: { $gt: 0 }
    })
    .sort({ sales: -1, rating: -1, reviewCount: -1 })
    .limit(12)
    .lean();
    
    cache.trendingProducts = products;
    cache.lastFetch = now;
    
    return products;
  } catch (error) {
    console.error('Error in getTrendingProducts:', error);
    return [];
  }
};

export const getDailyDeals = async (): Promise<any[]> => {
  try {
    const now = Date.now();
    if (cache.dailyDeals && now - cache.lastFetch < cache.CACHE_DURATION) {
      return cache.dailyDeals;
    }
    
    await connectDB();
    
    const products = await ProductModel.find({ 
      status: 'active',
      stock: { $gt: 0 },
      $or: [
        { discount: { $gte: 15 } },
        { $expr: { $gt: ["$originalPrice", "$price"] } }
      ]
    })
    .sort({ discount: -1 })
    .limit(8)
    .lean();
    
    cache.dailyDeals = products;
    cache.lastFetch = now;
    
    return products;
  } catch (error) {
    console.error('Error in getDailyDeals:', error);
    return [];
  }
};

export const getProductById = async (identifier: string): Promise<any | null> => {
  try {
    await connectDB();
    
    let product;
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(identifier);
    
    if (isObjectId) {
      product = await ProductModel.findById(identifier).lean();
    } else {
      product = await ProductModel.findOne({ slug: identifier }).lean();
    }
    
    return product;
  } catch (error) {
    console.error('Error in getProductById:', error);
    return null;
  }
};

export const getRelatedProducts = async (productIdentifier: string, limit: number = 4): Promise<any[]> => {
  try {
    await connectDB();
    
    let product;
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(productIdentifier);
    
    if (isObjectId) {
      product = await ProductModel.findById(productIdentifier).lean();
    } else {
      product = await ProductModel.findOne({ slug: productIdentifier }).lean();
    }
    
    if (!product) return [];
    
    const products = await ProductModel.find({
      _id: { $ne: product._id },
      category: product.category,
      status: 'active',
      stock: { $gt: 0 }
    })
    .sort({ rating: -1, sales: -1 })
    .limit(limit)
    .lean();
    
    return products;
  } catch (error) {
    console.error('Error in getRelatedProducts:', error);
    return [];
  }
};

// Other utility functions remain similar but return raw data
export async function getNewArrivals(limit: number = 8): Promise<any[]> {
  try {
    await connectDB();
    
    const products = await ProductModel.find({ status: 'active' })
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();
    
    return products;
  } catch (error) {
    console.error('Error in getNewArrivals:', error);
    return [];
  }
}