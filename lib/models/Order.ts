// lib/models/Order.ts
import mongoose, { Schema, Document, Types, Model, models, model } from 'mongoose';

export interface IOrderItem {
  productId: Types.ObjectId;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface IShippingAddress {
  street: string;
  city: string;
  province: string;
  postalCode: string;
  recipientName: string;
  phoneNumber: string;
  country: string;
}

export interface IPaymentInfo {
  method: string;
  status: 'pending' | 'completed' | 'failed' | 'cancelled' | 'refunded';
  transactionId?: string;
  paymentDate?: Date;
}

export interface IOrder extends Document {
  orderNumber: string;
  user: Types.ObjectId;
  items: IOrderItem[];
  subtotal: number;
  shipping: number;
  totalAmount: number;
  metadata?: Record<string, any>; 
  shippingAddress: IShippingAddress;
  deliveryMethod: string;
  paymentMethod: string;
  payment: IPaymentInfo;
  status: 'pending_payment' | 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  trackingNumber?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const OrderSchema = new Schema<IOrder>({
  orderNumber: {
    type: String,
    unique: true,
    required: true,
  },
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  items: [{
    productId: {
      type: Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    image: String,
  }],
  subtotal: {
    type: Number,
    required: true,
    min: 0,
  },
  shipping: {
    type: Number,
    required: true,
    min: 0,
    default: 0,
  },
  totalAmount: {
    type: Number,
    required: true,
    min: 0,
  },
  shippingAddress: {
    street: { type: String, required: true },
    city: { type: String, required: true },
    province: { type: String, required: true },
    postalCode: { type: String, required: true },
    recipientName: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    country: { type: String, default: 'South Africa' },
  },
  deliveryMethod: {
    type: String,
    enum: ['courier', 'collect'],
    required: true,
  },
  paymentMethod: {
    type: String,
    enum: ['card', 'eft', 'mobicred', 'payfast'],
    required: true,
  },
  payment: {
    method: { type: String, default: 'payfast' },
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed', 'cancelled', 'refunded'],
      default: 'pending',
    },
    transactionId: String,
    paymentDate: Date,
  },
  status: {
    type: String,
    enum: ['pending_payment', 'pending', 'processing', 'shipped', 'delivered', 'cancelled'],
    default: 'pending_payment',
  },
  metadata: {
    type: Map,
    of: Schema.Types.Mixed,
    default: {}
  },
  trackingNumber: String,
  notes: String,
}, {
  timestamps: true,
});

// Fix: Use the standard 2025 Next.js model initialization
// This prevents the "Property 'metadata' does not exist" error during compilation
export const Order: Model<IOrder> = models.Order || model<IOrder>('Order', OrderSchema);

export default Order;
