import { Product } from '@/types/product';

// Alias for easier reference
export type TransformedProduct = Product;

export interface Deal extends Omit<Product, 'category'> {
  endTime: Date;
  itemsLeft: number;
  totalItems: number;
  category: string | { id: string; name: string; slug: string; description?: string };
}

/**
 * Safely extracts a string name from a category union type
 */
export function getCategoryName(category: any): string {
  if (!category) return 'Uncategorized';
  if (typeof category === 'string') return category;
  if (typeof category === 'object' && category.name) return category.name;
  return 'Uncategorized';
}

/**
 * Normalizes MongoDB documents into plain JavaScript objects.
 * Fixes: "Only plain objects can be passed to Client Components"
 */
export function transformProduct(product: any): Product {
  if (!product) return createEmptyProduct();

  const id = product._id?.toString() || product.id || '';
  
  // FIX: Explicitly type the variable to allow both string and object
  let categoryValue: string | { id: string; name: string; slug: string; description?: string } = 'Uncategorized';
  
  if (product.category) {
    if (typeof product.category === 'object') {
      categoryValue = {
        id: product.category._id?.toString() || product.category.id || '',
        name: product.category.name || 'Uncategorized',
        slug: product.category.slug || '',
        description: product.category.description || ''
      };
    } else {
      categoryValue = String(product.category);
    }
  }

  return {
    id,
    name: product.name || '',
    slug: product.slug || '',
    description: product.description || '',
    shortDescription: product.shortDescription || '',
    price: Number(product.price) || 0,
    originalPrice: Number(product.originalPrice) || Number(product.price) || 0,
    discount: Number(product.discount) || 0,
    images: Array.isArray(product.images) ? product.images : ['/images/placeholder.jpg'],
    image: product.images?.[0] || '/images/placeholder.jpg',
    category: categoryValue, // No longer throws type error
    stock: Number(product.stock) || 0,
    rating: Number(product.rating) || 0,
    reviewCount: Number(product.reviewCount) || 0,
    sales: Number(product.sales) || 0,
    isFeatured: Boolean(product.isFeatured),
    isNew: Boolean(product.isNewArrival),
    createdAt: product.createdAt?.toISOString() || new Date().toISOString(),
    updatedAt: product.updatedAt?.toISOString() || new Date().toISOString(),
  } as unknown as Product; 
}

export function transformProducts(products: any[]): Product[] {
  if (!Array.isArray(products)) return [];
  return products.map(transformProduct);
}

export function transformProductsToDeals(products: any[]): Deal[] {
  if (!Array.isArray(products)) return [];
  return products.map((p, i) => {
    const transformed = transformProduct(p);
    return {
      ...transformed,
      endTime: new Date(Date.now() + (24 * 60 * 60 * 1000)), 
      itemsLeft: Math.min(transformed.stock, 10),
      totalItems: transformed.stock + 5,
    } as Deal;
  });
}

export function createEmptyProduct(): Product {
  return {
    id: 'error',
    name: 'Product Load Error',
    price: 0,
    images: ['/images/placeholder.jpg'],
    category: 'Uncategorized',
    stock: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  } as unknown as Product;
}
