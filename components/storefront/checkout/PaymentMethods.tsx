'use client';

import { useState } from 'react';
import { 
  CreditCard, 
  Building, 
  Lock, 
  Smartphone,
  Check,
  Info,
  Shield 
} from 'lucide-react';
import { Button } from '@/components/shared/ui/Button';

// 1. Define the union type for consistency across your app
export type PaymentMethodType = 'payfast' | 'credit-card' | 'eft' | 'mobicred';

interface PaymentMethodsProps {
  selected: PaymentMethodType;
  onSelect: (method: PaymentMethodType) => void;
  onNext: () => void;
  onBack: () => void;
  isProcessing?: boolean;
}

const paymentMethods = [
  {
    id: 'payfast' as const,
    name: 'PayFast Secure',
    description: 'Instant payment via Card, Instant EFT, or SnapScan',
    icon: <Lock className="w-6 h-6" />,
    recommended: true,
    color: 'bg-green-50 text-green-600 border-green-200'
  },
  {
    id: 'credit-card' as const,
    name: 'Direct Credit/Debit Card',
    description: 'Securely pay with Visa or Mastercard',
    icon: <CreditCard className="w-6 h-6" />,
    recommended: false,
    color: 'bg-blue-50 text-blue-600 border-blue-200',
  },
  {
    id: 'eft' as const,
    name: 'Manual Bank Transfer (EFT)',
    description: 'Pay via banking app. 24-48h processing time.',
    icon: <Building className="w-6 h-6" />,
    recommended: false,
    color: 'bg-purple-50 text-purple-600 border-purple-200',
  },
  {
    id: 'mobicred' as const,
    name: 'Mobicred',
    description: 'Buy now, pay monthly in installments',
    icon: <Smartphone className="w-6 h-6" />,
    recommended: true,
    color: 'bg-orange-50 text-orange-600 border-orange-200'
  },
];

export default function PaymentMethods({ 
  selected, 
  onSelect, 
  onNext,   
  onBack,
  isProcessing = false
}: PaymentMethodsProps) {
  
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiry: '',
    cvv: '',
    cardholder: ''
  });

  const handleCardInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let formattedValue = value;

    if (name === 'cardNumber') {
      const cleaned = value.replace(/\s+/g, '').replace(/\D/g, '');
      formattedValue = cleaned.replace(/(\d{4})/g, '$1 ').trim().slice(0, 19);
    }
    
    if (name === 'expiry') {
      const cleaned = value.replace(/\D/g, '');
      formattedValue = cleaned.length >= 2 ? `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}` : cleaned;
      formattedValue = formattedValue.slice(0, 5);
    }
    
    if (name === 'cvv') formattedValue = value.replace(/\D/g, '').slice(0, 4);

    setCardDetails(prev => ({ ...prev, [name]: formattedValue }));
  };

  const handleSubmit = () => {
    if (selected === 'credit-card') {
      if (!cardDetails.cardNumber || cardDetails.cardNumber.length < 16) {
        alert('Please enter valid card details');
        return;
      }
    }
    onNext(); 
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border p-6 md:p-8 space-y-6">
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Payment Method</h3>
        <p className="text-gray-600">Select how you would like to complete your purchase.</p>
      </div>

      <div className="grid gap-4">
        {paymentMethods.map((method) => (
          <div key={method.id}>
            <label
              className={`
                flex items-start justify-between p-5 border-2 rounded-2xl cursor-pointer transition-all
                ${selected === method.id 
                  ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-100' 
                  : 'border-gray-100 hover:border-gray-200'}
              `}
              onClick={() => onSelect(method.id)}
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl ${method.color}`}>
                  {method.icon}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-900">{method.name}</span>
                    {method.recommended && (
                      <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[10px] font-black uppercase tracking-wider rounded-full">
                        Recommended
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 mt-1">{method.description}</p>
                </div>
              </div>

              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                selected === method.id ? 'border-blue-600 bg-blue-600' : 'border-gray-200'
              }`}>
                {selected === method.id && <div className="w-2 h-2 bg-white rounded-full" />}
              </div>
            </label>

            {/* Direct Card Form UI (Only if Card is selected) */}
            {selected === 'credit-card' && method.id === 'credit-card' && (
              <div className="mt-4 p-6 bg-gray-50 rounded-2xl border border-gray-200 space-y-4 animate-in fade-in slide-in-from-top-2">
                <div className="grid gap-4">
                  <input
                    name="cardNumber"
                    placeholder="Card Number (0000 0000 0000 0000)"
                    value={cardDetails.cardNumber}
                    onChange={handleCardInputChange}
                    className="w-full p-3 border rounded-lg"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      name="expiry"
                      placeholder="MM/YY"
                      value={cardDetails.expiry}
                      onChange={handleCardInputChange}
                      className="w-full p-3 border rounded-lg"
                    />
                    <input
                      name="cvv"
                      placeholder="CVV"
                      value={cardDetails.cvv}
                      onChange={handleCardInputChange}
                      className="w-full p-3 border rounded-lg"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex gap-4 pt-8 border-t">
        <Button 
          variant="outline" 
          onClick={onBack} 
          className="flex-1 h-14 rounded-xl font-bold uppercase tracking-tight"
          disabled={isProcessing}
        >
          Back
        </Button>
        <Button 
          variant="primary" 
          onClick={handleSubmit} 
          className="flex-1 h-14 rounded-xl font-bold uppercase tracking-tight bg-blue-600 hover:bg-blue-700"
          isLoading={isProcessing}
        >
          Review Order
        </Button>
      </div>

      <div className="flex items-center justify-center gap-2 text-gray-400">
        <Shield className="w-4 h-4" />
        <span className="text-[10px] font-bold uppercase tracking-widest">PCI-DSS Compliant Gateway</span>
      </div>
    </div>
  );
}
