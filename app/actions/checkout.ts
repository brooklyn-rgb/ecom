'use server';

import crypto from 'crypto';

export async function generatePayfastPayload(formData: any, summary: any, items: any[]) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  // 1. Prepare data - Using the summary.total which already handles FREE shipping and INCLUSIVE VAT
  const payfastData: Record<string, string> = {
    merchant_id: process.env.PAYFAST_MERCHANT_ID!,
    merchant_key: process.env.PAYFAST_MERCHANT_KEY!,
    return_url: `${baseUrl}/checkout/success`,
    cancel_url: `${baseUrl}/checkout/cancel`,
    notify_url: `${baseUrl}/api/hooks/payfast`, 

    name_first: formData.fullName.split(' ')[0],
    name_last: formData.fullName.split(' ').slice(1).join(' ') || 'Customer',
    email_address: formData.email,
    
    m_payment_id: `ORD-${Date.now()}`, 
    // This amount is taken directly from your frontend calculation (No extra VAT added)
    amount: parseFloat(summary.total).toFixed(2),
    item_name: `Store Order - ${items.length} items`,
  };

  // 2. Generate Signature (Crucial for 2025 PayFast Security)
  // This prevents users from changing the amount in the browser console.
  const signature = generateSignature(payfastData, process.env.PAYFAST_PASSPHRASE);
  payfastData['signature'] = signature;

  return {
    actionUrl: process.env.PAYFAST_URL || 'sandbox.payfast.co.za',
    payload: payfastData
  };
}

/**
 * Generates PayFast MD5 Signature
 */
function generateSignature(data: Record<string, string>, passphrase?: string): string {
  let queryString = '';
  Object.keys(data).forEach((key) => {
    if (data[key] !== '') {
      queryString += `${key}=${encodeURIComponent(data[key].trim()).replace(/%20/g, '+')}&`;
    }
  });

  // Remove last ampersand
  queryString = queryString.substring(0, queryString.length - 1);

  if (passphrase) {
    queryString += `&passphrase=${encodeURIComponent(passphrase.trim()).replace(/%20/g, '+')}`;
  }

  return crypto.createHash('md5').update(queryString).digest('hex');
}
