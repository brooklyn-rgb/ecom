// lib/hooks/useCart.ts - SIMPLIFIED
'use client';

import { useCartStore, CartItem } from '@/lib/store/cartStore';

export interface CartTotals {
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  total: number;
  itemCount: number;
}

export const useCart = () => {
  const {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getTotal,
    getItemCount,
    isInCart,
  } = useCartStore();

  const getTotals = (): CartTotals => {
    const subtotal = getTotal();
    const itemCount = getItemCount();
    
    // Calculate shipping
    let shipping = 0;
    if (subtotal < 1000) {
      shipping = 75;
    }
    if (subtotal >= 1000 && subtotal < 5000) {
      shipping = 50;
    }
    // Free shipping for orders over R5000
    
    // Calculate tax (15% VAT)
    const tax = subtotal * 0.15;
    
    // Calculate discount (example: 10% off for orders over R3000)
    let discount = 0;
    if (subtotal > 3000) {
      discount = subtotal * 0.1;
    }
    
    const total = subtotal + shipping + tax - discount;
    
    return {
      subtotal,
      shipping,
      tax,
      discount,
      total,
      itemCount,
    };
  };

  return {
    // State
    items,
    
    // Actions
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    
    // Getters
    getTotals,
    getItemCount: () => items.reduce((count, item) => count + item.quantity, 0),
    getTotal,
    isInCart,
    
    // Computed
    isEmpty: items.length === 0,
    hasItems: items.length > 0,
    
    // Helper function to check free shipping eligibility
    isEligibleForFreeShipping: () => {
      const subtotal = getTotal();
      return subtotal >= 5000;
    },
  };
};