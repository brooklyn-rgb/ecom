'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Route } from 'next'; // FIX: Required for Typed Routes
import { ChevronDown, ChevronRight } from 'lucide-react';

// Updated categories for auto parts store based on macshap.com content
const categories = [
  {
    name: 'Engine & Drivetrain',
    subcategories: ['Engine Blocks', 'Cylinder Heads', 'Transmissions', 'Clutch Kits', 'Timing Belts', 'Oil Pumps'],
  },
  {
    name: 'Brakes & Wheel',
    subcategories: ['Brake Pads', 'Brake Discs', 'Brake Calipers', 'Wheel Bearings', 'Suspension Kits', 'Shock Absorbers'],
  },
  {
    name: 'Electronics',
    subcategories: ['Alternators', 'Starters', 'Batteries', 'Sensors', 'Wiring Harnesses', 'ECU Modules'],
  },
  {
    name: 'Steering & Suspension',
    subcategories: ['Tie Rods', 'Ball Joints', 'Control Arms', 'Struts', 'Steering Racks', 'Bushings'],
  },
  {
    name: 'Cooling & Exhaust',
    subcategories: ['Radiators', 'Water Pumps', 'Thermostats', 'Exhaust Systems', 'Mufflers', 'Catalytic Converters'],
  },
  {
    name: 'Body & Interior',
    subcategories: ['Bumpers', 'Fenders', 'Doors', 'Mirrors', 'Seats', 'Dashboards'],
  },
  {
    name: 'Accessories',
    subcategories: ['Car Covers', 'Mats', 'Seat Covers', 'Tool Kits', 'Performance Parts', 'Lighting'],
  },
  {
    name: 'Featured',
    subcategories: ['Quality Tested', 'Fast Delivery', 'Same Day Collection', 'Trusted Guarantee', 'Promotions'],
  },
];

interface CategoryNavProps {
  isOpen: boolean;
}

export default function CategoryNav({ isOpen }: CategoryNavProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  // Helper to slugify category names for URLs
  const slugify = (text: string) => text.toLowerCase().replace(/[&\s]+/g, '-');

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden md:block border-t">
        <div className="flex items-center">
          {categories.map((category) => (
            <div
              key={category.name}
              className="relative"
              onMouseEnter={() => setActiveCategory(category.name)}
              onMouseLeave={() => setActiveCategory(null)}
            >
              {/* FIX 1-3: Route casting for main categories */}
              <Link
                href={`/products?category=${slugify(category.name)}` as Route}
                className={`flex items-center gap-1 px-4 py-3 whitespace-nowrap transition-colors ${
                    activeCategory === category.name ? 'bg-gray-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span className="font-bold text-sm uppercase tracking-tight">{category.name}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeCategory === category.name ? 'rotate-180' : ''}`} />
              </Link>

              {/* Mega Menu Dropdown */}
              {activeCategory === category.name && (
                <div className="absolute left-0 top-full w-72 bg-white shadow-2xl border-x border-b rounded-b-2xl z-[60] animate-in fade-in slide-in-from-top-1 duration-200">
                  <div className="p-5">
                    <h3 className="font-black text-xs uppercase tracking-widest text-gray-400 mb-4 border-b pb-2">
                        Shop {category.name}
                    </h3>
                    <div className="space-y-1">
                      {category.subcategories.map((sub) => (
                        /* FIX 4: Route casting for subcategories */
                        <Link
                          key={sub}
                          href={`/products?subcategory=${slugify(sub)}` as Route}
                          className="flex items-center justify-between p-2 hover:bg-blue-50 text-gray-700 hover:text-blue-700 rounded-lg transition-colors group"
                        >
                          <span className="text-sm font-medium">{sub}</span>
                          <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>
                      ))}
                    </div>
                    {/* FIX 5: Route casting for "View All" */}
                    <Link
                      href={`/products?category=${slugify(category.name)}` as Route}
                      className="mt-5 block text-center py-3 bg-gray-900 text-white rounded-xl hover:bg-blue-600 transition-colors font-black text-[10px] uppercase tracking-widest"
                    >
                      View All {category.name}
                    </Link>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div className={`
        fixed top-0 left-0 bottom-0 w-80 bg-white shadow-2xl z-[100] transform transition-transform duration-300 md:hidden
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 border-b">
          <h2 className="font-black text-xl uppercase tracking-tighter">Categories</h2>
        </div>
        
        <div className="overflow-y-auto h-[calc(100vh-80px)] p-2">
          {categories.map((category) => (
            <div key={category.name} className="mb-1">
              {/* FIX 6: Route casting for mobile categories */}
              <Link
                href={`/products?category=${slugify(category.name)}` as Route}
                className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors group"
              >
                <span className="font-bold text-gray-900">{category.name}</span>
                <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-blue-600" />
              </Link>
            </div>
          ))}
          
          <div className="mt-8 p-4 bg-gray-50 rounded-2xl mx-2">
            <h3 className="font-black text-[10px] uppercase tracking-widest text-gray-400 mb-4">Quick Links</h3>
            <div className="space-y-1">
              {/* FIX 7-8: Updated Quick Links for auto parts store */}
              <Link href={"/quality-guarantee" as Route} className="block p-3 font-bold text-sm text-gray-700 hover:text-blue-600">Quality Guarantee</Link>
              <Link href={"/branches" as Route} className="block p-3 font-bold text-sm text-gray-700 hover:text-blue-600">Find a Branch</Link>
              <Link href={"/promotions" as Route} className="block p-3 font-bold text-sm text-gray-700 hover:text-blue-600">Promotions</Link>
              <Link href={"/track-order" as Route} className="block p-3 font-bold text-sm text-gray-700 hover:text-blue-600">Track Order</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}