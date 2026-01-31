// app/(storefront)/products/[category]/page.tsx
'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import ProductGrid from '@/components/storefront/products/ProductGrid';
import ProductFilters from '@/components/storefront/products/ProductFilters';
import { Filter, Grid, List, ChevronRight, Home } from 'lucide-react';
import Link from 'next/link';

// Mock data - replace with your API call
const categoryData = {
  'electronics': {
    name: 'Electronics',
    description: 'Latest gadgets, smartphones, laptops and accessories',
    subcategories: ['Smartphones', 'Laptops', 'Tablets', 'Audio', 'Cameras', 'Gaming'],
    brands: ['Apple', 'Samsung', 'Sony', 'LG', 'HP', 'Dell']
  },
  'fashion': {
    name: 'Fashion',
    description: 'Clothing, shoes and accessories for everyone',
    subcategories: ['Men', 'Women', 'Kids', 'Shoes', 'Accessories'],
    brands: ['Nike', 'Adidas', 'Levi\'s', 'Zara', 'H&M']
  },
  'home-kitchen': {
    name: 'Home & Kitchen',
    description: 'Everything for your home and kitchen',
    subcategories: ['Furniture', 'Kitchenware', 'Bedding', 'Decor', 'Appliances'],
    brands: ['Ikea', 'Bosch', 'Philips', 'Tefal']
  }
};

const products = [
  { id: 1, name: 'Smartphone X', price: 12999.99, rating: 4.5, image: '/products/phone.jpg', brand: 'Apple' },
  { id: 2, name: 'Gaming Laptop', price: 24999.99, rating: 4.8, image: '/products/laptop.jpg', brand: 'Dell' },
  { id: 3, name: 'Wireless Headphones', price: 2999.99, rating: 4.3, image: '/products/headphones.jpg', brand: 'Sony' },
  // Add more products as needed
];

export default function CategoryPage() {
  const params = useParams();
  const router = useRouter();
  const category = params.category as string;
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('featured');
  const [showFilters, setShowFilters] = useState(false);
  
  const categoryInfo = categoryData[category as keyof typeof categoryData] || {
    name: category.charAt(0).toUpperCase() + category.slice(1).replace(/-/g, ' '),
    description: `Browse our ${category.replace(/-/g, ' ')} collection`,
    subcategories: [],
    brands: []
  };

  // Reset scroll on category change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [category]);

  const handleSortChange = (value: string) => {
    setSortBy(value);
    // Implement sorting logic here
  };

  const handleFilterApply = (filters: any) => {
    console.log('Filters applied:', filters);
    setShowFilters(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center text-sm text-gray-600">
            <Link href="/" className="hover:text-blue-600 flex items-center">
              <Home className="w-4 h-4 mr-1" />
              Home
            </Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <Link href="/components/products" className="hover:text-blue-600">
              Products
            </Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-gray-900 font-medium">{categoryInfo.name}</span>
          </nav>
        </div>
      </div>

      {/* Category Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{categoryInfo.name}</h1>
          <p className="text-gray-600">{categoryInfo.description}</p>
          <div className="flex flex-wrap gap-2 mt-4">
            {categoryInfo.subcategories.map((subcat) => (
              <a
                key={subcat}
                href={`/products/${category}/${subcat.toLowerCase()}`}
                className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-sm"
              >
                {subcat}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar - Desktop */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <ProductFilters 
              category={category}
              onApplyFilters={handleFilterApply}
            />
          </div>

          {/* Mobile Filters Button */}
          <div className="lg:hidden mb-4">
            <button
              onClick={() => setShowFilters(true)}
              className="flex items-center gap-2 px-4 py-2 bg-white border rounded-lg w-full justify-center"
            >
              <Filter className="w-4 h-4" />
              Filter Products
            </button>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="bg-white rounded-lg border p-4 mb-6 flex flex-col sm:flex-row justify-between items-center">
              <div className="text-sm text-gray-600 mb-2 sm:mb-0">
                Showing {products.length} products
              </div>
              
              <div className="flex items-center gap-4">
                {/* View Toggle */}
                <div className="flex border rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${viewMode === 'grid' ? 'bg-gray-100' : 'bg-white'}`}
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 ${viewMode === 'list' ? 'bg-gray-100' : 'bg-white'}`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>

                {/* Sort Dropdown */}
                <select
                  value={sortBy}
                  onChange={(e) => handleSortChange(e.target.value)}
                  className="border rounded-lg px-3 py-2 text-sm"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="newest">Newest Arrivals</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>

            {/* Products Grid/List */}
            <ProductGrid 
              products={products}
              viewMode={viewMode}
            />

            {/* Pagination */}
            {products.length > 0 && (
              <div className="mt-12 flex justify-center">
                <nav className="flex items-center gap-2">
                  <button className="px-3 py-2 border rounded-lg hover:bg-gray-50">
                    Previous
                  </button>
                  <button className="px-3 py-2 border rounded-lg bg-blue-600 text-white">
                    1
                  </button>
                  <button className="px-3 py-2 border rounded-lg hover:bg-gray-50">
                    2
                  </button>
                  <button className="px-3 py-2 border rounded-lg hover:bg-gray-50">
                    3
                  </button>
                  <span className="px-3 py-2">...</span>
                  <button className="px-3 py-2 border rounded-lg hover:bg-gray-50">
                    10
                  </button>
                  <button className="px-3 py-2 border rounded-lg hover:bg-gray-50">
                    Next
                  </button>
                </nav>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Modal */}
      {showFilters && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 lg:hidden">
          <div className="absolute right-0 top-0 h-full w-80 bg-white shadow-lg overflow-y-auto">
            <div className="p-4">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">Filters</h2>
                <button
                  onClick={() => setShowFilters(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
              <ProductFilters 
                category={category}
                onApplyFilters={handleFilterApply}
              />
              <div className="mt-8 flex gap-3">
                <button
                  onClick={() => setShowFilters(false)}
                  className="flex-1 py-3 border rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleFilterApply({})}
                  className="flex-1 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}