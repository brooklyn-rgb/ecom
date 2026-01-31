import mongoose, { Schema, model, models } from 'mongoose';

/**
 * Takealot-style Category Model
 * Supports multi-level nesting (Department > Category > Sub-Category)
 */
const CategorySchema = new Schema({
  name: { 
    type: String, 
    required: [true, 'Category name is required'],
    trim: true 
  },
  slug: { 
    type: String, 
    required: true, 
    unique: true,
    lowercase: true,
    index: true 
  },
  description: { 
    type: String 
  },
  // Hierarchy: Reference to the parent category (null if it's a top-level Department)
  parent: { 
    type: Schema.Types.ObjectId, 
    ref: 'Category', 
    default: null 
  },
  // Image for the category tile (used in mobile/department navigation)
  image: { 
    type: String,
    default: '' 
  },
  // Sorting order for navigation menus
  displayOrder: { 
    type: Number, 
    default: 0 
  },
  // Status to toggle categories on/off (e.g., Seasonal categories)
  isActive: { 
    type: Boolean, 
    default: true 
  },
  // SEO Metadata
  metadata: {
    title: { type: String },
    description: { type: String }
  }
}, { 
  timestamps: true,
  // Add virtuals to easily get subcategories if needed
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for subcategories (populated when querying)
CategorySchema.virtual('subcategories', {
  ref: 'Category',
  localField: '_id',
  foreignField: 'parent'
});

// Export the model as a named export
export const Category = models.Category || model('Category', CategorySchema);

/** 
 * To fix the "no default export" error you received earlier, 
 * you can also add this line so either import style works:
 */
export default Category;
