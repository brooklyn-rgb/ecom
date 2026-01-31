// lib/store/cartStore.ts - UPDATE THIS
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  sku?: string;
  category?: string;
  stock?: number; // Add this
  brand?: string; // Add this
  maxQuantity?: number; // Add this
}

interface CartStore {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
  isInCart: (id: string) => boolean;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (newItem: CartItem) => {
        set((state) => {
          const existingItem = state.items.find(item => item.id === newItem.id);
          
          if (existingItem) {
            // Check max quantity
            const maxQty = existingItem.maxQuantity || newItem.maxQuantity || 10;
            const newQuantity = Math.min(existingItem.quantity + newItem.quantity, maxQty);
            
            return {
              items: state.items.map(item =>
                item.id === newItem.id
                  ? { ...item, quantity: newQuantity }
                  : item
              ),
            };
          }
          
          return { items: [...state.items, newItem] };
        });
      },
      
      removeItem: (id: string) => {
        set((state) => ({
          items: state.items.filter(item => item.id !== id),
        }));
      },
      
      updateQuantity: (id: string, quantity: number) => {
        if (quantity < 1) {
          get().removeItem(id);
          return;
        }
        
        set((state) => ({
          items: state.items.map(item =>
            item.id === id ? { ...item, quantity } : item
          ),
        }));
      },
      
      clearCart: () => {
        set({ items: [] });
      },
      
      getTotal: () => {
        const { items } = get();
        return items.reduce((total, item) => total + (item.price * item.quantity), 0);
      },
      
      getItemCount: () => {
        const { items } = get();
        return items.reduce((count, item) => count + item.quantity, 0);
      },
      
      isInCart: (id: string) => {
        const { items } = get();
        return items.some(item => item.id === id);
      },
    }),
    {
      name: 'cart-storage',
      skipHydration: false,
    }
  )
);