'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';

interface QuickCategoryItem {
  id: string;
  label: string;
  href: string;
  image: string;
  alt: string;
}

const SHOP_BY_CATEGORIES: QuickCategoryItem[] = [
  {
    id: 'led-lamps-lights',
    label: 'LED Lamps & Lights',
    href: '/products?search=LED+Lamps',
    image:
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=640&q=85',
    alt: 'Modern architectural LED lamps and ambient lighting',
  },
  {
    id: 'indoor-gardening',
    label: 'Indoor Gardening',
    href: '/products?search=Indoor+Gardening',
    image:
      'https://images.unsplash.com/photo-1463320726281-696a485928c7?auto=format&fit=crop&w=640&q=85',
    alt: 'Lush indoor smart gardening plants in bright interior',
  },
  {
    id: 'kitchen-gadgets',
    label: 'Kitchen Gadgets',
    href: '/products?search=Kitchen+Gadgets',
    image:
      'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=640&q=85',
    alt: 'Modern minimalist smart kitchen and countertop gadgets',
  },
  {
    id: 'smart-tv',
    label: 'Smart TVs',
    href: '/products?category=smart-home&search=Smart+TVs',
    image:
      'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=640&q=85',
    alt: 'Ultra-thin 4K Smart TV display in modern living room',
  },
  {
    id: 'smart-assistants',
    label: 'Smart Assistants',
    href: '/products?category=smart-home&search=Smart+Assistants',
    image:
      'https://images.unsplash.com/photo-1543512214-318c7553f230?auto=format&fit=crop&w=640&q=85',
    alt: 'Smart voice assistant speaker with illuminated light ring',
  },
  {
    id: 'smart-locks',
    label: 'Smart Locks',
    href: '/products?category=smart-home&search=Smart+Locks',
    image:
      'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=640&q=85',
    alt: 'Keyless biometric smart door lock controlled via smartphone',
  },
  {
    id: 'travel-accessories',
    label: 'Travel Accessories',
    href: '/products?search=Travel+Outdoor+Gadgets',
    image:
      'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=640&q=85',
    alt: 'Outdoor camping and travel gear at sunrise',
  },
  {
    id: 'drones',
    label: 'Drones',
    href: '/products?search=Drones',
    image:
      'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=640&q=85',
    alt: '4K aerial camera quadcopter drone hovering in flight',
  },
  {
    id: 'smart-thermostats',
    label: 'Smart Thermostats',
    href: '/products?category=smart-home&search=Smart+Thermostats',
    image:
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=640&q=85',
    alt: 'Smart home climate control and connected thermostat hardware',
  },
  {
    id: 'bluetooth-speakers',
    label: 'Bluetooth Speakers',
    href: '/products?category=audio-entertainment&search=Bluetooth+Speakers',
    image:
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=640&q=85',
    alt: 'Portable high-fidelity wireless Bluetooth speaker',
  },
  {
    id: 'smart-watches',
    label: 'Smart Watches',
    href: '/products?category=wearables&search=Smart+Watches',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=640&q=85',
    alt: 'Minimalist GPS fitness smartwatch',
  },
  {
    id: 'power-station',
    label: 'Power Station',
    href: '/products?search=Power+Station',
    image:
      'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=640&q=85',
    alt: 'Portable high-capacity power station and fast charging gear',
  },
];

export default function ShopByCategorySection() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const prevBtnRef = useRef<HTMLButtonElement>(null);
  const nextBtnRef = useRef<HTMLButtonElement>(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const syncScrollState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const left = el.scrollLeft > 4;
    const right = el.scrollLeft + el.clientWidth < el.scrollWidth - 4;
    setCanScrollLeft(left);
    setCanScrollRight(right);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    syncScrollState();
    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(syncScrollState);
    };

    el.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', syncScrollState);

    return () => {
      cancelAnimationFrame(rafId);
      el.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', syncScrollState);
    };
  }, [syncScrollState]);

  // Redirect keyboard focus cleanly if Prev/Next disables while focused
  useEffect(() => {
    if (!canScrollLeft && document.activeElement === prevBtnRef.current) {
      nextBtnRef.current?.focus();
    }
    if (!canScrollRight && document.activeElement === nextBtnRef.current) {
      prevBtnRef.current?.focus();
    }
  }, [canScrollLeft, canScrollRight]);

  const scrollByCards = (direction: 'prev' | 'next') => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.max(240, Math.floor(el.clientWidth * 0.72));
    el.scrollBy({ left: direction === 'next' ? step : -step });
  };

  return (
    <section
      aria-labelledby="shop-by-categories-heading"
      className="relative w-full overflow-hidden border-b border-white/10 py-9 sm:py-11 bg-[linear-gradient(112deg,#7bc237_0%,#61ae2d_26%,#23472d_56%,#0c1726_82%,#070e1c_100%)]"
    >
      {/* Subtle Architectural Sheen & Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.08] via-transparent to-black/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[220px] rounded-full bg-[#b8ff5c]/20 blur-3xl"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex items-center justify-between gap-4 mb-5 sm:mb-6">
          <div className="flex items-center gap-3">
            <h2
              id="shop-by-categories-heading"
              className="text-xl sm:text-2xl font-black tracking-[-0.025em] text-[#05101f]"
            >
              Shop By Categories
            </h2>
            <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#05101f]/10 border border-[#05101f]/15 text-[10px] font-extrabold uppercase tracking-wider text-[#05101f] tabular-nums">
              {SHOP_BY_CATEGORIES.length} Curated
            </span>
          </div>

          <Link
            href="/products"
            className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-white hover:text-[#b8ff5c] transition-colors py-1 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <span className="underline decoration-white/60 underline-offset-4 group-hover:decoration-[#b8ff5c]">
              View all
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* Horizontal Carousel Wrapper */}
        <div className="relative">
          {/* Left Floating Circular Control */}
          <button
            ref={prevBtnRef}
            type="button"
            onClick={() => scrollByCards('prev')}
            disabled={!canScrollLeft}
            aria-label="Scroll categories left"
            className={`absolute left-1 sm:left-2 top-[41%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-[#081f4d] border border-white shadow-[0_10px_28px_rgba(4,11,27,0.42)] flex items-center justify-center touch-manipulation transition-all duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
              canScrollLeft
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-90 pointer-events-none'
            }`}
          >
            <ChevronLeft className="w-5 h-5 stroke-[2.25]" aria-hidden="true" />
          </button>

          {/* Right Floating Circular Control */}
          <button
            ref={nextBtnRef}
            type="button"
            onClick={() => scrollByCards('next')}
            disabled={!canScrollRight}
            aria-label="Scroll categories right"
            className={`absolute right-1 sm:right-2 top-[41%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-[#081f4d] border border-white shadow-[0_10px_28px_rgba(4,11,27,0.42)] flex items-center justify-center touch-manipulation transition-all duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
              canScrollRight
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-90 pointer-events-none'
            }`}
          >
            <ChevronRight className="w-5 h-5 stroke-[2.25]" aria-hidden="true" />
          </button>

          {/* Native Horizontal Scroll-Snap Track with Gradient Edge-Fade Mask */}
          <div
            ref={scrollerRef}
            className={`category-strip-scroller no-scrollbar flex items-stretch gap-3.5 sm:gap-4 overflow-x-auto snap-x snap-proximity overscroll-x-contain py-2 px-0.5 ${
              canScrollLeft ? 'more-start' : ''
            } ${canScrollRight ? 'more-end' : ''}`}
          >
            {SHOP_BY_CATEGORIES.map((category) => (
              <Link
                key={category.id}
                href={category.href}
                className="group snap-start flex-none w-[152px] sm:w-[168px] lg:w-[178px] flex flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-2xl"
              >
                {/* Signature Crisp White-Framed Landscape Tile */}
                <div className="relative p-1.5 rounded-2xl bg-white shadow-[0_14px_30px_-10px_rgba(4,11,27,0.45)] ring-1 ring-white/70 group-hover:ring-[#b8ff5c] group-hover:-translate-y-1.5 group-hover:shadow-[0_22px_40px_-10px_rgba(4,11,27,0.62)] transition-all duration-300 ease-out">
                  <div className="relative aspect-[4/3] w-full rounded-[11px] overflow-hidden bg-slate-100">
                    <Image
                      src={category.image}
                      alt={category.alt}
                      fill
                      loading="lazy"
                      sizes="180px"
                      className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.09] select-none"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#050e22]/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white/95 text-[#081f4d] shadow-md flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

                {/* Crisp Centered Category Label */}
                <span className="mt-2.5 text-center text-xs sm:text-[13px] font-bold tracking-tight text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.55)] group-hover:text-[#d8ff99] transition-colors truncate px-1">
                  {category.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
