// app/checkout/success/page.tsx
'use client';

import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle, ShoppingBag, Home, Package, Mail, Clock } from 'lucide-react';
import { useCart } from '@/lib/hooks/useCart';
import type { Route } from 'next';

export default function SuccessPage() {
  const searchParams = useSearchParams();
  const { clearCart } = useCart();

  const orderId = searchParams.get('pf_payment_id') || searchParams.get('m_payment_id') || `ORD-${Date.now()}`;
  const amount = searchParams.get('amount') || '0.00';
  const paymentStatus = searchParams.get('payment_status') || 'COMPLETE';

  useEffect(() => {
    // Clear cart when success page loads
    clearCart();
    
    // Optional: Send order confirmation email or analytics
    const trackOrder = async () => {
      try {
        await fetch('/api/orders/confirm', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            orderId,
            amount,
            status: paymentStatus,
            timestamp: new Date().toISOString(),
          }),
        });
      } catch (error) {
        console.error('Failed to track order:', error);
      }
    };
    
    trackOrder();
  }, [clearCart, orderId, amount, paymentStatus]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Success Header */}
          <div className="text-center mb-12">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Payment Successful! 🎉
            </h1>
            <p className="text-xl text-gray-600 mb-2">
              Thank you for your order
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-800 rounded-full">
              <CheckCircle className="w-4 h-4" />
              <span className="font-medium">Order #{orderId}</span>
            </div>
          </div>

          {/* Order Details Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-4 border rounded-xl">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Package className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">Order Status</h3>
                <p className="text-green-600 font-medium">Processing</p>
              </div>
              
              <div className="text-center p-4 border rounded-xl">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Mail className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">Confirmation</h3>
                <p className="text-gray-600">Email sent</p>
              </div>
              
              <div className="text-center p-4 border rounded-xl">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Clock className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">Delivery</h3>
                <p className="text-gray-600">3-5 business days</p>
              </div>
            </div>

            {/* Payment Details */}
            <div className="border-t pt-6">
              <h3 className="text-lg font-bold mb-4">Payment Details</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Order Amount</span>
                  <span className="font-bold">R {parseFloat(amount).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment Method</span>
                  <span className="font-medium">PayFast</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment Status</span>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                    {paymentStatus}
                  </span>
                </div>
              </div>
            </div>

            {/* What's Next */}
            <div className="border-t pt-6 mt-6">
              <h3 className="text-lg font-bold mb-4">What happens next?</h3>
              <ol className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-blue-100 text-blue-800 rounded-full flex items-center justify-center flex-shrink-0">1</span>
                  <div>
                    <p className="font-medium">Order Processing</p>
                    <p className="text-sm text-gray-600">We're preparing your items for shipment</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-green-100 text-green-800 rounded-full flex items-center justify-center flex-shrink-0">2</span>
                  <div>
                    <p className="font-medium">Shipping Updates</p>
                    <p className="text-sm text-gray-600">You'll receive tracking information via email</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-purple-100 text-purple-800 rounded-full flex items-center justify-center flex-shrink-0">3</span>
                  <div>
                    <p className="font-medium">Delivery</p>
                    <p className="text-sm text-gray-600">Your order will arrive in 3-5 business days</p>
                  </div>
                </li>
              </ol>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-3 text-lg shadow-lg hover:shadow-xl"
            >
              <Home className="w-5 h-5" />
              Back to Home
            </Link>
            
            <Link
  href={"/products" as Route} // 2. Cast the string as a Route
  className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-colors flex items-center justify-center gap-3 text-lg"
>
  <ShoppingBag className="w-5 h-5" />
  Continue Shopping
</Link>
          </div>

          {/* Help Section */}
          <div className="mt-12 text-center text-gray-600">
            <p className="mb-2">Need help with your order?</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="mailto:support@yourstore.com" className="text-blue-600 hover:text-blue-800 font-medium">
                Contact Support
              </a>
              <span className="text-gray-400">•</span>
              <a href="/track-order" className="text-blue-600 hover:text-blue-800 font-medium">
                Track Your Order
              </a>
              <span className="text-gray-400">•</span>
              <a href="/faq" className="text-blue-600 hover:text-blue-800 font-medium">
                FAQ
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}