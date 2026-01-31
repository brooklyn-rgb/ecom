// app/api/payfast/generate-signature/route.ts
import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { data } = body;
    
    if (!data || typeof data !== 'object') {
      return NextResponse.json(
        { success: false, error: 'Invalid data provided' },
        { status: 400 }
      );
    }
    
    // Get PayFast configuration
    const passphrase = process.env.PAYFAST_PASSPHRASE || '';
    
    // Generate signature
    const signature = generatePayFastSignature(data, passphrase);
    
    return NextResponse.json({
      success: true,
      signature,
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('Signature generation error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to generate signature',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

// Generate PayFast signature
function generatePayFastSignature(data: Record<string, any>, passphrase: string): string {
  // Create parameter string
  let pfOutput = '';
  
  // Sort keys alphabetically
  const keys = Object.keys(data).sort();
  
  // Build parameter string
  for (const key of keys) {
    if (data[key] !== '' && data[key] !== null && data[key] !== undefined) {
      pfOutput += `${key}=${encodeURIComponent(data[key].toString().trim()).replace(/%20/g, '+')}&`;
    }
  }
  
  // Remove last ampersand
  pfOutput = pfOutput.slice(0, -1);
  
  // Add passphrase if provided
  if (passphrase && passphrase.trim() !== '') {
    pfOutput += `&passphrase=${encodeURIComponent(passphrase.trim()).replace(/%20/g, '+')}`;
  }
  
  // Generate MD5 hash
  return crypto.createHash('md5').update(pfOutput).digest('hex');
}

// GET endpoint for testing
export async function GET(request: NextRequest) {
  return NextResponse.json({
    service: 'PayFast Signature Generator',
    status: 'active',
    environment: process.env.NODE_ENV,
    timestamp: new Date().toISOString(),
    instructions: 'POST JSON with { data: { your_payfast_data } } to generate signature',
    example: {
      data: {
        merchant_id: '10000100',
        merchant_key: '46f0cd694581a',
        amount: '100.00',
        item_name: 'Test Product'
      }
    }
  });
}