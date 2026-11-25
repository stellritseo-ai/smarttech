'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ShieldCheck, Star, Truck } from 'lucide-react';
import heroBannerImg from '@/app/assets/hero-banner.jpg';

export default function HeroBanner() {
  return (
    <section
      aria-label="Featured technology showcase"
      className="relative w-full overflow-hidden bg-[#040b1b] text-white min-h-[540px] sm:min-h-[600px] lg:min-h-[650px] flex items-center"
    >
      {/* Full-Bleed Widescreen Studio Background Image (LCP Candidate) */}
      <Image
        src={heroBannerImg}
        alt="Flagship aluminum laptop illuminated on a dark minimalist studio surface"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        placeholder="blur"
        className="object-cover object-[76%_center] sm:object-[70%_center] lg:object-center scale-[1.01] select-none"
      />

      {/* Directional Editorial Scrim for Razor-Sharp Typography Contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#040b1b]/95 via-[#040b1b]/75 sm:via-[#040b1b]/65 lg:via-[#040b1b]/55 to-[#040b1b]/35 sm:to-transparent pointer-events-none"
      />

      {/* Top & Bottom Edge Framing Vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#040b1b]/55 via-transparent to-[#040b1b]/80 pointer-events-none"
      />

      {/* Subtle Ambient Brand Glow */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full bg-brand-600/15 blur-[130px] pointer-events-none"
      />

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          {/* Left Editorial Column */}
          <div className="max-w-xl space-y-6">
            {/* Brand Eyebrow Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.07] backdrop-blur-md border border-white/[0.14] shadow-sm">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#7be000] shadow-[0_0_8px_#7be000] motion-safe:animate-pulse"
              />
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-white/95">
                Next-Gen Flagship Series
              </span>
              <span aria-hidden="true" className="hidden sm:inline-block w-px h-3 bg-white/20" />
              <span className="hidden sm:inline text-[11px] font-medium text-slate-300">
                Free Express Over $99
              </span>
            </div>

            {/* Display Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-black tracking-[-0.03em] text-white leading-[1.05] text-balance">
              Technology That{' '}
              <span className="block bg-gradient-to-r from-white via-blue-100 to-[#98eb34] bg-clip-text text-transparent">
                Moves You Forward.
              </span>
            </h1>

            {/* Concise Value Proposition */}
            <p className="text-sm sm:text-base lg:text-[17px] text-slate-300/95 max-w-lg leading-relaxed font-normal">
              Curated flagship smartphones, creator laptops, and connected smart home essentials —
              engineered for everyday precision and backed by our 2-year official warranty.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <Link
                href="/products"
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white hover:bg-slate-100 text-[#081f4d] text-sm font-extrabold tracking-tight shadow-[0_16px_38px_-10px_rgba(255,255,255,0.35)] transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span>Explore Collection</span>
                <ArrowRight
                  aria-hidden="true"
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>

              <Link
                href="/products?sort=rating"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] backdrop-blur-md text-white border border-white/[0.18] hover:border-white/30 text-sm font-bold tracking-tight transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span>Shop Best Sellers</span>
              </Link>
            </div>

            {/* Precision Metrics Strip */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-7 border-t border-white/[0.12] max-w-md">
              <div>
                <p className="text-xl sm:text-2xl font-black text-white tabular-nums tracking-tight">
                  100%
                </p>
                <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5 flex items-center gap-1">
                  <ShieldCheck
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-[#7be000] shrink-0 hidden sm:inline"
                  />
                  <span>Authentic Gear</span>
                </p>
              </div>

              <div>
                <p className="text-xl sm:text-2xl font-black text-white tabular-nums tracking-tight">
                  2-Year
                </p>
                <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5 flex items-center gap-1">
                  <Truck
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-brand-400 shrink-0 hidden sm:inline"
                  />
                  <span>Full Warranty</span>
                </p>
              </div>

              <div>
                <p className="text-xl sm:text-2xl font-black text-white tabular-nums tracking-tight">
                  4.9/5
                </p>
                <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5 flex items-center gap-1">
                  <Star
                    aria-hidden="true"
                    className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0 hidden sm:inline"
                  />
                  <span>Verified Rating</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Bottom Floating Glass Hardware Callout (Desktop — sits cleanly below laptop glow) */}
          <div className="hidden lg:block shrink-0">
            <Link
              href="/products/macbook-pro-16-m3-max-space-black"
              className="group flex items-center gap-4 bg-[#061128]/75 hover:bg-[#081938]/90 backdrop-blur-xl border border-white/[0.14] hover:border-white/25 rounded-2xl p-4 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.65)] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-[#7be000]"
                  />
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#98eb34]">
                    Featured Flagship
                  </span>
                </div>
                <p className="text-sm font-extrabold text-white tracking-tight">
                  MacBook Pro 16&Prime; M3 Max
                </p>
                <p className="text-[11px] text-slate-300/90">
                  Space Black &middot; Ready for Same-Day Dispatch
                </p>
              </div>

              <span className="w-10 h-10 rounded-xl bg-white text-[#081f4d] group-hover:bg-[#7be000] flex items-center justify-center shrink-0 transition-colors duration-150">
                <ArrowRight
                  aria-hidden="true"
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Hairline Bottom Accent Separator */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none"
      />
    </section>
  );
}
