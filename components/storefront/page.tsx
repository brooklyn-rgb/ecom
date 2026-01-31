// app/(storefront)/page.tsx
import { Suspense } from 'react';
import { 
  getProductsFromMongoDB, 
  getFeaturedProductsFromMongoDB, 
  getTrendingProductsFromMongoDB, 
  getDailyDealsFromMongoDB 
} from '@/lib/services/productService';
import ProductCard from '@/components/storefront/product/ProductCard';
import DealCarousel from '@/components/storefront/deals/DealCarousel';
import LoadingSkeleton from '@/components/shared/ui/LoadingSkeleton';

export default async function HomePage() {
  // Fetch all data in parallel for optimal 2025 performance
  const [allProducts, featuredProducts, trendingProducts, dailyDeals] = await Promise.all([
    getProductsFromMongoDB(),
    getFeaturedProductsFromMongoDB(),
    getTrendingProductsFromMongoDB(),
    getDailyDealsFromMongoDB()
  ]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-red-600 to-orange-500 text-white p-8 rounded-2xl mb-8">
        <h1 className="text-4xl font-bold mb-4">Premium Auto Parts</h1>
        <p className="text-xl">OEM quality parts with free shipping on orders over R500</p>
      </div>

      {/* Daily Deals Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <span>🔥</span> Today's Hot Deals
        </h2>
        <Suspense fallback={<LoadingSkeleton type="carousel" />}>
          <DealCarousel deals={dailyDeals} />
        </Suspense>
      </section>

      {/* Featured Products Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <span>⭐</span> Featured Products
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.slice(0, 4).map((product: any) => (
            <ProductCard 
              key={product.id || product._id.toString()} 
              product={{
                ...product,
                // Ensure we map the 2025 property correctly for the UI
                isNew: product.isNewArrival || false 
              }} 
              showCategoryIcon={true}
            />
          ))}
        </div>
      </section>

      {/* Trending Products Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <span>📈</span> Trending Now
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingProducts.slice(0, 4).map((product: any) => (
            <ProductCard 
              key={product.id || product._id.toString()} 
              product={{
                ...product,
                isNew: product.isNewArrival || false
              }} 
              showCategoryIcon={true}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

