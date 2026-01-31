'use client';

import { useCart } from '@/lib/hooks/useCart';
import { Button } from '@/components/shared/ui/Button';
import { X, ShoppingCart, Trash2, Plus, Minus, Truck, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import type { Route } from 'next'; // Import proper Route type for 2025

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const router = useRouter();
  const { items, removeItem, updateQuantity, clearCart, getTotal } = useCart();
  
  // Only get the subtotal for the drawer to avoid confusion
  const subtotal = getTotal();
  const FREE_SHIPPING_THRESHOLD = 1500;
  const remainingForFree = FREE_SHIPPING_THRESHOLD - subtotal;
  const progressPercent = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);

  const handleCheckout = () => {
    onClose(); 
    // Securely navigate using Typed Routes
    router.push('/checkout' as Route); 
  };

  return (
    <>
      {/* Drawer overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity" onClick={onClose} />
      )}

      {/* Drawer content */}
      <div className={`fixed inset-y-0 right-0 w-full sm:w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        {/* Header */}
        <div className="p-4 border-b flex justify-between items-center bg-gray-50">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-bold">Your Cart</h2>
            <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
              {items.length}
            </span>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        {items.length > 0 && (
          <div className="p-4 bg-blue-50 border-b">
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium text-blue-900">
                {remainingForFree > 0 
                  ? `Add R ${remainingForFree.toFixed(2)} for FREE shipping` 
                  : "You've unlocked FREE Standard Shipping!"}
              </span>
              <span className="font-bold text-blue-600">{Math.round(progressPercent)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-500" 
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
          {items.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShoppingCart className="w-10 h-10 text-gray-300" />
              </div>
              <p className="text-gray-500 font-medium">Your cart feels a bit light...</p>
              <Button onClick={onClose} variant="outline" className="mt-6 border-blue-600 text-blue-600">
                Start Shopping
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 p-3 bg-white border border-gray-100 rounded-xl shadow-sm">
                  <div className="w-20 h-20 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0 border">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-gray-900 line-clamp-1">{item.name}</h4>
                      <p className="text-sm font-semibold text-blue-600">R {item.price.toFixed(2)}</p>
                    </div>
                    
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border rounded-lg bg-gray-50">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 px-2 hover:text-blue-600 disabled:opacity-30"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold w-6 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 px-2 hover:text-blue-600"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer / Fixed Summary */}
        {items.length > 0 && (
          <div className="p-6 border-t bg-gray-50/50 backdrop-blur-md">
            <div className="flex justify-between items-center mb-6">
              <div>
                <p className="text-gray-500 text-sm font-medium">Estimated Subtotal</p>
                <p className="text-xs text-gray-400">VAT included where applicable</p>
              </div>
              <p className="text-2xl font-black text-gray-900">R {subtotal.toFixed(2)}</p>
            </div>
            
            <div className="space-y-3">
              <Button 
                onClick={handleCheckout} 
                className="w-full h-14 text-lg font-bold shadow-lg shadow-blue-200" 
                variant="primary"
              >
                Checkout Now <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              
              <p className="text-[11px] text-center text-gray-500 flex items-center justify-center gap-2">
                <Truck className="w-3 h-3" />
                Shipping calculated at next step
              </p>

              <button 
                onClick={clearCart} 
                className="w-full text-xs text-gray-400 hover:text-red-500 transition-colors py-2 uppercase tracking-widest font-bold"
              >
                Clear All Items
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
