// components/product/BuyButton.tsx - COMPLETE WITH BOTH BUTTONS
'use client';

import { useState } from 'react';
import { ShoppingCart, Check, Package, AlertCircle, CreditCard } from 'lucide-react';
import { useCart } from '@/lib/hooks/useCart';
import type { Product } from '@/types/product';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

// Main BuyButton component (Add to Cart)
export interface BuyButtonProps {
  product: Product;
  variant?: 'default' | 'icon' | 'text' | 'large';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onAddToCart?: (product: Product) => void;
}

export const BuyButton = ({ 
  product, 
  variant = 'default',
  size = 'md',
  className = '',
  onAddToCart
}: BuyButtonProps) => {
  const [isAdding, setIsAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const handleAddToCart = async () => {
    if (product.stock === 0) {
      toast.error('Product is out of stock');
      return;
    }
    
    if (product.status !== 'active') {
      toast.error('This product is not available');
      return;
    }
    
    setIsAdding(true);
    
    try {
      const cartItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        image: product.images?.[0] || product.image || '/products/default.jpg',
        sku: product.sku,
        category: product.category,
      };
      
      await addItem(cartItem);
      
      setAdded(true);
      
      if (onAddToCart) {
        onAddToCart(product);
      }
      
      toast.success(`${product.name} added to cart`);
      
      setTimeout(() => setAdded(false), 2000);
    } catch (error) {
      console.error('Failed to add item to cart:', error);
      toast.error('Failed to add item to cart. Please try again.');
    } finally {
      setIsAdding(false);
    }
  };

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2.5',
    lg: 'px-6 py-3 text-lg',
  };

  const variantClasses = {
    default: 'bg-blue-600 text-white hover:bg-blue-700',
    icon: 'p-2 rounded-full',
    text: 'text-blue-600 hover:text-blue-800 bg-transparent',
    large: 'px-8 py-4 text-lg font-semibold'
  };

  if (variant === 'icon') {
    return (
      <button
        onClick={handleAddToCart}
        disabled={isAdding || product.stock === 0 || product.status !== 'active'}
        className={`rounded-full transition-all ${variantClasses[variant]} ${
          product.stock === 0 || product.status !== 'active'
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : added
            ? 'bg-green-500 text-white hover:bg-green-600'
            : 'bg-blue-600 text-white hover:bg-blue-700'
        } ${className}`}
        title={product.stock === 0 ? 'Out of stock' : 'Add to cart'}
      >
        {added ? (
          <Check className="w-5 h-5" />
        ) : product.stock === 0 || product.status !== 'active' ? (
          <AlertCircle className="w-5 h-5" />
        ) : (
          <ShoppingCart className="w-5 h-5" />
        )}
      </button>
    );
  }

  if (variant === 'text') {
    return (
      <button
        onClick={handleAddToCart}
        disabled={isAdding || product.stock === 0 || product.status !== 'active'}
        className={`text-sm font-medium transition-colors ${variantClasses[variant]} ${
          product.stock === 0 || product.status !== 'active'
            ? 'text-gray-400 cursor-not-allowed'
            : 'text-blue-600 hover:text-blue-800'
        } ${className}`}
      >
        {product.stock === 0 ? 'Out of Stock' : product.status !== 'active' ? 'Unavailable' : 'Add to Cart'}
      </button>
    );
  }

  // Default variant
  return (
    <button
      onClick={handleAddToCart}
      disabled={isAdding || product.stock === 0 || product.status !== 'active'}
      className={`w-full rounded-lg font-medium flex items-center justify-center gap-2 transition-colors ${sizeClasses[size]} ${variantClasses[variant]} ${
        product.stock === 0 || product.status !== 'active'
          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
          : added
          ? 'bg-green-500 text-white hover:bg-green-600'
          : 'bg-blue-600 text-white hover:bg-blue-700'
      } ${className}`}
    >
      {isAdding ? (
        <>
          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          Adding...
        </>
      ) : added ? (
        <>
          <Check className="w-4 h-4" />
          Added
        </>
      ) : product.stock === 0 ? (
        <>
          <Package className="w-4 h-4" />
          Out of Stock
        </>
      ) : product.status !== 'active' ? (
        <>
          <AlertCircle className="w-4 h-4" />
          Unavailable
        </>
      ) : (
        <>
          <ShoppingCart className="w-8 h-8" />
          Add to Cart
        </>
      )}
    </button>
  );
};

// QuickBuyButton component (Buy Now)
export interface QuickBuyButtonProps {
  product: Product;
  className?: string;
}

export const QuickBuyButton = ({ 
  product, 
  className = ''
}: QuickBuyButtonProps) => {
  const [isBuying, setIsBuying] = useState(false);
  const { addItem } = useCart();
  const router = useRouter();

  const handleBuyNow = async () => {
    if (product.stock === 0) {
      toast.error('Product is out of stock');
      return;
    }
    
    if (product.status !== 'active') {
      toast.error('This product is not available');
      return;
    }
    
    setIsBuying(true);
    
    try {
      const cartItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        image: product.images?.[0] || product.image || '/products/default.jpg',
        sku: product.sku,
        category: product.category,
      };
      
      await addItem(cartItem);
      
      toast.success(`${product.name} added to cart. Redirecting to checkout...`);
      
      // Redirect to checkout after a short delay
      setTimeout(() => {
        router.push('/checkout' as any);
      }, 1000);
    } catch (error) {
      console.error('Failed to buy now:', error);
      toast.error('Failed to proceed to checkout. Please try again.');
    } finally {
      setIsBuying(false);
    }
  };

  return (
    <button
      onClick={handleBuyNow}
      disabled={isBuying || product.stock === 0 || product.status !== 'active'}
      className={`w-full rounded-lg font-medium flex items-center justify-center gap-2 transition-colors px-4 py-2.5 ${
        product.stock === 0 || product.status !== 'active'
          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
          : 'bg-green-600 text-white hover:bg-green-700'
      } ${className}`}
    >
      {isBuying ? (
        <>
          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          Processing...
        </>
      ) : product.stock === 0 ? (
        <>
          <Package className="w-4 h-4" />
          Out of Stock
        </>
      ) : product.status !== 'active' ? (
        <>
          <AlertCircle className="w-8 h-8" />
          Unavailable
        </>
      ) : (
        <>
          <CreditCard className="w-8 h-8" />
          Buy Now
        </>
      )}
    </button>
  );
};

// Export alias for backward compatibility
export const AddToCartButton = BuyButton;