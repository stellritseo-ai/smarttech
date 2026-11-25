'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  Smartphone,
  Laptop,
  Headphones,
  Camera,
  Gamepad2,
  Home,
  Watch,
  Zap,
} from 'lucide-react';
import { INITIAL_CATEGORIES } from '@/data/seedData';

interface DepartmentMeta {
  kicker: string;
  tags: string[];
  icon: React.ReactNode;
}

const DEPARTMENT_META: Record<string, DepartmentMeta> = {
  smartphones: {
    kicker: 'Flagship Mobile',
    tags: ['Smart Phones', 'Foldables', '5G Unlocked'],
    icon: <Smartphone className="w-4 h-4 text-white" aria-hidden="true" />,
  },
  'laptops-computers': {
    kicker: 'Pro Computing',
    tags: ['Creator Laptops', 'Desktops', 'M3 Series'],
    icon: <Laptop className="w-4 h-4 text-white" aria-hidden="true" />,
  },
  'audio-entertainment': {
    kicker: 'Spatial Acoustics',
    tags: ['ANC Headphones', 'Bluetooth Speakers'],
    icon: <Headphones className="w-4 h-4 text-white" aria-hidden="true" />,
  },
  'cameras-photography': {
    kicker: 'Creator Optics',
    tags: ['Mirrorless', 'Prime Lenses'],
    icon: <Camera className="w-4 h-4 text-white" aria-hidden="true" />,
  },
  'gaming-gear': {
    kicker: 'Esports & Consoles',
    tags: ['Consoles', 'Keyboards & Mice'],
    icon: <Gamepad2 className="w-4 h-4 text-white" aria-hidden="true" />,
  },
  'smart-home': {
    kicker: 'Connected Living',
    tags: ['Smart Locks', 'Thermostats'],
    icon: <Home className="w-4 h-4 text-white" aria-hidden="true" />,
  },
  wearables: {
    kicker: 'Health & Fitness',
    tags: ['Smart Watches', 'GPS Trackers'],
    icon: <Watch className="w-4 h-4 text-white" aria-hidden="true" />,
  },
  accessories: {
    kicker: 'Power & Essentials',
    tags: ['Charging Pads', 'GaN Chargers'],
    icon: <Zap className="w-4 h-4 text-white" aria-hidden="true" />,
  },
};

export default function CollectionsSection() {
  const featuredCategories = INITIAL_CATEGORIES.slice(0, 2);
  const secondaryCategories = INITIAL_CATEGORIES.slice(2);

  return (
    <section
      aria-labelledby="collections-heading"
      className="relative py-20 sm:py-24 bg-gradient-to-b from-white via-slate-50/70 to-white border-b border-slate-200/70 overflow-hidden"
    >
      {/* Subtle architectural background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[320px] bg-[radial-gradient(ellipse_at_top,rgba(8,31,77,0.045),transparent_70%)]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#081f4d]/[0.05] border border-[#081f4d]/10">
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#6ec800]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#081f4d]">
                Curated Departments
              </span>
            </div>

            <h2
              id="collections-heading"
              className="text-3xl sm:text-4xl font-black text-slate-950 tracking-[-0.025em] leading-[1.1] text-balance"
            >
              Shop by Technology Department
            </h2>

            <p className="text-sm sm:text-base text-slate-500 leading-relaxed max-w-xl">
              Explore eight precision-curated hardware collections built for modern creators,
              gamers, and connected smart homes.
            </p>
          </div>

          <Link
            href="/products"
            className="group inline-flex items-center justify-center gap-2 self-start md:self-auto px-5 py-3 rounded-full bg-[#081f4d] hover:bg-[#0d2a66] text-white text-xs font-bold tracking-wide shadow-[0_10px_24px_-8px_rgba(8,31,77,0.45)] transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] shrink-0"
          >
            <span>Browse Full Catalog</span>
            <ArrowRight
              aria-hidden="true"
              className="w-3.5 h-3.5 text-[#8be31a] transition-transform duration-150 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Architectural Bento Grid: 2 Wide Spotlight Cards + 6 Precision Department Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5 lg:gap-6">
          {/* Top Row: 2 Hero Department Spotlights (6 cols each on desktop) */}
          {featuredCategories.map((cat, idx) => {
            const meta = DEPARTMENT_META[cat.slug] || {
              kicker: 'Featured',
              tags: [],
              icon: <Zap className="w-4 h-4 text-white" aria-hidden="true" />,
            };

            return (
              <article
                key={cat.slug}
                className="collection-card group sm:col-span-1 lg:col-span-6 relative rounded-3xl overflow-hidden bg-[#061128] border border-slate-200/80 shadow-[0_12px_36px_-14px_rgba(8,31,77,0.18)] hover:shadow-[0_24px_54px_-14px_rgba(8,31,77,0.32)] transition-all duration-300 min-h-[280px] sm:min-h-[320px] lg:min-h-[340px] flex flex-col justify-between"
              >
                {/* Full-Bleed Background Media */}
                {cat.image?.url && (
                  <Image
                    src={cat.image.url}
                    alt={cat.image.altText || cat.name}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] select-none"
                  />
                )}

                {/* Rich Multi-Stop Editorial Scrim */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#040b1b]/95 via-[#040b1b]/45 to-[#040b1b]/20 group-hover:via-[#040b1b]/35 transition-colors duration-300"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-3xl pointer-events-none"
                />

                {/* Top Meta Row */}
                <div className="relative z-[1] p-5 sm:p-6 flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-sm">
                      {meta.icon}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[10px] font-bold uppercase tracking-[0.14em] text-white/95">
                      {meta.kicker}
                    </span>
                  </div>

                  <span className="text-[11px] font-mono font-bold text-white/75 tabular-nums bg-black/25 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                    0{idx + 1}
                  </span>
                </div>

                {/* Bottom Content & Action */}
                <div className="relative z-[1] p-5 sm:p-6 pt-0 flex items-end justify-between gap-4">
                  <div className="space-y-2.5 max-w-md">
                    <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-tight">
                      <Link
                        href={`/categories/${cat.slug}`}
                        className="card-link inline-block text-white"
                      >
                        {cat.name}
                      </Link>
                    </h3>

                    <p className="text-xs sm:text-[13px] text-slate-200/90 leading-relaxed line-clamp-2">
                      {cat.description}
                    </p>

                    {meta.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {meta.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[10px] font-semibold text-white/90"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <span
                    aria-hidden="true"
                    className="w-11 h-11 rounded-2xl bg-white text-[#081f4d] group-hover:bg-[#7be000] flex items-center justify-center shrink-0 shadow-lg transition-all duration-200 group-hover:scale-105"
                  >
                    <ArrowUpRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </article>
            );
          })}

          {/* Lower Curated Grid: 6 Balanced Cards (4 cols each on desktop = 2 crisp rows of 3) */}
          {secondaryCategories.map((cat, idx) => {
            const meta = DEPARTMENT_META[cat.slug] || {
              kicker: 'Department',
              tags: [],
              icon: <Zap className="w-4 h-4 text-white" aria-hidden="true" />,
            };
            const numberLabel = `0${idx + 3}`;

            return (
              <article
                key={cat.slug}
                className="collection-card group sm:col-span-1 lg:col-span-4 relative rounded-2xl overflow-hidden bg-white border border-slate-200/90 hover:border-[#081f4d]/25 shadow-[0_6px_24px_-12px_rgba(8,31,77,0.12)] hover:shadow-[0_20px_42px_-14px_rgba(8,31,77,0.22)] transition-all duration-300 flex flex-col"
              >
                {/* Media Frame */}
                <div className="relative aspect-[16/10] w-full bg-[#061128] overflow-hidden">
                  {cat.image?.url && (
                    <Image
                      src={cat.image.url}
                      alt={cat.image.altText || cat.name}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07] select-none"
                    />
                  )}

                  {/* Balanced Dark Gradient Overlay for Crisp Badges */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#040b1b]/80 via-[#040b1b]/20 to-[#040b1b]/15 group-hover:from-[#040b1b]/70 transition-colors duration-300"
                  />

                  {/* Top Icon + Index Pill */}
                  <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between">
                    <span className="w-8 h-8 rounded-xl bg-[#061128]/55 backdrop-blur-md border border-white/20 flex items-center justify-center">
                      {meta.icon}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-white/85 tabular-nums bg-[#061128]/55 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/15">
                      {numberLabel}
                    </span>
                  </div>

                  {/* Subtle Bottom-Left Category Tag Chips */}
                  {meta.tags.length > 0 && (
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex flex-wrap gap-1.5">
                      {meta.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md bg-white/15 backdrop-blur-md border border-white/20 text-[10px] font-semibold text-white"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Crisp White Card Body */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3 bg-white">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-600 block mb-1">
                      {meta.kicker}
                    </span>
                    <h3 className="text-base font-extrabold text-slate-950 group-hover:text-[#081f4d] tracking-tight leading-snug transition-colors">
                      <Link href={`/categories/${cat.slug}`} className="card-link">
                        {cat.name}
                      </Link>
                    </h3>
                    <p className="text-xs text-slate-500 mt-1.5 leading-relaxed line-clamp-2">
                      {cat.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#081f4d]">
                    <span className="group-hover:text-brand-600 transition-colors">
                      Explore Collection
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-7 h-7 rounded-full bg-slate-100 group-hover:bg-[#081f4d] text-[#081f4d] group-hover:text-[#8be31a] flex items-center justify-center transition-all duration-200"
                    >
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
