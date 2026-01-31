'use client';

import { useState } from 'react';
import { TrendingUp, Star, ShoppingCart, Eye, ChevronRight, Flame, Clock } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import type { Route } from 'next';
import { Product } from '@/types/product';

interface TrendingProductsProps {
  products: Product[];
}

// Extended interface with trending properties
interface TrendingProduct extends Product {
  salesCount?: number;
  trendingRank?: number;
  reviewCount?: number;
}

export default function TrendingProducts({ products }: TrendingProductsProps) {
  const [sortBy, setSortBy] = useState<'trending' | 'sales' | 'rating'>('trending');
  
  // Cast products to TrendingProduct to access trending properties
  const trendingProducts = products as TrendingProduct[];
  
  const sortedProducts = [...trendingProducts].sort((a, b) => {
    switch (sortBy) {
      case 'sales': {
        const salesA = a.salesCount ?? 0;
        const salesB = b.salesCount ?? 0;
        return salesB - salesA;
      }
      case 'rating':
        return (b.rating ?? 0) - (a.rating ?? 0);
      default: {
        const rankA = a.trendingRank ?? 0;
        const rankB = b.trendingRank ?? 0;
        return rankA - rankB;
      }
    }
  });

  const topProducts = sortedProducts.slice(0, 8);

  if (trendingProducts.length === 0) {
    return (
      <div className="bg-white rounded-lg border p-8 text-center">
        <TrendingUp className="w-12 h-12 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-gray-900 mb-2">No Trending Products</h3>
        <p className="text-gray-600 text-sm">Check back later for trending items</p>
      </div>
    );
  }

  const getCategoryName = (category: Product['category']): string => {
    if (typeof category === 'string') return category;
    if (category && typeof category === 'object' && 'name' in category) {
      return (category as { name: string }).name;
    }
    return 'Uncategorized';
  };

  const getSalesBadgeColor = (index: number) => {
    if (index === 0) return 'bg-gradient-to-r from-[#FFD700] to-[#FFA500]';
    if (index === 1) return 'bg-gradient-to-r from-[#C0C0C0] to-[#808080]';
    if (index === 2) return 'bg-gradient-to-r from-[#CD7F32] to-[#8B4513]';
    return 'bg-gradient-to-r from-[#f05924] to-[#f05924]';
  };

  // Calculate max sales for progress bars
  const maxSales = Math.max(...trendingProducts.map(p => p.salesCount ?? 0));
  const maxSalesDisplay = maxSales > 0 ? maxSales : 1; // Avoid division by zero

  return (
    <div className="space-y-6">
      {/* Header - Amazon style */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-r from-[#CC0C39] to-[#FFA41C] rounded-lg">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900">Trending Products</h2>
            <p className="text-sm text-gray-600">Most popular items this week</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-600">Sort by:</span>
          <div className="flex bg-gray-100 p-0.5 rounded-lg">
            {(['trending', 'sales', 'rating'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setSortBy(tab)}
                className={`px-4 py-1.5 rounded-md text-sm transition-colors ${
                  sortBy === tab 
                    ? 'bg-white text-gray-900 font-medium shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab === 'trending' ? 'Hot' : 
                 tab === 'sales' ? 'Best Sellers' : 'Top Rated'}
              </button>
            ))}
          </div>
        </div>
      </div>

    

      {/* Grid with 4 products per row (2 rows for 8 products) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {topProducts.map((product, index) => {
          const displayImage = product.image || product.images?.[0] || '/products/default.jpg';
          const salesTotal = product.salesCount ?? 0;
          const reviewCount = product.reviewCount ?? 0;
          
          return (
            <div 
              key={product.id} 
              className="bg-white border rounded-lg overflow-hidden hover:shadow-lg transition-shadow relative group"
            >
              {/* Rank badge */}
              <div className={`absolute top-2 left-2 z-10 ${getSalesBadgeColor(index)} text-white font-bold text-xs px-2 py-1 rounded`}>
                #{index + 1}
              </div>
              
              {/* Hot badge for top 3 */}
              {index < 3 && (
                <div className="absolute top-2 right-2 z-10">
                  <div className="px-2 py-0.5 bg-[#CC0C39] text-white text-xs font-bold rounded flex items-center gap-1">
                    <Flame className="w-3 h-3" />
                    Hot
                  </div>
                </div>
              )}
              
              {/* Image */}
              <Link href={`/product/${product.slug || product.id}` as Route} className="block">
                <div className="relative h-48 bg-gradient-to-br from-gray-50 to-gray-100">
                  <Image
                    src={displayImage}
                    alt={product.name}
                    fill
                    className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                  
                  {/* Sales badge */}
                  <div className="absolute bottom-2 left-2">
                    <div className="px-2 py-1 bg-black/70 text-white text-xs rounded">
                      {salesTotal.toLocaleString()} sold
                    </div>
                  </div>
                </div>
              </Link>
              
              {/* Product info */}
              <div className="p-3">
                {/* Category */}
                <div className="mb-1">
                  <span className="text-xs text-gray-500">
                    {getCategoryName(product.category)}
                  </span>
                </div>
                
                {/* Title */}
                <Link href={`/product/${product.slug || product.id}` as Route} className="block mb-1">
                  <h3 className="text-sm font-medium text-gray-900 line-clamp-2 hover:text-[#C7511F] min-h-[2.5rem]">
                    {product.name}
                  </h3>
                </Link>
                
                {/* Rating */}
                <div className="flex items-center gap-1 mb-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i}
                        className={`w-3 h-3 ${
                          i < Math.floor(product.rating ?? 0) 
                            ? 'text-[#FFA41C] fill-[#FFA41C]' 
                            : 'text-gray-300'
                        }`} 
                      />
                    ))}
                  </div>
                  <span className="text-xs text-[#007185]">
                    {product.rating?.toFixed(1) || '0.0'}
                  </span>
                  <span className="text-xs text-gray-500">({reviewCount})</span>
                </div>
                
                {/* Price */}
                <div className="mb-3">
                  <div className="flex items-baseline gap-1">
                    <span className="text-base font-bold text-[#B12704]">
                      R {product.price.toLocaleString()}
                    </span>
                    {product.originalPrice && product.originalPrice > product.price && (
                      <span className="text-xs text-gray-500 line-through">
                        R {product.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                  
                  {/* Savings */}
                  {product.originalPrice && product.originalPrice > product.price && (
                    <div className="text-xs text-green-600 mt-0.5">
                      Save R {(product.originalPrice - product.price).toLocaleString()}
                    </div>
                  )}
                </div>
                
                {/* Progress bar for sales */}
                <div className="mb-3">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-600">Popularity</span>
                    <span className="text-[#CC0C39] font-medium">
                      {Math.round((salesTotal / maxSalesDisplay) * 100)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div 
                      className="h-1.5 rounded-full bg-gradient-to-r from-[#FFA41C] to-[#CC0C39]"
                      style={{ 
                        width: `${Math.round((salesTotal / maxSalesDisplay) * 100)}%` 
                      }}
                    />
                  </div>
                </div>
                
                {/* Action buttons */}
                <div className="flex gap-2">
                  <button className="flex-1 py-2 bg-[#FFD814] hover:bg-[#F7CA00] border border-[#FCD200] rounded text-xs font-medium text-gray-900 transition-colors flex items-center justify-center gap-1">
                    <ShoppingCart className="w-3.5 h-3.5" />
                    Add
                  </button>
                  <Link 
                    href={`/product/${product.slug || product.id}` as Route}
                    className="flex-1 py-2 border border-gray-300 rounded text-xs font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center justify-center gap-1"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    View
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* View all link */}
      <div className="text-center pt-4">
        <Link
          href="/trending"
          className="inline-flex items-center gap-2 px-5 py-2.5 border border-gray-300 rounded-lg text-sm text-[#007185] hover:text-[#C7511F] hover:bg-gray-50 transition-colors font-medium"
        >
          View All Trending Products
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}