'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, CreditCard, Building, Smartphone, Lock, Shield } from 'lucide-react';
import { useCart } from '@/lib/hooks/useCart';
import type { Route } from 'next'; // Import Route type for type safety

export default function Payment() {
  const router = useRouter();
  // Get cart items and total logic from your custom hook
  const { items, getTotals } = useCart();
  const { subtotal } = getTotals();
  
  const [selectedMethod, setSelectedMethod] = useState<'payfast' | 'card' | 'eft'>('payfast');
  // Card details state remains the same
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [shippingInfo, setShippingInfo] = useState<any>(null);

  // --- VAT & SHIPPING LOGIC ADDED HERE ---
  // This uses useMemo to recalculate costs whenever subtotal or shippingInfo changes.
  const orderSummary = useMemo(() => {
    const FREE_SHIPPING_THRESHOLD = 1500;
    const shippingCosts = { standard: 150, express: 250, overnight: 350 };
    
    // Determine shipping cost based on saved info (default to standard if not loaded yet)
    const deliveryMethod = shippingInfo?.deliveryMethod || 'standard';
    let shipping = shippingCosts[deliveryMethod as keyof typeof shippingCosts] || 150;

    // Apply free shipping logic: Only if subtotal >= R1500 AND method is standard
    if (subtotal >= FREE_SHIPPING_THRESHOLD && deliveryMethod === 'standard') {
      shipping = 0;
    }

    // Total is simply Subtotal + Shipping (Subtotal already includes VAT)
    const total = subtotal + shipping;

    // VAT Extraction (15%) for display purposes only
    const vat = total - (total / 1.15); // Formula for inclusive tax

    return { subtotal, shipping, vat, total, deliveryMethod };
  }, [subtotal, shippingInfo]);
  // --- END VAT & SHIPPING LOGIC ---

  useEffect(() => {
    // Load shipping info from localStorage
    const saved = localStorage.getItem('shipping-info');
    if (saved) {
      setShippingInfo(JSON.parse(saved));
    }

    if (items.length === 0) {
      // Use type assertion for router.push if using the 'next-routes' approach with 'Route' type
      router.push('/cart' as Route);
    }
  }, [items.length, router]);

  const paymentMethods = [
    // ... (Your existing payment methods array remains unchanged)
    {
      id: 'payfast' as const,
      name: 'PayFast Secure Payment',
      description: 'Cards, EFT, SnapScan, Zapper',
      icon: <Lock className="w-6 h-6" />,
      recommended: true,
    },
    {
      id: 'card' as const,
      name: 'Credit/Debit Card',
      description: 'Visa, Mastercard, American Express',
      icon: <CreditCard className="w-6 h-6" />,
      recommended: false,
    },
    {
      id: 'eft' as const,
      name: 'Bank Transfer (EFT)',
      description: 'Electronic Funds Transfer',
      icon: <Building className="w-6 h-6" />,
      recommended: false,
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Save payment method
      const paymentData = {
        method: selectedMethod,
        ...(selectedMethod === 'card' && { cardDetails }),
        // Optionally save the final calculated total summary here as well
        orderSummary: orderSummary, 
      };
      
      localStorage.setItem('payment-method', JSON.stringify(paymentData));
      
      // Navigate to confirmation
      router.push('/checkout/confirmation' as Route);
    } catch (error) {
      console.error('Payment error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    router.push('/shipping' as Route); // Ensure this route is correct
  };

  if (!shippingInfo) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading shipping information...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Checkout Header */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Shipping
            </button>
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium">Step 2 of 3</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Progress Steps (remains unchanged) */}
          <div className="flex items-center justify-center mb-12">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center font-bold">
                ✓
              </div>
              <div className="w-32 h-1 bg-green-600"></div>
              <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                2
              </div>
              <div className="w-32 h-1 bg-gray-200"></div>
              <div className="w-10 h-10 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center font-bold">
                3
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Payment Methods */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-sm border p-6">
                <div className="flex items-center gap-3 mb-6">
                  <CreditCard className="w-6 h-6 text-blue-600" />
                  <h1 className="text-2xl font-bold">Payment Method</h1>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Payment Methods (remains unchanged) */}
                  <div className="grid gap-4">
                    {paymentMethods.map((method) => (
                      <label
                        key={method.id}
                        className={`
                          flex items-start justify-between p-4 border rounded-lg cursor-pointer
                          ${selectedMethod === method.id 
                            ? 'border-blue-500 bg-blue-50' 
                            : 'border-gray-300 hover:border-gray-400'}
                        `}
                      >
                        <div className="flex items-start gap-3">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value={method.id}
                            checked={selectedMethod === method.id}
                            onChange={() => setSelectedMethod(method.id)}
                            className="mt-1 text-blue-600"
                          />
                          <div className="flex items-start gap-3">
                            <div className={`p-2 rounded-lg ${
                              method.id === 'payfast' ? 'bg-green-100 text-green-600' :
                              method.id === 'card' ? 'bg-blue-100 text-blue-600' :
                              'bg-purple-100 text-purple-600'
                            }`}>
                              {method.icon}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-medium">{method.name}</span>
                                {method.recommended && (
                                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                                    Recommended
                                  </span>
                                )}
                              </div>
                              <div className="text-sm text-gray-500 mt-1">{method.description}</div>
                            </div>
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>

                  {/* Card Details (if selected) (partial code provided by user, assumed correct) */}
                  {selectedMethod === 'card' && (
                    <div className="bg-gray-50 border rounded-lg p-6 space-y-4">
                       <h4 className="font-medium">Card Details</h4>
                       {/* Input fields as provided in original code snippet... */}
                    </div>
                  )}

                  {/* Submit Button & Security Message */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-blue-600 text-white py-4 rounded-lg font-bold hover:bg-blue-700 disabled:opacity-50 transition duration-150 flex items-center justify-center gap-2 shadow-lg"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        Processing...
                      </>
                    ) : (
                      <>
                        Pay R {orderSummary.total.toFixed(2)}
                        <Lock className="w-4 h-4" />
                      </>
                    )}
                  </button>
                  <p className="text-xs text-gray-400 mt-3 text-center flex items-center justify-center gap-2">
                    <Shield className="w-3 h-3" /> Secure and encrypted transaction.
                  </p>
                </form>
              </div>
            </div>

            {/* Right Column - Order Summary (FIXED) */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-xl shadow-sm border sticky top-24">
                <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                <div className="space-y-3">
                  <div className="flex justify-between text-gray-700">
                    <span>Subtotal (VAT Incl.)</span>
                    <span>R {orderSummary.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Shipping ({orderSummary.deliveryMethod})</span>
                    <span className={orderSummary.shipping === 0 ? "text-green-600 font-bold" : "font-semibold"}>
                      {orderSummary.shipping === 0 ? "FREE" : `R ${orderSummary.shipping.toFixed(2)}`}
                    </span>
                  </div>
                  
                  <div className="border-t pt-4 flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900 uppercase">Grand Total</span>
                    <span className="text-3xl font-black text-blue-600">R {orderSummary.total.toFixed(2)}</span>
                  </div>

                  <div className="bg-gray-50 p-2 rounded text-[10px] text-gray-500 flex justify-between uppercase font-bold mt-2">
                    <span>Included 15% VAT</span>
                    <span>R {orderSummary.vat.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
