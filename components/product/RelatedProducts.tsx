// components/Product/RelatedProducts.tsx
'use client';

import { Product } from '@/types/product';
import  ProductCard  from '@/components/storefront/product/ProductCard';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface RelatedProductsProps {
  products: Product[];
}

export const RelatedProducts = ({ products }: RelatedProductsProps) => {
  if (products.length === 0) return null;

  return (
    <div className="mt-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Related Products</h2>
        <Link
          href="/products"
          className="flex items-center gap-1 text-blue-600 hover:text-blue-800 font-medium"
        >
          View all
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};