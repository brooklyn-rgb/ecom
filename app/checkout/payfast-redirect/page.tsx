'use client';

import { useEffect, useRef } from 'react';
import { createPayFastPayment } from '@/lib/utils/payfast';
import { LoadingOverlay } from '@/components/shared/ui/LoadingSkeleton';

export default function PayFastRedirect() {
  const formRef = useRef<HTMLFormElement>(null);

  // Example data (In production, fetch this from your order state/API)
  const paymentData = createPayFastPayment({
    amount: '450.00',
    item_name: 'Order #TAL-251217-X8K2',
    name_first: 'John',
    name_last: 'Doe',
    email_address: 'john@doe.com',
  });

  useEffect(() => {
    // Auto-submit form to redirect to PayFast
    if (formRef.current) {
      formRef.current.submit();
    }
  }, []);

  const isSandbox = process.env.NEXT_PUBLIC_PAYFAST_SANDBOX === 'true';
  const payFastUrl = isSandbox 
    ? 'sandbox.payfast.co.za' 
    : 'www.payfast.co.za';

  return (
    <>
      <LoadingOverlay message="Redirecting to secure payment..." />
      
      <form action={payFastUrl} method="POST" ref={formRef} className="hidden">
        {Object.entries(paymentData).map(([key, value]) => (
          <input key={key} type="hidden" name={key} value={value} />
        ))}
      </form>
    </>
  );
}
