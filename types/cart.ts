// types/cart.ts
export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  sku?: string;
  stock?: number;
  category?: string;
  brand?: string;
  maxQuantity?: number;
  selectedVariant?: {
    id: string;
    name: string;
    price?: number;
  };
}

export interface CartSummary {
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  total: number;
  itemCount: number;
}