'use client';

import { useState, useEffect } from 'react';
import { Truck, Clock, Check, User, Mail, MapPin, Phone, Building2 } from 'lucide-react';

export type DeliveryMethod = 'standard' | 'express' | 'overnight';

interface ShippingFormProps {
  initialData: any;
  subtotal: number;
  onSubmit: (data: any) => void;
}

const SouthAfricanProvinces = [
  { code: 'WC', name: 'Western Cape' },
  { code: 'GP', name: 'Gauteng' },
  { code: 'KZN', name: 'KwaZulu-Natal' },
  { code: 'EC', name: 'Eastern Cape' },
  { code: 'FS', name: 'Free State' },
  { code: 'LP', name: 'Limpopo' },
  { code: 'MP', name: 'Mpumalanga' },
  { code: 'NC', name: 'Northern Cape' },
  { code: 'NW', name: 'North West' },
  { code: 'OTHER', name: 'Other (International)' },
];

const deliveryOptions = [
  { id: 'standard', name: 'Standard Delivery', time: '3-5 business days - Free Shipping on Orders above R 1500', price: 150, icon: '🚚' },
  { id: 'express', name: 'Express Delivery', time: '1-2 business days', price: 250, icon: '⚡' },
  { id: 'overnight', name: 'Overnight Delivery', time: 'Next business day', price: 350, icon: '🏎️' },
];

export default function ShippingForm({ initialData, subtotal, onSubmit }: ShippingFormProps) {
  const [formData, setFormData] = useState(initialData);

  useEffect(() => { if (initialData) setFormData(initialData); }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border p-6 md:p-8">
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Delivery Methods Section */}
        <div>
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-600" /> Delivery Method
          </h3>
          <div className="grid gap-3">
            {deliveryOptions.map((method) => {
              const isFree = subtotal >= 1500 && method.id === 'standard';
              return (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => setFormData({ ...formData, deliveryMethod: method.id as DeliveryMethod })}
                  className={`p-4 border rounded-xl text-left transition-all flex justify-between items-center ${
                    formData.deliveryMethod === method.id ? 'border-blue-600 bg-blue-50 ring-2 ring-blue-100' : 'border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{method.icon}</span>
                    <div>
                      <p className="font-semibold">{method.name}</p>
                      <p className="text-sm text-gray-500">{method.time}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${isFree ? 'text-green-600' : ''}`}>
                      {isFree ? 'FREE' : `R ${method.price}`}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Personal & Contact Details Section */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <User className="w-5 h-5 text-blue-600" /> Personal Details
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <input 
              placeholder="Full Name" 
              value={formData.fullName} 
              onChange={e => setFormData({...formData, fullName: e.target.value})} 
              className="p-3 border rounded-lg w-full focus:ring-2 focus:ring-blue-100 outline-none" 
              required 
            />
            <input 
              placeholder="Email Address" 
              type="email" 
              value={formData.email} 
              onChange={e => setFormData({...formData, email: e.target.value})} 
              className="p-3 border rounded-lg w-full focus:ring-2 focus:ring-blue-100 outline-none" 
              required 
            />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="relative">
              <Phone className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
              <input 
                placeholder="Phone Number (e.g. 082 123 4567)" 
                type="tel"
                value={formData.phone} 
                onChange={e => setFormData({...formData, phone: e.target.value})} 
                className="p-3 pl-10 border rounded-lg w-full focus:ring-2 focus:ring-blue-100 outline-none" 
                required 
              />
            </div>
            <div className="relative">
              <Building2 className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
              <input 
                placeholder="Company Name (Optional)" 
                value={formData.company} 
                onChange={e => setFormData({...formData, company: e.target.value})} 
                className="p-3 pl-10 border rounded-lg w-full focus:ring-2 focus:ring-blue-100 outline-none" 
              />
            </div>
          </div>
        </div>

        {/* Address Details Section */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <MapPin className="w-5 h-5 text-blue-600" /> Shipping Address
          </h3>
          
          <input 
            placeholder="Street Address" 
            value={formData.address} 
            onChange={e => setFormData({...formData, address: e.target.value})} 
            className="p-3 border rounded-lg w-full focus:ring-2 focus:ring-blue-100 outline-none" 
            required 
          />

          <div className="grid md:grid-cols-2 gap-4">
            <input 
              placeholder="City" 
              value={formData.city} 
              onChange={e => setFormData({...formData, city: e.target.value})} 
              className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-100 outline-none" 
              required 
            />
            <input 
              placeholder="Postal Code" 
              value={formData.postalCode} 
              onChange={e => setFormData({...formData, postalCode: e.target.value})} 
              className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-100 outline-none" 
              required 
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Province / Region</label>
            <select 
              value={SouthAfricanProvinces.some(p => p.code === formData.province) ? formData.province : 'OTHER'} 
              onChange={e => {
                const val = e.target.value;
                setFormData({ ...formData, province: val === 'OTHER' ? '' : val });
              }}
              className="w-full p-3 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-100 outline-none"
            >
              <option value="" disabled>Select a province</option>
              {SouthAfricanProvinces.map(p => <option key={p.code} value={p.code}>{p.name}</option>)}
            </select>
          </div>

          {/* Manual Input for 'Other' or Custom Province */}
          {(!SouthAfricanProvinces.filter(p => p.code !== 'OTHER').some(p => p.code === formData.province)) && (
            <div className="animate-in fade-in slide-in-from-top-2 duration-300">
              <input
                type="text"
                placeholder="Specify International Province / State"
                value={formData.province}
                onChange={e => setFormData({ ...formData, province: e.target.value })}
                className="w-full p-3 border border-blue-300 rounded-lg bg-blue-50 focus:ring-2 focus:ring-blue-100 outline-none"
                required
              />
            </div>
          )}
        </div>

        <button 
          type="submit" 
          className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-100"
        >
          Continue to Payment
        </button>
      </form>
    </div>
  );
}
