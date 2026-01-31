// lib/utils/orderUtils.ts

/**
 * Generate a unique Takealot-style order number
 * @param prefix - Custom prefix (default: 'TAL')
 * @returns Formatted order number: TAL-XXXXXXXX-XXXXXX
 */
export function generateOrderNumber(prefix: string = 'TAL'): string {
  const timestamp = Date.now().toString().slice(-8);
  const random = Math.random().toString(36).substr(2, 6).toUpperCase();
  return `${prefix}-${timestamp}-${random}`;
}

/**
 * Enhanced Takealot-style order number with date format
 * Format: TAL-YYYYMMDD-XXXXX
 */
export function generateTakealotOrderNumber(): string {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const sequential = Math.floor(Math.random() * 100000).toString().padStart(5, '0');
  
  return `TAL-${year}${month}${day}-${sequential}`;
}

/**
 * Calculate order summary with South African VAT
 * @param items - Array of cart items
 * @param shippingCost - Shipping cost in ZAR (default: 150)
 * @returns Object with subtotal, shipping, tax, and total
 */
export function calculateOrderSummary(items: any[], shippingCost: number = 150) {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.15; // 15% VAT for South Africa
  const total = subtotal + shippingCost + tax;
  
  return {
    subtotal: Number(subtotal.toFixed(2)),
    shipping: Number(shippingCost.toFixed(2)),
    tax: Number(tax.toFixed(2)),
    total: Number(total.toFixed(2)),
  };
}

/**
 * Calculate Takealot-style shipping (Free over R500, otherwise R65)
 * @param items - Array of cart items
 * @returns Object with shipping calculation
 */
export function calculateTakealotShipping(items: any[]) {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shippingThreshold = 500;
  const shippingFee = subtotal >= shippingThreshold ? 0 : 65;
  const total = subtotal + shippingFee;
  
  return {
    subtotal: Number(subtotal.toFixed(2)),
    shipping: Number(shippingFee.toFixed(2)),
    total: Number(total.toFixed(2)),
    isFreeShipping: subtotal >= shippingThreshold,
    remainingForFree: subtotal < shippingThreshold ? shippingThreshold - subtotal : 0
  };
}

/**
 * Format order status for display
 * @param status - Database status string
 * @returns Human-readable status
 */
export function formatOrderStatus(status: string): string {
  const statusMap: Record<string, string> = {
    pending: 'Pending',
    pending_payment: 'Awaiting Payment',
    processing: 'Processing',
    shipped: 'Shipped',
    delivered: 'Delivered',
    cancelled: 'Cancelled',
  };
  
  return statusMap[status] || status;
}

/**
 * Format currency for South African Rand
 * @param amount - Amount to format
 * @returns Formatted currency string: R 1,234.56
 */
export function formatZAR(amount: number): string {
  return new Intl.NumberFormat('en-ZA', {
    style: 'currency',
    currency: 'ZAR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Calculate estimated delivery date
 * @param deliveryMethod - 'courier' or 'collect'
 * @returns Estimated delivery date string
 */
export function estimateDeliveryDate(deliveryMethod: string): string {
  const today = new Date();
  let deliveryDate = new Date(today);
  
  if (deliveryMethod === 'collect') {
    deliveryDate.setDate(today.getDate() + 1); // Next day collection
  } else {
    deliveryDate.setDate(today.getDate() + 3); // 3 days for courier
  }
  
  return deliveryDate.toLocaleDateString('en-ZA', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}