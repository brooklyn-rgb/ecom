'use client';

import { useState, useEffect, useRef } from 'react';
import { 
  ChevronLeft, ChevronRight, Clock, 
  ShoppingCart, Zap, AlertCircle, Star, Truck, Shield, Heart
} from 'lucide-react';
import Link from 'next/link';
import { ShieldCheck, RefreshCcw, Award } from 'lucide-react';

interface Deal {
  id: string;
  title: string;
  description: string;
  originalPrice: number;
  dealPrice: number;
  discount: number;
  image: string;
  endTime: Date;
  itemsLeft: number;
  totalItems: number;
  category: string;
  rating: number;
  reviewCount: number;
}

export default function DealCarousel() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const isInitialMount = useRef(true);

  // Initialize deals only once on mount
  useEffect(() => {
    if (isInitialMount.current) {
      const mockDeals: Deal[] = [
        {
          id: '1',
          title: 'Bosch Premium Ceramic Brake Pad Set',
          description: 'Premium ceramic brake pads for superior stopping power and quiet operation. Fits most European vehicles.',
          originalPrice: 3499,
          dealPrice: 2799,
          discount: 20,
          image: '/products/bosch-brake-pads.jpg',
          endTime: new Date(Date.now() + 8 * 60 * 60 * 1000),
          itemsLeft: 8,
          totalItems: 35,
          category: 'Brakes & Suspension',
          rating: 4.8,
          reviewCount: 347,
        },
        {
          id: '2',
          title: 'NGK Laser Iridium Spark Plugs (Set of 4)',
          description: 'High-performance spark plugs with laser-welded iridium tip for better ignition and fuel efficiency.',
          originalPrice: 1399,
          dealPrice: 1599,
          discount: 30,
          image: '/products/ngk4.jpg',
          endTime: new Date(Date.now() + 6 * 60 * 60 * 1000),
          itemsLeft: 12,
          totalItems: 50,
          category: 'Ignition System',
          rating: 4.7,
          reviewCount: 289,
        },
        {
          id: '3',
          title: 'Castrol Edge 5W-40 Fully Synthetic Oil (5L)',
          description: 'Advanced fully synthetic engine oil with Fluid Titanium technology for maximum engine protection.',
          originalPrice: 899,
          dealPrice: 649,
          discount: 28,
          image: '/products/Synthetic-oil.jpg',
          endTime: new Date(Date.now() + 12 * 60 * 60 * 1000),
          itemsLeft: 42,
          totalItems: 100,
          category: 'Engine Oils & Fluids',
          rating: 4.9,
          reviewCount: 567,
        },
        {
          id: '4',
          title: 'Brembo Sport Cross-Drilled Brake Rotors (Pair)',
          description: 'High-performance brake rotors with cross-drilled design for improved cooling and braking.',
          originalPrice: 5499,
          dealPrice: 4399,
          discount: 20,
          image: '/products/brembo-rotors.jpg',
          endTime: new Date(Date.now() + 10 * 60 * 60 * 1000),
          itemsLeft: 18,
          totalItems: 40,
          category: 'Brakes & Suspension',
          rating: 4.6,
          reviewCount: 156,
        },
      ];
      
      // Wrap state updates in a timeout to avoid synchronous updates
      const timer = setTimeout(() => {
        setDeals(mockDeals);
        setIsLoading(false);
      }, 0);
      
      isInitialMount.current = false;
      return () => clearTimeout(timer);
    }
  }, []);

  // Timer effect - separate from data fetching
  useEffect(() => {
    if (deals.length === 0 || currentIndex >= deals.length) return;

    const updateTimer = () => {
      const now = new Date();
      const end = new Date(deals[currentIndex].endTime);
      const diff = end.getTime() - now.getTime();
      
      if (diff <= 0) {
        // Move to next deal if current one expired
        setCurrentIndex((prev) => (prev + 1) % deals.length);
        return;
      }
      
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      
      setTimeLeft({ hours, minutes, seconds });
    };

    // Initial update
    updateTimer();

    // Set up interval
    const timer = setInterval(updateTimer, 1000);

    return () => clearInterval(timer);
  }, [deals, currentIndex]); // Add dependencies here

  const nextDeal = () => {
    if (deals.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % deals.length);
  };

  const prevDeal = () => {
    if (deals.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + deals.length) % deals.length);
  };

  const goToDeal = (index: number) => {
    if (index >= 0 && index < deals.length) {
      setCurrentIndex(index);
    }
  };

  const addToCart = (dealId: string) => {
    console.log('Added deal to cart:', dealId);
  };

  const buyNow = (dealId: string) => {
    console.log('Buy now:', dealId);
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg border animate-pulse">
        <div className="border-b p-4">
          <div className="h-6 bg-gray-200 rounded w-1/4 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/3"></div>
        </div>
        <div className="p-6">
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="h-80 bg-gray-200 rounded-lg"></div>
            <div className="space-y-4">
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-6 bg-gray-200 rounded w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-10 bg-gray-200 rounded w-1/2"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (deals.length === 0) {
    return (
      <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-8 text-center">
        <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-bold mb-2">No Deals Available</h3>
        <p className="text-gray-600 text-sm">Check back later for amazing deals!</p>
      </div>
    );
  }

  const currentDeal = deals[currentIndex];
  const savings = currentDeal.originalPrice - currentDeal.dealPrice;
  const progressPercentage = ((currentDeal.totalItems - currentDeal.itemsLeft) / currentDeal.totalItems) * 100;

  return (
    <div className="bg-white rounded-lg border">
      {/* Header */}
      <div className="border-b p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-[#CC0C39] text-white p-1.5 rounded">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Today&apos;s Deal</h2>
              <p className="text-sm text-gray-600">Lightning deal - Limited time</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Timer */}
            <div className="hidden sm:flex items-center gap-2 bg-[#FFE4E9] px-3 py-1.5 rounded">
              <Clock className="w-4 h-4 text-[#CC0C39]" />
              <div className="flex gap-1">
                <div className="text-center">
                  <div className="text-sm font-bold text-[#CC0C39]">{timeLeft.hours.toString().padStart(2, '0')}</div>
                </div>
                <div className="text-[#CC0C39] font-bold">:</div>
                <div className="text-center">
                  <div className="text-sm font-bold text-[#CC0C39]">{timeLeft.minutes.toString().padStart(2, '0')}</div>
                </div>
                <div className="text-[#CC0C39] font-bold">:</div>
                <div className="text-center">
                  <div className="text-sm font-bold text-[#CC0C39]">{timeLeft.seconds.toString().padStart(2, '0')}</div>
                </div>
              </div>
            </div>
            
            {/* Navigation */}
            <div className="flex gap-1">
              <button
                onClick={prevDeal}
                className="p-1.5 bg-gray-100 rounded hover:bg-gray-200 transition-colors disabled:opacity-50"
                aria-label="Previous deal"
                disabled={deals.length <= 1}
              >
                <ChevronLeft className="w-4 h-4 text-gray-600" />
              </button>
              <button
                onClick={nextDeal}
                className="p-1.5 bg-gray-100 rounded hover:bg-gray-200 transition-colors disabled:opacity-50"
                aria-label="Next deal"
                disabled={deals.length <= 1}
              >
                <ChevronRight className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Image */}
          <div className="relative">
            {/* Image Container */}
            <div className="relative h-64 md:h-80 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg overflow-hidden">
              {/* Image placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 bg-gradient-to-br from-blue-50 to-purple-50 rounded-full" />
              </div>
              
              {/* Discount badge */}
              <div className="absolute top-3 left-3">
                <div className="relative">
                  <div className="bg-[#CC0C39] text-white text-sm font-bold px-3 py-1">
                    {currentDeal.discount}% off
                  </div>
                  <div className="absolute top-0 -right-1 w-0 h-0 border-t-[16px] border-t-[#CC0C39] border-r-[8px] border-r-transparent"></div>
                </div>
              </div>
              
              {/* Prime badge */}
              <div className="absolute bottom-3 right-3">
                <div className="bg-[#232F3E] text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                  <span className="text-[#F7CA00] font-bold">Prime</span>
                  <span className="text-[10px]">FREE</span>
                </div>
              </div>
            </div>
            
            {/* Deal thumbnails */}
            <div className="flex gap-2 mt-4">
              {deals.map((deal, index) => (
                <button
                  key={deal.id}
                  onClick={() => goToDeal(index)}
                  className={`flex-1 p-2 border rounded text-left transition-all ${
                    index === currentIndex 
                      ? 'border-[#CC0C39] bg-[#FFE4E9]' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="w-full h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded mb-1"></div>
                  <div className="text-xs font-medium line-clamp-1 mb-1">
                    {deal.title.split(' - ')[0]}
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-xs font-bold text-[#B12704]">
                      R{deal.dealPrice.toLocaleString()}
                    </span>
                    <span className="text-[10px] text-gray-500 line-through">
                      R{deal.originalPrice.toLocaleString()}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
          
          {/* Right Column - Product Info */}
          <div className="space-y-6">
            {/* Category and rating */}
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">{currentDeal.category}</span>
              <div className="flex items-center gap-1">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-3 h-3 ${i < Math.floor(currentDeal.rating) ? 'text-[#FFA41C] fill-[#FFA41C]' : 'text-gray-300'}`}
                    />
                  ))}
                </div>
                <span className="text-xs text-gray-600">{currentDeal.rating}</span>
                <span className="text-xs text-gray-500">({currentDeal.reviewCount})</span>
              </div>
            </div>
            
            {/* Title */}
            <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-[#C7511F] cursor-pointer">
              {currentDeal.title}
            </h3>
            
            {/* Description */}
            <p className="text-sm text-gray-600 mb-4">
              {currentDeal.description}
            </p>
            
            {/* Price section */}
            <div className="space-y-3">
              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-bold text-[#B12704]">
                  R {currentDeal.dealPrice.toLocaleString()}
                </span>
                <span className="text-lg text-gray-500 line-through">
                  R {currentDeal.originalPrice.toLocaleString()}
                </span>
                <span className="px-2 py-0.5 bg-[#FFE4E9] text-[#CC0C39] text-sm font-bold rounded">
                  Save R {savings.toLocaleString()}
                </span>
              </div>
              <div className="text-sm text-green-600 font-medium">
                + R 0.00 estimated tax
              </div>
            </div>
            
            {/* Stock progress */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-gray-700">
                  Only {currentDeal.itemsLeft} left in stock
                </span>
                <span className="text-[#CC0C39] font-medium">
                  {Math.round(progressPercentage)}% claimed
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${
                    currentDeal.itemsLeft < 10 ? 'bg-[#CC0C39]' :
                    currentDeal.itemsLeft < 25 ? 'bg-[#FFA41C]' : 'bg-[#007600]'
                  }`}
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
              <div className="text-xs text-gray-500">
                Order soon - only a few left
              </div>
            </div>
            
            {/* Delivery info */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-600 font-medium">FREE delivery</span>
                <span className="text-xs text-gray-600">on eligible orders</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">30-day returns</span>
              </div>
            </div>
            
            {/* Action buttons */}
            <div className="space-y-3">
              <div className="flex gap-3">
                <button
                  onClick={() => addToCart(currentDeal.id)}
                  className="flex-1 py-2.5 bg-[#FFD814] hover:bg-[#F7CA00] border border-[#FCD200] rounded-lg text-sm font-medium text-gray-900 transition-colors"
                >
                  Add to Cart
                </button>
                <button
                  onClick={() => buyNow(currentDeal.id)}
                  className="flex-1 py-2.5 bg-[#FFA41C] hover:bg-[#FA8900] border border-[#FA8900] rounded-lg text-sm font-medium text-white transition-colors"
                >
                  Buy Now
                </button>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 py-2 border border-gray-300 rounded-lg text-xs hover:bg-gray-50 transition-colors">
                  Add to List
                </button>
                <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <Heart className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>
            
            {/* Trust badges */}
            <div className="pt-4 border-t border-gray-200">
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="flex justify-center mb-1">
                    <ShieldCheck className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="text-xs text-gray-600">Secure Payment</div>
                </div>
                <div className="text-center">
                  <div className="flex justify-center mb-1">
                    <RefreshCcw className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="text-xs text-gray-600">30-Day Returns</div>
                </div>
                <div className="text-center">
                  <div className="flex justify-center mb-1">
                    <Award className="w-5 h-5 text-amber-600" />
                  </div>
                  <div className="text-xs text-gray-600">OEM Quality</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <div className="border-t p-4">
        <div className="flex items-center justify-between">
          <Link
            href="/deals"
            className="text-sm text-[#007185] hover:text-[#C7511F] hover:underline flex items-center"
          >
            See more deals <ChevronRight className="w-4 h-4 ml-1" />
          </Link>
          <div className="text-xs text-gray-500">
            Deal ends in {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s
          </div>
        </div>
      </div>
    </div>
  );
}