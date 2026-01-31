import mongoose, { Schema, Document, Types } from 'mongoose';

export interface ICustomer extends Document {
  user: Types.ObjectId; // Reference to User model
  phone?: string;
  defaultShippingAddress?: Types.ObjectId;
  defaultBillingAddress?: Types.ObjectId;
  loyaltyPoints: number;
  totalSpent: number;
  ordersCount: number;
  lastOrderDate?: Date;
  preferences: {
    emailNotifications: boolean;
    smsNotifications: boolean;
    newsletter: boolean;
  };
  status: 'active' | 'inactive' | 'banned';
  createdAt: Date;
  updatedAt: Date;
}

const CustomerSchema = new Schema<ICustomer>({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },
  phone: String,
  defaultShippingAddress: {
    type: Schema.Types.ObjectId,
    ref: 'Address',
  },
  defaultBillingAddress: {
    type: Schema.Types.ObjectId,
    ref: 'Address',
  },
  loyaltyPoints: {
    type: Number,
    default: 0,
    min: 0,
  },
  totalSpent: {
    type: Number,
    default: 0,
    min: 0,
  },
  ordersCount: {
    type: Number,
    default: 0,
    min: 0,
  },
  lastOrderDate: Date,
  preferences: {
    emailNotifications: {
      type: Boolean,
      default: true,
    },
    smsNotifications: {
      type: Boolean,
      default: false,
    },
    newsletter: {
      type: Boolean,
      default: true,
    },
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'banned'],
    default: 'active',
  },
}, {
  timestamps: true,
});

// Indexes
CustomerSchema.index({ user: 1 });
CustomerSchema.index({ loyaltyPoints: -1 });
CustomerSchema.index({ totalSpent: -1 });

const Customer = mongoose.models.Customer as mongoose.Model<ICustomer> || 
  mongoose.model<ICustomer>('Customer', CustomerSchema);

export default Customer;