import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IAddress extends Document {
  user: Types.ObjectId;
  label: string;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  province: string;
  postalCode: string;
  country: string;
  isDefaultShipping: boolean;
  isDefaultBilling: boolean;
  instructions?: string;
  type: 'home' | 'work' | 'other';
  createdAt: Date;
  updatedAt: Date;
}

const AddressSchema = new Schema<IAddress>({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  label: {
    type: String,
    required: true,
    trim: true,
  },
  fullName: {
    type: String,
    required: true,
    trim: true,
  },
  phone: {
    type: String,
    required: true,
    trim: true,
  },
  addressLine1: {
    type: String,
    required: true,
    trim: true,
  },
  addressLine2: {
    type: String,
    trim: true,
  },
  city: {
    type: String,
    required: true,
    trim: true,
  },
  province: {
    type: String,
    required: true,
    trim: true,
  },
  postalCode: {
    type: String,
    required: true,
    trim: true,
  },
  country: {
    type: String,
    required: true,
    default: 'South Africa',
    trim: true,
  },
  isDefaultShipping: {
    type: Boolean,
    default: false,
  },
  isDefaultBilling: {
    type: Boolean,
    default: false,
  },
  instructions: String,
  type: {
    type: String,
    enum: ['home', 'work', 'other'],
    default: 'home',
  },
}, {
  timestamps: true,
});

// Ensure only one default shipping and billing address per user
AddressSchema.pre('save', async function(next) {
  if (this.isDefaultShipping) {
    await mongoose.model('Address').updateMany(
      { user: this.user, _id: { $ne: this._id } },
      { $set: { isDefaultShipping: false } }
    );
  }
  
  if (this.isDefaultBilling) {
    await mongoose.model('Address').updateMany(
      { user: this.user, _id: { $ne: this._id } },
      { $set: { isDefaultBilling: false } }
    );
  }
  
  next();
});

// Indexes
AddressSchema.index({ user: 1 });
AddressSchema.index({ user: 1, isDefaultShipping: 1 });
AddressSchema.index({ user: 1, isDefaultBilling: 1 });

const Address = mongoose.models.Address as mongoose.Model<IAddress> || 
  mongoose.model<IAddress>('Address', AddressSchema);

export default Address;