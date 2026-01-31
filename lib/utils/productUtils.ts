// lib/utils/productUtils.ts
import { Product } from '@/types/product';
import { CartItem } from '@/lib/hooks/useCart';

export const productToCartItem = (product: Product, quantity: number = 1): CartItem => {
  return {
    id: product.id,
    name: product.name,
    price: product.price,
    quantity,
    image: product.images?.[0] || product.image || '/products/default.jpg',
    stock: product.stock,
    sku: product.sku,
  };
};

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-ZA', {
    style: 'currency',
    currency: 'ZAR',
    minimumFractionDigits: 2,
  }).format(price);
};

export const calculateDiscountPercentage = (originalPrice: number, currentPrice: number): number => {
  if (!originalPrice || originalPrice <= currentPrice) return 0;
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
};

export const isProductInStock = (product: Product): boolean => {
  return product.stock > 0;
};

export const getProductRatingColor = (rating: number): string => {
  if (rating >= 4.5) return 'text-green-600';
  if (rating >= 4.0) return 'text-yellow-600';
  if (rating >= 3.0) return 'text-orange-600';
  return 'text-red-600';
};