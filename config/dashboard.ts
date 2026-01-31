// config/dashboard.ts
export interface DashboardConfig {
  // General Settings
  name: string;
  version: string;
  environment: 'development' | 'staging' | 'production';
  
  // API Settings
  api: {
    baseUrl: string;
    timeout: number;
    retryAttempts: number;
    cacheDuration: number;
  };
  
  // Analytics & Reporting
  analytics: {
    enabled: boolean;
    provider: 'internal' | 'google-analytics' | 'mixpanel';
    trackingId?: string;
    events: {
      pageViews: boolean;
      userActions: boolean;
      ecommerce: boolean;
      errors: boolean;
    };
    retentionDays: number;
  };
  
  // Data Refresh
  refresh: {
    enabled: boolean;
    interval: number; // in milliseconds
    realtimeUpdates: boolean;
    webSocketUrl?: string;
  };
  
  // Charts & Visualization
  charts: {
    defaultType: 'line' | 'bar' | 'pie' | 'area';
    colorScheme: 'category10' | 'category20' | 'set1' | 'set2' | 'set3';
    animation: boolean;
    responsive: boolean;
    maxDataPoints: number;
  };
  
  // Data Export
  export: {
    enabled: boolean;
    formats: ('csv' | 'json' | 'pdf' | 'excel')[];
    maxRows: number;
    includeSensitiveData: boolean;
  };
  
  // User Permissions
  permissions: {
    roles: {
      admin: string[];
      manager: string[];
      staff: string[];
      viewer: string[];
    };
    features: {
      canEditProducts: boolean;
      canManageOrders: boolean;
      canViewAnalytics: boolean;
      canExportData: boolean;
      canManageUsers: boolean;
      canConfigureSettings: boolean;
    };
  };
  
  // Notifications
  notifications: {
    enabled: boolean;
    types: {
      email: boolean;
      inApp: boolean;
      push: boolean;
      sms: boolean;
    };
    events: {
      newOrder: boolean;
      lowStock: boolean;
      highRevenue: boolean;
      systemAlert: boolean;
      userActivity: boolean;
    };
  };
  
  // Cache Settings
  cache: {
    enabled: boolean;
    ttl: number; // Time to live in seconds
    strategy: 'memory' | 'redis' | 'database';
    redisUrl?: string;
  };
  
  // Security
  security: {
    require2FA: boolean;
    sessionTimeout: number; // in minutes
    maxLoginAttempts: number;
    ipWhitelist: string[];
    auditLog: boolean;
  };
  
  // Performance
  performance: {
    lazyLoad: boolean;
    virtualScroll: boolean;
    debounceSearch: number; // in milliseconds
    batchOperations: boolean;
    maxConcurrentRequests: number;
  };
  
  // UI/UX
  ui: {
    theme: 'light' | 'dark' | 'auto';
    language: 'en' | 'af' | 'zu';
    timezone: string;
    dateFormat: string;
    currency: string;
    compactMode: boolean;
    animations: boolean;
  };
  
  // Integrations
  integrations: {
    email: {
      provider: 'sendgrid' | 'mailgun' | 'smtp';
      fromEmail: string;
      fromName: string;
    };
    sms: {
      provider: 'twilio' | 'clickatell' | 'africastalking';
      enabled: boolean;
    };
    storage: {
      provider: 'local' | 's3' | 'cloudinary';
      bucket?: string;
      region?: string;
    };
  };
  
  // Monitoring & Alerts
  monitoring: {
    enabled: boolean;
    healthCheckInterval: number;
    alertThresholds: {
      cpu: number;
      memory: number;
      responseTime: number;
      errorRate: number;
    };
    notificationChannels: ('email' | 'slack' | 'discord' | 'webhook')[];
  };
}

// Default configuration
const defaultConfig: DashboardConfig = {
  // General Settings
  name: 'QuickShop Dashboard',
  version: '1.0.0',
  environment: (process.env.NODE_ENV as DashboardConfig['environment']) || 'development',
  
  // API Settings
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
    timeout: 30000,
    retryAttempts: 3,
    cacheDuration: 5 * 60 * 1000, // 5 minutes
  },
  
  // Analytics & Reporting
  analytics: {
    enabled: true,
    provider: 'internal',
    trackingId: process.env.GA_TRACKING_ID,
    events: {
      pageViews: true,
      userActions: true,
      ecommerce: true,
      errors: true,
    },
    retentionDays: 90,
  },
  
  // Data Refresh
  refresh: {
    enabled: true,
    interval: 30 * 1000, // 30 seconds
    realtimeUpdates: false,
    webSocketUrl: process.env.WS_URL,
  },
  
  // Charts & Visualization
  charts: {
    defaultType: 'line',
    colorScheme: 'category10',
    animation: true,
    responsive: true,
    maxDataPoints: 1000,
  },
  
  // Data Export
  export: {
    enabled: true,
    formats: ['csv', 'json', 'excel'],
    maxRows: 10000,
    includeSensitiveData: false,
  },
  
  // User Permissions
  permissions: {
    roles: {
      admin: ['*'],
      manager: [
        'dashboard.view',
        'products.manage',
        'orders.manage',
        'analytics.view',
        'export.data',
      ],
      staff: [
        'dashboard.view',
        'orders.manage',
        'products.view',
      ],
      viewer: [
        'dashboard.view',
        'analytics.view',
      ],
    },
    features: {
      canEditProducts: true,
      canManageOrders: true,
      canViewAnalytics: true,
      canExportData: true,
      canManageUsers: true,
      canConfigureSettings: true,
    },
  },
  
  // Notifications
  notifications: {
    enabled: true,
    types: {
      email: true,
      inApp: true,
      push: false,
      sms: false,
    },
    events: {
      newOrder: true,
      lowStock: true,
      highRevenue: true,
      systemAlert: true,
      userActivity: false,
    },
  },
  
  // Cache Settings
  cache: {
    enabled: true,
    ttl: 300, // 5 minutes
    strategy: 'memory',
    redisUrl: process.env.REDIS_URL,
  },
  
  // Security
  security: {
    require2FA: false,
    sessionTimeout: 60, // 1 hour
    maxLoginAttempts: 5,
    ipWhitelist: [],
    auditLog: true,
  },
  
  // Performance
  performance: {
    lazyLoad: true,
    virtualScroll: true,
    debounceSearch: 300,
    batchOperations: true,
    maxConcurrentRequests: 6,
  },
  
  // UI/UX
  ui: {
    theme: 'light',
    language: 'en',
    timezone: 'Africa/Johannesburg',
    dateFormat: 'YYYY-MM-DD',
    currency: 'ZAR',
    compactMode: false,
    animations: true,
  },
  
  // Integrations
  integrations: {
    email: {
      provider: 'sendgrid',
      fromEmail: process.env.EMAIL_FROM || 'noreply@quickshop.co.za',
      fromName: 'QuickShop Dashboard',
    },
    sms: {
      provider: 'twilio',
      enabled: false,
    },
    storage: {
      provider: 'local',
      bucket: process.env.STORAGE_BUCKET,
      region: process.env.STORAGE_REGION,
    },
  },
  
  // Monitoring & Alerts
  monitoring: {
    enabled: true,
    healthCheckInterval: 60 * 1000, // 1 minute
    alertThresholds: {
      cpu: 80, // 80%
      memory: 85, // 85%
      responseTime: 5000, // 5 seconds
      errorRate: 5, // 5%
    },
    notificationChannels: ['email', 'slack'],
  },
};

// Dashboard statistics configuration
export const dashboardStats = {
  // Time periods for analytics
  timePeriods: {
    today: 'Today',
    yesterday: 'Yesterday',
    last7Days: 'Last 7 days',
    last30Days: 'Last 30 days',
    thisMonth: 'This month',
    lastMonth: 'Last month',
    thisQuarter: 'This quarter',
    lastQuarter: 'Last quarter',
    thisYear: 'This year',
    lastYear: 'Last year',
    custom: 'Custom range',
  } as const,
  
  // Metrics to track
  metrics: {
    revenue: {
      name: 'Revenue',
      description: 'Total sales revenue',
      unit: 'ZAR',
      icon: '💰',
      color: '#10B981',
    },
    orders: {
      name: 'Orders',
      description: 'Total number of orders',
      unit: 'count',
      icon: '📦',
      color: '#3B82F6',
    },
    customers: {
      name: 'Customers',
      description: 'Total number of customers',
      unit: 'count',
      icon: '👥',
      color: '#8B5CF6',
    },
    products: {
      name: 'Products',
      description: 'Total number of products',
      unit: 'count',
      icon: '🛒',
      color: '#F59E0B',
    },
    conversion: {
      name: 'Conversion Rate',
      description: 'Visitor to customer conversion rate',
      unit: '%',
      icon: '📈',
      color: '#EF4444',
    },
    avgOrder: {
      name: 'Average Order Value',
      description: 'Average amount per order',
      unit: 'ZAR',
      icon: '📊',
      color: '#EC4899',
    },
  } as const,
  
  // Chart types for different metrics
  chartTypes: {
    revenue: 'area',
    orders: 'bar',
    customers: 'line',
    products: 'bar',
    conversion: 'line',
    avgOrder: 'line',
  } as const,
  
  // Default dashboard widgets
  widgets: [
    {
      id: 'revenue-overview',
      title: 'Revenue Overview',
      type: 'chart',
      size: 'large',
      metric: 'revenue',
      period: 'last30Days',
      position: { x: 0, y: 0, w: 6, h: 4 },
    },
    {
      id: 'order-stats',
      title: 'Order Statistics',
      type: 'stats',
      size: 'medium',
      metrics: ['orders', 'avgOrder'],
      period: 'last7Days',
      position: { x: 6, y: 0, w: 3, h: 4 },
    },
    {
      id: 'top-products',
      title: 'Top Selling Products',
      type: 'table',
      size: 'medium',
      limit: 10,
      period: 'last30Days',
      position: { x: 9, y: 0, w: 3, h: 4 },
    },
    {
      id: 'customer-growth',
      title: 'Customer Growth',
      type: 'chart',
      size: 'medium',
      metric: 'customers',
      period: 'last30Days',
      position: { x: 0, y: 4, w: 4, h: 3 },
    },
    {
      id: 'conversion-rate',
      title: 'Conversion Rate',
      type: 'chart',
      size: 'small',
      metric: 'conversion',
      period: 'last30Days',
      position: { x: 4, y: 4, w: 2, h: 3 },
    },
    {
      id: 'recent-orders',
      title: 'Recent Orders',
      type: 'table',
      size: 'large',
      limit: 5,
      period: 'today',
      position: { x: 6, y: 4, w: 6, h: 3 },
    },
  ] as const,
  
  // Alert thresholds
  alerts: {
    revenueDrop: {
      threshold: -20, // 20% drop
      period: 'last7Days',
      severity: 'high',
    },
    lowStock: {
      threshold: 10, // Less than 10 items
      severity: 'medium',
    },
    highRefundRate: {
      threshold: 10, // More than 10% refunds
      period: 'last30Days',
      severity: 'high',
    },
    slowOrders: {
      threshold: 24, // Orders not processed in 24 hours
      severity: 'medium',
    },
  } as const,
} as const;

// Dashboard routes and navigation
export const dashboardRoutes = {
  main: [
    {
      path: '/dashboard',
      name: 'Overview',
      icon: '📊',
      permissions: ['dashboard.view'],
    },
    {
      path: '/dashboard/products',
      name: 'Products',
      icon: '🛒',
      permissions: ['products.view'],
      children: [
        { path: '/dashboard/products', name: 'All Products' },
        { path: '/dashboard/products/new', name: 'Add New' },
        { path: '/dashboard/products/categories', name: 'Categories' },
        { path: '/dashboard/products/inventory', name: 'Inventory' },
      ],
    },
    {
      path: '/dashboard/orders',
      name: 'Orders',
      icon: '📦',
      permissions: ['orders.view'],
      children: [
        { path: '/dashboard/orders', name: 'All Orders' },
        { path: '/dashboard/orders/pending', name: 'Pending' },
        { path: '/dashboard/orders/processing', name: 'Processing' },
        { path: '/dashboard/orders/shipped', name: 'Shipped' },
      ],
    },
    {
      path: '/dashboard/customers',
      name: 'Customers',
      icon: '👥',
      permissions: ['customers.view'],
    },
    {
      path: '/dashboard/analytics',
      name: 'Analytics',
      icon: '📈',
      permissions: ['analytics.view'],
      children: [
        { path: '/dashboard/analytics/sales', name: 'Sales' },
        { path: '/dashboard/analytics/customers', name: 'Customers' },
        { path: '/dashboard/analytics/products', name: 'Products' },
        { path: '/dashboard/analytics/traffic', name: 'Traffic' },
      ],
    },
    {
      path: '/dashboard/reports',
      name: 'Reports',
      icon: '📋',
      permissions: ['reports.view'],
    },
  ],
  
  settings: [
    {
      path: '/dashboard/settings',
      name: 'Settings',
      icon: '⚙️',
      permissions: ['settings.view'],
      children: [
        { path: '/dashboard/settings/general', name: 'General' },
        { path: '/dashboard/settings/payments', name: 'Payments' },
        { path: '/dashboard/settings/shipping', name: 'Shipping' },
        { path: '/dashboard/settings/taxes', name: 'Taxes' },
        { path: '/dashboard/settings/users', name: 'Users' },
        { path: '/dashboard/settings/api', name: 'API Keys' },
      ],
    },
  ],
} as const;

// Data table configurations
export const tableConfig = {
  // Pagination
  pagination: {
    defaultPageSize: 20,
    pageSizeOptions: [10, 20, 50, 100],
    showSizeChanger: true,
    showQuickJumper: true,
  },
  
  // Sorting
  sorting: {
    defaultSortField: 'createdAt',
    defaultSortOrder: 'desc' as const,
  },
  
  // Search
  search: {
    debounce: 300,
    minLength: 2,
    fields: ['name', 'email', 'orderNumber', 'sku'],
  },
  
  // Export
  export: {
    maxRows: 10000,
    formats: ['csv', 'json', 'excel'] as const,
  },
  
  // Column configurations by entity
  columns: {
    products: [
      { key: 'name', title: 'Product Name', sortable: true, filterable: true },
      { key: 'sku', title: 'SKU', sortable: true, filterable: true },
      { key: 'category', title: 'Category', sortable: true, filterable: true },
      { key: 'price', title: 'Price', sortable: true, type: 'currency' },
      { key: 'stock', title: 'Stock', sortable: true, type: 'number' },
      { key: 'status', title: 'Status', sortable: true, type: 'badge' },
      { key: 'actions', title: 'Actions', type: 'actions' },
    ],
    orders: [
      { key: 'orderNumber', title: 'Order #', sortable: true, filterable: true },
      { key: 'customer', title: 'Customer', sortable: true, filterable: true },
      { key: 'total', title: 'Total', sortable: true, type: 'currency' },
      { key: 'status', title: 'Status', sortable: true, type: 'badge' },
      { key: 'createdAt', title: 'Date', sortable: true, type: 'date' },
      { key: 'payment', title: 'Payment', sortable: true, type: 'badge' },
      { key: 'actions', title: 'Actions', type: 'actions' },
    ],
    customers: [
      { key: 'name', title: 'Name', sortable: true, filterable: true },
      { key: 'email', title: 'Email', sortable: true, filterable: true },
      { key: 'phone', title: 'Phone', sortable: true, filterable: true },
      { key: 'orders', title: 'Orders', sortable: true, type: 'number' },
      { key: 'totalSpent', title: 'Total Spent', sortable: true, type: 'currency' },
      { key: 'lastOrder', title: 'Last Order', sortable: true, type: 'date' },
      { key: 'actions', title: 'Actions', type: 'actions' },
    ],
  },
} as const;

// Helper functions
export const dashboardUtils = {
  // Get environment-specific configuration
  getConfig(): DashboardConfig {
    const config = { ...defaultConfig };
    
    // Apply environment-specific overrides
    switch (config.environment) {
      case 'production':
        config.cache.strategy = 'redis';
        config.performance.maxConcurrentRequests = 10;
        config.security.require2FA = true;
        config.notifications.types.sms = true;
        break;
        
      case 'staging':
        config.cache.ttl = 60; // 1 minute
        config.analytics.enabled = false;
        break;
        
      case 'development':
        config.refresh.interval = 5000; // 5 seconds
        config.cache.enabled = false;
        config.performance.lazyLoad = false;
        break;
    }
    
    return config;
  },
  
  // Check if feature is enabled
  isFeatureEnabled(feature: keyof DashboardConfig['permissions']['features']): boolean {
    const config = this.getConfig();
    return config.permissions.features[feature];
  },
  
  // Check user permissions
  hasPermission(role: keyof DashboardConfig['permissions']['roles'], permission: string): boolean {
    const config = this.getConfig();
    const rolePermissions = config.permissions.roles[role];
    return rolePermissions.includes('*') || rolePermissions.includes(permission);
  },
  
  // Format currency
  formatCurrency(amount: number): string {
    const config = this.getConfig();
    return new Intl.NumberFormat('en-ZA', {
      style: 'currency',
      currency: config.ui.currency,
      minimumFractionDigits: 2,
    }).format(amount);
  },
  
  // Format date
  formatDate(date: Date | string): string {
    const config = this.getConfig();
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    
    return new Intl.DateTimeFormat('en-ZA', {
      timeZone: config.ui.timezone,
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(dateObj);
  },
  
  // Get metric configuration
  getMetricConfig(metric: keyof typeof dashboardStats.metrics) {
    return dashboardStats.metrics[metric];
  },
  
  // Calculate percentage change
  calculateChange(current: number, previous: number): number {
    if (previous === 0) return 0;
    return ((current - previous) / previous) * 100;
  },
  
  // Generate dashboard widget ID
  generateWidgetId(type: string): string {
    return `${type}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  },
  
  // Validate dashboard configuration
  validateConfig(config: DashboardConfig): string[] {
    const errors: string[] = [];
    
    if (!config.api.baseUrl) errors.push('API base URL is required');
    if (config.api.timeout < 1000) errors.push('API timeout must be at least 1000ms');
    if (config.refresh.interval < 1000) errors.push('Refresh interval must be at least 1000ms');
    if (config.security.sessionTimeout < 5) errors.push('Session timeout must be at least 5 minutes');
    
    return errors;
  },
};

// Export default configuration
export const dashboardConfig = dashboardUtils.getConfig();

// Type exports
export type DashboardMetric = keyof typeof dashboardStats.metrics;
export type TimePeriod = keyof typeof dashboardStats.timePeriods;
export type WidgetType = 'chart' | 'stats' | 'table' | 'metric';
export type AlertSeverity = 'low' | 'medium' | 'high' | 'critical';