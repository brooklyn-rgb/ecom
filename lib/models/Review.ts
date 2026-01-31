import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IReview extends Document {
  product: Types.ObjectId;
  user: Types.ObjectId;
  order?: Types.ObjectId; // Optional: Link to specific order
  rating: number;
  title?: string;
  comment: string;
  pros?: string[];
  cons?: string[];
  verifiedPurchase: boolean;
  helpfulVotes: number;
  reportCount: number;
  status: 'pending' | 'approved' | 'rejected' | 'flagged';
  images?: string[];
  createdAt: Date;
  updatedAt: Date;
}

const ReviewSchema = new Schema<IReview>({
  product: {
    type: Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
  },
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  order: {
    type: Schema.Types.ObjectId,
    ref: 'Order',
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
  title: String,
  comment: {
    type: String,
    required: true,
    minlength: 10,
    maxlength: 2000,
  },
  pros: [String],
  cons: [String],
  verifiedPurchase: {
    type: Boolean,
    default: false,
  },
  helpfulVotes: {
    type: Number,
    default: 0,
    min: 0,
  },
  reportCount: {
    type: Number,
    default: 0,
    min: 0,
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'flagged'],
    default: 'pending',
  },
  images: [String],
}, {
  timestamps: true,
});

// Indexes for efficient queries
ReviewSchema.index({ product: 1, status: 1, createdAt: -1 });
ReviewSchema.index({ user: 1, product: 1 }, { unique: true });
ReviewSchema.index({ rating: 1 });
ReviewSchema.index({ helpfulVotes: -1 });

// Update product rating when review is saved
ReviewSchema.post('save', async function(doc) {
  const Review = mongoose.model('Review');
  const Product = mongoose.model('Product');
  
  const reviews = await Review.find({ 
    product: doc.product, 
    status: 'approved' 
  });
  
  if (reviews.length > 0) {
    const average = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
    
    await Product.findByIdAndUpdate(doc.product, {
      'ratings.average': parseFloat(average.toFixed(1)),
      'ratings.count': reviews.length,
    });
  }
});

const Review = mongoose.models.Review as mongoose.Model<IReview> || 
  mongoose.model<IReview>('Review', ReviewSchema);

export default Review;