// lib/types/api.ts

// ============================================
// PRODUCT TYPES
// ============================================

export interface Product {
  id: string;
  sku: string;
  name: string;
  slug: string;
  description: string;
  shortDescription?: string;
  price: number;
  originalPrice?: number;
  costPrice?: number;
  salePrice?: number;
  isOnSale: boolean;
  discountPercentage?: number;
  stock: number;
  stockStatus: 'in_stock' | 'out_of_stock' | 'low_stock' | 'pre_order';
  lowStockThreshold: number;
  manageStock: boolean;
  weight?: number;
  dimensions?: {
    length: number;
    width: number;
    height: number;
    unit: 'cm' | 'm' | 'in';
  };
  images: ProductImage[];
  thumbnail?: string;
  categories: Category[];
  brand?: Brand;
  attributes: ProductAttribute[];
  variants?: ProductVariant[];
  specifications: Record<string, string>;
  features: string[];
  tags: string[];
  rating: number;
  reviewCount: number;
  wishlistCount: number;
  viewCount: number;
  salesCount: number;
  status: 'published' | 'draft' | 'archived';
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
  seo?: SEOData;
  relatedProducts?: string[];
  crossSellProducts?: string[];
  upsellProducts?: string[];
  deliveryInfo?: DeliveryInfo;
  warranty?: WarrantyInfo;
}

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  caption?: string;
  isPrimary: boolean;
  order: number;
  dimensions?: {
    width: number;
    height: number;
  };
}

export interface ProductAttribute {
  id: string;
  name: string;
  slug: string;
  values: AttributeValue[];
}

export interface AttributeValue {
  id: string;
  name: string;
  slug: string;
  color?: string;
  image?: string;
  priceAdjustment?: number;
}

export interface ProductVariant {
  id: string;
  sku: string;
  name: string;
  price: number;
  originalPrice?: number;
  salePrice?: number;
  stock: number;
  attributes: Record<string, string>; // { color: 'black', size: 'xl' }
  image?: string;
  weight?: number;
  barcode?: string;
  isDefault: boolean;
}

export interface DeliveryInfo {
  estimatedDelivery: string;
  shippingCost: number;
  freeShippingThreshold: number;
  shippingMethods: ShippingMethod[];
  pickupAvailable: boolean;
  pickupLocations?: PickupLocation[];
}

export interface WarrantyInfo {
  duration: number;
  durationUnit: 'days' | 'months' | 'years';
  type: string;
  details: string;
  provider: string;
}

// ============================================
// CATEGORY TYPES
// ============================================

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  parentId?: string;
  parent?: Category;
  children?: Category[];
  image?: string;
  icon?: string;
  bannerImage?: string;
  displayOrder: number;
  productCount: number;
  isActive: boolean;
  seo?: SEOData;
  filters?: CategoryFilter[];
  createdAt: string;
  updatedAt: string;
}

export interface CategoryFilter {
  id: string;
  name: string;
  slug: string;
  type: 'checkbox' | 'radio' | 'range' | 'color';
  values?: FilterValue[];
  min?: number;
  max?: number;
  step?: number;
}

export interface FilterValue {
  id: string;
  name: string;
  slug: string;
  count: number;
  color?: string;
  image?: string;
}

// ============================================
// BRAND TYPES
// ============================================

export interface Brand {
  id: string;
  name: string;
  slug: string;
  description?: string;
  logo: string;
  bannerImage?: string;
  website?: string;
  productCount: number;
  isFeatured: boolean;
  displayOrder: number;
  seo?: SEOData;
  createdAt: string;
  updatedAt: string;
}

// ============================================
// ORDER & CART TYPES
// ============================================

export interface CartItem {
  id: string;
  productId: string;
  variantId?: string;
  name: string;
  sku?: string;
  price: number;
  quantity: number;
  image?: string;
  stock: number;
  maxQuantity?: number;
  attributes?: Record<string, string>;
  product?: Product;
}

export interface Cart {
  id: string;
  userId?: string;
  sessionId?: string;
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  discount?: CartDiscount;
  createdAt: string;
  updatedAt: string;
}

export interface CartDiscount {
  code: string;
  amount: number;
  type: 'percentage' | 'fixed';
  description?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId?: string;
  customer: OrderCustomer;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  discount?: OrderDiscount;
  payment: OrderPayment;
  shippingInfo: OrderShipping;
  status: OrderStatus;
  notes?: string;
  ipAddress?: string;
  userAgent?: string;
  metadata?: Record<string, any>;
  createdAt: string;
  updatedAt: string;
  estimatedDelivery?: string;
  deliveredAt?: string;
  cancelledAt?: string;
  refundedAt?: string;
}

export type OrderStatus = 
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded'
  | 'failed';

export interface OrderCustomer {
  id?: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  company?: string;
  vatNumber?: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  variantId?: string;
  name: string;
  sku: string;
  price: number;
  quantity: number;
  total: number;
  image?: string;
  attributes?: Record<string, string>;
}

export interface OrderDiscount {
  code: string;
  amount: number;
  type: 'percentage' | 'fixed';
}

export interface OrderPayment {
  method: PaymentMethod;
  status: PaymentStatus;
  transactionId?: string;
  amount: number;
  currency: string;
  paymentDate?: string;
  paymentDetails?: Record<string, any>;
  gatewayResponse?: any;
}

export type PaymentMethod = 
  | 'payfast' 
  | 'credit_card' 
  | 'debit_card' 
  | 'eft' 
  | 'cash_on_delivery'
  | 'bank_transfer';

export type PaymentStatus = 
  | 'pending'
  | 'processing'
  | 'completed'
  | 'failed'
  | 'refunded'
  | 'cancelled';

export interface OrderShipping {
  method: ShippingMethod;
  cost: number;
  address: ShippingAddress;
  trackingNumber?: string;
  trackingUrl?: string;
  estimatedDelivery?: string;
  carrier?: string;
}

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  province: string;
  postalCode: string;
  country: string;
  company?: string;
}

export interface ShippingMethod {
  id: string;
  name: string;
  description?: string;
  cost: number;
  freeThreshold?: number;
  estimatedDays: string;
  isActive: boolean;
}

export interface PickupLocation {
  id: string;
  name: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
  phone?: string;
  hours?: Record<string, string>;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

// ============================================
// USER & AUTH TYPES
// ============================================

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  role: UserRole;
  isActive: boolean;
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
  lastLoginAt?: string;
  addresses?: UserAddress[];
  preferences?: UserPreferences;
}

export type UserRole = 'customer' | 'admin' | 'manager' | 'support';

export interface UserAddress {
  id: string;
  type: 'billing' | 'shipping';
  firstName: string;
  lastName: string;
  company?: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  province: string;
  postalCode: string;
  country: string;
  phone: string;
  isDefault: boolean;
}

export interface UserPreferences {
  newsletter: boolean;
  marketing: boolean;
  notifications: {
    orderUpdates: boolean;
    priceDrop: boolean;
    stockNotifications: boolean;
    promotions: boolean;
  };
  currency: string;
  language: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
  expiresIn: number;
}

// ============================================
// REVIEW & RATING TYPES
// ============================================

export interface Review {
  id: string;
  productId: string;
  userId: string;
  user?: User;
  rating: number;
  title?: string;
  comment: string;
  images?: string[];
  isVerifiedPurchase: boolean;
  helpfulCount: number;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  updatedAt: string;
}

export interface RatingSummary {
  average: number;
  total: number;
  breakdown: {
    1: number;
    2: number;
    3: number;
    4: number;
    5: number;
  };
}

// ============================================
// WISHLIST TYPES
// ============================================

export interface Wishlist {
  id: string;
  userId: string;
  items: WishlistItem[];
  createdAt: string;
  updatedAt: string;
}

export interface WishlistItem {
  id: string;
  productId: string;
  product?: Product;
  addedAt: string;
}

// ============================================
// DEALS & PROMOTIONS
// ============================================

export interface Deal {
  id: string;
  title: string;
  description?: string;
  type: 'daily_deal' | 'flash_sale' | 'clearance' | 'bundle';
  discountType: 'percentage' | 'fixed' | 'buy_x_get_y';
  discountValue: number;
  products: DealProduct[];
  startDate: string;
  endDate: string;
  isActive: boolean;
  priority: number;
  bannerImage?: string;
  conditions?: DealConditions;
  createdAt: string;
  updatedAt: string;
}

export interface DealProduct {
  productId: string;
  product?: Product;
  discountAmount?: number;
  isFeatured: boolean;
}

export interface DealConditions {
  minPurchase?: number;
  maxUsage?: number;
  usagePerCustomer?: number;
  products?: string[];
  categories?: string[];
  brands?: string[];
}

export interface Coupon {
  id: string;
  code: string;
  description?: string;
  discountType: 'percentage' | 'fixed' | 'free_shipping';
  discountValue: number;
  minPurchase?: number;
  maxDiscount?: number;
  startDate: string;
  endDate: string;
  usageLimit?: number;
  usageCount: number;
  usagePerCustomer?: number;
  products?: string[];
  categories?: string[];
  brands?: string[];
  isActive: boolean;
  isSingleUse: boolean;
  createdAt: string;
  updatedAt: string;
}

// ============================================
// SEARCH & FILTER TYPES
// ============================================

export interface SearchParams {
  query?: string;
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: 'price_asc' | 'price_desc' | 'newest' | 'rating' | 'popular';
  inStock?: boolean;
  onSale?: boolean;
  page?: number;
  limit?: number;
  attributes?: Record<string, string[]>;
}

export interface SearchResponse {
  products: Product[];
  total: number;
  page: number;
  pages: number;
  limit: number;
  filters: SearchFilters;
}

export interface SearchFilters {
  categories: Array<{ id: string; name: string; count: number }>;
  brands: Array<{ id: string; name: string; count: number }>;
  priceRange: { min: number; max: number };
  attributes: Record<string, Array<{ value: string; count: number }>>;
}

// ============================================
// ANALYTICS & REPORTING
// ============================================

export interface DashboardStats {
  totalSales: number;
  totalOrders: number;
  totalCustomers: number;
  totalProducts: number;
  monthlyRevenue: Array<{ month: string; revenue: number }>;
  topProducts: Array<{ product: Product; sales: number }>;
  recentOrders: Order[];
}

export interface SalesReport {
  period: string;
  totalRevenue: number;
  totalOrders: number;
  averageOrderValue: number;
  conversionRate: number;
  topCategories: Array<{ category: Category; revenue: number }>;
  topProducts: Array<{ product: Product; quantity: number; revenue: number }>;
}

// ============================================
// SEO & META TYPES
// ============================================

export interface SEOData {
  title?: string;
  description?: string;
  keywords?: string[];
  canonicalUrl?: string;
  ogImage?: string;
  ogTitle?: string;
  ogDescription?: string;
  twitterCard?: string;
  twitterSite?: string;
  structuredData?: Record<string, any>;
}

// ============================================
// API RESPONSE TYPES
// ============================================

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  errors?: Record<string, string[]>;
  meta?: {
    page?: number;
    pages?: number;
    total?: number;
    limit?: number;
  };
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    page: number;
    pages: number;
    total: number;
    limit: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// ============================================
// API ENDPOINT TYPES
// ============================================

export interface ApiEndpoints {
  // Products
  getProducts: (params: SearchParams) => Promise<ApiResponse<PaginatedResponse<Product>>>;
  getProduct: (id: string) => Promise<ApiResponse<Product>>;
  getRelatedProducts: (id: string) => Promise<ApiResponse<Product[]>>;
  
  // Categories
  getCategories: () => Promise<ApiResponse<Category[]>>;
  getCategory: (slug: string) => Promise<ApiResponse<Category>>;
  
  // Cart
  getCart: () => Promise<ApiResponse<Cart>>;
  addToCart: (item: Omit<CartItem, 'id'>) => Promise<ApiResponse<Cart>>;
  updateCartItem: (itemId: string, quantity: number) => Promise<ApiResponse<Cart>>;
  removeCartItem: (itemId: string) => Promise<ApiResponse<Cart>>;
  clearCart: () => Promise<ApiResponse<Cart>>;
  
  // Orders
  createOrder: (orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'updatedAt'>) => Promise<ApiResponse<Order>>;
  getOrders: (params?: { page?: number; limit?: number }) => Promise<ApiResponse<PaginatedResponse<Order>>>;
  getOrder: (id: string) => Promise<ApiResponse<Order>>;
  
  // Auth
  login: (credentials: { email: string; password: string }) => Promise<ApiResponse<AuthResponse>>;
  register: (userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>) => Promise<ApiResponse<AuthResponse>>;
  logout: () => Promise<ApiResponse>;
  
  // Reviews
  getProductReviews: (productId: string, params?: { page?: number; limit?: number }) => Promise<ApiResponse<PaginatedResponse<Review>>>;
  createReview: (review: Omit<Review, 'id' | 'createdAt' | 'updatedAt'>) => Promise<ApiResponse<Review>>;
  
  // Wishlist
  getWishlist: () => Promise<ApiResponse<Wishlist>>;
  addToWishlist: (productId: string) => Promise<ApiResponse<Wishlist>>;
  removeFromWishlist: (itemId: string) => Promise<ApiResponse<Wishlist>>;
  
  // Deals
  getActiveDeals: () => Promise<ApiResponse<Deal[]>>;
  getDeal: (id: string) => Promise<ApiResponse<Deal>>;
  
  // Search
  search: (params: SearchParams) => Promise<ApiResponse<SearchResponse>>;
  
  // Analytics (Admin only)
  getDashboardStats: () => Promise<ApiResponse<DashboardStats>>;
  getSalesReport: (params: { startDate: string; endDate: string }) => Promise<ApiResponse<SalesReport>>;
}

// ============================================
// UTILITY TYPES
// ============================================

export type Optional<T, K extends keyof T> = Pick<Partial<T>, K> & Omit<T, K>;
export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;
export type Nullable<T> = T | null;
export type Maybe<T> = T | undefined;

// ============================================
// ENUMS
// ============================================

export enum SortOrder {
  ASC = 'asc',
  DESC = 'desc'
}

export enum StockStatus {
  IN_STOCK = 'in_stock',
  OUT_OF_STOCK = 'out_of_stock',
  LOW_STOCK = 'low_stock',
  PRE_ORDER = 'pre_order'
}

export enum DiscountType {
  PERCENTAGE = 'percentage',
  FIXED = 'fixed',
  FREE_SHIPPING = 'free_shipping'
}

export enum ShippingStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  SHIPPED = 'shipped',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled'
}

// ============================================
// API ERROR TYPES
// ============================================

export interface ApiError {
  status: number;
  message: string;
  errors?: Record<string, string[]>;
  code?: string;
  timestamp: string;
  path: string;
}

export const ErrorCodes = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  NOT_FOUND: 'NOT_FOUND',
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
  PAYMENT_FAILED: 'PAYMENT_FAILED',
  OUT_OF_STOCK: 'OUT_OF_STOCK',
  INVALID_COUPON: 'INVALID_COUPON'
} as const;

export type ErrorCode = typeof ErrorCodes[keyof typeof ErrorCodes];

// ============================================
// EVENT TYPES
// ============================================

export interface CartUpdatedEvent {
  cart: Cart;
  changes: {
    added?: CartItem[];
    removed?: string[];
    updated?: { itemId: string; oldQuantity: number; newQuantity: number }[];
  };
}

export interface OrderCreatedEvent {
  order: Order;
  customer: User;
}

export interface ProductViewedEvent {
  productId: string;
  userId?: string;
  sessionId: string;
  timestamp: string;
}

export interface SearchPerformedEvent {
  query: string;
  filters: SearchParams;
  results: number;
  userId?: string;
  sessionId: string;
  timestamp: string;
}