// app/(checkout)/confirmation/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  CheckCircle, 
  ShoppingBag, 
  Package, 
  Truck, 
  Mail, 
  Home, 
  Clock, 
  Download,
  Share2,
  Printer
} from 'lucide-react';
import { useCart } from '@/lib/hooks/useCart';
import Link from 'next/link';

interface OrderDetails {
  orderId: string;
  orderNumber: string;
  items: any[];
  shipping: any;
  payment: any;
  summary: any;
  estimatedDelivery: string;
}

export default function Confirmation() {
  const router = useRouter();
  const { clearCart } = useCart();
  const [orderDetails, setOrderDetails] = useState<OrderDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [countdown, setCountdown] = useState(10);

  useEffect(() => {
    // Clear cart on successful order
    clearCart();

    // Load order details from localStorage or API
    const loadOrderDetails = () => {
      const shippingInfo = JSON.parse(localStorage.getItem('shipping-info') || '{}');
      const paymentInfo = JSON.parse(localStorage.getItem('payment-method') || '{}');
      
      // Generate order ID
      const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
      
      setOrderDetails({
        orderId,
        orderNumber: `QS${Date.now().toString().slice(-8)}`,
        items: JSON.parse(localStorage.getItem('cart-items') || '[]'),
        shipping: shippingInfo,
        payment: paymentInfo,
        summary: {
          subtotal: 1899.99,
          shipping: 150,
          total: 2049.99,
        },
        estimatedDelivery: '3-5 business days',
      });
      
      setLoading(false);
      
      // Clear localStorage
      localStorage.removeItem('shipping-info');
      localStorage.removeItem('payment-method');
      localStorage.removeItem('cart-items');
    };

    loadOrderDetails();

    // Countdown redirect
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          router.push('/');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [clearCart, router]);

  const handlePrint = () => {
    window.print();
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'QuickShop Order Confirmation',
          text: `I just placed an order on QuickShop! Order #${orderDetails?.orderNumber}`,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Sharing cancelled');
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Processing your order...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Success Header */}
          <div className="text-center mb-12">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h1 className="text-4xl font-bold mb-3">Order Confirmed!</h1>
            <p className="text-xl text-gray-600 mb-2">
              Thank you for your purchase, {orderDetails?.shipping.fullName}!
            </p>
            <p className="text-gray-500">
              Order #{orderDetails?.orderNumber} • {new Date().toLocaleDateString('en-ZA', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          </div>

          {/* Order Details Card */}
          <div className="bg-white rounded-xl shadow-sm border p-8 mb-8">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Order Summary */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <ShoppingBag className="w-5 h-5 text-blue-600" />
                  <h2 className="text-xl font-bold">Order Summary</h2>
                </div>
                
                <div className="space-y-3">
                  {orderDetails?.items.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center">
                        <Package className="w-6 h-6 text-gray-400" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium">{item.name}</h4>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Qty: {item.quantity}</span>
                          <span className="font-medium">R {(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Order Total */}
                <div className="mt-6 pt-6 border-t">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>R {orderDetails?.summary.subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Shipping</span>
                      <span>R {orderDetails?.summary.shipping.toFixed(2)}</span>
                    </div>
                    <div className="pt-4 border-t">
                      <div className="flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span className="text-blue-600">R {orderDetails?.summary.total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Shipping & Payment */}
              <div className="space-y-8">
                {/* Shipping Info */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Truck className="w-5 h-5 text-blue-600" />
                    <h2 className="text-xl font-bold">Shipping Details</h2>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-start gap-2">
                      <Home className="w-4 h-4 text-gray-400 mt-1" />
                      <div>
                        <p className="font-medium">{orderDetails?.shipping.fullName}</p>
                        <p className="text-gray-600">{orderDetails?.shipping.address}</p>
                        <p className="text-gray-600">
                          {orderDetails?.shipping.city}, {orderDetails?.shipping.province} {orderDetails?.shipping.postalCode}
                        </p>
                        <p className="text-gray-600">{orderDetails?.shipping.phone}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 mt-4">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="font-medium">Estimated Delivery:</span>
                      <span className="text-blue-600">{orderDetails?.estimatedDelivery}</span>
                    </div>
                  </div>
                </div>

                {/* Payment Info */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Mail className="w-5 h-5 text-blue-600" />
                    <h2 className="text-xl font-bold">Payment & Contact</h2>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <p className="font-medium">Payment Method</p>
                      <p className="text-gray-600 capitalize">
                        {orderDetails?.payment.method === 'payfast' ? 'PayFast Secure Payment' : 
                         orderDetails?.payment.method === 'card' ? 'Credit/Debit Card' : 'Bank Transfer'}
                      </p>
                    </div>
                    
                    <div>
                      <p className="font-medium">Contact Email</p>
                      <p className="text-gray-600">{orderDetails?.shipping.email}</p>
                    </div>
                    
                    <div>
                      <p className="font-medium">Order Status</p>
                      <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                        Processing
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-8 mb-8">
            <h2 className="text-xl font-bold mb-6">What happens next?</h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-blue-600 font-bold text-xl">1</span>
                </div>
                <h3 className="font-bold mb-2">Order Processing</h3>
                <p className="text-gray-600 text-sm">
                  We're preparing your items for shipment. You'll receive an email confirmation shortly.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-blue-600 font-bold text-xl">2</span>
                </div>
                <h3 className="font-bold mb-2">Shipping</h3>
                <p className="text-gray-600 text-sm">
                  Your order will be shipped within 24 hours. Tracking information will be sent to your email.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-blue-600 font-bold text-xl">3</span>
                </div>
                <h3 className="font-bold mb-2">Delivery</h3>
                <p className="text-gray-600 text-sm">
                  Estimated delivery in {orderDetails?.estimatedDelivery}. Someone must be available to receive the package.
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button
              onClick={handlePrint}
              className="flex items-center justify-center gap-2 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <Printer className="w-5 h-5" />
              Print Receipt
            </button>
            
            <button
              onClick={handleShare}
              className="flex items-center justify-center gap-2 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <Share2 className="w-5 h-5" />
              Share Order
            </button>
            
            <Link
              href="/orders"
              className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Download className="w-5 h-5" />
              View Order History
            </Link>
          </div>

          {/* Continue Shopping */}
          <div className="text-center">
            <p className="text-gray-600 mb-4">
              Redirecting to homepage in <span className="font-bold">{countdown}</span> seconds
            </p>
            <Link
              href="/"
              className="inline-block px-8 py-3 bg-gray-900 text-white rounded-lg hover:bg-black font-medium"
            >
              Continue Shopping →
            </Link>
          </div>

          {/* Support Info */}
          <div className="mt-12 pt-8 border-t text-center">
            <p className="text-gray-600 mb-2">Need help with your order?</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:0861123456" className="text-blue-600 hover:text-blue-800">
                📞 010 023 4386
              </a>
              <a href="mailto:support@quickshop.co.za" className="text-blue-600 hover:text-blue-800">
                ✉️ support@macshap.com
              </a>
              <Link href="/help" className="text-blue-600 hover:text-blue-800">
                ❓ Help Center
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          .no-print {
            display: none !important;
          }
          
          body {
            background: white !important;
            color: black !important;
          }
          
          .container {
            max-width: 100% !important;
            padding: 0 !important;
          }
        }
      `}</style>
    </div>
  );
}