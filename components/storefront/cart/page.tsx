'use client';

import { useState, useEffect } from 'react';
import { useCart } from '@/lib/hooks/useCart';
import { Button } from '@/components/shared/ui/Button';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, Truck, Shield, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { Route } from 'next';

export default function Cart() {
  const [isMounted, setIsMounted] = useState(false);
  const router = useRouter();
  
  // Destructure with 2025 store methods
  const { items, clearCart, getTotals, updateQuantity, removeItem } = useCart();
  const { itemCount, subtotal, tax, discount } = getTotals();

  // SETTING: Sync with your R1,500 Free Shipping Logic
  const FREE_SHIPPING_THRESHOLD = 1500;
  const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingCost = isFreeShipping ? 0 : 150;
  const total = subtotal + shippingCost + tax - discount;

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Prevent hydration mismatch in Next.js 15
  if (!isMounted) return null;

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <div className="bg-gray-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShoppingBag className="w-12 h-12 text-gray-300" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h1>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">
          Looks like you haven't added anything to your cart yet. Explore our latest products and find something you love!
        </p>
        <Link href={"/products" as Route}>
          <Button variant="primary" size="lg" className="px-8">
            <ArrowLeft className="w-4 h-4 mr-2" /> 
            Continue Shopping
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight">
          SHOPPING CART <span className="text-blue-600">({itemCount})</span>
        </h1>
        <Button onClick={clearCart} variant="outline" size="sm" className="text-red-500 border-red-100 hover:bg-red-50">
          <Trash2 className="w-4 h-4 mr-2" /> Clear All Items
        </Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left: Items List */}
        <div className="lg:col-span-2">
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl border border-gray-100 p-5 flex flex-col sm:flex-row items-center gap-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-32 h-32 bg-gray-50 rounded-xl overflow-hidden flex-shrink-0 border border-gray-100">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-lg font-bold text-gray-900 leading-tight">{item.name}</h3>
                  <div className="flex flex-wrap justify-center sm:justify-start gap-3 mt-2">
                    {item.sku && <span className="text-[10px] bg-gray-100 px-2 py-0.5 rounded uppercase font-bold text-gray-500">SKU: {item.sku}</span>}
                    {item.category && <span className="text-[10px] bg-blue-50 px-2 py-0.5 rounded uppercase font-bold text-blue-500">{item.category}</span>}
                  </div>
                  <div className="text-xl font-black text-gray-900 mt-4">R {item.price.toFixed(2)}</div>
                </div>
                
                <div className="flex flex-col items-center gap-4">
                  <div className="flex items-center gap-3 bg-gray-50 p-1 rounded-full border">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-10 h-10 flex items-center justify-center rounded-full bg-white border shadow-sm hover:text-blue-600 disabled:opacity-30"
                      disabled={item.quantity <= 1}
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center font-black text-gray-800">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-10 h-10 flex items-center justify-center rounded-full bg-white border shadow-sm hover:text-blue-600"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <button 
                    onClick={() => removeItem(item.id)} 
                    className="text-gray-400 hover:text-red-500 text-sm font-medium transition-colors flex items-center gap-1"
                  >
                    <Trash2 className="w-4 h-4" /> Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-10">
            <Link href={"/products" as Route}>
              <button className="flex items-center text-gray-500 hover:text-blue-600 font-bold transition-colors">
                <ArrowLeft className="w-5 h-5 mr-2" /> BACK TO PRODUCTS
              </button>
            </Link>
          </div>
        </div>
        
        {/* Right: Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-3xl border border-gray-100 p-8 sticky top-8 shadow-xl shadow-gray-100/50">
            <h2 className="text-2xl font-black text-gray-900 mb-8 border-b pb-4">SUMMARY</h2>
            
            <div className="space-y-5">
              <div className="flex justify-between text-gray-600 font-medium">
                <span>Items Subtotal</span>
                <span>R {subtotal.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between text-gray-600 font-medium">
                <span className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-blue-500" />
                  Estimated Shipping
                </span>
                <span className={isFreeShipping ? 'text-green-600 font-black' : ''}>
                  {isFreeShipping ? 'FREE' : `R ${shippingCost.toFixed(2)}`}
                </span>
              </div>
              
              <div className="flex justify-between text-gray-600 font-medium">
                <span>VAT (15%)</span>
                <span>R {tax.toFixed(2)}</span>
              </div>
              
              {discount > 0 && (
                <div className="flex justify-between text-green-600 font-bold">
                  <span>Discount</span>
                  <span>-R {discount.toFixed(2)}</span>
                </div>
              )}
              
              <div className="border-t border-dashed pt-5 flex justify-between items-end">
                <span className="text-lg font-bold text-gray-900">GRAND TOTAL</span>
                <div className="text-right">
                    <p className="text-3xl font-black text-blue-600">R {total.toFixed(2)}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">ZAR Currecy</p>
                </div>
              </div>
            </div>
            
            {/* Free Shipping Progress Indicator */}
            {!isFreeShipping && (
              <div className="mt-8 p-5 bg-blue-50 rounded-2xl border border-blue-100">
                <div className="flex justify-between text-xs font-black text-blue-900 mb-3 uppercase tracking-wider">
                  <span>Free shipping at R{FREE_SHIPPING_THRESHOLD}</span>
                  <span>R {(FREE_SHIPPING_THRESHOLD - subtotal).toFixed(2)} to go</span>
                </div>
                <div className="w-full bg-white/50 rounded-full h-3 p-0.5 border border-blue-200">
                  <div 
                    className="bg-blue-600 h-full rounded-full transition-all duration-700" 
                    style={{ width: `${Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
            )}

            <Button
              onClick={() => router.push('/checkout' as Route)}
              variant="primary"
              size="lg"
              className="w-full h-16 mt-8 text-lg font-black shadow-lg shadow-blue-200"
            >
              PROCEED TO CHECKOUT <ArrowRight className="ml-2 w-6 h-6" />
            </Button>

            <div className="mt-10 pt-6 border-t border-gray-50">
              <div className="flex items-center justify-center gap-3 mb-6 opacity-60 grayscale hover:grayscale-0 transition-all">
                <Shield className="w-5 h-5 text-green-600" />
                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">PayFast Secured</span>
              </div>
              <div className="grid grid-cols-2 gap-y-3 text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                <p className="flex items-center gap-2">✅ SSL ENCRYPTED</p>
                <p className="flex items-center gap-2">✅ 30-DAY RETURNS</p>
                <p className="flex items-center gap-2">✅ 24/7 SUPPORT</p>
                <p className="flex items-center gap-2">✅ SA OWNED</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
