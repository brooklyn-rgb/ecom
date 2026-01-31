// app/(storefront)/deals/page.tsx
'use client';

import { useState } from 'react';
import DailyDeals from '@/components/storefront/deals/DailyDeals';
import FlashSales from '@/components/storefront/deals/FlashSales';
import { Flame, Clock, Tag, TrendingDown, ChevronRight, Star } from 'lucide-react';
import Link from 'next/link';

export default function DealsPage() {
  const [activeTab, setActiveTab] = useState('daily');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner - Amazon style */}
      <div className="bg-gradient-to-r from-[#232F3E] via-[#146EB4] to-[#232F3E]">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
            <div>
              <nav className="flex items-center text-sm text-white/90 mb-2">
                <Link href="/" className="hover:text-white hover:underline">
                  Home
                </Link>
                <ChevronRight className="w-4 h-4 mx-2" />
                <span className="text-white font-medium">Today&apos;s Deals</span>
              </nav>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                <Flame className="inline-block w-8 h-8 mr-3 text-orange-400" />
                Today&apos;s Deals
              </h1>
              <p className="text-white/90 text-lg">
                All deals in one place. Don&apos;t miss out!
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                <p className="text-white text-sm">Deals end in</p>
                <div className="flex items-center gap-2 mt-1">
                  <div className="bg-white text-[#146EB4] px-3 py-1 rounded font-bold">
                    12h
                  </div>
                  <span className="text-white">:</span>
                  <div className="bg-white text-[#146EB4] px-3 py-1 rounded font-bold">
                    45m
                  </div>
                  <span className="text-white">:</span>
                  <div className="bg-white text-[#146EB4] px-3 py-1 rounded font-bold">
                    22s
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats Bar */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-3 text-sm">
            <div className="flex items-center gap-6">
              <div>
                <span className="text-gray-600">Active Deals:</span>
                <span className="font-bold ml-2 text-[#146EB4]">124</span>
              </div>
              <div>
                <span className="text-gray-600">Upcoming:</span>
                <span className="font-bold ml-2 text-orange-600">18</span>
              </div>
              <div>
                <span className="text-gray-600">Ending Soon:</span>
                <span className="font-bold ml-2 text-red-600">23</span>
              </div>
            </div>
            <button className="text-[#146EB4] hover:text-[#0E4B75] font-medium text-sm">
              View All Coupons
              <ChevronRight className="inline-block w-4 h-4 ml-1" />
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Tabs - Amazon Style */}
        <div className="flex overflow-x-auto border-b mb-8 scrollbar-hide">
          <button
            onClick={() => setActiveTab('daily')}
            className={`flex items-center whitespace-nowrap px-6 py-4 font-medium ${
              activeTab === 'daily'
                ? 'border-b-2 border-[#C7511F] text-[#C7511F] bg-gradient-to-t from-orange-50 to-transparent'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <Clock className="w-4 h-4 mr-2" />
            Daily Deals
            <span className="ml-2 bg-[#C7511F] text-white text-xs px-2 py-0.5 rounded-full">
              45
            </span>
          </button>
          <button
            onClick={() => setActiveTab('flash')}
            className={`flex items-center whitespace-nowrap px-6 py-4 font-medium ${
              activeTab === 'flash'
                ? 'border-b-2 border-[#B12704] text-[#B12704] bg-gradient-to-t from-red-50 to-transparent'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <Flame className="w-4 h-4 mr-2" />
            Lightning Deals
            <span className="ml-2 bg-[#B12704] text-white text-xs px-2 py-0.5 rounded-full">
              12
            </span>
          </button>
          <button
            onClick={() => setActiveTab('clearance')}
            className={`flex items-center whitespace-nowrap px-6 py-4 font-medium ${
              activeTab === 'clearance'
                ? 'border-b-2 border-[#146EB4] text-[#146EB4] bg-gradient-to-t from-blue-50 to-transparent'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <TrendingDown className="w-4 h-4 mr-2" />
            Clearance
            <span className="ml-2 bg-[#146EB4] text-white text-xs px-2 py-0.5 rounded-full">
              67
            </span>
          </button>
          <button
            onClick={() => setActiveTab('bundles')}
            className={`flex items-center whitespace-nowrap px-6 py-4 font-medium ${
              activeTab === 'bundles'
                ? 'border-b-2 border-[#007185] text-[#007185] bg-gradient-to-t from-cyan-50 to-transparent'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <Tag className="w-4 h-4 mr-2" />
            Deal Bundles
            <span className="ml-2 bg-[#007185] text-white text-xs px-2 py-0.5 rounded-full">
              23
            </span>
          </button>
        </div>

        {/* Deal Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white border rounded-lg p-4 hover:shadow-md cursor-pointer">
            <div className="text-[#C7511F] font-bold text-lg mb-1">Up to 70% off</div>
            <div className="text-sm text-gray-600">Electronics & Gadgets</div>
          </div>
          <div className="bg-white border rounded-lg p-4 hover:shadow-md cursor-pointer">
            <div className="text-[#C7511F] font-bold text-lg mb-1">50% off</div>
            <div className="text-sm text-gray-600">Home & Kitchen</div>
          </div>
          <div className="bg-white border rounded-lg p-4 hover:shadow-md cursor-pointer">
            <div className="text-[#C7511F] font-bold text-lg mb-1">Buy 1 Get 1</div>
            <div className="text-sm text-gray-600">Fashion & Apparel</div>
          </div>
          <div className="bg-white border rounded-lg p-4 hover:shadow-md cursor-pointer">
            <div className="text-[#C7511F] font-bold text-lg mb-1">Flash Sale</div>
            <div className="text-sm text-gray-600">Ends in 2:15:30</div>
          </div>
        </div>

        {/* Active Content Section */}
        <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
          {/* Section Header */}
          <div className="border-b px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {activeTab === 'daily' && 'Daily Deals'}
                  {activeTab === 'flash' && 'Lightning Deals'}
                  {activeTab === 'clearance' && 'Clearance Items'}
                  {activeTab === 'bundles' && 'Product Bundles'}
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  {activeTab === 'daily' && 'Updated every day at 00:00 UTC'}
                  {activeTab === 'flash' && 'Limited-time offers ending soon'}
                  {activeTab === 'clearance' && 'Last chance to buy at clearance prices'}
                  {activeTab === 'bundles' && 'Save more when you buy together'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button className="text-sm text-[#146EB4] hover:text-[#0E4B75] font-medium">
                  Sort by: Recommended
                  <ChevronRight className="inline-block w-4 h-4 ml-1" />
                </button>
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="p-6">
            {activeTab === 'daily' && <DailyDeals />}
            {activeTab === 'flash' && <FlashSales />}
            {activeTab === 'clearance' && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Clearance Items</h2>
                <div className="text-center py-12 text-gray-500">
                  <TrendingDown className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                  <p>No clearance items available at the moment.</p>
                  <button className="mt-4 text-[#146EB4] hover:text-[#0E4B75] font-medium">
                    View all products
                  </button>
                </div>
              </div>
            )}
            {activeTab === 'bundles' && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Product Bundles</h2>
                <div className="text-center py-12 text-gray-500">
                  <Tag className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                  <p>No bundle deals available at the moment.</p>
                  <button className="mt-4 text-[#146EB4] hover:text-[#0E4B75] font-medium">
                    Shop individual products
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Featured Deal Banner */}
        <div className="mt-8 bg-gradient-to-r from-[#232F3E] to-[#146EB4] rounded-lg p-6 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div>
              <h3 className="text-xl font-bold mb-2">Prime Member Exclusive</h3>
              <p className="text-white/90 mb-4">
                Enjoy additional 10% off on all deals with Prime membership
              </p>
              <button className="bg-[#FF9900] hover:bg-[#E88A00] text-white px-6 py-2 rounded font-medium">
                Try Prime Free
              </button>
            </div>
            <div className="mt-4 md:mt-0">
              <div className="flex items-center">
                <Star className="w-5 h-5 mr-2 fill-white" />
                <Star className="w-5 h-5 mr-2 fill-white" />
                <Star className="w-5 h-5 mr-2 fill-white" />
                <Star className="w-5 h-5 mr-2 fill-white" />
                <Star className="w-5 h-5 fill-white" />
                <span className="ml-2">4.8/5 (12K+ reviews)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}