// app/(storefront)/products/[id]/page.tsx
'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  Star, Truck, Shield, RefreshCw, 
  ChevronRight, Home, Share2, Heart, 
  Package, Check, AlertCircle 
} from 'lucide-react';
import Link from 'next/link';
import BuyButton from '@/components/product/BuyButton';
import ProductTabs from '@/components/product/ProductTabs';
import RelatedProducts from '@/components/product/RelatedProducts';
import ProductGallery from '@/components/product/ProductGallery';

// Mock product data - replace with your API call
const mockProduct = {
  id: '1',
  name: 'Premium Wireless Headphones',
  brand: 'AudioTech',
  price: 2999.99,
  originalPrice: 3999.99,
  rating: 4.5,
  reviewCount: 128,
  description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
  features: [
    'Active Noise Cancellation',
    '30-hour battery life',
    'Bluetooth 5.2',
    'Foldable design',
    'Carrying case included'
  ],
  specifications: {
    'Color': 'Black',
    'Connectivity': 'Bluetooth 5.2',
    'Battery Life': '30 hours',
    'Charging Time': '2 hours',
    'Weight': '250g'
  },
  images: [
    '/products/headphones-1.jpg',
    '/products/headphones-2.jpg',
    '/products/headphones-3.jpg',
    '/products/headphones-4.jpg'
  ],
  category: 'electronics',
  subcategory: 'audio',
  stock: 15,
  sku: 'AT-WH1000',
  tags: ['wireless', 'noise-cancelling', 'premium', 'audio']
};

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const productId = params.id as string;
  const [product, setProduct] = useState(mockProduct);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState('black');

  useEffect(() => {
    // Fetch product data based on ID
    console.log('Loading product:', productId);
    // In real app: fetch(`/api/products/${productId}`)
  }, [productId]);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: product.description,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const handleAddToWishlist = () => {
    setIsWishlisted(!isWishlisted);
    // In real app: API call to add/remove from wishlist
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
            <Link 
              href={`/products/${product.category}`} 
              className="hover:text-blue-600 capitalize"
            >
              {product.category.replace(/-/g, ' ')}
            </Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <Link 
              href={`/products/${product.category}/${product.subcategory}`}
              className="hover:text-blue-600 capitalize"
            >
              {product.subcategory}
            </Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-gray-900 font-medium line-clamp-1">
              {product.name}
            </span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Column - Images */}
          <div>
            <ProductGallery 
              images={product.images}
              selectedImage={selectedImage}
              onSelectImage={setSelectedImage}
            />
          </div>

          {/* Right Column - Product Info */}
          <div>
            {/* Brand & Category */}
            <div className="mb-4">
              <span className="text-sm text-blue-600 font-medium">
                {product.brand}
              </span>
              <span className="mx-2 text-gray-400">•</span>
              <span className="text-sm text-gray-600 capitalize">
                {product.category.replace(/-/g, ' ')}
              </span>
            </div>

            {/* Product Name */}
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating)
                        ? 'text-yellow-400 fill-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
                <span className="ml-2 text-gray-700 font-medium">
                  {product.rating}
                </span>
              </div>
              <span className="text-gray-500">
                ({product.reviewCount} reviews)
              </span>
              <span className="text-green-600 text-sm font-medium">
                In Stock ({product.stock} left)
              </span>
            </div>

            {/* Price */}
            <div className="mb-8">
              <div className="flex items-center gap-3">
                <span className="text-3xl font-bold text-gray-900">
                  R {product.price.toFixed(2)}
                </span>
                {product.originalPrice && (
                  <>
                    <span className="text-xl text-gray-400 line-through">
                      R {product.originalPrice.toFixed(2)}
                    </span>
                    <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-sm font-medium">
                      Save R {(product.originalPrice - product.price).toFixed(2)}
                    </span>
                  </>
                )}
              </div>
              <p className="text-sm text-gray-600 mt-2">
                Price includes VAT. Free shipping on orders over R500.
              </p>
            </div>

            {/* Variants */}
            <div className="mb-8">
              <h3 className="font-medium text-gray-900 mb-3">Color</h3>
              <div className="flex gap-3">
                {['black', 'white', 'blue'].map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedVariant(color)}
                    className={`px-4 py-2 border rounded-lg flex items-center gap-2 ${
                      selectedVariant === color
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <div 
                      className={`w-5 h-5 rounded-full bg-${color}-500`}
                      style={{ backgroundColor: color }}
                    />
                    <span className="capitalize">{color}</span>
                    {selectedVariant === color && (
                      <Check className="w-4 h-4 text-blue-600" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & Buy Button */}
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center border rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-gray-100"
                    disabled={quantity <= 1}
                  >
                    −
                  </button>
                  <span className="px-4 py-2 w-16 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 hover:bg-gray-100"
                    disabled={quantity >= product.stock}
                  >
                    +
                  </button>
                </div>
                <div className="flex-1">
                  <BuyButton 
                    product={{
                      id: product.id,
                      name: product.name,
                      price: product.price,
                      stock: product.stock
                    }}
                    variant="primary"
                    size="lg"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handleAddToWishlist}
                  className={`py-3 border rounded-lg flex items-center justify-center gap-2 ${
                    isWishlisted
                      ? 'border-red-300 bg-red-50 text-red-600'
                      : 'border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-600' : ''}`} />
                  {isWishlisted ? 'In Wishlist' : 'Add to Wishlist'}
                </button>
                <button
                  onClick={handleShare}
                  className="py-3 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2"
                >
                  <Share2 className="w-5 h-5" />
                  Share
                </button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="border rounded-xl p-6 mb-8">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <Truck className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Free Delivery</p>
                    <p className="text-xs text-gray-600">1-3 business days</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">2-Year Warranty</p>
                    <p className="text-xs text-gray-600">Manufacturer warranty</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <RefreshCw className="w-5 h-5 text-purple-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">30-Day Returns</p>
                    <p className="text-xs text-gray-600">Easy returns policy</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Package className="w-5 h-5 text-orange-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">In Stock</p>
                    <p className="text-xs text-gray-600">Ships today if ordered in 2hrs</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Features */}
            <div className="mb-8">
              <h3 className="font-bold text-gray-900 mb-4">Key Features</h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Product Tabs (Description, Specs, Reviews) */}
        <div className="mt-12">
          <ProductTabs 
            description={product.description}
            specifications={product.specifications}
            reviews={[]} // Pass actual reviews here
          />
        </div>

        {/* Related Products */}
        <div className="mt-16">
          <RelatedProducts 
            category={product.category}
            currentProductId={product.id}
          />
        </div>

        {/* Recently Viewed */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Recently Viewed
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {/* Add recently viewed products component */}
          </div>
        </div>
      </div>
    </div>
  );
}