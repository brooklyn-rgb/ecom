// app/checkout/cancel/page.tsx
'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { XCircle, ArrowLeft, ShoppingCart, AlertTriangle, RefreshCw } from 'lucide-react';
import type { Route } from 'next';
import { ShoppingBag } from 'lucide-react';

export default function CancelPage() {
  const searchParams = useSearchParams();
  
  const errorCode = searchParams.get('error_code');
  const errorMsg = searchParams.get('error_msg') || 'Payment was cancelled';
  const orderId = searchParams.get('m_payment_id') || '';

  const getErrorMessage = () => {
    if (errorCode) {
      switch (errorCode) {
        case 'USER_CANCELLED':
          return 'You cancelled the payment.';
        case 'INSUFFICIENT_FUNDS':
          return 'Insufficient funds in your account.';
        case 'CARD_DECLINED':
          return 'Your card was declined.';
        case 'PAYMENT_EXPIRED':
          return 'Payment session expired.';
        default:
          return errorMsg;
      }
    }
    return 'Payment was cancelled. You can try again or choose a different payment method.';
  };

  const getRetrySuggestion = () => {
    if (errorCode === 'INSUFFICIENT_FUNDS') {
      return 'Please ensure you have sufficient funds or use a different payment method.';
    }
    if (errorCode === 'CARD_DECLINED') {
      return 'Your card may have expired or been blocked. Please try a different card.';
    }
    return 'Please check your payment details and try again.';
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-white py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          {/* Cancel Header */}
          <div className="text-center mb-12">
            <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <XCircle className="w-12 h-12 text-red-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Payment Cancelled
            </h1>
            <p className="text-xl text-gray-600 mb-6">
              {getErrorMessage()}
            </p>
            {orderId && (
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-800 rounded-full">
                <AlertTriangle className="w-4 h-4" />
                <span className="font-mono">Order #{orderId}</span>
              </div>
            )}
          </div>

          {/* Error Details Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <div className="flex items-start gap-4 mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
              <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-red-800 mb-2">What happened?</h3>
                <p className="text-red-700">{getRetrySuggestion()}</p>
              </div>
            </div>

            {/* Common Solutions */}
            <div className="mb-8">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <RefreshCw className="w-5 h-5" />
                Try these solutions:
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 border border-gray-200 rounded-xl hover:border-blue-300 transition-colors">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                    <span className="text-blue-600 font-bold">1</span>
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Check Payment Details</h4>
                  <p className="text-sm text-gray-600">Verify your card details, expiry date, and CVV</p>
                </div>
                
                <div className="p-4 border border-gray-200 rounded-xl hover:border-blue-300 transition-colors">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mb-3">
                    <span className="text-green-600 font-bold">2</span>
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Try Different Method</h4>
                  <p className="text-sm text-gray-600">Use EFT, instant EFT, or another payment option</p>
                </div>
              </div>
            </div>

            {/* Security Note */}
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
              <p className="text-sm text-blue-800 text-center">
                🔒 Your payment information is secure. No charges were made to your account.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Link
              href="/cart"
              className="px-6 py-4 border-2 border-blue-600 text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-colors flex items-center justify-center gap-3"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Cart
            </Link>
            
            <Link
              href="/checkout/shipping"
              className="px-6 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
            >
              <RefreshCw className="w-5 h-5" />
              Retry Payment
            </Link>
            
                 <Link
  href={"/products" as Route} // 2. Cast the string as a Route
  className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-colors flex items-center justify-center gap-3 text-lg"
>
  <ShoppingBag className="w-5 h-5" />
  Continue Shopping
</Link>
          </div>

          {/* Alternative Payment Methods */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-bold mb-4">Other ways to pay:</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <button className="p-4 border rounded-xl hover:border-blue-400 transition-colors text-center">
                <div className="text-2xl mb-2">💳</div>
                <span className="text-sm font-medium">Credit Card</span>
              </button>
              <button className="p-4 border rounded-xl hover:border-blue-400 transition-colors text-center">
                <div className="text-2xl mb-2">🏦</div>
                <span className="text-sm font-medium">Bank EFT</span>
              </button>
              <button className="p-4 border rounded-xl hover:border-blue-400 transition-colors text-center">
                <div className="text-2xl mb-2">📱</div>
                <span className="text-sm font-medium">Mobicred</span>
              </button>
              <button className="p-4 border rounded-xl hover:border-blue-400 transition-colors text-center">
                <div className="text-2xl mb-2">⚡</div>
                <span className="text-sm font-medium">Ozow</span>
              </button>
            </div>
          </div>

          {/* Help Section */}
          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">Still having trouble?</p>
            <div className="flex flex-wrap justify-center gap-6">
              <a href="tel:+27800123456" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium">
                📞 Call 0800 123 456
              </a>
              <a href="mailto:payments@yourstore.com" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium">
                ✉️ Email Payments Team
              </a>
              <a href="/help/payments" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium">
                ❓ Payment Help
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}