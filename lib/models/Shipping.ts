import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IShipping extends Document {
  order: Types.ObjectId;
  trackingNumber?: string;
  carrier: 'the-courier-guy' | 'fastway' | 'postnet' | 'ram' | 'other';
  service: 'standard' | 'express' | 'overnight' | 'collect';
  status: 'pending' | 'picked_up' | 'in_transit' | 'out_for_delivery' | 'delivered' | 'failed' | 'returned';
  estimatedDelivery: Date;
  actualDelivery?: Date;
  weight?: number;
  dimensions?: {
    length: number;
    width: number;
    height: number;
  };
  cost: number;
  insuranceAmount?: number;
  notes?: string;
  proofOfDelivery?: string[];
  createdAt: Date;
  updatedAt: Date;
}

const ShippingSchema = new Schema<IShipping>({
  order: {
    type: Schema.Types.ObjectId,
    ref: 'Order',
    required: true,
    unique: true,
  },
  trackingNumber: {
    type: String,
    unique: true,
    sparse: true,
  },
  carrier: {
    type: String,
    enum: ['the-courier-guy', 'fastway', 'postnet', 'ram', 'other'],
    required: true,
  },
  service: {
    type: String,
    enum: ['standard', 'express', 'overnight', 'collect'],
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'picked_up', 'in_transit', 'out_for_delivery', 'delivered', 'failed', 'returned'],
    default: 'pending',
  },
  estimatedDelivery: {
    type: Date,
    required: true,
  },
  actualDelivery: Date,
  weight: {
    type: Number,
    min: 0,
  },
  dimensions: {
    length: { type: Number, min: 0 },
    width: { type: Number, min: 0 },
    height: { type: Number, min: 0 },
  },
  cost: {
    type: Number,
    required: true,
    min: 0,
  },
  insuranceAmount: {
    type: Number,
    min: 0,
  },
  notes: String,
  proofOfDelivery: [String],
}, {
  timestamps: true,
});

// Indexes
ShippingSchema.index({ order: 1 }, { unique: true });
ShippingSchema.index({ trackingNumber: 1 });
ShippingSchema.index({ status: 1, estimatedDelivery: 1 });
ShippingSchema.index({ carrier: 1, service: 1 });

// Update order status when shipping is delivered
ShippingSchema.post('save', async function(doc) {
  const Order = mongoose.model('Order');
  
  if (doc.status === 'delivered' && doc.order) {
    await Order.findByIdAndUpdate(doc.order, {
      status: 'delivered',
      trackingNumber: doc.trackingNumber,
    });
  }
});

const Shipping = mongoose.models.Shipping as mongoose.Model<IShipping> || 
  mongoose.model<IShipping>('Shipping', ShippingSchema);

export default Shipping;