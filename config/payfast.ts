// config/payfast.ts
export interface PayFastConfig {
  // Merchant Credentials
  merchantId: string;
  merchantKey: string;
  passphrase?: string;
  
  // Environment
  env: 'sandbox' | 'production';
  
  // URLs
  returnUrl: string;
  cancelUrl: string;
  notifyUrl: string;
  itnUrl?: string;
  
  // Payment Settings
  paymentMethod: 'eft' | 'cc' | 'dc' | 'mp' | 'mc' | 'sc' | 'ss' | 'zp';
  subscriptionType?: number;
  frequency?: number;
  cycles?: number;
  
  // Security
  securityHeaders: boolean;
  validateIPN: boolean;
  ipnWhitelist: string[];
  
  // Transaction Settings
  emailConfirmation: boolean;
  confirmationAddress: string;
  paymentMethodDetails: boolean;
  
  // Currency & Locale
  currency: 'ZAR';
  locale: 'en-ZA' | 'af-ZA' | 'zu-ZA';
  country: 'ZAF';
  
  // Timeout Settings
  timeout: number;
  retryAttempts: number;
  retryDelay: number;
}

// Default configuration
const defaultConfig: PayFastConfig = {
  // Required credentials (should be set via environment variables)
  merchantId: process.env.PAYFAST_MERCHANT_ID || '',
  merchantKey: process.env.PAYFAST_MERCHANT_KEY || '',
  passphrase: process.env.PAYFAST_PASSPHRASE,
  
  // Environment
  env: (process.env.NODE_ENV === 'production' ? 'production' : 'sandbox') as 'sandbox' | 'production',
  
  // URLs
  returnUrl: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/checkout/confirmation`,
  cancelUrl: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/cart`,
  notifyUrl: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/payfast/notify`,
  itnUrl: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/payfast/itn`,
  
  // Payment Settings
  paymentMethod: 'eft',
  subscriptionType: 0,
  frequency: 3,
  cycles: 0,
  
  // Security
  securityHeaders: true,
  validateIPN: true,
  ipnWhitelist: [
    'www.payfast.co.za',
    'sandbox.payfast.co.za',
    'w1w.payfast.co.za',
    'w2w.payfast.co.za',
  ],
  
  // Transaction Settings
  emailConfirmation: true,
  confirmationAddress: process.env.PAYFAST_CONFIRMATION_EMAIL || '',
  paymentMethodDetails: true,
  
  // Currency & Locale
  currency: 'ZAR',
  locale: 'en-ZA',
  country: 'ZAF',
  
  // Timeout Settings
  timeout: 30000, // 30 seconds
  retryAttempts: 3,
  retryDelay: 5000, // 5 seconds
};

// Validate configuration
export function validatePayFastConfig(config: PayFastConfig): void {
  const errors: string[] = [];

  if (!config.merchantId) errors.push('PAYFAST_MERCHANT_ID is required');
  if (!config.merchantKey) errors.push('PAYFAST_MERCHANT_KEY is required');
  if (!config.returnUrl) errors.push('returnUrl is required');
  if (!config.cancelUrl) errors.push('cancelUrl is required');
  if (!config.notifyUrl) errors.push('notifyUrl is required');
  
  if (!config.returnUrl.startsWith('http')) errors.push('returnUrl must be a valid URL');
  if (!config.cancelUrl.startsWith('http')) errors.push('cancelUrl must be a valid URL');
  
  if (errors.length > 0) {
    throw new Error(`PayFast configuration error: ${errors.join(', ')}`);
  }
}

// Get environment-specific configuration
export function getPayFastConfig(): PayFastConfig {
  const config = { ...defaultConfig };
  
  // Override with environment-specific settings
  if (config.env === 'production') {
    // Production-specific settings
    config.securityHeaders = true;
    config.validateIPN = true;
    config.timeout = 60000; // 60 seconds for production
    
    // Validate production configuration
    if (!config.passphrase) {
      console.warn('⚠️ PAYFAST_PASSPHRASE is recommended for production');
    }
  } else {
    // Sandbox-specific settings
    config.securityHeaders = false;
    config.validateIPN = false;
    console.log('🔧 PayFast sandbox mode enabled');
  }
  
  return config;
}

// Get PayFast endpoints
export const payfastEndpoints = {
  sandbox: {
    process: 'https://sandbox.payfast.co.za/eng/process',
    query: 'https://sandbox.payfast.co.za/eng/query/validate',
    itn: 'https://sandbox.payfast.co.za/eng/query/validate',
  },
  production: {
    process: 'https://www.payfast.co.za/eng/process',
    query: 'https://www.payfast.co.za/eng/query/validate',
    itn: 'https://www.payfast.co.za/eng/query/validate',
  },
} as const;

// Get endpoint URLs
export function getPayFastEndpoint(type: keyof typeof payfastEndpoints.sandbox): string {
  const config = getPayFastConfig();
  const endpoints = config.env === 'production' ? payfastEndpoints.production : payfastEndpoints.sandbox;
  return endpoints[type];
}

// Payment status mapping
export const paymentStatus = {
  'COMPLETE': {
    status: 'completed',
    description: 'Payment completed successfully',
    orderStatus: 'processing',
    color: 'green',
  },
  'PENDING': {
    status: 'pending',
    description: 'Payment is pending',
    orderStatus: 'pending',
    color: 'yellow',
  },
  'FAILED': {
    status: 'failed',
    description: 'Payment failed',
    orderStatus: 'failed',
    color: 'red',
  },
  'CANCELLED': {
    status: 'cancelled',
    description: 'Payment was cancelled',
    orderStatus: 'cancelled',
    color: 'gray',
  },
  'NOT_FOUND': {
    status: 'not_found',
    description: 'Payment not found',
    orderStatus: 'pending',
    color: 'orange',
  },
} as const;

// Payment method mapping
export const paymentMethods = {
  eft: {
    name: 'EFT',
    description: 'Electronic Funds Transfer',
    icon: '🏦',
    fee: 0,
    processingTime: '2-3 business days',
  },
  cc: {
    name: 'Credit Card',
    description: 'Visa, Mastercard, American Express',
    icon: '💳',
    fee: 2.9,
    processingTime: 'Instant',
  },
  dc: {
    name: 'Debit Card',
    description: 'Debit Card',
    icon: '💳',
    fee: 1.9,
    processingTime: 'Instant',
  },
  mp: {
    name: 'Masterpass',
    description: 'Masterpass Digital Wallet',
    icon: '📱',
    fee: 0,
    processingTime: 'Instant',
  },
  mc: {
    name: 'Mobicred',
    description: 'Mobicred Credit Facility',
    icon: '📱',
    fee: 0,
    processingTime: 'Instant',
  },
  sc: {
    name: 'S Code',
    description: 'S Code Payment',
    icon: '📱',
    fee: 0,
    processingTime: 'Instant',
  },
  ss: {
    name: 'SnapScan',
    description: 'SnapScan Mobile Payments',
    icon: '📱',
    fee: 0,
    processingTime: 'Instant',
  },
  zp: {
    name: 'Zapper',
    description: 'Zapper Mobile Payments',
    icon: '📱',
    fee: 0,
    processingTime: 'Instant',
  },
} as const;

// Webhook/IPN security
export const ipnSecurity = {
  // IPN validation timeout (in milliseconds)
  validationTimeout: 30000,
  
  // Maximum retries for IPN validation
  maxRetries: 3,
  
  // IPN status codes
  statusCodes: {
    VALID: 'VALID',
    INVALID: 'INVALID',
    DUPLICATE: 'DUPLICATE',
    EXPIRED: 'EXPIRED',
  },
  
  // Required IPN fields
  requiredFields: [
    'm_payment_id',
    'pf_payment_id',
    'payment_status',
    'item_name',
    'amount_gross',
    'amount_fee',
    'amount_net',
  ],
} as const;

// Currency formatting for ZAR
export const currencyFormat = {
  symbol: 'R',
  decimalSeparator: '.',
  thousandSeparator: ',',
  precision: 2,
  format: (amount: number): string => {
    return `R ${amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
  },
  parse: (formatted: string): number => {
    return parseFloat(formatted.replace(/[R\s,]/g, ''));
  },
} as const;

// Transaction limits
export const transactionLimits = {
  minAmount: 1.00, // Minimum R1.00
  maxAmount: 100000.00, // Maximum R100,000.00
  dailyLimit: 500000.00, // Daily limit per merchant
  monthlyLimit: 10000000.00, // Monthly limit per merchant
} as const;

// Error messages
export const payfastErrors = {
  INVALID_MERCHANT: 'Invalid merchant credentials',
  INVALID_SIGNATURE: 'Invalid payment signature',
  INVALID_AMOUNT: 'Invalid payment amount',
  DUPLICATE_TRANSACTION: 'Duplicate transaction detected',
  EXPIRED_TRANSACTION: 'Transaction has expired',
  INSUFFICIENT_FUNDS: 'Insufficient funds',
  PAYMENT_DECLINED: 'Payment was declined',
  NETWORK_ERROR: 'Network error occurred',
  TIMEOUT: 'Transaction timeout',
  UNKNOWN_ERROR: 'An unknown error occurred',
} as const;

// Helper functions
export const payfastUtils = {
  // Generate a unique payment ID
  generatePaymentId: (orderNumber: string): string => {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 10);
    return `${orderNumber}-${timestamp}-${random}`.toUpperCase();
  },
  
  // Validate payment amount
  validateAmount: (amount: number): boolean => {
    return amount >= transactionLimits.minAmount && amount <= transactionLimits.maxAmount;
  },
  
  // Calculate PayFast fees
  calculateFees: (amount: number, method: keyof typeof paymentMethods = 'eft'): number => {
    const methodFee = paymentMethods[method].fee || 0;
    const percentageFee = (amount * methodFee) / 100;
    
    // PayFast fixed fees (in cents)
    let fixedFee = 0;
    if (amount <= 300) fixedFee = 3.00;
    else if (amount <= 600) fixedFee = 4.50;
    else if (amount <= 1000) fixedFee = 6.00;
    else fixedFee = 6.00 + (amount - 1000) * 0.005;
    
    return parseFloat((percentageFee + fixedFee).toFixed(2));
  },
  
  // Format amount for PayFast
  formatAmount: (amount: number): string => {
    return amount.toFixed(2);
  },
  
  // Get payment method name
  getPaymentMethodName: (code: string): string => {
    return paymentMethods[code as keyof typeof paymentMethods]?.name || 'Unknown';
  },
  
  // Check if environment is sandbox
  isSandbox: (): boolean => {
    return getPayFastConfig().env === 'sandbox';
  },
};

// Export default configuration
export const payfastConfig = getPayFastConfig();

// Type exports
export type PaymentStatus = keyof typeof paymentStatus;
export type PaymentMethod = keyof typeof paymentMethods;
export type IPNStatus = keyof typeof ipnSecurity.statusCodes;