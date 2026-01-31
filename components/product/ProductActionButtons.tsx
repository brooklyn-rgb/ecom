// components/product/ProductActionButtons.tsx
'use client';

import { useState } from 'react';
import { Heart, Share2, Truck, Shield, RotateCcw } from 'lucide-react';
import type { Product } from '@/types/product';
import { BuyButton } from './BuyButton';

interface ProductActionButtonsProps {
  product: Product;
}

export const ProductActionButtons = ({ product }: ProductActionButtonsProps) => {
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleIncrement = () => {
    const maxQty = Math.min(product.stock, 10);
    if (quantity < maxQty) {
      setQuantity(quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    // Add to wishlist logic here
  };

  return (
    <div className="space-y-6">
      {/* Quantity Selector */}
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium">Quantity:</span>
        <div className="flex items-center border rounded-lg">
          <button
            onClick={handleDecrement}
            disabled={quantity <= 1}
            className="px-4 py-2 text-gray-600 hover:bg-gray-100 disabled:text-gray-300 disabled:cursor-not-allowed"
          >
            -
          </button>
          <span className="px-4 py-2 w-16 text-center font-medium">{quantity}</span>
          <button
            onClick={handleIncrement}
            disabled={quantity >= Math.min(product.stock, 10)}
            className="px-4 py-2 text-gray-600 hover:bg-gray-100 disabled:text-gray-300 disabled:cursor-not-allowed"
          >
            +
          </button>
        </div>
        <span className="text-sm text-gray-500">
          {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}
        </span>
      </div>

      {/* Main Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Add to Cart Button */}
        <BuyButton
          product={product}
          variant="add-to-cart"
          size="lg"
          className="h-14 text-lg font-medium"
        />
        
        {/* Buy Now Button */}
        <BuyButton
          product={product}
          variant="buy-now"
          size="lg"
          className="h-14 text-lg font-medium"
        />
      </div>

      {/* Secondary Actions */}
      <div className="flex flex-wrap gap-4 pt-6 border-t">
        <button
          onClick={handleWishlist}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${
            isWishlisted 
              ? 'bg-red-50 text-red-600 border-red-200' 
              : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          {isWishlisted ? 'Saved' : 'Save for later'}
        </button>
        
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100">
          <Share2 className="w-4 h-4" />
          Share
        </button>
      </div>

      {/* Product Guarantees */}
      <div className="pt-6 border-t">
        <h3 className="font-medium mb-4">Our Guarantees</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-start gap-3">
            <Truck className="w-5 h-5 text-green-600 mt-0.5" />
            <div>
              <p className="font-medium text-sm">Free Shipping</p>
              <p className="text-xs text-gray-600">On orders over R1000</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <RotateCcw className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <p className="font-medium text-sm">Easy Returns</p>
              <p className="text-xs text-gray-600">30-day return policy</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <Shield className="w-5 h-5 text-purple-600 mt-0.5" />
            <div>
              <p className="font-medium text-sm">Secure Payment</p>
              <p className="text-xs text-gray-600">100% secure checkout</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductActionButtons;