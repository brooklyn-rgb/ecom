// lib/models/DashboardStats.ts
import mongoose from 'mongoose';

const DashboardStatsSchema = new mongoose.Schema({
  totalRevenue: {
    type: Number,
    default: 0,
  },
  totalOrders: {
    type: Number,
    default: 0,
  },
  totalProducts: {
    type: Number,
    default: 0,
  },
  monthlyRevenue: [{
    month: String,
    revenue: Number,
    orders: Number,
  }],
  topProducts: [{
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
    },
    name: String,
    sales: Number,
    revenue: Number,
  }],
  recentOrders: [{
    orderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order',
    },
    orderNumber: String,
    customer: String,
    amount: Number,
    status: String,
  }],
  lastUpdated: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.DashboardStats || mongoose.model('DashboardStats', DashboardStatsSchema);