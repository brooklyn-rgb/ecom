'use client';

import { useState, useEffect } from 'react';
import { 
  Star, ShoppingCart, Heart, Zap, Check, Truck, 
  X, ChevronLeft, ChevronRight, Maximize2, Share2
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import type { Route } from 'next';
import { Product } from '@/types/product';
import { useCart } from '@/lib/hooks/useCart';
import { getCategoryName } from '@/lib/utils/transformProduct';

interface FeaturedProductsProps {
  products: Product[];
}

interface QuickPreviewModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  isAdding: boolean;
  isInWishlist: boolean;
  onToggleWishlist: (productId: string) => void;
}

function QuickPreviewModal({ 
  product, 
  isOpen, 
  onClose, 
  onAddToCart, 
  isAdding, 
  isInWishlist, 
  onToggleWishlist 
}: QuickPreviewModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const displayImages = product.images?.length > 0 ? product.images : ['/products/default.jpg'];
  const discountPercentage = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % displayImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + displayImages.length) % displayImages.length);
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div 
          className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <h3 className="text-lg font-bold text-gray-900">Quick Look</h3>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onToggleWishlist(product.id)}
                className={`p-2 rounded-full hover:bg-gray-100 ${
                  isInWishlist ? 'text-[#CC0C39]' : 'text-gray-600'
                }`}
              >
                <Heart className={`w-5 h-5 ${isInWishlist ? 'fill-current' : ''}`} />
              </button>
              <button className="p-2 rounded-full hover:bg-gray-100 text-gray-600">
                <Share2 className="w-5 h-5" />
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-gray-100 text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          {/* Content */}
          <div className="flex-1 overflow-auto p-6">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Image Gallery */}
              <div className="space-y-4">
                <div className="relative h-80 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg overflow-hidden">
                  <Image
                    src={displayImages[currentImageIndex]}
                    alt={product.name}
                    fill
                    className="object-contain p-4"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  
                  {/* Navigation arrows */}
                  {displayImages.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-2 top-1/2 transform -translate-y-1/2 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}
                  
                  {/* Image indicator */}
                  {displayImages.length > 1 && (
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-1">
                      {displayImages.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`w-2 h-2 rounded-full transition-colors ${
                            index === currentImageIndex ? 'bg-[#CC0C39]' : 'bg-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                  
                  {/* Discount badge */}
                  {discountPercentage > 0 && (
                    <div className="absolute top-3 left-3">
                      <div className="relative">
                        <div className="bg-[#CC0C39] text-white text-sm font-bold px-3 py-1">
                          -{discountPercentage}%
                        </div>
                        <div className="absolute top-0 -right-1 w-0 h-0 border-t-[16px] border-t-[#CC0C39] border-r-[8px] border-r-transparent"></div>
                      </div>
                    </div>
                  )}
                </div>
                
                {/* Thumbnails */}
                {displayImages.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto">
                    {displayImages.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`flex-shrink-0 w-16 h-16 rounded border-2 overflow-hidden ${
                          index === currentImageIndex 
                            ? 'border-[#CC0C39]' 
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="relative w-full h-full bg-gray-100">
                          <Image
                            src={image}
                            alt={`${product.name} view ${index + 1}`}
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Product Info */}
              <div className="space-y-4">
                <div>
                  <span className="text-sm text-gray-500">
                    {getCategoryName(product.category)}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 mt-1">{product.name}</h3>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating || 0) 
                              ? 'text-[#FFA41C] fill-[#FFA41C]' 
                              : 'text-gray-300'
                          }`} 
                        />
                      ))}
                    </div>
                    <span className="text-sm text-[#007185]">
                      {product.rating || 0} ({product.reviewCount || 0} reviews)
                    </span>
                  </div>
                </div>
                
                {/* Price */}
                <div className="space-y-2">
                  <div className="flex items-baseline gap-3">
                    <span className="text-2xl font-bold text-[#B12704]">
                      R {product.price.toLocaleString()}
                    </span>
                    {product.originalPrice && product.originalPrice > product.price && (
                      <>
                        <span className="text-lg text-gray-500 line-through">
                          R {product.originalPrice.toLocaleString()}
                        </span>
                        <span className="text-sm text-[#CC0C39] font-bold">
                          Save {discountPercentage}%
                        </span>
                      </>
                    )}
                  </div>
                  
                  {/* Shipping */}
                  <div className="flex items-center gap-2">
                    <Truck className="w-5 h-5 text-green-600" />
                    <span className="text-sm text-green-600 font-medium">
                      FREE delivery on eligible orders
                    </span>
                  </div>
                </div>
                
                {/* Stock */}
                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${product.stock > 0 ? 'bg-green-500' : 'bg-red-500'}`} />
                    <span className={`font-medium ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {product.stock > 0 ? `In Stock - ${product.stock} available` : 'Out of Stock'}
                    </span>
                  </div>
                  {product.stock > 0 && product.stock < 10 && (
                    <p className="text-sm text-[#B12704] mt-1">
                      Only {product.stock} left in stock - order soon.
                    </p>
                  )}
                </div>
                
                {/* Description */}
                {product.description && (
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Product Description</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                )}
                
                {/* Actions */}
                <div className="space-y-3 pt-4">
                  <div className="flex gap-3">
                    <button
                      onClick={() => onAddToCart(product)}
                      disabled={product.stock <= 0 || isAdding}
                      className={`flex-1 py-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2
                        ${isAdding 
                          ? 'bg-green-100 text-green-700 border border-green-200' 
                          : 'bg-[#FFD814] hover:bg-[#F7CA00] border border-[#FCD200] text-gray-900 disabled:bg-gray-100 disabled:text-gray-400 disabled:border-gray-200'
                        }`}
                    >
                      {isAdding ? (
                        <>
                          <Check className="w-5 h-5" />
                          Added to Cart
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-5 h-5" />
                          Add to Cart
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => {
                        onAddToCart(product);
                        onClose();
                      }}
                      disabled={product.stock <= 0}
                      className="flex-1 py-3 bg-[#FFA41C] hover:bg-[#FA8900] border border-[#FA8900] rounded-lg text-sm font-medium text-white transition-colors"
                    >
                      Buy Now
                    </button>
                  </div>
                  
                  <div className="text-center">
                    <Link
                      href={`/product/${product.slug || product.id}` as Route}
                      className="inline-flex items-center gap-2 text-sm text-[#007185] hover:text-[#C7511F] hover:underline"
                      onClick={onClose}
                    >
                      View full product details
                      <Maximize2 className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default function FeaturedProducts({ products }: FeaturedProductsProps) {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [addingId, setAddingId] = useState<string | null>(null);
  const [previewProduct, setPreviewProduct] = useState<Product | null>(null);
  const { addItem } = useCart();

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const handleAddToCart = (product: Product) => {
    setAddingId(product.id);
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.images?.[0] || '/products/default.jpg'
    });
    setTimeout(() => setAddingId(null), 1000);
  };

  const openQuickPreview = (product: Product) => {
    setPreviewProduct(product);
  };

  const closeQuickPreview = () => {
    setPreviewProduct(null);
  };

  if (products.length === 0) {
    return (
      <div className="bg-white rounded-lg border p-12 text-center">
        <h3 className="text-lg font-bold text-gray-900 mb-2">No Featured Products</h3>
        <p className="text-gray-600 text-sm">Check back soon for new arrivals</p>
      </div>
    );
  }

  const featuredItems = products.slice(0, 12);

  return (
    <>
      <div>
        {/* Amazon-style header */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900">Featured Products</h2>
          <p className="text-sm text-gray-600 mt-1">Popular items with great reviews</p>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
          {featuredItems.map((product) => {
            const isInWishlist = wishlist.includes(product.id);
            const isAdding = addingId === product.id;
            const displayImage = product.images?.[0] || '/products/default.jpg';
            
            const discountPercentage = product.originalPrice 
              ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
              : 0;

            return (
              <div key={product.id} className="bg-white border rounded-lg overflow-hidden hover:shadow-lg transition-shadow flex flex-col h-full">
                {/* Image container - clickable for preview */}
                <div className="relative h-40 bg-gradient-to-br from-gray-50 to-gray-100 cursor-pointer">
                  <div 
                    className="block w-full h-full relative"
                    onClick={() => openQuickPreview(product)}
                  >
                    <Image
                      src={displayImage}
                      alt={product.name}
                      fill
                      className="object-contain p-3 hover:scale-105 transition-transform duration-200"
                      sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, (max-width: 1280px) 20vw, 16vw"
                    />
                  </div>
                  
                  {/* Discount badge */}
                  {discountPercentage > 0 && (
                    <div className="absolute top-1.5 left-1.5">
                      <div className="bg-[#CC0C39] text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                        -{discountPercentage}%
                      </div>
                    </div>
                  )}
                  
                  {/* Prime badge */}
                  {product.isFeatured && (
                    <div className="absolute top-1.5 right-1.5">
                      <div className="bg-[#232F3E] text-white text-[10px] px-1.5 py-0.5 rounded flex items-center gap-0.5">
                        <span className="text-[#F7CA00] font-bold text-[9px]">Prime</span>
                        <Zap className="w-2.5 h-2.5" />
                      </div>
                    </div>
                  )}
                  
                  {/* Wishlist button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(product.id);
                    }}
                    className={`absolute bottom-1.5 right-1.5 p-1 rounded bg-white shadow-sm hover:bg-gray-50 transition-colors ${
                      isInWishlist ? 'text-[#CC0C39]' : 'text-gray-600'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${isInWishlist ? 'fill-current' : ''}`} />
                  </button>
                </div>
                
                {/* Product info */}
                <div className="p-2.5 flex flex-col flex-1">
                  {/* Title - clickable for product page */}
                  <Link 
                    href={`/product/${product.slug || product.id}` as Route} 
                    className="flex-1 mb-1.5"
                  >
                    <h3 className="text-xs font-medium text-gray-900 line-clamp-2 hover:text-[#C7511F] min-h-[2.5rem]">
                      {product.name}
                    </h3>
                  </Link>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-0.5 mb-1.5">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={`star-${product.id}-${i}`} 
                          className={`w-2.5 h-2.5 ${
                            i < Math.floor(product.rating || 0) 
                              ? 'text-[#FFA41C] fill-[#FFA41C]' 
                              : 'text-gray-300'
                          }`} 
                        />
                      ))}
                    </div>
                    <span className="text-[10px] text-[#007185] ml-0.5">
                      {product.rating || 0}
                    </span>
                  </div>
                  
                  {/* Price */}
                  <div className="mb-2">
                    <div className="flex items-baseline gap-0.5">
                      <span className="text-sm font-bold text-[#B12704]">
                        R {product.price.toLocaleString()}
                      </span>
                      {product.originalPrice && product.originalPrice > product.price && (
                        <span className="text-[10px] text-gray-500 line-through">
                          R {product.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                    
                    {/* Free shipping indicator */}
                    {product.isFeatured && (
                      <div className="mt-0.5">
                        <span className="text-[10px] text-green-600 font-medium">
                          FREE delivery
                        </span>
                      </div>
                    )}
                  </div>
                  
                  {/* Category */}
                  <div className="mb-1.5">
                    <span className="text-[10px] text-gray-500 truncate block">
                      {getCategoryName(product.category)}
                    </span>
                  </div>
                  
                  {/* Stock status */}
                  <div className="mb-2">
                    <div className="flex items-center gap-1">
                      <div className={`w-1.5 h-1.5 rounded-full ${product.stock > 0 ? 'bg-green-500' : 'bg-red-500'}`} />
                      <span className={`text-[10px] ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </div>
                  </div>
                  
                  {/* Action button */}
                  <div className="mt-auto">
                    <button
                      onClick={() => handleAddToCart(product)}
                      disabled={product.stock <= 0 || isAdding}
                      className={`w-full py-1.5 rounded text-xs font-medium transition-colors flex items-center justify-center gap-1
                        ${isAdding 
                          ? 'bg-green-100 text-green-700 border border-green-200' 
                          : 'bg-[#FFD814] hover:bg-[#F7CA00] border border-[#FCD200] text-gray-900 disabled:bg-gray-100 disabled:text-gray-400 disabled:border-gray-200'
                        }`}
                    >
                      {isAdding ? (
                        <>
                          <Check className="w-3 h-3" />
                          Added
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-3 h-3" />
                          Add to Cart
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View all link */}
        <div className="mt-8 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm text-[#007185] hover:text-[#C7511F] hover:bg-gray-50 transition-colors"
          >
            View all products
            <span className="text-xs">→</span>
          </Link>
        </div>
      </div>

      {/* Quick Preview Modal */}
      {previewProduct && (
        <QuickPreviewModal
          product={previewProduct}
          isOpen={!!previewProduct}
          onClose={closeQuickPreview}
          onAddToCart={handleAddToCart}
          isAdding={addingId === previewProduct.id}
          isInWishlist={wishlist.includes(previewProduct.id)}
          onToggleWishlist={toggleWishlist}
        />
      )}
    </>
  );
}