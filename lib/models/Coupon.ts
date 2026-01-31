import mongoose, { Schema, Document, Types } from 'mongoose';

export interface ICoupon extends Document {
  code: string;
  description?: string;
  discountType: 'percentage' | 'fixed' | 'free_shipping';
  discountValue: number;
  minPurchase?: number;
  maxDiscount?: number;
  startDate: Date;
  endDate: Date;
  usageLimit?: number;
  perUserLimit?: number;
  usedCount: number;
  usersUsed: Types.ObjectId[];
  products?: Types.ObjectId[];
  categories?: string[];
  status: 'active' | 'inactive' | 'expired';
  createdAt: Date;
  updatedAt: Date;
}

const CouponSchema = new Schema<ICoupon>({
  code: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    trim: true,
  },
  description: String,
  discountType: {
    type: String,
    enum: ['percentage', 'fixed', 'free_shipping'],
    required: true,
  },
  discountValue: {
    type: Number,
    required: true,
    min: 0,
  },
  minPurchase: {
    type: Number,
    min: 0,
  },
  maxDiscount: {
    type: Number,
    min: 0,
  },
  startDate: {
    type: Date,
    required: true,
  },
  endDate: {
    type: Date,
    required: true,
  },
  usageLimit: {
    type: Number,
    min: 0,
  },
  perUserLimit: {
    type: Number,
    min: 1,
    default: 1,
  },
  usedCount: {
    type: Number,
    default: 0,
    min: 0,
  },
  usersUsed: [{
    type: Schema.Types.ObjectId,
    ref: 'User',
  }],
  products: [{
    type: Schema.Types.ObjectId,
    ref: 'Product',
  }],
  categories: [String],
  status: {
    type: String,
    enum: ['active', 'inactive', 'expired'],
    default: 'active',
  },
}, {
  timestamps: true,
});

// Indexes
CouponSchema.index({ code: 1 }, { unique: true });
CouponSchema.index({ startDate: 1, endDate: 1, status: 1 });
CouponSchema.index({ status: 1 });

// Middleware to update status based on dates and usage
CouponSchema.pre('save', function(next) {
  const now = new Date();
  
  if (this.endDate < now) {
    this.status = 'expired';
  } else if (this.startDate > now) {
    this.status = 'inactive';
  } else {
    this.status = 'active';
  }
  
  // Check if usage limit reached
  if (this.usageLimit && this.usedCount >= this.usageLimit) {
    this.status = 'inactive';
  }
  
  next();
});

// Method to check if coupon is valid
CouponSchema.methods.isValid = function(userId?: Types.ObjectId): boolean {
  const now = new Date();
  
  if (this.status !== 'active') return false;
  if (now < this.startDate || now > this.endDate) return false;
  if (this.usageLimit && this.usedCount >= this.usageLimit) return false;
  
  if (userId && this.perUserLimit) {
    const userUsage = this.usersUsed.filter(id => id.equals(userId)).length;
    if (userUsage >= this.perUserLimit) return false;
  }
  
  return true;
};

const Coupon = mongoose.models.Coupon as mongoose.Model<ICoupon> || 
  mongoose.model<ICoupon>('Coupon', CouponSchema);

export default Coupon;