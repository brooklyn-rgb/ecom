'use client';

import { Product } from '@/types/product';
import { 
  Star, ShoppingCart, Eye, Heart, Package, Truck, 
  Zap, Clock, Shield, Wrench, Battery, Cog 
} from 'lucide-react';
import Link from 'next/link';
import { BuyButton } from '@/components/product/BuyButton';
import type { Route } from 'next';
// Use the utility we built to handle string vs object categories
import { getCategoryName } from '@/lib/utils/transformProduct';

interface ProductCardProps {
  product: Product;
  className?: string;
  viewMode?: 'grid' | 'list';
  showDealTimer?: boolean;
  showCategoryIcon?: boolean;
}

const ProductCard = ({ 
  product, 
  className = '', 
  viewMode = 'grid',
  showDealTimer = false,
  showCategoryIcon = true
}: ProductCardProps) => {
  // Use utility for safe category name string
  const categoryName = getCategoryName(product.category);

  const hasDiscount = !!(product.originalPrice && product.originalPrice > product.price);
  const discountPercentage = hasDiscount
    ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)
    : product.discount || 0;

  const primaryImage = product.images?.[0] || '/images/auto-parts-placeholder.jpg';

  const stockStatus = product.stock > 10 
    ? 'In Stock' 
    : product.stock > 0 
    ? `Only ${product.stock} left` 
    : 'Out of Stock';

  const isDeal = !!(product.endTime && new Date(product.endTime) > new Date());
  
  const getTimeRemaining = () => {
    if (!product.endTime) return null;
    const diff = new Date(product.endTime).getTime() - new Date().getTime();
    if (diff <= 0) return null;
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    };
  };

  const timeRemaining = getTimeRemaining();

  const getCategoryIcon = (category: string) => {
    const icons: Record<string, React.ReactNode> = {
      'Brakes & Suspension': <Wrench className="w-4 h-4" aria-label="Brakes" />,
      'Ignition System': <Zap className="w-4 h-4" aria-label="Ignition" />,
      'Engine Oils & Fluids': <Cog className="w-4 h-4" aria-label="Fluids" />,
      'Batteries': <Battery className="w-4 h-4" aria-label="Battery" />,
    };
    return icons[category] || '🚘';
  };

  if (viewMode === 'list') {
    return (
      <div className={`flex bg-white border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 ${className}`}>
        {/* Image Section */}
        <div className="relative w-48 h-48 bg-gray-100 flex-shrink-0">
          <img src={primaryImage} alt={product.name} className="w-full h-full object-cover" />
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.isNew && <span className="bg-green-500 text-white text-[10px] font-bold px-2 py-1 rounded">NEW</span>}
            {hasDiscount && <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded">-{discountPercentage}%</span>}
          </div>
        </div>

        {/* Content Section */}
        <div className="flex-1 p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
              {showCategoryIcon && getCategoryIcon(categoryName)}
              <span>{categoryName}</span>
            </div>
            <Link href={`/products/${product.id}` as Route}>
              <h3 className="text-lg font-bold hover:text-red-600 transition-colors">{product.name}</h3>
            </Link>
            <p className="text-xs text-gray-500 mt-1">Part #: {product.sku}</p>
          </div>

          <div className="flex justify-between items-end mt-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-red-600">${product.price.toFixed(2)}</span>
                {hasDiscount && <span className="text-sm text-gray-400 line-through">${product.originalPrice?.toFixed(2)}</span>}
              </div>
              <p className={`text-xs mt-1 ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>{stockStatus}</p>
            </div>
            <BuyButton product={product} />
          </div>
        </div>
      </div>
    );
  }

  // Default Grid Return
  return (
    <div className="bg-white border rounded-lg p-4 group hover:shadow-md transition">
      <Link href={`/products/${product.id}` as Route}>
        <div className="relative aspect-square mb-4">
          <img src={primaryImage} alt={product.name} className="w-full h-full object-contain" />
        </div>
        <h3 className="font-semibold text-sm h-10 line-clamp-2">{product.name}</h3>
        <div className="mt-2 flex items-center gap-2">
          <span className="font-bold text-red-600">${product.price.toFixed(2)}</span>
          {hasDiscount && <span className="text-xs text-gray-400 line-through">${product.originalPrice?.toFixed(2)}</span>}
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
