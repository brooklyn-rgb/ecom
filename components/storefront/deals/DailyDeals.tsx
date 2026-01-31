'use client';

import { useState } from 'react';
import { 
  Clock, Tag, TrendingUp, Filter, 
  Star, ShoppingCart, Truck, Shield, Zap,
  ChevronRight, Heart, TrendingDown, Check
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface DailyDeal {
  id: string;
  title: string;
  description: string;
  originalPrice: number;
  dealPrice: number;
  discount: number;
  category: string;
  rating: number;
  reviewCount: number;
  image: string;
  timeLeft: string;
  itemsLeft: number;
  totalItems: number;
  isFeatured: boolean;
  tags: string[];
}

export default function DailyDeals() {
  const [deals, setDeals] = useState<DailyDeal[]>([
    {
      id: '1',
      title: 'Bosch Premium Brake Pad Set',
      description: 'Premium ceramic brake pads for superior stopping power',
      originalPrice: 3499,
      dealPrice: 2799,
      discount: 20,
      category: 'Brakes & Suspension',
      rating: 4.8,
      reviewCount: 1247,
      image: '/products/brake-pads.jpg',
      timeLeft: '10:45:23',
      itemsLeft: 15,
      totalItems: 50,
      isFeatured: true,
      tags: ['Best Seller', 'Limited Stock', 'Free Shipping']
    },
    {
      id: '2',
      title: 'NGK Laser Iridium Spark Plugs (Set of 4)',
      description: 'High-performance spark plugs',
      originalPrice: 2299,
      dealPrice: 1599,
      discount: 30,
      category: 'Ignition System',
      rating: 4.6,
      reviewCount: 892,
      image: '/products/spark-plugs.jpg',
      timeLeft: '05:12:41',
      itemsLeft: 8,
      totalItems: 25,
      isFeatured: true,
      tags: ['OEM Quality', 'Hot Deal']
    },
    {
      id: '3',
      title: 'Mobil 1 Full Synthetic Oil - 5W-30 (5L)',
      description: 'Advanced full synthetic engine oil',
      originalPrice: 699,
      dealPrice: 499,
      discount: 29,
      category: 'Engine Oils & Fluids',
      rating: 4.9,
      reviewCount: 2345,
      image: '/products/motor-oil.jpg',
      timeLeft: '12:30:15',
      itemsLeft: 42,
      totalItems: 100,
      isFeatured: false,
      tags: ['Best Price', 'Free Shipping']
    },
    {
      id: '4',
      title: 'PIAA Xtreme White Headlight Bulbs',
      description: 'Crystal white halogen headlight bulbs',
      originalPrice: 1199,
      dealPrice: 899,
      discount: 25,
      category: 'Lighting',
      rating: 4.7,
      reviewCount: 1567,
      image: '/products/headlight-bulbs.jpg',
      timeLeft: '23:59:59',
      itemsLeft: 5,
      totalItems: 20,
      isFeatured: true,
      tags: ['Limited Stock']
    },
    {
      id: '5',
      title: 'Brembo Cross-Drilled Rotors (Pair)',
      description: 'High-performance brake rotors for improved cooling',
      originalPrice: 5499,
      dealPrice: 4399,
      discount: 20,
      category: 'Brakes & Suspension',
      rating: 4.8,
      reviewCount: 567,
      image: '/products/brake-rotors.jpg',
      timeLeft: '08:45:12',
      itemsLeft: 12,
      totalItems: 30,
      isFeatured: false,
      tags: ['Premium', 'Performance']
    },
    {
      id: '6',
      title: 'K&N High-Flow Air Filter',
      description: 'Reusable performance air filter',
      originalPrice: 1299,
      dealPrice: 999,
      discount: 23,
      category: 'Air Intake',
      rating: 4.6,
      reviewCount: 789,
      image: '/products/air-filter.jpg',
      timeLeft: '15:30:45',
      itemsLeft: 28,
      totalItems: 60,
      isFeatured: false,
      tags: ['Reusable', 'Performance']
    },
    {
      id: '7',
      title: 'Michelin Pilot Sport 4 Tires (Set of 4)',
      description: 'Ultra-high performance summer tires',
      originalPrice: 14999,
      dealPrice: 11999,
      discount: 20,
      category: 'Tires & Wheels',
      rating: 4.9,
      reviewCount: 1234,
      image: '/products/tires.jpg',
      timeLeft: '06:20:33',
      itemsLeft: 7,
      totalItems: 20,
      isFeatured: true,
      tags: ['Limited Stock', 'Free Fitting']
    },
    {
      id: '8',
      title: 'Castrol Edge Professional Oil 5W-40',
      description: 'Fully synthetic engine oil with Fluid Titanium',
      originalPrice: 899,
      dealPrice: 699,
      discount: 22,
      category: 'Engine Oils & Fluids',
      rating: 4.7,
      reviewCount: 945,
      image: '/products/castrol-oil.jpg',
      timeLeft: '18:45:21',
      itemsLeft: 35,
      totalItems: 80,
      isFeatured: false,
      tags: ['Synthetic', 'Professional']
    },
  ]);

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('featured');

  const categories = [
    'All', 'Brakes & Suspension', 'Ignition System', 'Engine Oils & Fluids',
    'Lighting', 'Air Intake', 'Tires & Wheels', 'Filters', 'Batteries'
  ];

  const sortOptions = [
    { value: 'featured', label: 'Featured' },
    { value: 'discount', label: 'Biggest Discount' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'ending', label: 'Ending Soon' }
  ];

  const filteredDeals = deals.filter(deal => 
    selectedCategory === 'All' || deal.category === selectedCategory
  );

  const sortDeals = (deals: DailyDeal[]) => {
    switch(sortBy) {
      case 'discount':
        return [...deals].sort((a, b) => b.discount - a.discount);
      case 'price-low':
        return [...deals].sort((a, b) => a.dealPrice - b.dealPrice);
      case 'price-high':
        return [...deals].sort((a, b) => b.dealPrice - a.dealPrice);
      case 'rating':
        return [...deals].sort((a, b) => b.rating - a.rating);
      case 'ending':
        return [...deals]; // Would sort by timeLeft in real implementation
      default:
        return [...deals].sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }
  };

  const sortedDeals = sortDeals(filteredDeals);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Amazon-style header bar */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="text-sm">
                <span className="text-gray-600">Daily Deals:</span>
                <span className="font-bold ml-2 text-[#C7511F]">{sortedDeals.length} items</span>
              </div>
              <div className="hidden md:flex items-center gap-4">
                <div className="text-sm">
                  <span className="text-gray-600">Ending in:</span>
                  <span className="font-bold ml-2 text-[#B12704]">10h 45m</span>
                </div>
                <div className="w-px h-4 bg-gray-300"></div>
                <div className="text-sm">
                  <span className="text-gray-600">Avg. Discount:</span>
                  <span className="font-bold ml-2 text-green-600">25% off</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link href="#" className="text-sm text-[#007185] hover:text-[#C7511F] hover:underline">
                Deal of the Day
              </Link>
              <Link href="#" className="text-sm text-[#007185] hover:text-[#C7511F] hover:underline">
                Coupons
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Main header */}
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            <span className="text-[#C7511F]">Today&apos;s Deals</span> - Auto Parts & Accessories
          </h1>
          <p className="text-gray-600 text-sm md:text-base">
            Discover unbeatable prices on premium auto parts. Limited quantities available.
          </p>
        </div>

        {/* Amazon-style filter bar */}
        <div className="bg-white rounded-lg border mb-6">
          <div className="p-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-gray-500" />
                  <span className="font-medium text-sm">Filters</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {categories.slice(0, 5).map(category => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                        selectedCategory === category
                          ? 'bg-[#F7CA00] text-gray-900'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                  {categories.length > 5 && (
                    <button className="px-3 py-1.5 text-xs text-[#007185] hover:text-[#C7511F]">
                      More...
                    </button>
                  )}
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-600">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-1.5 border rounded text-sm bg-white focus:outline-none focus:ring-1 focus:ring-[#F7CA00] min-w-[180px]"
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Amazon-style deals grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {sortedDeals.map(deal => (
            <div key={deal.id} className="bg-white rounded-lg border hover:shadow-lg transition-shadow">
              {/* Image container */}
              <div className="relative h-48 bg-gradient-to-br from-gray-50 to-gray-100 p-4">
                {/* Discount ribbon - Amazon style */}
                <div className="absolute top-2 left-0">
                  <div className="relative">
                    <div className="bg-[#CC0C39] text-white text-xs font-bold px-3 py-1.5">
                      {deal.discount}% off
                    </div>
                    <div className="absolute top-0 -right-1 w-0 h-0 border-t-[12px] border-t-[#CC0C39] border-r-[6px] border-r-transparent"></div>
                  </div>
                </div>
                
                {/* Prime badge */}
                {deal.tags.includes('Free Shipping') && (
                  <div className="absolute top-2 right-2">
                    <div className="bg-[#232F3E] text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                      <span className="text-[#F7CA00] font-bold">Prime</span>
                      <span className="text-[10px]">FREE</span>
                    </div>
                  </div>
                )}
                
                {/* Featured badge */}
                {deal.isFeatured && (
                  <div className="absolute bottom-2 left-2">
                    <div className="bg-[#F7CA00] text-gray-900 text-xs font-bold px-2 py-1 rounded">
                      Deal of the Day
                    </div>
                  </div>
                )}
                
                {/* Product image placeholder */}
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-gray-200 rounded-lg mb-2 mx-auto"></div>
                    <span className="text-xs text-gray-500">Product Image</span>
                  </div>
                </div>
              </div>

              {/* Product info */}
              <div className="p-4">
                {/* Category and rating */}
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-500">{deal.category}</span>
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-[#007185]">{deal.rating}</span>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-3 h-3 ${i < Math.floor(deal.rating) ? 'text-[#FFA41C] fill-[#FFA41C]' : 'text-gray-300'}`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-gray-500">({deal.reviewCount})</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-bold text-gray-900 text-sm mb-2 line-clamp-2 hover:text-[#C7511F] cursor-pointer">
                  {deal.title}
                </h3>

                {/* Price */}
                <div className="mb-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-bold text-[#B12704]">
                      R {deal.dealPrice.toLocaleString()}
                    </span>
                    <span className="text-sm text-gray-500 line-through">
                      R {deal.originalPrice.toLocaleString()}
                    </span>
                    {deal.discount > 25 && (
                      <span className="text-xs text-[#CC0C39] font-bold">
                        Save {deal.discount}%
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-green-600 mt-1">
                    Save R {(deal.originalPrice - deal.dealPrice).toLocaleString()}
                  </div>
                </div>

                {/* Stock progress bar - Amazon style */}
                <div className="mb-3">
                  <div className="text-xs text-gray-600 mb-1">
                    Only {deal.itemsLeft} left in stock
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div 
                      className="h-1.5 rounded-full bg-[#FFA41C]"
                      style={{ width: `${((deal.totalItems - deal.itemsLeft) / deal.totalItems) * 100}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Order soon</span>
                    <span>{Math.round(((deal.totalItems - deal.itemsLeft) / deal.totalItems) * 100)}% claimed</span>
                  </div>
                </div>

                {/* Delivery info */}
                <div className="text-xs mb-3">
                  {deal.tags.includes('Free Shipping') ? (
                    <div className="text-green-600 font-medium">
                      <Truck className="inline-block w-3 h-3 mr-1" />
                      FREE delivery
                    </div>
                  ) : (
                    <div className="text-gray-600">Delivery fees apply</div>
                  )}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {deal.tags.slice(0, 2).map(tag => (
                    <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs border">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Timer - Amazon style */}
                <div className="mb-4 p-2 bg-red-50 rounded border border-red-100">
                  <div className="flex items-center justify-center gap-2">
                    <Clock className="w-3 h-3 text-[#B12704]" />
                    <span className="text-xs font-medium text-[#B12704]">
                      Deal ends in: {deal.timeLeft}
                    </span>
                  </div>
                </div>

                {/* Add to cart button - Amazon style */}
                <button className="w-full py-2 bg-[#FFD814] hover:bg-[#F7CA00] border border-[#FCD200] rounded-lg text-sm font-medium text-gray-900 transition-colors mb-2">
                  Add to Cart
                </button>
                
                {/* Secondary actions */}
                <div className="flex gap-2">
                  <button className="flex-1 py-2 border border-gray-300 rounded-lg text-xs hover:bg-gray-50 transition-colors">
                    Add to List
                  </button>
                  <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    <Heart className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination/load more */}
        <div className="flex justify-center mb-8">
          <button className="px-6 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition-colors">
            Load more deals
            <ChevronRight className="inline-block w-4 h-4 ml-1" />
          </button>
        </div>

        {/* Trust badges - Amazon style */}
        <div className="bg-white rounded-lg border p-6 mb-8">
          <h3 className="font-bold text-gray-900 mb-4">Why shop with us?</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-gray-100 rounded">
                <Truck className="w-5 h-5 text-gray-700" />
              </div>
              <div>
                <div className="font-medium text-sm mb-1">Fast, Free Delivery</div>
                <div className="text-xs text-gray-600">On millions of items</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-gray-100 rounded">
                <Shield className="w-5 h-5 text-gray-700" />
              </div>
              <div>
                <div className="font-medium text-sm mb-1">Safe Shopping</div>
                <div className="text-xs text-gray-600">Secure transactions</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-gray-100 rounded">
                <Check className="w-5 h-5 text-gray-700" />
              </div>
              <div>
                <div className="font-medium text-sm mb-1">Authenticity Guaranteed</div>
                <div className="text-xs text-gray-600">Genuine auto parts</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-gray-100 rounded">
                <ShoppingCart className="w-5 h-5 text-gray-700" />
              </div>
              <div>
                <div className="font-medium text-sm mb-1">Easy Returns</div>
                <div className="text-xs text-gray-600">Within 30 days</div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter signup - Amazon style */}
        <div className="bg-gradient-to-r from-[#232F3E] to-[#37475A] rounded-lg p-6 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-bold mb-2">Get the best deals first</h3>
              <p className="text-sm opacity-90">
                Sign up for daily deals emails and never miss a sale
              </p>
            </div>
            <div className="flex gap-2 min-w-[300px]">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#F7CA00]"
              />
              <button className="px-6 py-2 bg-[#FFD814] text-gray-900 rounded font-medium hover:bg-[#F7CA00] transition-colors">
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}