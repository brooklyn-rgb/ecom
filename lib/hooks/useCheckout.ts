// lib/hooks/useCheckout.ts
'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useCartStore, CartItem } from '@/lib/store/cartStore';

export interface ShippingInfo {
  fullName: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  phone: string;
  country: string;
  province: string;
  saveInfo: boolean;
  deliveryMethod?: 'standard' | 'express' | 'next-day';
  deliveryNotes?: string;
}

export interface OrderSummary {
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  total: number;
}

export interface PaymentInfo {
  method: 'payfast' | 'credit_card' | 'eft' | 'cash_on_delivery';
  cardNumber?: string;
  expiry?: string;
  cvv?: string;
}

// Type helper for Next.js routes
type AppRoutes = 
  | '/'
  | '/cart'
  | '/checkout/shipping'
  | '/checkout/payment'
  | '/checkout/review'
  | '/checkout/confirmation'
  | string; // Fallback for dynamic routes

export const useCheckout = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { items, getTotal, clearCart } = useCartStore();
  
  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    fullName: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
    phone: '',
    country: 'South Africa',
    province: '',
    saveInfo: false,
    deliveryMethod: 'standard',
  });
  
  const [paymentInfo, setPaymentInfo] = useState<PaymentInfo>({
    method: 'payfast',
  });
  
  const [orderSummary, setOrderSummary] = useState<OrderSummary>({
    subtotal: 0,
    shipping: 0,
    tax: 0,
    discount: 0,
    total: 0,
  });
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState<'shipping' | 'payment' | 'review'>('shipping');
  
  // Calculate order summary
  useEffect(() => {
    const subtotal = getTotal();
    const shipping = calculateShipping(subtotal, shippingInfo.city, shippingInfo.deliveryMethod);
    const tax = calculateTax(subtotal, shippingInfo.province);
    const discount = calculateDiscount(subtotal);
    const total = subtotal + shipping + tax - discount;
    
    setOrderSummary({
      subtotal,
      shipping,
      tax,
      discount,
      total,
    });
  }, [items, shippingInfo.city, shippingInfo.province, shippingInfo.deliveryMethod, getTotal]);
  
  const calculateShipping = useCallback((subtotal: number, city: string, deliveryMethod?: string): number => {
    // Free shipping for orders over R1000 (standard delivery only)
    if (subtotal >= 1000 && deliveryMethod === 'standard') {
      return 0;
    }
    
    // Base shipping rates
    let baseRate = 120; // Default
    
    // Different shipping rates based on city
    const majorCities = ['Cape Town', 'Johannesburg', 'Durban', 'Pretoria'];
    if (majorCities.includes(city)) {
      baseRate = 75;
    }
    
    // Apply delivery method multiplier
    switch (deliveryMethod) {
      case 'express':
        return baseRate * 1.5;
      case 'next-day':
        return baseRate * 2;
      default: // standard
        return baseRate;
    }
  }, []);
  
  const calculateTax = useCallback((subtotal: number, province?: string): number => {
    // VAT calculation (15% in South Africa)
    return subtotal * 0.15;
  }, []);
  
  const calculateDiscount = useCallback((subtotal: number): number => {
    // Example discount logic
    if (subtotal > 5000) {
      return subtotal * 0.1; // 10% discount for orders over R5000
    }
    return 0;
  }, []);
  
  const validateShippingInfo = useCallback((): boolean => {
    const requiredFields: (keyof ShippingInfo)[] = [
      'fullName', 'email', 'address', 'city', 'postalCode', 'phone'
    ];
    
    for (const field of requiredFields) {
      const value = shippingInfo[field];
      if (typeof value === 'string' && !value.trim()) {
        return false;
      }
    }
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(shippingInfo.email)) {
      return false;
    }
    
    return true;
  }, [shippingInfo]);
  
  // Safe router push function
  const safePush = useCallback((url: AppRoutes) => {
    router.push(url as any);
  }, [router]);
  
  const goToPayment = useCallback(() => {
    if (!validateShippingInfo()) {
      throw new Error('Please fill in all required shipping information correctly.');
    }
    
    // Save shipping info to localStorage for persistence
    if (shippingInfo.saveInfo) {
      localStorage.setItem('shippingInfo', JSON.stringify(shippingInfo));
    }
    
    setCurrentStep('payment');
    safePush('/checkout/payment');
  }, [validateShippingInfo, shippingInfo, safePush]);
  
  const goToReview = useCallback(() => {
    setCurrentStep('review');
    safePush('/checkout/review');
  }, [safePush]);
  
  const goBackToShipping = useCallback(() => {
    setCurrentStep('shipping');
    safePush('/checkout/shipping');
  }, [safePush]);
  
  const goBackToCart = useCallback(() => {
    safePush('/cart');
  }, [safePush]);
  
  const handlePayfastCheckout = async () => {
    if (items.length === 0) {
      throw new Error('Your cart is empty');
    }
    
    setIsProcessing(true);
    
    try {
      // 1. Create order in database
      const orderResponse = await fetch('/api/checkout/create-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items,
          shippingInfo,
          paymentInfo,
          orderSummary,
        }),
      });
      
      if (!orderResponse.ok) {
        throw new Error('Failed to create order');
      }
      
      const { orderId } = await orderResponse.json();
      
      // 2. Generate Payfast signature and get payment URL
      const paymentResponse = await fetch('/api/payfast/generate-payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          orderId,
          amount: orderSummary.total,
          customer: {
            name: shippingInfo.fullName,
            email: shippingInfo.email,
            phone: shippingInfo.phone,
          },
        }),
      });
      
      if (!paymentResponse.ok) {
        throw new Error('Failed to generate payment');
      }
      
      const { paymentUrl } = await paymentResponse.json();
      
      // 3. Redirect to Payfast
      window.location.href = paymentUrl;
      
    } catch (error) {
      console.error('Checkout error:', error);
      setIsProcessing(false);
      throw error;
    }
  };
  
  const handleTestPayment = async () => {
    // For testing without actual payment gateway
    setIsProcessing(true);
    
    try {
      // Create test order
      const response = await fetch('/api/checkout/test-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items,
          shippingInfo,
          orderSummary,
        }),
      });
      
      if (!response.ok) throw new Error('Test order failed');
      
      const { orderId } = await response.json();
      
      // Clear cart
      clearCart();
      
      // Redirect to confirmation
      safePush(`/checkout/confirmation?orderId=${orderId}`);
      
    } catch (error) {
      console.error('Test payment error:', error);
      setIsProcessing(false);
      throw error;
    }
  };
  
  // Load saved shipping info
  useEffect(() => {
    const savedInfo = localStorage.getItem('shippingInfo');
    if (savedInfo) {
      try {
        const parsedInfo = JSON.parse(savedInfo);
        setShippingInfo(prev => ({
          ...prev,
          ...parsedInfo,
          saveInfo: true, // Auto-check if info was saved
        }));
      } catch (error) {
        console.error('Failed to load saved shipping info:', error);
      }
    }
  }, []);
  
  // Update current step based on pathname
  useEffect(() => {
    if (pathname.includes('/checkout/shipping')) {
      setCurrentStep('shipping');
    } else if (pathname.includes('/checkout/payment')) {
      setCurrentStep('payment');
    } else if (pathname.includes('/checkout/review')) {
      setCurrentStep('review');
    }
  }, [pathname]);
  
  return {
    // State
    shippingInfo,
    paymentInfo,
    orderSummary,
    isProcessing,
    currentStep,
    items,
    
    // Setters
    setShippingInfo: useCallback((info: ShippingInfo | ((prev: ShippingInfo) => ShippingInfo)) => {
      if (typeof info === 'function') {
        setShippingInfo(info);
      } else {
        setShippingInfo(info);
      }
    }, []),
    setPaymentInfo: useCallback((info: PaymentInfo | ((prev: PaymentInfo) => PaymentInfo)) => {
      if (typeof info === 'function') {
        setPaymentInfo(info);
      } else {
        setPaymentInfo(info);
      }
    }, []),
    
    // Actions
    goToPayment,
    goToReview,
    goBackToShipping,
    goBackToCart,
    handlePayfastCheckout,
    handleTestPayment,
    validateShippingInfo,
    
    // Computed
    hasItems: items.length > 0,
  };
};