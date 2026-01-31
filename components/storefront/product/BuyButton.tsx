// components/product/BuyButton.tsx
'use client';

import { Product } from '@/types/product';
import { ShoppingCart } from 'lucide-react';
import { toast } from 'sonner';

export interface BuyButtonProps {
  productId: string;
  product?: Product; // Optional for extra data like SCE channel status
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BuyButton = ({ 
  productId, 
  product, 
  variant = 'default', 
  className = '' 
}: BuyButtonProps) => {
  
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Omnichannel logic: Check if SCE shows this is marketplace-only
    if (product && product.status === 'inactive') {
      toast.error('This item is currently unavailable');
      return;
    }

    // Add to cart logic (Zustand/Redux/API)
    console.log(`Adding ${productId} to cart`);
    toast.success('Added to cart!');
  };

  const variantStyles = {
    default: 'bg-red-600 text-white hover:bg-red-700',
    outline: 'border-2 border-red-600 text-red-600 hover:bg-red-50',
    ghost: 'text-gray-600 hover:bg-gray-100'
  };

  return (
    <button
      onClick={handleAddToCart}
      className={`flex items-center justify-center gap-2 font-bold py-2 px-4 rounded-lg transition-all ${variantStyles[variant]} ${className}`}
    >
      <ShoppingCart size={18} />
      <span>Add to Cart</span>
    </button>
  );
};
