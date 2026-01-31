// app/(storefront)/components/ProductDataFetcher.tsx
'use client';

import { useEffect, useState } from 'react';
import { getFeaturedProducts, getTrendingProducts, getDailyDeals } from '@/lib/services/productService';
import type { Product } from '@/types/product';

interface ProductData {
  featuredProducts: Product[];
  trendingProducts: Product[];
  dailyDeals: Product[];
  loading: boolean;
  error: string | null;
}

export function useProductData(): ProductData {
  const [data, setData] = useState<ProductData>({
    featuredProducts: [],
    trendingProducts: [],
    dailyDeals: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    let mounted = true;
    
    const fetchData = async () => {
      try {
        console.log('🔄 useProductData: Fetching data...');
        
        const [featuredProducts, trendingProducts, dailyDeals] = await Promise.all([
          getFeaturedProducts(),
          getTrendingProducts(),
          getDailyDeals()
        ]);

        if (mounted) {
          console.log('✅ useProductData: Data fetched successfully');
          setData({
            featuredProducts,
            trendingProducts,
            dailyDeals,
            loading: false,
            error: null,
          });
        }
      } catch (error: any) {
        if (mounted) {
          console.error('❌ useProductData: Error:', error.message);
          setData(prev => ({
            ...prev,
            loading: false,
            error: error.message,
          }));
        }
      }
    };

    fetchData();

    return () => {
      mounted = false;
    };
  }, []); // Empty dependency array means run once on mount

  return data;
}