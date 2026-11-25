'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ChevronRight, ShieldCheck } from 'lucide-react';
import promoWorkstationImg from '@/app/assets/promo-workstation.jpg';

interface FeatureHighlight {
  id: 'silicon' | 'display' | 'battery' | 'connectivity';
  tabLabel: string;
  eyebrow: string;
  headline: string;
  detail: string;
  metric: string;
  metricCaption: string;
}

const HIGHLIGHTS: FeatureHighlight[] = [
  {
    id: 'silicon',
    tabLabel: 'M3 Max Silicon',
    eyebrow: '3-Nanometer Architecture',
    headline: 'Up to 16-core CPU & 40-core GPU with hardware-accelerated ray tracing.',
    detail:
      'Render complex 3D scenes, edit multi-stream 8K ProRes timelines, and run local AI models with up to 400GB/s unified memory bandwidth.',
    metric: '400 GB/s',
    metricCaption: 'Unified Memory Bandwidth',
  },
  {
    id: 'display',
    tabLabel: 'Liquid Retina XDR',
    eyebrow: 'Extreme Dynamic Range',
    headline: '16.2-inch Mini-LED panel with ProMotion adaptive 120Hz refresh.',
    detail:
      'Factory calibrated P3 wide color with 1,000 nits sustained HDR brightness, 1,600 nits peak, and true obsidian blacks at a 1,000,000:1 contrast ratio.',
    metric: '1,600 nits',
    metricCaption: 'Peak HDR Brightness',
  },
  {
    id: 'battery',
    tabLabel: '22-Hr Battery',
    eyebrow: 'Pro Power Efficiency',
    headline: 'Unplugged studio performance that outlasts long-haul flights.',
    detail:
      'Delivers identical sustained throughput whether plugged in or on battery, with 140W MagSafe 3 fast charging reaching 50% in 30 minutes.',
    metric: '22 Hours',
    metricCaption: 'Video Playback Endurance',
  },
  {
    id: 'connectivity',
    tabLabel: 'Studio I/O',
    eyebrow: 'Pro Connectivity',
    headline: 'Three Thunderbolt 4 ports, HDMI 8K, SDXC slot, and Wi-Fi 6E.',
    detail:
      'Drive up to four external high-resolution studio monitors simultaneously with zero dongles and studio-grade six-speaker spatial audio.',
    metric: '4× Displays',
    metricCaption: 'Simultaneous External Support',
  },
];

const SPEC_LEDGER = [
  { value: '16-Core', label: 'Apple M3 Max CPU' },
  { value: '1,600 nits', label: 'Peak XDR Brightness' },
  { value: '22 Hours', label: 'All-Day Pro Battery' },
  { value: '2-Year', label: 'Official Hardware Warranty' },
];

export default function PromoBannerSection() {
  const [activeId, setActiveId] = useState<FeatureHighlight['id']>('silicon');
  const activeHighlight = HIGHLIGHTS.find((h) => h.id === activeId) || HIGHLIGHTS[0];

  return (
    <section
      aria-labelledby="promo-keynote-heading"
      className="relative w-full overflow-hidden bg-[#030814] text-white py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle Top & Bottom Architectural Hairlines */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      {/* Ambient Overhead Studio Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.22),rgba(110,200,0,0.06)_50%,transparent_75%)] blur-2xl"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 1. Centered Monumental Keynote Header */}
        <div className="text-center max-w-3xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.12] backdrop-blur-md">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-[#7be000] shadow-[0_0_8px_#7be000]"
            />
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-200">
              Smart Tech Studio &middot; Creator Flagship
            </span>
          </div>

          <h2
            id="promo-keynote-heading"
            className="text-4xl sm:text-5xl lg:text-[58px] font-black tracking-[-0.035em] leading-[1.03] text-white text-balance"
          >
            MacBook Pro M3 Max.
            <span className="block mt-1 bg-gradient-to-r from-slate-200 via-white to-[#98eb34] bg-clip-text text-transparent">
              Mind-Blowing. Head-Turning.
            </span>
          </h2>

          <p className="text-sm sm:text-base lg:text-[17px] text-slate-400 max-w-2xl mx-auto leading-relaxed text-pretty">
            Built for creators who push silicon to its limits — featuring Liquid Retina XDR,
            whisper-quiet thermals, and full 2-year official coverage.
          </p>

          {/* Clean Centered Action Pair */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4 sm:gap-5">
            <Link
              href="/products/macbook-pro-16-m3-max-space-black"
              className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white hover:bg-[#8be31a] text-[#081f4d] text-xs sm:text-sm font-extrabold tracking-tight shadow-[0_18px_42px_-12px_rgba(255,255,255,0.35)] transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <span>Buy Now &middot; $3,499</span>
              <ArrowRight
                aria-hidden="true"
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>

            <Link
              href="/categories/laptops-computers"
              className="group inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-slate-200 hover:text-[#98eb34] transition-colors py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-full px-2"
            >
              <span>Explore All Laptops</span>
              <ChevronRight
                aria-hidden="true"
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>

        {/* 2. Widescreen Floating Cinema Hardware Stage */}
        <div className="mt-12 sm:mt-14 relative">
          <div className="relative aspect-[16/10] sm:aspect-[21/9] w-full rounded-[28px] overflow-hidden border border-white/[0.1] bg-[#040a18] shadow-[0_40px_100px_-24px_rgba(0,0,0,0.85)]">
            <Image
              src={promoWorkstationImg}
              alt="MacBook Pro M3 Max illuminated with Liquid Retina XDR light in a dark studio"
              fill
              loading="lazy"
              placeholder="blur"
              sizes="(max-width: 1280px) 100vw, 1152px"
              className="object-cover object-center select-none scale-[1.02]"
            />

            {/* Soft Studio Vignette Blending Edges Smoothly Into Obsidian Canvas */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_38%,rgba(3,8,20,0.82)_100%)] pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#030814] via-[#030814]/55 to-transparent pointer-events-none"
            />

            {/* Bottom-Left Subtle Authenticity Pill */}
            <div className="hidden sm:flex absolute bottom-5 left-6 z-10 items-center gap-2 text-[11px] font-semibold text-slate-300">
              <ShieldCheck className="w-4 h-4 text-[#7be000]" aria-hidden="true" />
              <span>Factory Sealed &middot; Same-Day Insured Air Dispatch</span>
            </div>

            {/* Bottom-Right Live Metric Readout */}
            <div className="absolute bottom-4 right-4 sm:bottom-5 sm:right-6 z-10 text-right">
              <p className="text-xl sm:text-2xl font-black text-white tabular-nums tracking-tight leading-none">
                {activeHighlight.metric}
              </p>
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#98eb34] mt-1">
                {activeHighlight.metricCaption}
              </p>
            </div>
          </div>

          {/* 3. Minimalist Interactive Spec Focus Bar (Below Stage — Zero Clutter) */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            {/* Spec Chapter Selector Pills */}
            <div
              role="group"
              aria-label="Inspect MacBook Pro highlights"
              className="lg:col-span-5 flex flex-wrap gap-2"
            >
              {HIGHLIGHTS.map((item) => {
                const isSelected = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveId(item.id)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      isSelected
                        ? 'bg-white text-[#081f4d] shadow-md'
                        : 'bg-white/[0.05] text-slate-300 border border-white/[0.1] hover:bg-white/[0.1] hover:text-white'
                    }`}
                  >
                    {item.tabLabel}
                  </button>
                );
              })}
            </div>

            {/* Clean Editorial Readout */}
            <div key={activeHighlight.id} className="lg:col-span-7 hero-content-enter space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#98eb34] block">
                {activeHighlight.eyebrow}
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug text-balance">
                {activeHighlight.headline}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed text-pretty">
                {activeHighlight.detail}
              </p>
            </div>
          </div>
        </div>

        {/* 4. Pure Swiss Hairline Spec Ledger (No Box Clutter) */}
        <dl className="mt-14 pt-10 border-t border-white/[0.09] grid grid-cols-2 lg:grid-cols-4 gap-y-8 sm:divide-x divide-white/[0.08]">
          {SPEC_LEDGER.map((item) => (
            <div key={item.label} className="sm:px-6 first:sm:pl-0 last:sm:pr-0">
              <dd className="text-2xl sm:text-3xl font-black text-white tabular-nums tracking-tight">
                {item.value}
              </dd>
              <dt className="text-xs text-slate-400 font-medium mt-1">{item.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
