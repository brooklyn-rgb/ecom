'use client';

import { useState, useEffect, useRef, useCallback, JSX } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Filter, X, ChevronDown, Star, Truck, Check } from 'lucide-react';
import type { Route } from 'next';

interface ProductFiltersProps {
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
  priceRanges?: Array<{
    min: number;
    max: number;
    label: string;
  }>;
  onFilterChange?: (filters: FilterState) => void;
}

export interface FilterState {
  category: string[];
  brand: string[];
  minPrice: number | null;
  maxPrice: number | null;
  rating: number | null;
  inStock: boolean | null;
  onSale: boolean | null;
  freeShipping: boolean | null;
}

export default function ProductFilters({ 
  categories, 
  brands, 
  priceRanges = [
    { min: 0, max: 500, label: 'Under R500' },
    { min: 500, max: 1000, label: 'R500 - R1000' },
    { min: 1000, max: 2000, label: 'R1000 - R2000' },
    { min: 2000, max: 5000, label: 'R2000 - R5000' },
    { min: 5000, max: 10000, label: 'R5000+' },
  ],
  onFilterChange 
}: ProductFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    price: true,
    brand: true,
    rating: true,
    features: true,
  });
  
  const [filters, setFilters] = useState<FilterState>({
    category: [],
    brand: [],
    minPrice: null,
    maxPrice: null,
    rating: null,
    inStock: null,
    onSale: null,
    freeShipping: null,
  });

  // Use a ref to track initial render
  const initialRender = useRef(true);
  
  // Update filters from URL params - separate effect for initialization
  useEffect(() => {
    if (initialRender.current) {
      const newFilters: FilterState = {
        category: searchParams.getAll('category'),
        brand: searchParams.getAll('brand'),
        minPrice: searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : null,
        maxPrice: searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : null,
        rating: searchParams.get('rating') ? Number(searchParams.get('rating')) : null,
        inStock: searchParams.get('inStock') === 'true',
        onSale: searchParams.get('onSale') === 'true',
        freeShipping: searchParams.get('freeShipping') === 'true',
      };
      
      // Use setTimeout to make state update asynchronous
      const timer = setTimeout(() => {
        setFilters(newFilters);
        if (onFilterChange) onFilterChange(newFilters);
        initialRender.current = false;
      }, 0);
      
      return () => clearTimeout(timer);
    }
  }, []); // Empty dependency array - only runs on mount

  // Separate effect to handle URL changes after initial render
  useEffect(() => {
    if (initialRender.current) return;
    
    const newFilters: FilterState = {
      category: searchParams.getAll('category'),
      brand: searchParams.getAll('brand'),
      minPrice: searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : null,
      maxPrice: searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : null,
      rating: searchParams.get('rating') ? Number(searchParams.get('rating')) : null,
      inStock: searchParams.get('inStock') === 'true',
      onSale: searchParams.get('onSale') === 'true',
      freeShipping: searchParams.get('freeShipping') === 'true',
    };
    
    // Debounce the filter update to avoid cascading renders
    const timer = setTimeout(() => {
      setFilters(newFilters);
      if (onFilterChange) onFilterChange(newFilters);
    }, 0);
    
    return () => clearTimeout(timer);
  }, [searchParams, onFilterChange]);

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const updateFilter = useCallback((key: keyof FilterState, value: any) => {
    let newValue;
    if (key === 'category' || key === 'brand') {
      newValue = filters[key].includes(value)
        ? filters[key].filter(v => v !== value)
        : [...filters[key], value];
    } else {
      newValue = filters[key] === value ? null : value;
    }
    
    const newFilters = { ...filters, [key]: newValue };
    
    // Update local state
    setFilters(newFilters);
    
    // Update URL
    const params = new URLSearchParams();
    if (newFilters.category.length > 0) newFilters.category.forEach(cat => params.append('category', cat));
    if (newFilters.brand.length > 0) newFilters.brand.forEach(b => params.append('brand', b));
    if (newFilters.minPrice !== null) params.set('minPrice', newFilters.minPrice.toString());
    if (newFilters.maxPrice !== null) params.set('maxPrice', newFilters.maxPrice.toString());
    if (newFilters.rating !== null) params.set('rating', newFilters.rating.toString());
    if (newFilters.inStock !== null) params.set('inStock', String(newFilters.inStock));
    if (newFilters.onSale !== null) params.set('onSale', String(newFilters.onSale));
    if (newFilters.freeShipping !== null) params.set('freeShipping', String(newFilters.freeShipping));
    
    const queryString = params.toString();
    router.push((queryString ? `/products?${queryString}` : '/products') as Route);
  }, [filters, router]);

  const clearAllFilters = () => {
    const cleared = {
      category: [], brand: [], minPrice: null, maxPrice: null,
      rating: null, inStock: null, onSale: null, freeShipping: null,
    };
    setFilters(cleared);
    router.push('/products' as Route);
  };

  const hasActiveFilters = () => {
    return Object.values(filters).some(v => Array.isArray(v) ? v.length > 0 : v !== null);
  };

  // FIX: Add missing return type
  const renderCheckbox = (label: React.ReactNode, checked: boolean, onChange: () => void): JSX.Element => (
    <label className="flex items-center gap-2 cursor-pointer group">
      <div className={`w-4 h-4 border rounded flex items-center justify-center ${checked ? 'bg-blue-600 border-blue-600' : 'border-gray-300 group-hover:border-blue-400'}`}>
        {checked && <Check className="w-3 h-3 text-white" />}
      </div>
      <span className="text-sm">{label}</span>
      <input type="checkbox" checked={checked} onChange={onChange} className="hidden" />
    </label>
  );

  return (
    <>
      <div className="lg:hidden mb-4">
        <button onClick={() => setIsMobileOpen(true)} className="w-full flex items-center justify-center gap-2 py-3 bg-white border rounded-lg font-medium">
          <Filter className="w-5 h-5" /> Filters
          {hasActiveFilters() && <span className="ml-2 px-2 py-1 text-xs bg-blue-600 text-white rounded-full">Active</span>}
        </button>
      </div>

      <div className={`${isMobileOpen ? 'fixed inset-0 z-50 bg-black bg-opacity-50' : 'hidden lg:block'}`}>
        <div className={`${isMobileOpen ? 'fixed left-0 top-0 h-full w-80 bg-white shadow-xl z-50 overflow-y-auto' : 'bg-white border rounded-lg p-4'}`}>
          {isMobileOpen && (
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="text-lg font-bold">Filters</h3>
              <button onClick={() => setIsMobileOpen(false)} className="p-2 hover:bg-gray-100 rounded-full"><X className="w-5 h-5" /></button>
            </div>
          )}

          <div className="p-4 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold flex items-center gap-2"><Filter className="w-5 h-5" /> Filters</h3>
              {hasActiveFilters() && (
                <button onClick={clearAllFilters} className="text-sm text-blue-600 hover:text-blue-800">Clear all</button>
              )}
            </div>

            {/* Features Filter */}
            <div className="border rounded-lg">
              <button onClick={() => toggleSection('features')} className="w-full flex items-center justify-between p-4 hover:bg-gray-50">
                <span className="font-medium">Features</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${expandedSections.features ? 'rotate-180' : ''}`} />
              </button>
              
              {expandedSections.features && (
                <div className="px-4 pb-4 space-y-3">
                  {renderCheckbox('In Stock', filters.inStock === true, () => updateFilter('inStock', true))}
                  {renderCheckbox('On Sale', filters.onSale === true, () => updateFilter('onSale', true))}
                  {renderCheckbox(
                    <span className="flex items-center gap-1">
                      <Truck className="w-4 h-4" /> Free Shipping
                    </span>,
                    filters.freeShipping === true,
                    () => updateFilter('freeShipping', true)
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}