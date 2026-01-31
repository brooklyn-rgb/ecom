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
  
  const { items, clearCart, getTotals, updateQuantity, removeItem } = useCart();
  const { itemCount, subtotal, discount } = getTotals();

  // VAT INCLUSIVE SETTINGS
  const FREE_SHIPPING_THRESHOLD = 1500;
  const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingCost = isFreeShipping ? 0 : 150;
  const total = subtotal + shippingCost - discount;
  const vatAmount = total - (total / 1.15);

  // 1. Ensure the component is fully mounted before allowing interaction
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // 2. FIXED NAVIGATION HANDLER
  const handleProceed = () => {
    console.log("Attempting to navigate to checkout...");
    // Ensure this string matches your folder: app/checkout/page.tsx
    router.push('/shipping' as Route);
  };

  if (!isMounted) return null;

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <ShoppingBag className="w-16 h-16 mx-auto text-gray-300 mb-6" />
        <h1 className="text-2xl font-bold mb-8">Your cart is empty</h1>
        <Link href={"/products" as Route}>
          <Button variant="outline" size="lg">
            <ArrowLeft className="mr-2 h-4 w-4" /> Start Shopping
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-black mb-10 uppercase tracking-tight">
        Shopping Cart ({itemCount})
      </h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Side: Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl border p-5 flex items-center gap-6 shadow-sm">
              <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-lg border" />
              <div className="flex-1">
                <h3 className="font-bold text-gray-900">{item.name}</h3>
                <p className="text-xl font-black mt-2">R {item.price.toFixed(2)}</p>
              </div>
              <div className="flex items-center gap-3 bg-gray-100 rounded-full p-1">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-8 h-8 bg-white rounded-full shadow-sm" disabled={item.quantity <= 1}>-</button>
                <span className="font-bold px-2">{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 bg-white rounded-full shadow-sm">+</button>
              </div>
              <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500 transition-colors"><Trash2 className="w-5 h-5" /></button>
            </div>
          ))}
          <Button onClick={clearCart} variant="outline" className="mt-4 text-red-500 border-red-100"><Trash2 className="mr-2 h-4 w-4" /> Clear Cart</Button>
        </div>
        
        {/* Right Side: Summary Card */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-3xl border p-8 sticky top-8 shadow-xl shadow-gray-100">
            <h2 className="text-xl font-black mb-6">SUMMARY</h2>
            <div className="space-y-4">
              <div className="flex justify-between font-medium">
                <span>Subtotal (VAT Incl.)</span>
                <span>R {subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-medium">
                <span className="flex items-center gap-2"><Truck className="w-4 h-4" /> Shipping</span>
                <span className={isFreeShipping ? 'text-green-600 font-bold' : ''}>
                    {isFreeShipping ? 'FREE' : `R ${shippingCost.toFixed(2)}`}
                </span>
              </div>
              
              <div className="border-t border-dashed pt-4 flex justify-between items-end">
                <span className="font-bold text-gray-900 uppercase">Grand Total</span>
                <span className="text-3xl font-black text-blue-600">R {total.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between text-[10px] font-black text-gray-400 uppercase tracking-widest bg-gray-50 p-2 rounded-lg">
                <span>Includes 15% VAT</span>
                <span>R {vatAmount.toFixed(2)}</span>
              </div>
            </div>
            
            {/* PROGRESS BAR */}
            {!isFreeShipping && (
              <div className="mt-8 p-4 bg-blue-50 rounded-2xl border border-blue-100">
                <p className="text-[10px] font-black text-blue-900 uppercase mb-2">
                    R {(FREE_SHIPPING_THRESHOLD - subtotal).toFixed(2)} more for FREE SHIPPING
                </p>
                <div className="w-full bg-blue-200 rounded-full h-1.5">
                    <div className="bg-blue-600 h-1.5 rounded-full transition-all" style={{ width: `${(subtotal / FREE_SHIPPING_THRESHOLD) * 100}%` }}></div>
                </div>
              </div>
            )}

            {/* 3. THE BUTTON - Explicitly typed and logged */}
            <Button 
              onClick={handleProceed} 
              variant="primary" 
              size="lg" 
              className="w-full h-16 mt-8 text-lg font-black uppercase shadow-lg shadow-blue-100 hover:scale-[1.01] active:scale-[0.99] transition-transform"
            >
              Proceed to Checkout <ArrowRight className="ml-2 h-6 w-6" />
            </Button>

            <div className="mt-8 flex items-center justify-center gap-2 opacity-50 grayscale">
              <Shield className="h-4 w-4" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Secure PayFast Checkout</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
