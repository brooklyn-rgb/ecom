'use client';

import { useState, useMemo } from 'react';
import ShippingForm from '@/components/storefront/checkout/ShippingForm';
import OrderReview from '@/components/storefront/checkout/OrderReview';
import PaymentMethods from '@/components/storefront/checkout/PaymentMethods';
import CheckoutSteps from '@/components/storefront/checkout/CheckoutSteps';
import { useCart } from '@/lib/hooks/useCart';
import { generatePayfastPayload } from '@/app/actions/checkout';

type DeliveryMethod = 'standard' | 'express' | 'overnight';

export default function Shipping() {
  const { items, getTotal } = useCart();
  const subtotal = getTotal(); // Your product prices already include VAT
  
  const [activeStep, setActiveStep] = useState<'shipping' | 'payment' | 'review'>('shipping');
  const [isProcessing, setIsProcessing] = useState(false);

  const [shippingInfo, setShippingInfo] = useState({
    fullName: '', 
    email: '', 
    phone: '', 
    address: '', 
    city: '', 
    province: 'WC', 
    postalCode: '', 
    deliveryMethod: 'standard' as DeliveryMethod
  });
  
  const [paymentMethod, setPaymentMethod] = useState<'payfast' | 'credit-card' | 'eft' | 'mobicred'>('payfast');

  const summary = useMemo(() => {
    const shippingCosts = { 
      standard: 150, 
      express: 250, 
      overnight: 350 
    };
    
    // 1. Determine shipping cost
    let shipping = shippingCosts[shippingInfo.deliveryMethod] || 150;

    // 2. Logic: Apply free shipping if subtotal is R1500+ and method is standard
    if (subtotal >= 1500 && shippingInfo.deliveryMethod === 'standard') {
      shipping = 0;
    }

    // 3. VAT INCLUSIVE CALCULATION
    // Total is simply Subtotal + Shipping (since Subtotal already has VAT)
    const total = subtotal + shipping;

    // 4. VAT Extraction (15%) for display purposes only
    // Formula for inclusive tax: Total - (Total / 1.15)
    const tax = total - (total / 1.15);
    
    return { 
      subtotal, 
      shipping, 
      tax, 
      total 
    };
  }, [subtotal, shippingInfo.deliveryMethod]);

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    try {
      // Pass the corrected summary (VAT inclusive) to the secure server action
      const { actionUrl, payload } = await generatePayfastPayload(
          shippingInfo, 
          summary, 
          items
      );

      const form = document.createElement('form');
      form.method = 'POST';
      form.action = actionUrl; 

      Object.entries(payload).forEach(([key, value]) => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = value as string;
        form.appendChild(input);
      });

      document.body.appendChild(form);
      form.submit();
    } catch (error) {
      console.error('Checkout failed:', error);
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <CheckoutSteps activeStep={activeStep} />
        
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {activeStep === 'shipping' && (
              <ShippingForm 
                initialData={shippingInfo} 
                subtotal={subtotal} 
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
                summary={summary} // Properly passing the calculated summary
                isProcessing={isProcessing} 
                onPlaceOrder={handlePlaceOrder} 
                onBack={() => setActiveStep('payment')} 
              />
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 sticky top-24 shadow-xl shadow-gray-200/50">
              <h2 className="text-xl font-black mb-6 border-b pb-4">ORDER SUMMARY</h2>
              <div className="space-y-4 text-gray-600">
                <div className="flex justify-between">
                  <span className="font-medium">Items (VAT Incl.)</span>
                  <span>R {summary.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium capitalize">Shipping ({shippingInfo.deliveryMethod})</span>
                  <span className={summary.shipping === 0 ? "text-green-600 font-bold" : "font-bold text-gray-900"}>
                    {summary.shipping === 0 ? "FREE" : `R ${summary.shipping.toFixed(2)}`}
                  </span>
                </div>
                
                <div className="border-t border-dashed pt-4 flex justify-between items-end">
                  <span className="text-lg font-bold text-gray-900 uppercase">Grand Total</span>
                  <div className="text-right">
                    <p className="text-3xl font-black text-blue-600">R {summary.total.toFixed(2)}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">PayFast Secure</p>
                  </div>
                </div>

                <div className="bg-gray-50 p-3 rounded-xl flex justify-between text-xs font-bold text-gray-400 uppercase">
                  <span>Included 15% VAT</span>
                  <span>R {summary.tax.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
