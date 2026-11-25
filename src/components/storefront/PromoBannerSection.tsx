'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  BatteryCharging,
  Cpu,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import promoSilverImg from '@/app/assets/promo-macbook-silver.jpg';
import { formatCurrency } from '@/lib/utils';

interface ConfigTier {
  id: 'm3-pro' | 'm3-max-36' | 'm3-max-64';
  label: string;
  chip: string;
  memory: string;
  storage: string;
  bandwidth: string;
  price: number;
  regularPrice: number;
  renderBar: string;
  aiBar: string;
  renderSpeed: string;
  aiSpeed: string;
}

const CONFIG_TIERS: ConfigTier[] = [
  {
    id: 'm3-pro',
    label: 'M3 Pro · 18GB',
    chip: '12-Core CPU · 18-Core GPU',
    memory: '18GB Unified',
    storage: '512GB SSD',
    bandwidth: '150 GB/s',
    price: 2499,
    regularPrice: 2699,
    renderBar: 'w-[72%]',
    aiBar: 'w-[66%]',
    renderSpeed: '2.1× faster',
    aiSpeed: '1.8× faster',
  },
  {
    id: 'm3-max-36',
    label: 'M3 Max · 36GB',
    chip: '14-Core CPU · 30-Core GPU',
    memory: '36GB Unified',
    storage: '1TB SSD',
    bandwidth: '300 GB/s',
    price: 3499,
    regularPrice: 3799,
    renderBar: 'w-[88%]',
    aiBar: 'w-[84%]',
    renderSpeed: '3.2× faster',
    aiSpeed: '2.6× faster',
  },
  {
    id: 'm3-max-64',
    label: 'M3 Max · 64GB',
    chip: '16-Core CPU · 40-Core GPU',
    memory: '64GB Unified',
    storage: '2TB SSD',
    bandwidth: '400 GB/s',
    price: 4299,
    regularPrice: 4699,
    renderBar: 'w-[100%]',
    aiBar: 'w-[96%]',
    renderSpeed: '4.0× faster',
    aiSpeed: '3.4× faster',
  },
];

export default function PromoBannerSection() {
  const [selectedId, setSelectedId] = useState<ConfigTier['id']>('m3-max-36');
  const activeTier = CONFIG_TIERS.find((t) => t.id === selectedId) || CONFIG_TIERS[1];
  const savings = activeTier.regularPrice - activeTier.price;

  return (
    <section
      aria-labelledby="promo-bento-heading"
      className="py-20 sm:py-24 bg-slate-50/90 border-y border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Monograph Header + Interactive Tier Selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9 sm:mb-11">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200/90 shadow-sm">
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#6ec800]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#081f4d]">
                Creator Workstation Spotlight
              </span>
            </div>

            <h2
              id="promo-bento-heading"
              className="text-3xl sm:text-4xl lg:text-[44px] font-black text-slate-950 tracking-[-0.03em] leading-[1.06] text-balance"
            >
              MacBook Pro 16&Prime;{' '}
              <span className="text-slate-400 font-bold">Engineered for Zero Compromise.</span>
            </h2>
          </div>

          {/* Interactive Spec Tier Switcher */}
          <div
            role="group"
            aria-label="Choose workstation configuration"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-2xl bg-white border border-slate-200/90 shadow-sm self-start lg:self-end"
          >
            {CONFIG_TIERS.map((tier) => {
              const isSelected = tier.id === selectedId;
              return (
                <button
                  key={tier.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(tier.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
                    isSelected
                      ? 'bg-[#081f4d] text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100/80'
                  }`}
                >
                  {tier.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 12-Column Architectural Bento Mosaic */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          {/* Left 7 Columns: Bright Sculptural Silver Hardware Stage */}
          <div className="lg:col-span-7 group relative rounded-[28px] overflow-hidden bg-[#dfe4ea] border border-slate-200/90 shadow-[0_20px_50px_-20px_rgba(8,31,77,0.16)] min-h-[400px] sm:min-h-[460px] flex flex-col justify-between">
            {/* Full-Bleed Minimalist Studio Hardware Photograph */}
            <Image
              src={promoSilverImg}
              alt="Minimalist silver aluminum MacBook Pro photographed on a clean studio backdrop"
              fill
              loading="lazy"
              placeholder="blur"
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035] select-none"
            />

            {/* Soft Edge Scrims Keeping the Bright Aluminum Center Crisp */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-slate-950/15 via-transparent to-[#061128]/90 pointer-events-none"
            />

            {/* Top Floating Spec Chips */}
            <div className="relative z-10 p-5 sm:p-7 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-white text-[11px] font-extrabold text-[#081f4d] shadow-sm">
                <Cpu className="w-3.5 h-3.5 text-brand-600" aria-hidden="true" />
                <span>{activeTier.chip}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#081f4d]/90 backdrop-blur-md text-[11px] font-bold text-white shadow-sm tabular-nums">
                <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#7be000]" />
                Save {formatCurrency(savings)} Today
              </span>
            </div>

            {/* Bottom Floating Glass Purchase Dock */}
            <div className="relative z-10 p-5 sm:p-7 pt-0">
              <div className="rounded-2xl bg-[#061128]/85 backdrop-blur-xl border border-white/15 p-4 sm:p-5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xl">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-slate-300">
                    <span>{activeTier.memory}</span>
                    <span aria-hidden="true" className="text-slate-500">
                      &bull;
                    </span>
                    <span>{activeTier.storage}</span>
                    <span aria-hidden="true" className="text-slate-500">
                      &bull;
                    </span>
                    <span className="text-[#98eb34] tabular-nums">{activeTier.bandwidth}</span>
                  </div>

                  <div className="flex items-baseline gap-2.5">
                    <span className="text-2xl sm:text-3xl font-black tracking-tight tabular-nums text-white">
                      {formatCurrency(activeTier.price)}
                    </span>
                    <span className="text-xs sm:text-sm text-slate-400 line-through tabular-nums">
                      {formatCurrency(activeTier.regularPrice)}
                    </span>
                  </div>
                </div>

                <Link
                  href="/products/macbook-pro-16-m3-max-space-black"
                  className="group/cta inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#8be31a] text-[#081f4d] text-xs sm:text-sm font-extrabold tracking-tight shadow-lg transition-all duration-150 active:scale-[0.98] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Configure &amp; Order</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="w-4 h-4 transition-transform duration-150 group-hover/cta:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Asymmetric Precision Telemetry & Value Bento Stack */}
          <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-5">
            {/* Top Bento Tile: Midnight-Navy Silicon Telemetry Card */}
            <div className="relative flex-1 rounded-[28px] bg-[#061128] text-white p-6 sm:p-7 border border-white/10 shadow-[0_24px_54px_-18px_rgba(8,31,77,0.45)] overflow-hidden flex flex-col justify-between gap-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-brand-500/20 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -left-16 w-44 h-44 rounded-full bg-[#6ec800]/15 blur-3xl"
              />

              <div className="relative z-10 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#98eb34]">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    Liquid Retina XDR &middot; 120Hz
                  </span>
                  <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                    1,600 nits peak
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white leading-snug text-balance">
                  Studio-Grade Performance. Whisper-Quiet Acoustics.
                </h3>

                <p className="text-xs sm:text-[13px] text-slate-300/90 leading-relaxed text-pretty">
                  Edit multi-cam 8K ProRes streams, compile massive codebases, and run local LLMs
                  with unified memory architecture.
                </p>
              </div>

              {/* Dynamic Benchmark Bars responding to Active Configuration */}
              <div className="relative z-10 space-y-3.5 pt-2 border-t border-white/10">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-slate-300">8K Video &amp; 3D Render</span>
                    <span className="font-extrabold text-[#98eb34] tabular-nums">
                      {activeTier.renderSpeed}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r from-brand-500 via-sky-400 to-[#7be000] transition-all duration-500 ease-out ${activeTier.renderBar}`}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-slate-300">Local AI &amp; ML Inference</span>
                    <span className="font-extrabold text-white tabular-nums">
                      {activeTier.aiSpeed}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r from-white/70 to-brand-400 transition-all duration-500 ease-out ${activeTier.aiBar}`}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Split: 2 Sculptural Stat & Action Mini-Cards */}
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              {/* Mini Card 1: Pure White Typographic Battery Tile */}
              <div className="rounded-[24px] bg-white border border-slate-200/90 p-5 shadow-sm flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between">
                  <span className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200/70 flex items-center justify-center text-[#081f4d]">
                    <BatteryCharging className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Endurance
                  </span>
                </div>

                <div>
                  <p className="text-3xl sm:text-4xl font-black text-[#081f4d] tracking-tight tabular-nums leading-none">
                    22<span className="text-lg font-extrabold text-slate-400 ml-0.5">hrs</span>
                  </p>
                  <p className="text-xs font-bold text-slate-900 mt-2">All-Day Pro Battery</p>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                    140W USB-C fast charge to 50% in 30 min.
                  </p>
                </div>
              </div>

              {/* Mini Card 2: Smart-Lime Accented Warranty + Catalog Link */}
              <Link
                href="/categories/laptops-computers"
                className="group/tile rounded-[24px] bg-gradient-to-br from-[#f4fde8] via-white to-white border border-[#6ec800]/35 hover:border-[#6ec800] p-5 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d]"
              >
                <div className="flex items-center justify-between">
                  <span className="w-9 h-9 rounded-xl bg-[#6ec800]/15 border border-[#6ec800]/30 flex items-center justify-center text-[#3a6e00]">
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#081f4d] text-white group-hover/tile:bg-[#6ec800] group-hover/tile:text-[#081f4d] flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>

                <div>
                  <p className="text-3xl sm:text-4xl font-black text-[#081f4d] tracking-tight tabular-nums leading-none">
                    2<span className="text-lg font-extrabold text-[#4d8f00] ml-0.5">-Yr</span>
                  </p>
                  <p className="text-xs font-bold text-slate-900 mt-2">Official Warranty</p>
                  <p className="text-[11px] text-slate-600 mt-0.5 leading-snug inline-flex items-center gap-1">
                    <Zap className="w-3 h-3 text-[#4d8f00] shrink-0" aria-hidden="true" />
                    <span>All Creator Laptops</span>
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
