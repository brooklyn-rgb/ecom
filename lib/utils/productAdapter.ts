// lib/utils/productAdapter.ts
import { Product } from '@/types/product';

// Convert for components that expect specific structure
export function adaptForProductCard(product: Product) {
  return {
    id: product.id,
    name: product.name,
    price: product.price,
    originalPrice: product.originalPrice,
    image: product.image,
    images: product.images,
    slug: product.slug,
    rating: product.rating,
    reviewCount: product.reviewCount,
    isFeatured: product.isFeatured,
    isNew: product.isNew,
    discount: product.discount,
  };
}

export function adaptForDealCarousel(product: Product) {
  return {
    ...adaptForProductCard(product),
    endTime: product.endTime,
    itemsLeft: product.itemsLeft,
    totalItems: product.totalItems,
  };
}