'use client';

import { useState, useMemo } from 'react';
import { Grid, List, ChevronDown } from 'lucide-react';
import ProductCard from './ProductCard';
import ProductFilters from './ProductFilters';
import { Product } from '@/types/product';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviewCount: number;
  category: string;
  brand: string;
  inStock: boolean;
  onSale: boolean;
  freeShipping: boolean;
  tags: string[];
  createdAt?: string; // Added for sorting
  images: string[];      // or Array<{ url: string }> depending on your data
  // MISSING PROPERTIES ADDED BELOW:
}

interface ProductGridProps {
  products: Product[];
  categories: Array<{
    id: string;
    name: string;
    slug: string;
    productCount: number;
  }>;
  brands: Array<{
    id: string;
    name: string;
    productCount: number;
  }>;
}

export default function ProductGrid({ products, categories, brands }: ProductGridProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('featured');
  const [activeFilters, setActiveFilters] = useState<any>(null);

  const sortOptions = [
    { value: 'featured', label: 'Featured' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Customer Rating' },
    { value: 'newest', label: 'Newest Arrivals' },
    { value: 'name-asc', label: 'Name: A to Z' },
    { value: 'name-desc', label: 'Name: Z to A' },
  ];

  // Use useMemo to handle filtering and sorting efficiently
  const processedProducts = useMemo(() => {
    let filtered = [...products];

    if (activeFilters) {
      // Category Filter
      if (activeFilters.category?.length > 0) {
        filtered = filtered.filter(p => activeFilters.category.includes(p.category));
      }
      // Brand Filter
      if (activeFilters.brand?.length > 0) {
        filtered = filtered.filter(p => activeFilters.brand.includes(p.brand));
      }
      // Price Range
      if (activeFilters.minPrice !== null) {
        filtered = filtered.filter(p => p.price >= activeFilters.minPrice);
      }
      if (activeFilters.maxPrice !== null) {
        filtered = filtered.filter(p => p.price <= activeFilters.maxPrice);
      }
      // Rating
      if (activeFilters.rating !== null) {
        filtered = filtered.filter(p => p.rating >= activeFilters.rating);
      }
      // Features
      if (activeFilters.inStock) filtered = filtered.filter(p => p.inStock);
      if (activeFilters.onSale) filtered = filtered.filter(p => p.onSale);
      if (activeFilters.freeShipping) filtered = filtered.filter(p => p.freeShipping);
    }

    // Sort the filtered results
    switch (sortBy) {
      case 'price-low': filtered.sort((a, b) => a.price - b.price); break;
      case 'price-high': filtered.sort((a, b) => b.price - a.price); break;
      case 'rating': filtered.sort((a, b) => b.rating - a.rating); break;
      case 'newest': 
        filtered.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()); 
        break;
      case 'name-asc': filtered.sort((a, b) => a.name.localeCompare(b.name)); break;
      case 'name-desc': filtered.sort((a, b) => b.name.localeCompare(a.name)); break;
      default: break; // Featured
    }

    return filtered;
  }, [products, activeFilters, sortBy]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Products</h1>
        <p className="text-gray-600 mt-2">
          Showing {processedProducts.length} of {products.length} products
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <ProductFilters
            categories={categories}
            brands={brands}
            onFilterChange={(filters) => setActiveFilters(filters)}
          />
        </div>

        <div className="lg:col-span-3">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 p-4 bg-white border rounded-lg">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded transition-colors ${viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded transition-colors ${viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
              <span className="text-sm text-gray-600 font-medium">
                {processedProducts.length} items found
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Sort by:</span>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-white border rounded-lg px-4 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {processedProducts.length === 0 ? (
            <div className="text-center py-20 bg-gray-50 rounded-xl border-2 border-dashed">
              <h3 className="text-lg font-bold text-gray-900 mb-2">No results found</h3>
              <p className="text-gray-600">Try changing your filters or sorting order.</p>
            </div>
          ) : (
            <div className={viewMode === 'grid' 
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'flex flex-col gap-4'
            }>
              {processedProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  viewMode={viewMode}
                />
              ))}
            </div>
          )}

          {processedProducts.length > 0 && (
            <div className="mt-12 flex justify-center gap-2">
              <button className="px-4 py-2 border rounded-lg hover:bg-gray-50 disabled:opacity-50" disabled>Previous</button>
              <button className="px-4 py-2 border rounded-lg bg-blue-600 text-white font-medium">1</button>
              <button className="px-4 py-2 border rounded-lg hover:bg-gray-50">2</button>
              <button className="px-4 py-2 border rounded-lg hover:bg-gray-50">Next</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
