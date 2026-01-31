// lib/hooks/useProduct.ts
import { getCategoryName, getCategorySlug, getCategoryId } from '@/lib/utils/transformProduct';
// FIX: Change 'product' to 'Product' to match the exported interface name
import { Product } from '@/types/product';

export function useProductHelpers() {
  // Now 'Product' is a recognized type
  const getCategoryNameFromProduct = (product: Product): string => {
    return getCategoryName(product.category);
  };

  const getCategorySlugFromProduct = (product: Product): string => {
    return getCategorySlug(product.category);
  };

  const getCategoryIdFromProduct = (product: Product): string => {
    return getCategoryId(product.category);
  };

  const getProductCategoryInfo = (product: Product) => {
    return {
      name: getCategoryNameFromProduct(product),
      slug: getCategorySlugFromProduct(product),
      id: getCategoryIdFromProduct(product),
    };
  };

  return {
    getCategoryName: getCategoryNameFromProduct,
    getCategorySlug: getCategorySlugFromProduct,
    getCategoryId: getCategoryIdFromProduct,
    getProductCategoryInfo,
  };
}

/**
 * Simple utility functions
 * FIX: Using 'Product' (PascalCase)
 */
export function getProductCategoryName(product: Product): string {
  if (!product.category) return 'Uncategorized';
  return typeof product.category === 'string' ? product.category : product.category.name;
}

export function getProductCategorySlug(product: Product): string {
  if (!product.category) return 'uncategorized';
  return typeof product.category === 'string' ? 
    product.category.toLowerCase().replace(/\s+/g, '-') : 
    product.category.slug;
}

export function getProductCategoryId(product: Product): string {
  if (!product.category) return '';
  return typeof product.category === 'string' ? 
    product.category.toLowerCase().replace(/\s+/g, '-') : 
    product.category.id;
}
