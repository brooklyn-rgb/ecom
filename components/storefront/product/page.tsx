'use client';

import { useState, useCallback, Suspense } from 'react';
import dynamic from 'next/dynamic';
import ProductGrid from '@/components/storefront/product/ProductGrid';
import ProductFilters, { FilterState, ProductFiltersProps } from '@/components/storefront/product/ProductFilters';
import { Filter, Search, X, Loader2 } from 'lucide-react';

// Lazy load the quick preview component
const ProductQuickPreview = dynamic(
  () => import('@/components/storefront/product/ProductQuickPreview'),
  {
    loading: () => (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
      </div>
    ),
    ssr: false
  }
);

// Search component with debounce
const SearchInput = ({ onSearch }: { onSearch: (query: string) => void }) => {
  const [value, setValue] = useState('');
  const [debounceTimer, setDebounceTimer] = useState<NodeJS.Timeout | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setValue(newValue);
    
    if (debounceTimer) clearTimeout(debounceTimer);
    
    const timer = setTimeout(() => {
      onSearch(newValue);
    }, 300);
    
    setDebounceTimer(timer);
  };

  return (
    <div className="relative flex-1">
      <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder="Search products..."
        className="w-full pl-12 pr-10 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
      />
      {value && (
        <button
          onClick={() => {
            setValue('');
            onSearch('');
          }}
          className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-600"
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};

export default function ProductsPage() {
  const [viewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [activeFilters, setActiveFilters] = useState<FilterState>({});
  const [previewProduct, setPreviewProduct] = useState<{
    id: string;
    isOpen: boolean;
  } | null>(null);

  // FIXED: Handler typed correctly
  const handleApplyFilters = (filters: FilterState) => {
    console.log('Applying filters:', filters);
    setActiveFilters(filters);
    setShowFilters(false);
  };

  // Handle search
  const handleSearch = useCallback((query: string) => {
    setActiveFilters(prev => ({
      ...prev,
      search: query
    }));
  }, []);

  // Close preview
  const closePreview = useCallback(() => {
    setPreviewProduct(prev => prev ? { ...prev, isOpen: false } : null);
    // Remove after animation
    setTimeout(() => setPreviewProduct(null), 300);
  }, []);

  // Open preview
  const openPreview = useCallback((productId: string) => {
    setPreviewProduct({ id: productId, isOpen: true });
  }, []);

  // Filter badge count
  const activeFilterCount = Object.keys(activeFilters).filter(
    key => activeFilters[key] !== undefined && 
           key !== 'search' &&
           (Array.isArray(activeFilters[key]) ? activeFilters[key].length > 0 : true)
  ).length;

  // Clear all filters
  const clearFilters = useCallback(() => {
    setActiveFilters({});
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-12 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">All Products</h1>
          <p className="text-blue-100 max-w-2xl mx-auto">
            Browse our curated collection of premium products
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search and Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <SearchInput onSearch={handleSearch} />
          
          <div className="flex gap-2">
            <button 
              onClick={() => setShowFilters(true)}
              className="lg:hidden flex items-center justify-center gap-2 px-6 py-3 bg-white border rounded-xl font-medium hover:bg-gray-50 transition-colors relative"
            >
              <Filter className="w-5 h-5" /> 
              Filters
              {activeFilterCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>
            
            {Object.keys(activeFilters).length > 0 && (
              <button
                onClick={clearFilters}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 border rounded-xl font-medium hover:bg-gray-200 transition-colors"
              >
                <X className="w-5 h-5" /> 
                Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Active Filters Display */}
        {Object.keys(activeFilters).length > 0 && (
          <div className="mb-6 p-4 bg-white rounded-xl border shadow-sm">
            <div className="flex flex-wrap gap-2">
              {Object.entries(activeFilters).map(([key, value]) => {
                if (!value || (Array.isArray(value) && value.length === 0)) return null;
                if (key === 'search') {
                  return (
                    <span 
                      key={key}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-sm"
                    >
                      Search: {value}
                      <button
                        onClick={() => {
                          setActiveFilters(prev => ({ ...prev, search: undefined }));
                        }}
                        className="ml-1 hover:text-blue-900"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  );
                }
                return (
                  <span 
                    key={key}
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-sm"
                  >
                    {key}: {Array.isArray(value) ? value.join(', ') : value}
                    <button
                      onClick={() => {
                        setActiveFilters(prev => ({ ...prev, [key]: undefined }));
                      }}
                      className="ml-1 hover:text-blue-900"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-72 shrink-0">
            <div className="sticky top-8">
              <ProductFilters 
                categories={[]} // Pass your real data here
                onApplyFilters={handleApplyFilters}
                initialValues={activeFilters}
              />
            </div>
          </aside>

          {/* Mobile Filter Drawer */}
          {showFilters && (
            <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
              <div 
                className="absolute inset-0 bg-black/50 transition-opacity" 
                onClick={() => setShowFilters(false)} 
              />
              <div className="relative w-full max-w-sm bg-white h-full p-6 shadow-xl overflow-y-auto animate-in slide-in-from-right duration-300">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold">Filters</h2>
                  <button 
                    onClick={() => setShowFilters(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <ProductFilters 
                  onApplyFilters={handleApplyFilters}
                  initialValues={activeFilters}
                />
              </div>
            </div>
          )}

          {/* Main Content */}
          <main className="flex-1">
            <Suspense fallback={
              <div className="flex items-center justify-center p-12">
                <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
              </div>
            }>
              <ProductGrid 
                viewMode={viewMode}
                filters={activeFilters}
                onQuickPreview={openPreview}
              />
            </Suspense>
          </main>
        </div>
      </div>

      {/* Quick Preview Modal */}
      {previewProduct && (
        <div className="fixed inset-0 z-[100]">
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity animate-in fade-in duration-300"
            onClick={closePreview}
          />
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <div className="relative max-w-4xl w-full max-h-[90vh] overflow-hidden animate-in zoom-in-95 duration-300">
              <Suspense fallback={
                <div className="bg-white rounded-2xl p-12">
                  <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto" />
                </div>
              }>
                <ProductQuickPreview
                  productId={previewProduct.id}
                  isOpen={previewProduct.isOpen}
                  onClose={closePreview}
                />
              </Suspense>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}