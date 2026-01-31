import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IDeal extends Document {
  title: string;
  description?: string;
  products: Types.ObjectId[];
  discountType: 'percentage' | 'fixed' | 'bundle';
  discountValue: number;
  minPurchase?: number;
  maxDiscount?: number;
  startDate: Date;
  endDate: Date;
  usageLimit?: number;
  usedCount: number;
  code?: string;
  status: 'active' | 'upcoming' | 'expired' | 'disabled';
  conditions?: string[];
  image?: string;
  priority: number;
  createdAt: Date;
  updatedAt: Date;
}

const DealSchema = new Schema<IDeal>({
  title: {
    type: String,
    required: true,
  },
  description: String,
  products: [{
    type: Schema.Types.ObjectId,
    ref: 'Product',
  }],
  discountType: {
    type: String,
    enum: ['percentage', 'fixed', 'bundle'],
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
  usedCount: {
    type: Number,
    default: 0,
    min: 0,
  },
  code: {
    type: String,
    unique: true,
    sparse: true,
  },
  status: {
    type: String,
    enum: ['active', 'upcoming', 'expired', 'disabled'],
    default: 'upcoming',
  },
  conditions: [String],
  image: String,
  priority: {
    type: Number,
    default: 0,
    min: 0,
    max: 100,
  },
}, {
  timestamps: true,
});

// Indexes
DealSchema.index({ startDate: 1, endDate: 1, status: 1 });
DealSchema.index({ status: 1, priority: -1 });
DealSchema.index({ code: 1 }, { unique: true, sparse: true });

// Middleware to update status based on dates
DealSchema.pre('save', function(next) {
  const now = new Date();
  
  if (this.startDate <= now && this.endDate >= now) {
    this.status = 'active';
  } else if (this.endDate < now) {
    this.status = 'expired';
  } else if (this.startDate > now) {
    this.status = 'upcoming';
  }
  
  next();
});

const Deal = mongoose.models.Deal as mongoose.Model<IDeal> || 
  mongoose.model<IDeal>('Deal', DealSchema);

export default Deal;