import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IPayment extends Document {
  order: Types.ObjectId;
  user: Types.ObjectId;
  paymentMethod: 'card' | 'eft' | 'payfast' | 'mobicred' | 'cash' | 'other';
  amount: number;
  currency: string;
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'refunded' | 'cancelled';
  transactionId?: string;
  paymentDate?: Date;
  gatewayResponse?: Record<string, any>;
  refundAmount?: number;
  refundDate?: Date;
  refundReason?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const PaymentSchema = new Schema<IPayment>({
  order: {
    type: Schema.Types.ObjectId,
    ref: 'Order',
    required: true,
  },
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  paymentMethod: {
    type: String,
    enum: ['card', 'eft', 'payfast', 'mobicred', 'cash', 'other'],
    required: true,
  },
  amount: {
    type: Number,
    required: true,
    min: 0,
  },
  currency: {
    type: String,
    default: 'ZAR',
  },
  status: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'failed', 'refunded', 'cancelled'],
    default: 'pending',
  },
  transactionId: {
    type: String,
    unique: true,
    sparse: true,
  },
  paymentDate: Date,
  gatewayResponse: {
    type: Schema.Types.Mixed,
  },
  refundAmount: {
    type: Number,
    min: 0,
  },
  refundDate: Date,
  refundReason: String,
  notes: String,
}, {
  timestamps: true,
});

// Indexes
PaymentSchema.index({ order: 1 });
PaymentSchema.index({ user: 1 });
PaymentSchema.index({ transactionId: 1 });
PaymentSchema.index({ status: 1, createdAt: -1 });
PaymentSchema.index({ paymentDate: -1 });

// Update order payment status when payment is updated
PaymentSchema.post('save', async function(doc) {
  const Order = mongoose.model('Order');
  
  if (doc.order) {
    await Order.findByIdAndUpdate(doc.order, {
      'payment.status': doc.status,
      'payment.transactionId': doc.transactionId,
      'payment.paymentDate': doc.paymentDate,
    });
  }
});

const Payment = mongoose.models.Payment as mongoose.Model<IPayment> || 
  mongoose.model<IPayment>('Payment', PaymentSchema);

export default Payment;