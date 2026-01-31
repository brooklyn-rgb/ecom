// lib/utils/payfast.ts
import crypto from 'crypto';
import queryString from 'querystring';

export interface PayFastPaymentData {
  orderId: string;
  orderNumber: string;
  amount: number;
  customer: {
    name: string;
    email: string;
    phone?: string;
  };
  itemName: string;
  itemDescription?: string;
}

export const createPayFastPayment = async (data: PayFastPaymentData) => {
  const merchantId = process.env.PAYFAST_MERCHANT_ID;
  const merchantKey = process.env.PAYFAST_MERCHANT_KEY;
  const returnUrl = process.env.PAYFAST_RETURN_URL || 'https://yourdomain.com/payment/success';
  const cancelUrl = process.env.PAYFAST_CANCEL_URL || 'https://yourdomain.com/payment/cancel';
  const notifyUrl = process.env.PAYFAST_ITN_URL || 'https://yourdomain.com/api/payfast/webhook';
  
  if (!merchantId || !merchantKey) {
    throw new Error('PayFast credentials not configured');
  }
  
  // Prepare PayFast data object
  const payfastData: Record<string, string> = {
    merchant_id: merchantId,
    merchant_key: merchantKey,
    return_url: returnUrl,
    cancel_url: cancelUrl,
    notify_url: notifyUrl,
    m_payment_id: data.orderId,
    amount: data.amount.toFixed(2),
    item_name: data.itemName,
    item_description: data.itemDescription || `Order #${data.orderNumber}`,
    name_first: data.customer.name.split(' ')[0],
    name_last: data.customer.name.split(' ').slice(1).join(' ') || data.customer.name,
    email_address: data.customer.email,
    cell_number: data.customer.phone || '',
  };
  
  // Remove empty values
  Object.keys(payfastData).forEach(key => {
    if (!payfastData[key]) {
      delete payfastData[key];
    }
  });
  
  // Generate signature
  const signature = generateSignature(payfastData);
  payfastData.signature = signature;
  
  // Create payment URL
  const payfastUrl = process.env.PAYFAST_ENV === 'sandbox' 
    ? 'https://sandbox.payfast.co.za/eng/process'
    : 'https://www.payfast.co.za/eng/process';
  
  // Return the payment URL
  const queryParams = queryString.stringify(payfastData);
  return `${payfastUrl}?${queryParams}`;
};

function generateSignature(data: Record<string, string>): string {
  const passphrase = process.env.PAYFAST_PASSPHRASE;
  
  // Create parameter string in alphabetical order
  const paramString = Object.keys(data)
    .sort()
    .filter(key => data[key] !== '')
    .map(key => `${key}=${encodeURIComponent(data[key]).replace(/%20/g, '+')}`)
    .join('&');
  
  // Add passphrase if exists
  const checkString = passphrase 
    ? `${paramString}&passphrase=${encodeURIComponent(passphrase)}`
    : paramString;
  
  // Generate MD5 hash
  return crypto.createHash('md5').update(checkString).digest('hex');
}