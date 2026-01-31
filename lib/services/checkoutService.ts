// lib/services/checkoutService.ts
import { CartItem } from '@/lib/hooks/useCart';
import dbConnect from '@/lib/db/mongodb';
import Order, { IOrder, IPaymentInfo } from '@/lib/models/Order';
import Product from '@/lib/models/Product';
import { 
  generateOrderNumber, 
  calculateTakealotShipping 
} from '@/lib/utils/orderUtils';
import mongoose, { Types } from 'mongoose';

export type DeliveryMethod = 'courier' | 'collect';
export type PaymentMethod = 'card' | 'eft' | 'mobicred' | 'payfast';
export type OrderStatus = 'pending_payment' | 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'cancelled' | 'refunded';

export interface CheckoutDetails {
  userId: string;
  items: CartItem[];
  shippingAddress: {
    street: string;
    city: string;
    province: string;
    postalCode: string;
    recipientName: string;
    phoneNumber: string;
  };
  deliveryMethod: DeliveryMethod;
  paymentMethod: PaymentMethod;
}

interface ValidatedItem {
  productId: Types.ObjectId;
  quantity: number;
  price: number;
  name: string;
  image?: string;
}

interface OrderValidationResult {
  subtotal: number;
  shipping: number;
  total: number;
  isFreeShipping: boolean;
  remainingForFree: number;
  validatedItems: ValidatedItem[];
  itemsCount: number;
}

interface OrderCreateData {
  orderNumber: string;
  user: Types.ObjectId;
  items: ValidatedItem[];
  subtotal: number;
  shipping: number;
  totalAmount: number;
  shippingAddress: {
    street: string;
    city: string;
    province: string;
    postalCode: string;
    recipientName: string;
    phoneNumber: string;
    country: string;
  };
  deliveryMethod: DeliveryMethod;
  paymentMethod: PaymentMethod;
  payment: IPaymentInfo;
  status: OrderStatus;
}

/**
 * Validate stock and prepare items for order creation
 */
async function validateOrderItems(items: CartItem[]): Promise<OrderValidationResult> {
  await dbConnect();
  let subtotal = 0;
  const validatedItems: ValidatedItem[] = [];

  for (const item of items) {
    const product = await Product.findById(item.id);
    if (!product) {
      throw new Error(`Product "${item.name}" not found`);
    }
    if (product.stock < item.quantity) {
      throw new Error(`Insufficient stock for "${item.name}". Available: ${product.stock}, Requested: ${item.quantity}`);
    }
    
    subtotal += product.price * item.quantity;
    
    validatedItems.push({
      productId: new Types.ObjectId(item.id),
      quantity: item.quantity,
      price: product.price,
      name: product.name,
      image: product.images?.[0],
    });
  }

  const shippingSummary = calculateTakealotShipping(items);
  return { 
    ...shippingSummary, 
    validatedItems,
    itemsCount: items.reduce((sum, item) => sum + item.quantity, 0)
  };
}

/**
 * Takealot-style checkout service for 2025
 */
export const checkoutService = {
  /**
   * Pre-validate order before payment
   */
  async validateCheckout(details: CheckoutDetails) {
    const { items } = details;
    const validation = await validateOrderItems(items);
    
    return {
      isValid: true,
      summary: validation,
      estimatedDelivery: new Date(Date.now() + (details.deliveryMethod === 'collect' ? 86400000 : 259200000)), // 1 or 3 days
    };
  },

  /**
   * Creates order with a unique TAL number and pending status
   */
    async processCheckout(details: CheckoutDetails): Promise<{
    orderNumber: string;
    totalAmount: number;
    estimatedDelivery: Date;
    _id: Types.ObjectId;
    user: Types.ObjectId;
    items: ValidatedItem[];
    subtotal: number;
    shipping: number;
    shippingAddress: any;
    deliveryMethod: DeliveryMethod;
    paymentMethod: PaymentMethod;
    payment: IPaymentInfo;
    status: OrderStatus;
    trackingNumber?: string;
    notes?: string;
    createdAt: Date;
    updatedAt: Date;
  }> {
    const { userId, items, shippingAddress, deliveryMethod, paymentMethod } = details;
    
    const { total, subtotal, shipping, validatedItems } = await validateOrderItems(items);

    const orderData: OrderCreateData = {
      orderNumber: generateOrderNumber('TAL'),
      user: new Types.ObjectId(userId),
      items: validatedItems,
      subtotal,
      shipping,
      totalAmount: total,
      shippingAddress: {
        ...shippingAddress,
        country: 'South Africa',
      },
      deliveryMethod,
      paymentMethod,
      payment: {
        method: paymentMethod,
        status: 'pending',
      },
      status: 'pending_payment',
    };

    const order = await Order.create(orderData);
    
    // 1. Get a plain object without Mongoose internal methods
    const orderObject = order.toObject();
    
    // 2. Return with explicit casting to satisfy the Return Promise type
    return {
      ...orderObject,
      _id: order._id as Types.ObjectId,
      user: order.user as Types.ObjectId,
      deliveryMethod: order.deliveryMethod as DeliveryMethod, // Cast string to union
      items: orderObject.items as ValidatedItem[],            // Ensure items match
      orderNumber: order.orderNumber,
      totalAmount: order.totalAmount,
      estimatedDelivery: new Date(Date.now() + (deliveryMethod === 'collect' ? 86400000 : 259200000)),
    } as any; 
    // Using 'as any' here is a safe shortcut because you've manually 
    // verified the critical fields (ID, Method, Date).
  },


  /**
   * Decrements stock and updates order status after payment confirmation
   */
  async finalizePayment(orderId: string, transactionId: string, paymentStatus: PaymentStatus = 'completed') {
    await dbConnect();
    const order = await Order.findById(new Types.ObjectId(orderId));
    
    if (!order) {
      throw new Error('Order not found');
    }

    // Update payment and order status
    order.payment.status = paymentStatus;
    order.payment.transactionId = transactionId;
    order.payment.paymentDate = new Date();

    if (paymentStatus === 'completed') {
      order.status = 'processing';
      
      // Update stock levels
      const updatePromises = order.items.map((item) =>
        Product.findByIdAndUpdate(
          item.productId,
          { 
            $inc: { 
              stock: -item.quantity,
              sales: item.quantity 
            }
          }
        )
      );
      
      await Promise.all(updatePromises);
    } else if (paymentStatus === 'failed') {
      order.status = 'cancelled';
    }

    await order.save();
    
    return {
      success: paymentStatus === 'completed',
      order: order.toObject(),
      updatedAt: new Date(),
    };
  },

  /**
   * Update order tracking information
   */
  async updateTracking(orderId: string, trackingNumber: string, status: 'shipped' | 'delivered') {
    await dbConnect();
    const order = await Order.findById(new Types.ObjectId(orderId));
    
    if (!order) {
      throw new Error('Order not found');
    }

    order.trackingNumber = trackingNumber;
    order.status = status;
    
    if (status === 'delivered') {
      order.payment.status = 'completed';
    }

    await order.save();
    return order.toObject();
  },

  /**
   * Get order by order number for tracking
   */
  async getOrderByNumber(orderNumber: string): Promise<any> {
    await dbConnect();
    const order = await Order.findOne({ orderNumber })
      .populate('user', 'name email')
      .populate('items.productId', 'name images');
    
    if (!order) {
      throw new Error('Order not found');
    }

    return order.toObject();
  },

  /**
   * Cancel order and restore stock
   */
  async cancelOrder(orderId: string, reason?: string) {
    await dbConnect();
    const order = await Order.findById(new Types.ObjectId(orderId));
    
    if (!order) {
      throw new Error('Order not found');
    }

    if (order.status === 'delivered') {
      throw new Error('Cannot cancel delivered order');
    }

    // Restore stock if order was already processing
    if (order.status === 'processing') {
      const restorePromises = order.items.map((item) =>
        Product.findByIdAndUpdate(
          item.productId,
          { $inc: { stock: item.quantity } }
        )
      );
      await Promise.all(restorePromises);
    }

    order.status = 'cancelled';
    order.payment.status = 'refunded';
    order.notes = reason || 'Order cancelled by customer';
    
    await order.save();
    
    return {
      success: true,
      message: 'Order cancelled successfully',
      order: order.toObject(),
    };
  }
};