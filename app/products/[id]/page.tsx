// app/product/[id]/page.tsx - UPDATED AND WORKING
import { getProductById, getRelatedProducts } from '@/lib/services/productService';
import { ProductGallery } from '@/components/product/ProductGallery';
import { ProductSpecifications } from '@/components/product/ProductSpecifications';
import { RelatedProducts } from '@/components/product/RelatedProducts';
import { BuyButton, QuickBuyButton } from '@/components/product/BuyButton';
import { Star } from 'lucide-react';

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  try {
    const { id } = await params;
    console.log(`🔄 Loading product page for ID/slug: ${id}`);
    
    // Get raw product data
    const productRaw = await getProductById(id);
    
    if (!productRaw) {
      console.log(`❌ Product not found: ${id}`);
      return (
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-gray-800">Product not found</h1>
          <p className="text-gray-600 mt-2">The product you're looking for doesn't exist.</p>
        </div>
      );
    }

    console.log(`✅ Found product: ${productRaw.name}`);
    
    // Transform the raw data for the frontend
    const product = {
      id: productRaw._id?.toString() || '',
      name: productRaw.name || '',
      slug: productRaw.slug || '',
      description: productRaw.description || '',
      shortDescription: productRaw.shortDescription || '',
      price: Number(productRaw.price) || 0,
      originalPrice: Number(productRaw.originalPrice) || 0,
      discount: Number(productRaw.discount) || 0,
      images: Array.isArray(productRaw.images) ? productRaw.images : ['/images/auto-parts-placeholder.jpg'],
      image: Array.isArray(productRaw.images) && productRaw.images.length > 0 
        ? productRaw.images[0] 
        : '/images/auto-parts-placeholder.jpg',
      category: productRaw.category || 'Uncategorized',
      subcategory: productRaw.subcategory || '',
      brand: productRaw.brand || '',
      sku: productRaw.sku || '',
      stock: Number(productRaw.stock) || 0,
      rating: Number(productRaw.rating) || 0,
      reviewCount: Number(productRaw.reviewCount) || 0,
      sales: Number(productRaw.sales) || 0,
      tags: Array.isArray(productRaw.tags) ? productRaw.tags : [],
      specifications: productRaw.specifications || {},
      features: Array.isArray(productRaw.features) ? productRaw.features : [],
      shipping: productRaw.shipping || { weight: 0, freeShipping: false },
      warranty: productRaw.warranty || { period: '1 year', type: 'Manufacturer' },
      isFeatured: Boolean(productRaw.isFeatured),
      isNew: Boolean(productRaw.isNewArrival),
      status: productRaw.status || 'active',
      createdAt: productRaw.createdAt instanceof Date 
        ? productRaw.createdAt 
        : new Date(productRaw.createdAt || Date.now()),
      updatedAt: productRaw.updatedAt instanceof Date 
        ? productRaw.updatedAt 
        : new Date(productRaw.updatedAt || Date.now()),
    };

    // Get related products
    const relatedRaw = await getRelatedProducts(id);
    const relatedProducts = relatedRaw.map((item: any) => ({
      id: item._id?.toString() || '',
      name: item.name || '',
      slug: item.slug || '',
      price: Number(item.price) || 0,
      originalPrice: Number(item.originalPrice) || 0,
      discount: Number(item.discount) || 0,
      images: Array.isArray(item.images) ? item.images : ['/images/auto-parts-placeholder.jpg'],
      image: Array.isArray(item.images) && item.images.length > 0 
        ? item.images[0] 
        : '/images/auto-parts-placeholder.jpg',
      category: item.category || 'Uncategorized',
      stock: Number(item.stock) || 0,
      rating: Number(item.rating) || 0,
      isFeatured: Boolean(item.isFeatured),
      isNew: Boolean(item.isNewArrival),
    }));

    console.log(`✅ Found ${relatedProducts.length} related products`);

    return (
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Product Images */}
          <ProductGallery product={product} />
          
          {/* Product Details */}
          <div className="space-y-6">
            <div>
              {/* Badges */}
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
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="bg-red-100 text-red-800 text-xs font-semibold px-2 py-1 rounded">
                    {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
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
                {product.tags.map((tag: string) => (
                  <span
                    key={tag}
                    className="bg-gray-100 text-gray-700 text-sm px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
            
            {/* Price */}
            <div className="flex items-center gap-3">
              <span className="text-3xl font-bold text-gray-900">
                R {product.price.toFixed(2)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <>
                  <span className="text-xl text-gray-500 line-through">
                    R {product.originalPrice.toFixed(2)}
                  </span>
                  <span className="bg-red-100 text-red-800 text-sm font-semibold px-2 py-1 rounded">
                    Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                  </span>
                </>
              )}
            </div>
            
            {/* Stock Status */}
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${product.stock > 0 ? 'bg-green-500' : 'bg-red-500'}`} />
              <span className={product.stock > 0 ? 'text-green-700' : 'text-red-700'}>
                {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
              </span>
            </div>
            
            {/* SKU */}
            <div className="text-sm text-gray-600">
              SKU: <span className="font-medium">{product.sku || 'N/A'}</span>
            </div>
            
            {/* Buy Buttons */}
            <div className="space-y-3 pt-4 border-t">
              <BuyButton 
                product={product} 
                className="bg-blue-600 hover:bg-blue-700 text-white"
              />
              <QuickBuyButton 
                product={product} 
                className="bg-green-600 hover:bg-green-700 text-white"
              />
            </div>
          </div>
        </div>
        
        {/* Product Specifications */}
        <ProductSpecifications product={product} />
        
        {/* Related Products */}
        <RelatedProducts products={relatedProducts} />
      </div>
    );
    
  } catch (error: any) {
    console.error('❌ Error in ProductPage:', error.message);
    
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Error Loading Product</h1>
        <p className="text-gray-600 mb-2">There was an error loading the product details.</p>
        <p className="text-sm text-gray-500 mb-4">{error.message}</p>
        <a href="/" className="text-blue-600 hover:text-blue-800 font-medium">
          Return to Home
        </a>
      </div>
    );
  }
}