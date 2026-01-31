import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IWishlistItem {
  product: Types.ObjectId;
  addedAt: Date;
  notes?: string;
}

export interface IWishlist extends Document {
  user: Types.ObjectId;
  name: string;
  description?: string;
  items: IWishlistItem[];
  isDefault: boolean;
  isPrivate: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const WishlistSchema = new Schema<IWishlist>({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
    default: 'My Wishlist',
  },
  description: String,
  items: [{
    product: {
      type: Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    addedAt: {
      type: Date,
      default: Date.now,
    },
    notes: String,
  }],
  isDefault: {
    type: Boolean,
    default: false,
  },
  isPrivate: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

// Ensure only one default wishlist per user
WishlistSchema.pre('save', async function(next) {
  if (this.isDefault) {
    await mongoose.model('Wishlist').updateMany(
      { user: this.user, _id: { $ne: this._id } },
      { $set: { isDefault: false } }
    );
  }
  next();
});

// Indexes
WishlistSchema.index({ user: 1 });
WishlistSchema.index({ user: 1, isDefault: 1 });
WishlistSchema.index({ 'items.product': 1 });
WishlistSchema.index({ createdAt: -1 });

// Prevent duplicate products in the same wishlist
WishlistSchema.index({ user: 1, 'items.product': 1 }, { unique: true, partialFilterExpression: { 'items.product': { $exists: true } } });

const Wishlist = mongoose.models.Wishlist as mongoose.Model<IWishlist> || 
  mongoose.model<IWishlist>('Wishlist', WishlistSchema);

export default Wishlist;