// lib/services/orderService.ts
import Order, { IOrder } from '@/lib/models/Order';
import { useCartStore, type CartItem } from '@/lib/store/cartStore';


export interface OrderRequestData {
  userId: string;
  items: CartItem[];
  shippingAddress: {
    street: string;
    city: string;
    province: string;
    postalCode: string;
    recipientName: string;
    phoneNumber: string;
    country?: string;
  };
  deliveryMethod: 'courier' | 'collect';
  paymentMethod: 'payfast' | 'card' | 'eft' | 'mobicred';
  subtotal: number;
  shipping: number;
  totalAmount: number;
}

export async function createOrder(data: OrderRequestData): Promise<IOrder> {
  try {
    // Generate unique order number
    const orderNumber = generateOrderNumber();
    
    // Prepare order items
    const orderItems = data.items.map(item => ({
      productId: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.image
    }));
    
    // Create the order
    const order = new Order({
      orderNumber,
      user: data.userId,
      items: orderItems,
      subtotal: data.subtotal,
      shipping: data.shipping,
      totalAmount: data.totalAmount,
      shippingAddress: {
        street: data.shippingAddress.street,
        city: data.shippingAddress.city,
        province: data.shippingAddress.province,
        postalCode: data.shippingAddress.postalCode,
        recipientName: data.shippingAddress.recipientName,
        phoneNumber: data.shippingAddress.phoneNumber,
        country: data.shippingAddress.country || 'South Africa'
      },
      deliveryMethod: data.deliveryMethod,
      paymentMethod: data.paymentMethod,
      payment: {
        method: data.paymentMethod,
        status: 'pending',
      },
      status: 'pending_payment'
    });
    
    await order.save();
    
    // Populate product details if needed
    const populatedOrder = await Order.findById(order._id)
      .populate('items.productId', 'name sku images')
      .populate('user', 'email firstName lastName');
    
    return populatedOrder || order;
    
  } catch (error) {
    console.error('Failed to create order:', error);
    throw new Error('Order creation failed');
  }
}

function generateOrderNumber(): string {
  const date = new Date();
  const year = date.getFullYear().toString().slice(-2);
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  
  return `ORD-${year}${month}${day}-${random}`;
}

// Get order by order number for PayFast
export async function getOrderByNumber(orderNumber: string): Promise<IOrder | null> {
  try {
    const order = await Order.findOne({ orderNumber })
      .populate('items.productId')
      .populate('user');
    
    return order;
  } catch (error) {
    console.error('Failed to get order:', error);
    return null;
  }
}