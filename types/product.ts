// types/product.ts - COMPLETE
// Base product interface that both Mongoose and frontend will use
export interface Product {
  id: string;
  name: string;
  slug?: string;
  description?: string;
  shortDescription?: string;
  price: number;
  salesCount?: number;   // Add this
  trendingRank?: number; // Add this
  originalPrice?: number;
  discount?: number;
  images: string[];
  image?: string;
  category: string | { id: string; name: string; slug: string; description?: string };
  subcategory?: string;
  brand?: string;
  sku?: string;
  stock: number;
  rating?: number;
  reviewCount?: number;
  sales?: number;
  tags?: string[];
  specifications?: Record<string, any>;
  features?: string[];
  shipping?: {
    weight?: number;
    dimensions?: {
      length?: number;
      width?: number;
      height?: number;
    };
    freeShipping?: boolean;
  };
  warranty?: {
    period?: string;
    type?: string;
  };
  isFeatured?: boolean;
  isNew?: boolean;
  status?: 'active' | 'inactive' | 'draft';
  createdAt?: Date;
  updatedAt?: Date;
  // Deal properties
  itemsLeft?: number;
  totalItems?: number;
  endTime?: Date;
}

// Mongoose-specific interface (extends Document)
export interface IProductDocument extends Product {
  _id: string;
  isNewArrival?: boolean; // Mongoose might use different field name
  // Any other Mongoose-specific fields
}

// Helper types for category
export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parentCategory?: string;
  productCount?: number;
}

// Type guard for category object
export function isCategoryObject(category: any): category is Category {
  return (
    category &&
    typeof category === 'object' &&
    'name' in category &&
    typeof category.name === 'string'
  );
}