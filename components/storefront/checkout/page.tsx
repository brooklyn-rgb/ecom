'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import type { Route } from 'next';
import { ArrowLeft, Shield, Lock, Truck, CreditCard, ShoppingBag } from 'lucide-react';
import CheckoutSteps from '@/components/storefront/checkout/CheckoutSteps';
import ShippingForm from '@/components/storefront/checkout/ShippingForm';
import PaymentMethods from '@/components/storefront/checkout/PaymentMethods';
import OrderReview from '@/components/storefront/checkout/OrderReview';
import { useCart } from '@/lib/hooks/useCart';

interface ShippingInfo {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
  deliveryMethod: 'standard' | 'express' | 'overnight';
}

interface OrderSummary {
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}

export default function CheckoutPage() {
  const router = useRouter();

  // FIX: Access subtotal via getTotals() to resolve TypeScript error
  const { items, clearCart, getTotals } = useCart();
  const { subtotal } = getTotals(); 
  
  const [hasHydrated, setHasHydrated] = useState(false);
  const [activeStep, setActiveStep] = useState<'shipping' | 'payment' | 'review'>('shipping');
  const [isProcessing, setIsProcessing] = useState(false);

  const localItemCount = useMemo(() => 
    items.reduce((sum, item) => sum + item.quantity, 0), 
  [items]);

  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    fullName: '', email: '', phone: '', address: '', 
    city: '', province: 'WC', postalCode: '', deliveryMethod: 'standard',
  });

  const [paymentMethod, setPaymentMethod] = useState<'payfast' | 'credit-card' | 'eft' | 'mobicred'>('payfast');
  
  const [orderSummary, setOrderSummary] = useState<OrderSummary>({
    subtotal: 0, shipping: 150, tax: 0, total: 0,
  });

  useEffect(() => { setHasHydrated(true); }, []);

  // --- FIXED VAT & SHIPPING LOGIC (VAT Inclusive, Free Shipping > R1500) ---
  useEffect(() => {
    if (!hasHydrated) return;
    
    const FREE_SHIPPING_THRESHOLD = 1500;
    const shippingCosts = { standard: 150, express: 250, overnight: 350 };
    
    // 1. Get base shipping
    let currentShipping = shippingCosts[shippingInfo.deliveryMethod] || 150;

    // 2. APPLY FREE SHIPPING LOGIC: R1500+ and Standard
    if (subtotal >= FREE_SHIPPING_THRESHOLD && shippingInfo.deliveryMethod === 'standard') {
      currentShipping = 0;
    }

    // 3. VAT INCLUSIVE CALCULATION: Total is just Subtotal + Shipping
    const currentTotal = subtotal + currentShipping;

    // 4. VAT EXTRACTION: Calculate portion already in the total (15%)
    const currentTax = currentTotal - (currentTotal / 1.15);
    
    setOrderSummary({
      subtotal,
      shipping: currentShipping,
      tax: currentTax,
      total: currentTotal
    });
    
    localStorage.setItem('checkoutCartData', JSON.stringify({
      items, subtotal, shipping: currentShipping, tax: currentTax, total: currentTotal,
      timestamp: new Date().toISOString()
    }));
  }, [hasHydrated, subtotal, shippingInfo.deliveryMethod, items]);

  useEffect(() => {
    if (hasHydrated && items.length === 0) {
      const savedData = localStorage.getItem('checkoutCartData');
      if (!savedData) router.replace('/cart' as Route);
    }
  }, [hasHydrated, items.length, router]);

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    try {
      const orderResponse = await fetch('/api/orders/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items, shippingInfo, paymentMethod, orderSummary,
          deliveryMethod: shippingInfo.deliveryMethod
        })
      });

      const orderResult = await orderResponse.json();
      if (!orderResult.success) throw new Error(orderResult.error || 'Failed');

      if (paymentMethod === 'payfast') {
        const payfastData: Record<string, string> = {
          merchant_id: process.env.NEXT_PUBLIC_PAYFAST_MERCHANT_ID || '',
          merchant_key: process.env.NEXT_PUBLIC_PAYFAST_MERCHANT_KEY || '',
          return_url: `${window.location.origin}/checkout/success?orderId=${orderResult.data.orderId}`,
          cancel_url: `${window.location.origin}/checkout/cancel?orderId=${orderResult.data.orderId}`,
          notify_url: `${window.location.origin}/api/payfast/webhook`,
          amount: orderSummary.total.toFixed(2),
          item_name: `Order #${orderResult.data.orderNumber}`,
          email_address: shippingInfo.email,
          m_payment_id: orderResult.data.orderNumber,
          custom_str1: orderResult.data.orderId,
        };

        const sigResp = await fetch('/api/payfast/generate-signature', {
          method: 'POST',
          body: JSON.stringify(payfastData)
        });
        const { signature } = await sigResp.json();
        payfastData.signature = signature;

        const form = document.createElement('form');
        form.method = 'POST';
        form.action = process.env.NEXT_PUBLIC_PAYFAST_URL || 'sandbox.payfast.co.za';
        Object.entries(payfastData).forEach(([k, v]) => {
          const input = document.createElement('input');
          input.type = 'hidden'; input.name = k; input.value = v;
          form.appendChild(input);
        });
        document.body.appendChild(form);
        form.submit();
      } else {
        router.push(`/checkout/success?orderId=${orderResult.data.orderId}` as Route);
        clearCart();
      }
    } catch (error) {
      console.error(error);
    } finally { setIsProcessing(false); }
  };

  if (!hasHydrated) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <CheckoutSteps activeStep={activeStep} />
        
        <div className="grid lg:grid-cols-3 gap-8 mt-10">
          <div className="lg:col-span-2 space-y-6">
            {activeStep === 'shipping' && (
              <ShippingForm 
                initialData={shippingInfo} 
                subtotal={subtotal} // FIX: Now passing subtotal to solve TS error
                onSubmit={(data: any) => { 
                  setShippingInfo(data); 
                  setActiveStep('payment'); 
                }} 
              />
            )}

            {activeStep === 'payment' && (
              <PaymentMethods 
                selected={paymentMethod}
                onSelect={setPaymentMethod}
                onBack={() => setActiveStep('shipping')}
                onNext={() => setActiveStep('review')}
              />
            )}

            {activeStep === 'review' && (
              <OrderReview 
                items={items} 
                shippingInfo={shippingInfo} 
                paymentMethod={paymentMethod} 
                summary={orderSummary} 
                isProcessing={isProcessing} 
                onPlaceOrder={handlePlaceOrder} 
                onBack={() => setActiveStep('payment')} 
              />
            )}
          </div>

          {/* SIDEBAR SUMMARY */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-3xl border sticky top-24 shadow-xl">
              <h2 className="text-xl font-black mb-6">ORDER SUMMARY</h2>
              <div className="space-y-4">
                <div className="flex justify-between font-medium">
                  <span>Subtotal (VAT Incl.)</span>
                  <span>R {orderSummary.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-medium">
                  <span className="flex items-center gap-2"><Truck className="w-4 h-4" /> Shipping</span>
                  <span className={orderSummary.shipping === 0 ? 'text-green-600 font-bold' : ''}>
                    {orderSummary.shipping === 0 ? 'FREE' : `R ${orderSummary.shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="border-t border-dashed pt-4 flex justify-between items-end">
                  <span className="font-bold uppercase">Grand Total</span>
                  <span className="text-3xl font-black text-blue-600">R {orderSummary.total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[10px] font-black text-gray-400 uppercase bg-gray-50 p-2 rounded-lg">
                  <span>Included 15% VAT</span>
                  <span>R {orderSummary.tax.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
