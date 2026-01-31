'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import type { Route } from 'next';

const banners = [
  {
    id: 1,
    title: 'Precision Performance',
    subtitle: 'High-Performance Brake Systems',
    description: 'Upgrade your stopping power with premium ceramic pads and performance rotors. Designed for safety and durability.',
    image: '/bna1.png',
    cta: 'Shop Performance',
    link: '/products?category=brakes' as Route,
    badge: 'NEW ARRIVALS',
  },
  {
    id: 2,
    title: 'Illuminate the Road',
    subtitle: 'Premium LED Lighting Solutions',
    description: 'See further and clearer with our wide range of LED headlight upgrades and auxiliary lighting for all vehicles.',
    image: '/bna3.png',
    cta: 'View Lighting',
    link: '/products?category=lighting' as Route,
    badge: 'FLASH SALE',
  },
  {
    id: 3,
    title: 'Free Delivery Nationwide',
    subtitle: 'On All Orders Over R1500',
    description: 'Shop with confidence and enjoy fast, free delivery directly to your door. Easy returns within 30 days.',
    image: '/bna1.png',
    cta: 'Start Shopping',
    link: '/products' as Route,
    badge: 'LIMITED OFFER',
  },
];

export default function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying || !mounted) return;

    // Change slide every 3000ms (3 seconds)
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 3000); 

    return () => clearInterval(interval);
  }, [isAutoPlaying, mounted]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % banners.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);

  if (!mounted) return <div className="h-[550px] md:h-[650px] bg-gray-900 rounded-3xl" />;

  return (
    <div 
      className="relative h-[550px] md:h-[650px] overflow-hidden rounded-3xl mx-4 md:mx-0 shadow-2xl"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {banners.map((banner, index) => (
        <div
          key={banner.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Background Image */}
          <Image
            src={banner.image}
            alt={banner.title}
            fill
            className="object-cover"
            priority={index === 0}
            sizes="100vw"
          />
          
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
          
          <div className="container relative z-20 mx-auto h-full flex items-center px-6 lg:px-12">
            <div className="max-w-2xl text-white">
              <span className="inline-block px-4 py-1.5 bg-blue-600 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
                {banner.badge}
              </span>
              <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-4 italic">
                {banner.title}
              </h1>
              <p className="text-xl md:text-2xl font-bold mb-6 text-blue-400">
                {banner.subtitle}
              </p>
              <p className="text-lg opacity-90 mb-10 leading-relaxed font-medium">
                {banner.description}
              </p>
              
              <div className="flex gap-4">
                <Link
                  href={banner.link}
                  className="px-10 py-5 bg-white text-black rounded-2xl font-black uppercase text-sm tracking-tight hover:scale-105 active:scale-95 transition-all shadow-xl"
                >
                  {banner.cta}
                </Link>
                <Link
                  href={"/deals" as Route}
                  className="px-10 py-5 bg-black/30 backdrop-blur-md border border-white/30 text-white rounded-2xl font-black uppercase text-sm tracking-tight hover:bg-white/10 transition-all"
                >
                  Daily Deals
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Controls */}
      <div className="absolute bottom-10 right-10 z-30 flex items-center gap-6">
        <div className="flex gap-2.5">
          {banners.map((_, ind) => (
            <button
              key={ind}
              onClick={() => {
                setCurrentSlide(ind);
                setIsAutoPlaying(false); // Stop autoplay when user manually clicks
              }}
              className={`h-1.5 transition-all duration-500 rounded-full ${
                ind === currentSlide ? 'w-10 bg-blue-500' : 'w-2.5 bg-white/40'
              }`}
            />
          ))}
        </div>
        <div className="flex gap-3">
          <button onClick={prevSlide} className="p-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white border border-white/10 transition-all">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button onClick={nextSlide} className="p-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white border border-white/10 transition-all">
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
