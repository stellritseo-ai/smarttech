'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BadgeCheck,
  Headphones,
  Lock,
  RotateCcw,
  ShieldCheck,
  Star,
  Truck,
} from 'lucide-react';

interface TrustPillar {
  index: string;
  metric: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  icon: React.ReactNode;
}

const TRUST_PILLARS: TrustPillar[] = [
  {
    index: '01',
    metric: 'Orders $99+',
    title: 'Free Express Air Shipping',
    description:
      'Complimentary insured, end-to-end tracked air delivery on every qualifying order — dispatched from regional hubs.',
    ctaLabel: 'Shipping & Transit',
    href: '/shipping-returns',
    icon: <Truck className="w-5 h-5" aria-hidden="true" />,
  },
  {
    index: '02',
    metric: '24 Months',
    title: '2-Year Hardware Warranty',
    description:
      '100% authentic factory-sealed OEM devices backed by full replacement coverage and certified technical protection.',
    ctaLabel: 'Warranty Coverage',
    href: '/warranty',
    icon: <ShieldCheck className="w-5 h-5" aria-hidden="true" />,
  },
  {
    index: '03',
    metric: '30 Days',
    title: '30-Day Hassle-Free Returns',
    description:
      'Test your gear at home with confidence. Instant prepaid return labels and no-questions-asked exchanges.',
    ctaLabel: 'Return Policy',
    href: '/shipping-returns',
    icon: <RotateCcw className="w-5 h-5" aria-hidden="true" />,
  },
  {
    index: '04',
    metric: '24/7 Live',
    title: 'Certified Tech Specialists',
    description:
      'Direct access to real hardware engineers and setup specialists day or night via email, chat, or priority callback.',
    ctaLabel: 'Contact Team',
    href: '/contact',
    icon: <Headphones className="w-5 h-5" aria-hidden="true" />,
  },
];

export default function TrustSection() {
  return (
    <section
      aria-labelledby="trust-promise-heading"
      className="relative py-20 sm:py-24 bg-white border-t border-slate-200/80"
    >
      <div className="w-[95%] mx-auto">
        {/* Top Architectural Header + Verified Proof Ledger */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#081f4d]">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#7be000] ring-4 ring-[#7be000]/20"
              />
              <span>The Smart Tech Promise</span>
            </div>

            <h2
              id="trust-promise-heading"
              className="text-3xl sm:text-4xl font-black tracking-[-0.03em] leading-[1.08] text-slate-950"
            >
              Engineered for confidence.{' '}
              <span className="text-slate-400 font-bold">Every order, protected.</span>
            </h2>
          </div>

          {/* Verified Trust Proof Strip */}
          <div className="inline-flex flex-wrap items-center gap-x-5 gap-y-2 px-4 sm:px-5 py-3 rounded-2xl bg-[#f4f6f9] border border-slate-200/80 text-xs self-start lg:self-end">
            <div className="flex items-center gap-1.5 font-bold text-slate-900">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
              <span className="tabular-nums">4.9 / 5</span>
              <span className="font-medium text-slate-500">Verified Rating</span>
            </div>
            <span aria-hidden="true" className="hidden sm:inline-block w-px h-3.5 bg-slate-300" />
            <div className="flex items-center gap-1.5 font-bold text-slate-900">
              <BadgeCheck className="w-3.5 h-3.5 text-[#081f4d]" aria-hidden="true" />
              <span>100% Genuine OEM</span>
            </div>
            <span aria-hidden="true" className="hidden sm:inline-block w-px h-3.5 bg-slate-300" />
            <div className="flex items-center gap-1.5 font-bold text-slate-900">
              <Lock className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
              <span>256-Bit SSL</span>
            </div>
          </div>
        </div>

        {/* 4 Architectural Guarantee Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 xl:gap-6">
          {TRUST_PILLARS.map((pillar) => (
            <article
              key={pillar.index}
              className="group relative rounded-[24px] overflow-hidden bg-[#f8fafc] hover:bg-white border border-slate-200/80 hover:border-[#081f4d]/25 p-6 xl:p-7 shadow-[0_6px_24px_-16px_rgba(8,31,77,0.08)] hover:shadow-[0_22px_48px_-18px_rgba(8,31,77,0.18)] hover:-translate-y-1 focus-within:ring-2 focus-within:ring-[#081f4d] focus-within:ring-offset-2 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Subtle Brand Hover Accent Hairline */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#081f4d] via-[#6ec800] to-[#2563eb] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />

              <div>
                {/* Top Icon Vessel + Metric Pill */}
                <div className="flex items-start justify-between gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#081f4d] group-hover:bg-[#061128] text-white group-hover:text-[#8be31a] shadow-[0_10px_24px_-10px_rgba(8,31,77,0.55)] flex items-center justify-center shrink-0 transition-colors duration-300">
                    {pillar.icon}
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-white border border-slate-200/90 text-[10.5px] font-extrabold text-[#081f4d] tracking-wide shadow-sm tabular-nums">
                      {pillar.metric}
                    </span>
                    <span className="text-[11px] font-black text-slate-300 tabular-nums">
                      {pillar.index}
                    </span>
                  </div>
                </div>

                {/* Title & Copy */}
                <h3 className="text-[16.5px] font-black text-slate-950 tracking-[-0.015em] leading-snug group-hover:text-[#081f4d] transition-colors">
                  {pillar.title}
                </h3>

                <p className="text-[13px] text-slate-600 mt-2.5 leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              {/* Hairline Policy Footer Link */}
              <div className="mt-6 pt-4 border-t border-slate-200/75">
                <Link
                  href={pillar.href}
                  className="inline-flex items-center justify-between w-full text-[12px] font-extrabold text-[#081f4d] group-hover:text-brand-600 transition-colors after:absolute after:inset-0 focus-visible:outline-none"
                >
                  <span>{pillar.ctaLabel}</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
