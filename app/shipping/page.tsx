'use client';

import { useState, useMemo } from 'react';
import ShippingForm from '@/components/storefront/checkout/ShippingForm';
import OrderReview from '@/components/storefront/checkout/OrderReview';
import PaymentMethods from '@/components/storefront/checkout/PaymentMethods';
import CheckoutSteps from '@/components/storefront/checkout/CheckoutSteps';
import { useCart } from '@/lib/hooks/useCart';

export default function ShippingPage() {
  const { items, getTotal, clearCart } = useCart();
  const subtotal = getTotal();
  
  const [activeStep, setActiveStep] = useState<'shipping' | 'payment' | 'review'>('shipping');
  const [isProcessing, setIsProcessing] = useState(false);

  const [shippingInfo, setShippingInfo] = useState({
    fullName: '', email: '', phone: '', address: '', 
    city: '', province: 'WC', postalCode: '', deliveryMethod: 'standard' as const
  });
  
  const [paymentMethod, setPaymentMethod] = useState<'payfast' | 'credit-card' | 'eft' | 'mobicred'>('payfast');

  const summary = useMemo(() => {
    const shippingCosts = { standard: 150, express: 250, overnight: 350 };
    const shipping = shippingCosts[shippingInfo.deliveryMethod] || 150;
    const tax = subtotal * 0.15;
    return { subtotal, shipping, tax, total: subtotal + shipping + tax };
  }, [subtotal, shippingInfo.deliveryMethod]);

  // PAYFAST INTEGRATION LOGIC
  const handlePlaceOrder = async () => {
    setIsProcessing(true);

    // 1. Prepare PayFast Data
    const payfastData: Record<string, string> = {
      merchant_id: '10000100', // Replace with your Merchant ID
      merchant_key: '46f0cd694581a', // Replace with your Merchant Key
      return_url: `${window.location.origin}/checkout/success`,
      cancel_url: `${window.location.origin}/checkout/cancel`,
      notify_url: `${window.location.origin}/api/hooks/payfast`, // Your server-side webhook
      
      // Buyer Details
      name_first: shippingInfo.fullName.split(' ')[0],
      name_last: shippingInfo.fullName.split(' ').slice(1).join(' ') || 'Customer',
      email_address: shippingInfo.email,
      
      // Transaction Details
      m_payment_id: `ORDER_${Date.now()}`, // Unique Order ID
      amount: summary.total.toFixed(2),
      item_name: `Order from YourStore - ${items.length} items`,
    };

    try {
      // 2. Optional: Save order to your database here via fetch('/api/orders')
      
      // 3. Create a hidden form and submit to PayFast
      const form = document.createElement('form');
      form.method = 'POST';
      form.action = 'https://sandbox.payfast.co.za/eng/process'; // Sandbox URL

      Object.entries(payfastData).forEach(([key, value]) => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = value;
        form.appendChild(input);
      });

      document.body.appendChild(form);
      
      // 4. Clear cart before leaving (Optional, or do this on success page)
      // clearCart(); 

      form.submit();
    } catch (error) {
      console.error('Payment redirection failed:', error);
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      {/* ... (Keep your existing JSX Structure) ... */}
      <div className="container mx-auto px-4">
         <CheckoutSteps activeStep={activeStep} />
         <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
                {activeStep === 'shipping' && (
                    <ShippingForm initialData={shippingInfo} onSubmit={(data: any) => { setShippingInfo(data); setActiveStep('payment'); }} />
                )}
                {activeStep === 'payment' && (
                    <PaymentMethods selected={paymentMethod} onSelect={setPaymentMethod} onBack={() => setActiveStep('shipping')} onNext={() => setActiveStep('review')} />
                )}
                {activeStep === 'review' && (
                    <OrderReview 
                        items={items} 
                        shippingInfo={shippingInfo} 
                        paymentMethod={paymentMethod} 
                        summary={summary} 
                        isProcessing={isProcessing} 
                        onPlaceOrder={handlePlaceOrder} // Triggers PayFast
                        onBack={() => setActiveStep('payment')} 
                    />
                )}
            </div>
            {/* ... Order Summary Sidebar ... */}
         </div>
      </div>
    </div>
  );
}
