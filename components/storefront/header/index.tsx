'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import type { Route } from 'next';
import { Menu, X, ShoppingCart, User, MapPin, Phone } from 'lucide-react';
import SearchBar from './SearchBar';
import CategoryNav from './CategoryNav';
import CartDrawer from '@/components/storefront/cart/CartDrawer';
import { useCart } from '@/lib/hooks/useCart';
import Image from 'next/image';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // FIX 1: Add mounting state to prevent Hydration Errors
  const [mounted, setMounted] = useState(false);

  // FIX 2: Access itemCount through getTotals()
  const { getTotals } = useCart();
  const { itemCount } = getTotals();

      // Use requestAnimationFrame to defer the state update
  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      setMounted(true);
    });
    
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-gray-700 text-white text-sm">
        <div className="container mx-auto px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>Delivery across: <strong>South Africa</strong></span>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <Phone className="w-4 h-4" />
              {/* Note: A specific phone number was not found on the provided page. */}
              <span>Trusted by Mechanics. Chosen by Drivers.</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {/* Updated links for an auto parts store */}
            <Link href={"/quality-guarantee" as Route} className="hover:underline">Quality Guarantee</Link>
            <Link href={"/branches" as Route} className="hover:underline">Find a Branch</Link>
            <Link href={"/track-order" as Route} className="hover:underline">Track Order</Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="container mx-auto px-4">
          {/* Top Row - Logo, Search, User Actions */}
          <div className="py-4 flex items-center justify-between gap-4">
            {/* Logo */}
            <div className="flex items-center gap-8">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              
              <Link href={"/" as Route} className="flex items-center gap-2">
                <div className="w-20 h-20 bg-[ff751f] rounded-lg flex items-center justify-center">
                  {/* You might want to replace this with the actual Macshap logo */}
                  <span className="text-white font-bold text-xl"> <Image src="/logo2.png" width={80} height={80} className="text-white" alt="Logo" /></span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-[ff751f]">MacShaP</h1>
                  {/* Updated tagline from the website */}
                  <p className="text-xs text-gray-500 -mt-1">South Africa&apos;s Trusted Auto Parts Partner</p>
                </div>
              </Link>
            </div>

            {/* Desktop Search */}
            <div className="hidden lg:block flex-1 max-w-2xl">
              <SearchBar />
            </div>

            {/* User Actions */}
            <div className="flex items-center gap-4">
              <button className="hidden md:flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg">
                <User className="w-5 h-5" />
                <span className="hidden lg:inline">Account</span>
              </button>
              
              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg"
              >
                <ShoppingCart className="w-5 h-5" />
                <span className="hidden lg:inline">Cart</span>
                
                {/* FIX 1 & 2 cont: Only render badge if mounted is true to avoid mismatch */}
                {mounted && itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="lg:hidden pb-4">
            <SearchBar />
          </div>

          {/* Category Navigation */}
          {/* You will need to update the CategoryNav component to list auto parts categories (e.g., Engine & Drivetrain, Brakes & Wheel) */}
          <CategoryNav isOpen={isMenuOpen} />
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden" onClick={() => setIsMenuOpen(false)} />
      )}

      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}