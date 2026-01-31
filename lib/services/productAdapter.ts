// lib/services/productAdapter.ts
import { Product } from '@/types/product';
// Assuming TransformedProduct is similar to IProductDocument or raw MongoDB output
import { TransformedProduct } from '../utils/transformProduct'; 

/**
 * Convert Database/Transformed Product to Frontend Product Interface
 */
export function adaptToProduct(transformed: any): Product {
  // Helper to safely parse dates to JS Date objects
  const parseDate = (dateSource?: string | Date | number): Date | undefined => {
    if (!dateSource) return undefined;
    const date = new Date(dateSource);
    return isNaN(date.getTime()) ? undefined : date;
  };

  // 1. Core mapping: Ensure required fields match the Product interface
  const baseProduct: Product = {
    // Map MongoDB _id to frontend id
    id: transformed.id || transformed._id?.toString() || '',
    name: transformed.name || '',
    price: transformed.price ?? 0,
    stock: transformed.stock ?? 0,
    
    // Arrays and complex objects
    images: Array.isArray(transformed.images) ? transformed.images : [],
    category: transformed.category || 'Uncategorized',

    // Handle the specific 'isNew' property from your Product interface
    // Logic: use isNew if exists, fallback to isNewArrival
    isNew: !!(transformed.isNew ?? transformed.isNewArrival),

    // Numeric fields with defaults
    rating: transformed.rating ?? 0,
    reviewCount: transformed.reviewCount ?? 0,
    sales: transformed.sales ?? 0,
    salesCount: transformed.salesCount ?? transformed.sales ?? 0,
    trendingRank: transformed.trendingRank,

    // Date Normalization
    createdAt: parseDate(transformed.createdAt) || new Date(),
    updatedAt: parseDate(transformed.updatedAt) || new Date(),
  };

  // 2. Safely map optional properties only if they exist in the source
  const optionalKeys: (keyof Product)[] = [
    'slug', 'description', 'shortDescription', 'originalPrice', 'discount',
    'image', 'subcategory', 'brand', 'sku', 'tags', 'specifications',
    'features', 'shipping', 'warranty', 'isFeatured', 'status', 
    'itemsLeft', 'totalItems'
  ];

  optionalKeys.forEach((key) => {
    if (transformed[key] !== undefined) {
      (baseProduct as any)[key] = transformed[key];
    }
  });

  // 3. Special handling for Deal properties
  if (transformed.endTime) {
    baseProduct.endTime = parseDate(transformed.endTime);
  }

  return baseProduct;
}

/**
 * Convert array of input data to Product[]
 */
export function adaptToProductArray(transformedArray: any[]): Product[] {
  return transformedArray.map(adaptToProduct);
}

/**
 * Type guard to check for valid product data
 */
export function isProductArray(arr: any): arr is any[] {
  return Array.isArray(arr);
}

/**
 * Safe adapter for API calls
 */
export function safeAdaptToProductArray(transformedArray?: any[] | null): Product[] {
  if (!transformedArray || !Array.isArray(transformedArray)) {
    return [];
  }
  return adaptToProductArray(transformedArray);
}
