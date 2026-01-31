// lib/models/Product.ts - FINAL FIX
import mongoose from 'mongoose';

const slugifyString = (str: string) => {
  return str
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') 
    .replace(/[^a-z0-9 -]/g, '') 
    .replace(/\s+/g, '-') 
    .replace(/-+/g, '-'); 
};

export interface IProduct {
  name: string;
  slug: string;
  description?: string;
  shortDescription?: string;
  price: number;
  originalPrice?: number;
  discount: number;
  images: string[];
  category: mongoose.Types.ObjectId;
  subcategory?: string;
  brand?: string;
  sku?: string;
  stock: number;
  rating: number;
  reviewCount: number;
  sales: number;
  tags: string[];
  specifications: Map<string, any>;
  features: string[];
  shipping: {
    weight: number;
    dimensions?: { length: number; width: number; height: number };
    freeShipping: boolean;
  };
  warranty: {
    period: string;
    type: string;
  };
  isFeatured: boolean;
  isNewArrival: boolean; 
  status: 'active' | 'inactive' | 'draft';
  createdAt: Date;
  updatedAt: Date;
}

const productSchema = new mongoose.Schema<IProduct>({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
    maxlength: [200, 'Product name cannot exceed 200 characters'],
  },
  slug: {
    type: String,
    unique: true, // This creates an index
    lowercase: true,
    // DO NOT add index: true here
  },
  description: { type: String, trim: true },
  shortDescription: { type: String, trim: true, maxlength: 300 },
  price: { type: Number, required: true, min: 0 },
  originalPrice: { type: Number, min: 0 },
  discount: { type: Number, min: 0, max: 100, default: 0 },
  images: {
    type: [String],
    default: ['/images/auto-parts-placeholder.jpg'],
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: [true, 'Product category is required'],
  },
  subcategory: { type: String, trim: true },
  brand: { type: String, trim: true },
  sku: { type: String, trim: true, uppercase: true },
  stock: { type: Number, required: true, min: 0, default: 0 },
  rating: { type: Number, min: 0, max: 5, default: 4.0 },
  reviewCount: { type: Number, default: 0 },
  sales: { type: Number, default: 0 },
  tags: [{ type: String, trim: true }],
  specifications: {
    type: Map,
    of: mongoose.Schema.Types.Mixed,
    default: {},
  },
  features: [{ type: String, trim: true }],
  shipping: {
    weight: { type: Number, default: 0 },
    dimensions: { length: Number, width: Number, height: Number },
    freeShipping: { type: Boolean, default: false },
  },
  warranty: {
    period: { type: String, default: '1 year' },
    type: { type: String, default: 'Manufacturer' },
  },
  isFeatured: { type: Boolean, default: false },
  isNewArrival: { type: Boolean, default: false },
  status: {
    type: String,
    enum: ['active', 'inactive', 'draft'],
    default: 'active',
  },
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
});

// Keep only save middleware
productSchema.pre('save', function(next) {
  if (this.isModified('name') && !this.slug) {
    this.slug = slugifyString(this.name);
  }
 
});

// Virtual for discount percentage
productSchema.virtual('discountPercentage').get(function() {
  const doc = this as any; 
  if (doc.originalPrice && doc.originalPrice > doc.price) {
    return Math.round(((doc.originalPrice - doc.price) / doc.originalPrice) * 100);
  }
  return 0;
});

// Indexes - ONLY create indexes that don't already exist from unique/schema options
productSchema.index({ name: 'text', description: 'text' });
productSchema.index({ price: 1 });
productSchema.index({ category: 1 });
// DO NOT add slug index here - it's already created by unique: true
// productSchema.index({ slug: 1 }); // REMOVE THIS LINE COMPLETELY

const Product: mongoose.Model<IProduct> = mongoose.models.Product || mongoose.model<IProduct>('Product', productSchema);

export default Product;