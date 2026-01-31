// app/(storefront)/page.tsx
import { Suspense } from 'react';
import HeroBanner from '@/components/storefront/HeroBanner';
import CategoryGrid from '@/components/storefront/Category/CategoryGrid';
import FeaturedProducts from '@/components/storefront/product/FeaturedProducts';
import TrendingProducts from '@/components/storefront/product/TrendingProducts';
import DealCarousel from '@/components/storefront/deals/DealCarousel';
import LoadingSkeleton from '@/components/shared/ui/LoadingSkeleton';
import { getFeaturedProducts, getTrendingProducts, getDailyDeals } from '@/lib/services/productService';
import { transformProducts, transformProductsToDeals } from '@/lib/utils/transformProduct';


export default async function Homepage() {
  // Fetch data in parallel on the server
  const [rawFeatured, rawTrending, rawDaily] = await Promise.all([
    getFeaturedProducts(),
    getTrendingProducts(),
    getDailyDeals(),
  ]);

  // Transform all to plain objects to fix Serialization Error
  const featured = transformProducts(rawFeatured);
  const trending = transformProducts(rawTrending);
  const deals = transformProductsToDeals(rawDaily);

  return (
    <main className="min-h-screen space-y-12">
      <Suspense fallback={<LoadingSkeleton type="banner" />}>
        <HeroBanner />
      </Suspense>

   
    
      <div className="container mx-auto px-4 py-8 space-y-12">
    

        <section>
          <h2 className="text-3xl font-bold mb-6">Featured Products</h2>
          <Suspense fallback={<LoadingSkeleton type="grid" count={4} />}>
            <FeaturedProducts products={featured} />
          </Suspense>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-6">Trending Now</h2>
          <Suspense fallback={<LoadingSkeleton type="grid" count={4} />}>
            <TrendingProducts products={trending} />
          </Suspense>
        </section>
      </div>
    </main>
  );
}
