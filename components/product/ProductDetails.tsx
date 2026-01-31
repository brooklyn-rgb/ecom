// components/Product/ProductDetails.tsx
'use client';

import { Product } from '@/types/product';
import { Shield, Truck, RotateCcw, Star, Award } from 'lucide-react';

interface ProductDetailsProps {
  product: Product;
}

export const ProductDetails = ({ product }: ProductDetailsProps) => {
  return (
    <div className="space-y-6">
      {/* Product Info */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          {product.isNew && (
            <span className="bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded">
              NEW
            </span>
          )}
          {product.isFeatured && (
            <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">
              FEATURED
            </span>
          )}
          {product.discount && product.discount > 0 && (
            <span className="bg-red-100 text-red-800 text-xs font-semibold px-2 py-1 rounded">
              {product.discount}% OFF
            </span>
          )}
        </div>
        
        <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
        <p className="text-gray-600 mt-2">{product.description}</p>
      </div>
      
      {/* Rating */}
      <div className="flex items-center gap-3">
        <div className="flex items-center">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              className={`w-5 h-5 ${
                star <= Math.floor(product.rating)
                  ? 'text-yellow-400 fill-yellow-400'
                  : star <= product.rating
                  ? 'text-yellow-400 fill-yellow-400'
                  : 'text-gray-300'
              }`}
            />
          ))}
          <span className="ml-2 text-lg font-semibold">{product.rating}</span>
        </div>
        <span className="text-gray-500">({product.reviewCount} reviews)</span>
        {product.sales > 100 && (
          <span className="text-green-600 font-medium">🔥 {product.sales} sold</span>
        )}
      </div>
      
      {/* Tags */}
      {product.tags && product.tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {product.tags.map((tag) => (
            <span
              key={tag}
              className="bg-gray-100 text-gray-700 text-sm px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};