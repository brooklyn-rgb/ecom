import mongoose, { Schema, Document, Types } from 'mongoose';

export interface ICartItem {
  product: Types.ObjectId;
  quantity: number;
  price: number;
  addedAt: Date;
}

export interface ICart extends Document {
  user: Types.ObjectId;
  sessionId?: string; // For guest users
  items: ICartItem[];
  subtotal: number;
  total: number;
  discountAmount: number;
  coupon?: Types.ObjectId;
  shippingEstimate?: number;
  lastUpdated: Date;
  expiresAt?: Date; // For guest carts
}

const CartSchema = new Schema<ICart>({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: false, // Can be null for guest carts
  },
  sessionId: {
    type: String,
    unique: true,
    sparse: true,
  },
  items: [{
    product: {
      type: Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
      default: 1,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    addedAt: {
      type: Date,
      default: Date.now,
    },
  }],
  subtotal: {
    type: Number,
    default: 0,
    min: 0,
  },
  total: {
    type: Number,
    default: 0,
    min: 0,
  },
  discountAmount: {
    type: Number,
    default: 0,
    min: 0,
  },
  coupon: {
    type: Schema.Types.ObjectId,
    ref: 'Coupon',
  },
  shippingEstimate: {
    type: Number,
    default: 0,
    min: 0,
  },
  lastUpdated: {
    type: Date,
    default: Date.now,
  },
  expiresAt: {
    type: Date,
    default: () => new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
  },
}, {
  timestamps: true,
});

// Indexes
CartSchema.index({ user: 1 });
CartSchema.index({ sessionId: 1 });
CartSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

// Calculate totals before save
CartSchema.pre('save', function(next) {
  this.subtotal = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  this.total = this.subtotal - this.discountAmount + (this.shippingEstimate || 0);
  this.lastUpdated = new Date();

});

const Cart = mongoose.models.Cart as mongoose.Model<ICart> || 
  mongoose.model<ICart>('Cart', CartSchema);

export default Cart;