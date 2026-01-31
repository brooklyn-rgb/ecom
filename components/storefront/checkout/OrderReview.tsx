'use client';

import { Package, MapPin, CreditCard, ShieldCheck } from 'lucide-react';

// Use a local interface to fix the "not exported" error from useCart
interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

export type PaymentMethodType = 'payfast' | 'credit-card' | 'eft' | 'mobicred';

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

interface OrderReviewProps {
  items: CartItem[];
  shippingInfo: ShippingInfo;
  paymentMethod: PaymentMethodType;
  summary: OrderSummary;
  onPlaceOrder: () => void;
  onBack: () => void;
  isProcessing: boolean;
}

export default function OrderReview({
  items,
  shippingInfo,
  paymentMethod,
  summary,
  onPlaceOrder,
  onBack,
  isProcessing,
}: OrderReviewProps) {
  
  const formatDeliveryMethod = (method: string) => {
    switch (method) {
      case 'standard': return 'Standard Delivery (3-5 business days)';
      case 'express': return 'Express Delivery (1-2 business days)';
      case 'overnight': return 'Overnight Delivery (Next business day)';
      default: return method;
    }
  };

  const formatPaymentMethod = (method: PaymentMethodType) => {
    switch (method) {
      case 'payfast': return 'PayFast Secure Payment';
      case 'credit-card': return 'Credit/Debit Card';
      case 'eft': return 'Bank Transfer (EFT)';
      case 'mobicred': return 'Mobicred - Buy Now, Pay Monthly';
      default: return method;
    }
  };

  return (
    <div className="space-y-6">
      {/* Order Items */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900">Review Items</h3>
          <span className="text-xs font-bold bg-blue-100 text-blue-700 px-2 py-1 rounded-full uppercase">
            {items.length} {items.length === 1 ? 'Item' : 'Items'}
          </span>
        </div>
        
        <div className="border rounded-2xl overflow-hidden bg-white shadow-sm">
          {items.map((item, index) => (
            <div 
              key={item.id} 
              className={`flex items-center gap-4 p-4 ${index < items.length - 1 ? 'border-b border-gray-50' : ''}`}
            >
              <div className="w-14 h-14 bg-gray-50 rounded-xl overflow-hidden flex-shrink-0 border border-gray-100">
                {item.image ? (
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                ) : (
                  <Package className="w-6 h-6 text-gray-300 mx-auto mt-4" />
                )}
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-900 text-sm line-clamp-1">{item.name}</h4>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-gray-500 font-medium">Qty: {item.quantity}</span>
                  <span className="font-black text-gray-900 text-sm">R {(item.price * item.quantity).toFixed(2)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Shipping Information */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-600" />
              <h3 className="font-bold text-sm uppercase tracking-wider text-gray-700">Delivery</h3>
            </div>
            <button onClick={onBack} className="text-blue-600 hover:text-blue-800 text-xs font-black uppercase">Edit</button>
          </div>
          <div className="text-sm space-y-1">
            <p className="font-black text-gray-900 uppercase">{shippingInfo.fullName}</p>
            <p className="text-gray-500">{shippingInfo.address}</p>
            <p className="text-gray-500">{shippingInfo.city}, {shippingInfo.postalCode}</p>
            <p className="text-blue-600 pt-2 font-bold text-xs">{formatDeliveryMethod(shippingInfo.deliveryMethod)}</p>
          </div>
        </div>

        {/* Payment Information */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-blue-600" />
              <h3 className="font-bold text-sm uppercase tracking-wider text-gray-700">Payment</h3>
            </div>
          </div>
          <p className="text-sm font-black text-gray-900 uppercase">{formatPaymentMethod(paymentMethod)}</p>
          <p className="text-xs text-gray-500 mt-1">Encrypted Secure Transaction</p>
        </div>
      </div>

      {/* Summary - VAT INCLUSIVE VERSION */}
      <div className="bg-gray-900 text-white rounded-3xl p-8 shadow-xl shadow-gray-200">
        <div className="space-y-4">
          <div className="flex justify-between text-gray-400 font-medium">
            <span>Subtotal (VAT Incl.)</span>
            <span>R {summary.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-400 font-medium">
            <span>Shipping</span>
            <span className={summary.shipping === 0 ? "text-green-400 font-bold" : ""}>
              {summary.shipping === 0 ? "FREE" : `R ${summary.shipping.toFixed(2)}`}
            </span>
          </div>
          
          <div className="border-t border-gray-800 pt-5 flex justify-between items-end">
            <span className="text-lg font-bold">TOTAL TO PAY</span>
            <div className="text-right">
                <span className="text-4xl font-black text-blue-400">R {summary.total.toFixed(2)}</span>
                <p className="text-[10px] text-gray-500 font-bold tracking-widest mt-1 uppercase">Instant PayFast Checkout</p>
            </div>
          </div>

          {/* VAT Extraction Box */}
          <div className="flex justify-between items-center text-[10px] font-black text-gray-500 uppercase tracking-widest bg-white/5 p-3 rounded-xl border border-white/5">
            <span>Included VAT (15%)</span>
            <span>R {summary.tax.toFixed(2)}</span>
          </div>
        </div>

        <button
          onClick={onPlaceOrder}
          disabled={isProcessing}
          className="w-full mt-8 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-800 text-white py-5 rounded-2xl font-black text-lg transition-all transform active:scale-95 shadow-lg shadow-blue-900/20 flex items-center justify-center gap-3"
        >
          {isProcessing ? (
            'Redirecting to PayFast...'
          ) : (
            <>
              <ShieldCheck className="w-6 h-6" />
              COMPLETE PAYMENT
            </>
          )}
        </button>
        
        <p className="text-center text-[10px] text-gray-500 mt-4 uppercase font-bold tracking-tighter">
          By clicking, you agree to our Terms of Service
        </p>
      </div>
    </div>
  );
}
