'use client';

import { useState, useEffect } from 'react';
import { 
  Zap, Clock, AlertCircle, ShoppingCart, 
  TrendingUp, Tag, Filter, Timer,
  Shield, Truck, RefreshCw, ChevronRight,
  Star, Heart, Check
} from 'lucide-react';
import Link from 'next/link';

interface FlashSale {
  id: string;
  title: string;
  description: string;
  originalPrice: number;
  dealPrice: number;
  discount: number;
  category: string;
  endTime: Date;
  itemsLeft: number;
  totalItems: number;
  rating: number;
  reviewCount: number;
  isLimited: boolean;
  isBestDeal: boolean;
}

export default function FlashSales() {
  const [flashSales, setFlashSales] = useState<FlashSale[]>([
    {
      id: '1',
      title: 'Bosch Premium Brake Pad Set',
      description: 'Limited stock - Premium ceramic brake pads',
      originalPrice: 3499,
      dealPrice: 2799,
      discount: 20,
      category: 'Brakes & Suspension',
      endTime: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours
      itemsLeft: 5,
      totalItems: 30,
      rating: 4.8,
      reviewCount: 1247,
      isLimited: true,
      isBestDeal: true
    },
    {
      id: '2',
      title: 'NGK Laser Iridium Spark Plugs (Set of 4)',
      description: 'Flash sale - Limited time only',
      originalPrice: 2299,
      dealPrice: 1599,
      discount: 30,
      category: 'Ignition System',
      endTime: new Date(Date.now() + 1 * 60 * 60 * 1000), // 1 hour
      itemsLeft: 12,
      totalItems: 50,
      rating: 4.6,
      reviewCount: 892,
      isLimited: true,
      isBestDeal: false
    },
    {
      id: '3',
      title: 'Michelin Pilot Sport 4 Tires (Set of 4)',
      description: 'Ultra-high performance summer tires',
      originalPrice: 14999,
      dealPrice: 11999,
      discount: 20,
      category: 'Tires & Wheels',
      endTime: new Date(Date.now() + 3 * 60 * 60 * 1000), // 3 hours
      itemsLeft: 3,
      totalItems: 15,
      rating: 4.9,
      reviewCount: 1234,
      isLimited: true,
      isBestDeal: true
    },
    {
      id: '4',
      title: 'Brembo Cross-Drilled Rotors (Pair)',
      description: 'High-performance brake rotors',
      originalPrice: 5499,
      dealPrice: 4399,
      discount: 20,
      category: 'Brakes & Suspension',
      endTime: new Date(Date.now() + 4 * 60 * 60 * 1000), // 4 hours
      itemsLeft: 8,
      totalItems: 25,
      rating: 4.8,
      reviewCount: 567,
      isLimited: false,
      isBestDeal: false
    },
    {
      id: '5',
      title: 'K&N High-Flow Air Filter',
      description: 'Reusable performance air filter',
      originalPrice: 1299,
      dealPrice: 999,
      discount: 23,
      category: 'Air Intake',
      endTime: new Date(Date.now() + 6 * 60 * 60 * 1000), // 6 hours
      itemsLeft: 18,
      totalItems: 40,
      rating: 4.6,
      reviewCount: 789,
      isLimited: false,
      isBestDeal: false
    },
    {
      id: '6',
      title: 'Castrol Edge Professional Oil 5W-40',
      description: 'Fully synthetic engine oil',
      originalPrice: 899,
      dealPrice: 699,
      discount: 22,
      category: 'Engine Oils & Fluids',
      endTime: new Date(Date.now() + 5 * 60 * 60 * 1000), // 5 hours
      itemsLeft: 25,
      totalItems: 60,
      rating: 4.7,
      reviewCount: 945,
      isLimited: false,
      isBestDeal: true
    },
  ]);

  const [timeLeft, setTimeLeft] = useState<{ [key: string]: { hours: number, minutes: number, seconds: number } }>({});
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Brakes & Suspension', 'Ignition System', 'Tires & Wheels', 'Engine Oils', 'Air Intake'];

  useEffect(() => {
    const timer = setInterval(() => {
      const newTimeLeft: { [key: string]: { hours: number, minutes: number, seconds: number } } = {};
      
      flashSales.forEach(sale => {
        const now = new Date();
        const end = new Date(sale.endTime);
        const diff = end.getTime() - now.getTime();
        
        if (diff <= 0) {
          newTimeLeft[sale.id] = { hours: 0, minutes: 0, seconds: 0 };
        } else {
          const hours = Math.floor(diff / (1000 * 60 * 60));
          const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((diff % (1000 * 60)) / 1000);
          
          newTimeLeft[sale.id] = { hours, minutes, seconds };
        }
      });
      
      setTimeLeft(newTimeLeft);
    }, 1000);

    return () => clearInterval(timer);
  }, [flashSales]);

  const filteredSales = flashSales.filter(sale => 
    selectedCategory === 'All' || sale.category.includes(selectedCategory)
  );

  const formatTime = (time: { hours: number, minutes: number, seconds: number }) => {
    return `${time.hours.toString().padStart(2, '0')}:${time.minutes.toString().padStart(2, '0')}:${time.seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Amazon-style header bar */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-gray-900">
                <span className="text-[#CC0C39]">Lightning Deals</span>
              </h1>
              <p className="text-sm text-gray-600 mt-1">Limited-time deals on quality auto parts</p>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-sm">
                <div className="text-gray-600">Ending soon:</div>
                <div className="font-bold text-[#B12704]">1h 23m 45s</div>
              </div>
              <Link 
                href="#" 
                className="text-sm text-[#007185] hover:text-[#C7511F] hover:underline flex items-center"
              >
                View all deals <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Stats summary */}
        <div className="bg-white rounded-lg border p-4 mb-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3">
              <div className="text-xl font-bold text-[#B12704]">{flashSales.length}</div>
              <div className="text-sm text-gray-600">Active Deals</div>
            </div>
            <div className="text-center p-3">
              <div className="text-xl font-bold text-[#B12704]">
                {flashSales.filter(s => s.isLimited).length}
              </div>
              <div className="text-sm text-gray-600">Limited Stock</div>
            </div>
            <div className="text-center p-3">
              <div className="text-xl font-bold text-[#B12704]">
                {flashSales.filter(s => s.isBestDeal).length}
              </div>
              <div className="text-sm text-gray-600">Best Sellers</div>
            </div>
            <div className="text-center p-3">
              <div className="flex items-center justify-center gap-2">
                <Clock className="w-4 h-4 text-[#B12704]" />
                <div className="text-xl font-bold text-[#B12704]">2</div>
              </div>
              <div className="text-sm text-gray-600">Ending in 1 hour</div>
            </div>
          </div>
        </div>

        {/* Filter bar */}
        <div className="bg-white rounded-lg border mb-6">
          <div className="p-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-gray-900">Categories:</span>
                <div className="flex flex-wrap gap-2">
                  {categories.map(category => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3 py-1.5 rounded-full text-xs transition-colors ${
                        selectedCategory === category
                          ? 'bg-[#F7CA00] text-gray-900 font-medium'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">All times in GMT+2</span>
              </div>
            </div>
          </div>
        </div>

        {/* Flash sales grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {filteredSales.map(sale => (
            <div key={sale.id} className="bg-white rounded-lg border hover:shadow-lg transition-shadow">
              {/* Header with timer */}
              <div className={`p-4 ${sale.isLimited ? 'bg-[#FFE4E9]' : 'bg-[#F0F2F2]'} border-b`}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-[#CC0C39]" />
                    <span className="text-sm font-bold text-[#CC0C39]">Lightning Deal</span>
                  </div>
                  {sale.isBestDeal && (
                    <span className="px-2 py-1 bg-[#FFD814] text-gray-900 rounded text-xs font-bold">
                      #1 Best Seller
                    </span>
                  )}
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-xs text-gray-600">Claimed: {Math.round(((sale.totalItems - sale.itemsLeft) / sale.totalItems) * 100)}%</div>
                  <div className="text-xs font-medium text-[#B12704]">
                    {timeLeft[sale.id] ? (
                      <>
                        <Clock className="inline-block w-3 h-3 mr-1" />
                        {formatTime(timeLeft[sale.id])}
                      </>
                    ) : 'Ended'}
                  </div>
                </div>
                
                {/* Progress bar */}
                <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                  <div 
                    className={`h-1.5 rounded-full ${
                      sale.itemsLeft < 5 ? 'bg-[#CC0C39]' :
                      sale.itemsLeft < 15 ? 'bg-[#FFA41C]' : 'bg-[#007600]'
                    }`}
                    style={{ width: `${((sale.totalItems - sale.itemsLeft) / sale.totalItems) * 100}%` }}
                  />
                </div>
              </div>

              {/* Product content */}
              <div className="p-4">
                {/* Product image placeholder */}
                <div className="h-40 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg mb-4 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gray-200 rounded-lg mb-2 mx-auto"></div>
                    <span className="text-xs text-gray-500">Product Image</span>
                  </div>
                </div>

                {/* Category and rating */}
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-500">{sale.category}</span>
                  <div className="flex items-center gap-1">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-3 h-3 ${i < Math.floor(sale.rating) ? 'text-[#FFA41C] fill-[#FFA41C]' : 'text-gray-300'}`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-gray-500">({sale.reviewCount})</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-bold text-gray-900 text-sm mb-1 line-clamp-2 hover:text-[#C7511F] cursor-pointer">
                  {sale.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-gray-600 mb-3 line-clamp-2">{sale.description}</p>

                {/* Price section */}
                <div className="mb-4">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-lg font-bold text-[#B12704]">
                      R {sale.dealPrice.toLocaleString()}
                    </span>
                    <span className="text-sm text-gray-500 line-through">
                      R {sale.originalPrice.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-[#CC0C39] text-white text-xs font-bold rounded">
                      -{sale.discount}%
                    </span>
                    <span className="text-xs text-green-600">
                      Save R {(sale.originalPrice - sale.dealPrice).toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Stock warning */}
                {sale.itemsLeft < 10 && (
                  <div className="mb-4 p-2 bg-[#FFF4E5] border border-[#FFA41C] rounded">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-[#C7511F]" />
                      <span className="text-xs text-[#C7511F] font-medium">
                        Only {sale.itemsLeft} left in stock
                      </span>
                    </div>
                  </div>
                )}

                {/* Shipping info */}
                <div className="mb-4 text-xs">
                  <div className="flex items-center gap-2 mb-1">
                    <Truck className="w-4 h-4 text-green-600" />
                    <span className="text-green-600 font-medium">FREE delivery</span>
                    <span className="text-gray-500">on eligible orders</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-600">2-year warranty included</span>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="space-y-2">
                  <button className="w-full py-2 bg-[#FFD814] hover:bg-[#F7CA00] border border-[#FCD200] rounded-lg text-sm font-medium text-gray-900 transition-colors">
                    Add to Cart
                  </button>
                  <div className="flex gap-2">
                    <button className="flex-1 py-2 border border-gray-300 rounded-lg text-xs hover:bg-gray-50 transition-colors">
                      Add to List
                    </button>
                    <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                      <Heart className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Upcoming deals */}
        <div className="bg-white rounded-lg border p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">Upcoming Lightning Deals</h2>
            <Link href="#" className="text-sm text-[#007185] hover:text-[#C7511F] hover:underline flex items-center">
              View schedule <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { time: '14:00', title: 'Bosch Wiper Blades (Set)', discount: '40%', category: 'Accessories' },
              { time: '16:30', title: 'Denso Alternator', discount: '35%', category: 'Electrical' },
              { time: '19:00', title: 'Bilstein Shock Absorbers', discount: '30%', category: 'Suspension' },
            ].map((upcoming, index) => (
              <div key={index} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span className="font-medium text-sm">{upcoming.time}</span>
                  </div>
                  <span className="px-2 py-1 bg-[#CC0C39] text-white rounded text-xs font-bold">
                    -{upcoming.discount}
                  </span>
                </div>
                <h3 className="font-medium text-sm mb-1">{upcoming.title}</h3>
                <p className="text-xs text-gray-500 mb-3">{upcoming.category}</p>
                <button className="w-full py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors">
                  Set Reminder
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg border p-4">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-[#FFE4E9] rounded">
                <Zap className="w-5 h-5 text-[#CC0C39]" />
              </div>
              <div>
                <h3 className="font-bold text-sm mb-1">Real Lightning Deals</h3>
                <p className="text-xs text-gray-600">Genuine limited-time offers with significant savings</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg border p-4">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-[#FFF4E5] rounded">
                <Timer className="w-5 h-5 text-[#C7511F]" />
              </div>
              <div>
                <h3 className="font-bold text-sm mb-1">Live Countdown</h3>
                <p className="text-xs text-gray-600">See exactly how much time you have left to buy</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg border p-4">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-[#E3F2FD] rounded">
                <Check className="w-5 h-5 text-[#007185]" />
              </div>
              <div>
                <h3 className="font-bold text-sm mb-1">Full Protection</h3>
                <p className="text-xs text-gray-600">All deals include warranty and return policy</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA section */}
        <div className="bg-gradient-to-r from-[#232F3E] to-[#37475A] rounded-lg p-8 text-center text-white">
          <div className="max-w-md mx-auto">
            <RefreshCw className="w-12 h-12 mx-auto mb-4 text-[#FFD814]" />
            <h3 className="text-xl font-bold mb-3">Deals Refresh Multiple Times Daily</h3>
            <p className="text-white/90 text-sm mb-6">
              New lightning deals at 8 AM, 12 PM, 4 PM, and 8 PM every day
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button className="px-6 py-3 bg-[#FFD814] text-gray-900 rounded-lg font-medium hover:bg-[#F7CA00] transition-colors">
                View All Upcoming Deals
              </button>
              <button className="px-6 py-3 bg-transparent border border-white text-white rounded-lg font-medium hover:bg-white/10 transition-colors">
                Sign Up for Deal Alerts
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}