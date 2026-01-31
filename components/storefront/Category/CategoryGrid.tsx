'use client';

import { 
  Zap, Droplets, Lightbulb, Wind, Package, ShipWheel, ShoppingBag, ChevronRight 
} from 'lucide-react';
import Link from 'next/link';
import type { Route } from 'next';

const categories = [
  { 
    id: 3, 
    name: 'Brake Systems', 
    icon: <ShipWheel className="w-8 h-8" />, 
    count: 187,
    subcategories: ['Brake Pads', 'Brake Discs', 'Brake Calipers']
  },
  { 
    id: 4, 
    name: 'Electrical', 
    icon: <Zap className="w-8 h-8" />, 
    count: 156,
    subcategories: ['Alternators', 'Starters', 'Batteries']
  },
  { 
    id: 5, 
    name: 'Cooling System', 
    icon: <Droplets className="w-8 h-8" />, 
    count: 142,
    subcategories: ['Radiators', 'Water Pumps', 'Thermostats']
  },
  { 
    id: 6, 
    name: 'Lighting', 
    icon: <Lightbulb className="w-8 h-8" />, 
    count: 234,
    subcategories: ['Headlights', 'Tail Lights', 'LED Bulbs']
  },
  { 
    id: 7, 
    name: 'Exhaust Systems', 
    icon: <Wind className="w-8 h-8" />, 
    count: 98,
    subcategories: ['Exhaust Pipes', 'Mufflers', 'Catalytic']
  },
  { 
    id: 8, 
    name: 'Fuel System', 
    icon: <Droplets className="w-8 h-8" />, 
    count: 113,
    subcategories: ['Fuel Pumps', 'Fuel Injectors', 'Filters']
  },
];

export default function CategoryGrid() {
  return (
    <div className="max-w-7xl mx-auto py-8">
      {/* Header Section */}
      <div className="flex items-end justify-between mb-8 border-b border-gray-100 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Shop by Category</h2>
          <p className="text-gray-500 text-sm">Find quality auto parts for your vehicle</p>
        </div>
        <Link href={"/categories" as Route} className="text-blue-600 hover:text-blue-700 text-sm font-bold flex items-center gap-1">
          See all categories <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
      
      {/* Amazon Style Category Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/products?category=${encodeURIComponent(category.name.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-'))}` as Route}
            className="group flex flex-col bg-white border border-gray-200 rounded-sm hover:shadow-md transition-shadow duration-200"
          >
            {/* Image/Icon Area */}
            <div className="aspect-square bg-gray-50 flex items-center justify-center p-6 overflow-hidden">
               <div className="text-blue-600 group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
               </div>
            </div>
            
            {/* Content Area */}
            <div className="p-4 flex flex-col flex-1">
              <h3 className="font-bold text-gray-900 text-sm mb-2 group-hover:text-blue-600">
                {category.name}
              </h3>
              
              {/* Subcategories (Amazon Style list) */}
              <ul className="space-y-1 mb-4 flex-1">
                {category.subcategories.map((sub, idx) => (
                  <li key={idx} className="text-xs text-gray-500 hover:text-orange-600 truncate">
                    {sub}
                  </li>
                ))}
              </ul>
              
              <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">
                Shop {category.count} items
              </span>
            </div>
          </Link>
        ))}
      </div>
      
      {/* Brands Section */}
      <div className="mt-16 bg-gray-50 rounded-lg p-8 border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-gray-900">Popular Brands</h3>
          <Link href={"/brands" as Route} className="text-sm text-blue-600 font-medium">View all</Link>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-4">
          {['Bosch', 'NGK', 'Febi', 'Mahle', 'Sachs', 'ATE', 'Mann', 'Valeo'].map((brand) => (
            <Link
              key={brand}
              href={`/products?brand=${brand.toLowerCase()}` as Route}
              className="bg-white border border-gray-200 p-4 rounded flex flex-col items-center justify-center hover:border-orange-400 transition-colors"
            >
              <Package className="w-5 h-5 text-gray-400 mb-2" />
              <span className="text-xs font-bold text-gray-700">{brand}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Main View All Action */}
      <div className="mt-12 text-center">
        <Link 
          href={"/categories" as Route} 
          className="inline-flex items-center gap-2 px-10 py-3 bg-yellow-400 hover:bg-yellow-500 text-black rounded-full shadow-sm font-bold text-sm transition-all"
        >
          <ShoppingBag className="w-4 h-4" />
          Browse Full Catalog
        </Link>
      </div>
    </div>
  );
}
