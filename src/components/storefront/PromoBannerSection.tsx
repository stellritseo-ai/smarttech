'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Cpu,
  Layers,
  Monitor,
  BatteryCharging,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import promoWorkstationImg from '@/app/assets/promo-workstation.jpg';

const WORKSTATION_SPECS = [
  {
    value: 'M3 Max',
    label: '16-Core Silicon',
    icon: Cpu,
  },
  {
    value: '36GB+',
    label: 'Unified Memory',
    icon: Layers,
  },
  {
    value: '16.2" XDR',
    label: '120Hz ProMotion',
    icon: Monitor,
  },
  {
    value: '22 Hrs',
    label: 'Battery Life',
    icon: BatteryCharging,
  },
];

export default function PromoBannerSection() {
  return (
    <section aria-labelledby="promo-workstation-heading" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="group relative rounded-[28px] sm:rounded-[32px] overflow-hidden bg-[#050e22] text-white border border-white/[0.09] shadow-[0_32px_80px_-20px_rgba(8,31,77,0.45)]">
          {/* Signature Top Hairline Accent */}
          <div
            aria-hidden="true"
            className="absolute top-0 inset-x-0 h-[1.5px] z-20 bg-gradient-to-r from-transparent via-[#7be000]/60 to-brand-400/60"
          />

          {/* Ambient Studio Depth Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -left-24 w-[460px] h-[460px] rounded-full bg-brand-600/20 blur-[130px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 left-1/3 w-[360px] h-[360px] rounded-full bg-[#6ec800]/10 blur-[120px]"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Editorial Content Column */}
            <div className="lg:col-span-7 p-7 sm:p-11 lg:p-14 xl:p-16 flex flex-col justify-center space-y-6">
              {/* Eyebrow Row */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.07] backdrop-blur-md border border-white/[0.14] text-[11px] font-bold uppercase tracking-[0.12em] text-white/95">
                  <Sparkles className="w-3.5 h-3.5 text-[#8be31a]" aria-hidden="true" />
                  <span>Professional Creator Edition</span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#6ec800]/15 border border-[#6ec800]/30 text-[10px] font-extrabold uppercase tracking-wider text-[#98eb34]">
                  In Stock
                </span>
              </div>

              {/* Balanced Display Headline */}
              <div className="space-y-3">
                <h2
                  id="promo-workstation-heading"
                  className="text-3xl sm:text-4xl lg:text-[44px] font-black tracking-[-0.03em] text-white leading-[1.08] text-balance"
                >
                  Extreme Computing Power.{' '}
                  <span className="block bg-gradient-to-r from-white via-blue-100 to-[#98eb34] bg-clip-text text-transparent">
                    Liquid Retina XDR Display.
                  </span>
                </h2>

                <p className="text-sm sm:text-[15px] text-slate-300/90 max-w-xl leading-relaxed text-pretty">
                  Power through 8K ProRes timelines, complex 3D rendering, and local AI modeling
                  in complete silence with Apple M3 Max silicon and high-bandwidth unified memory.
                </p>
              </div>

              {/* Precision 4-Tile Hardware Spec Grid */}
              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 pt-1">
                {WORKSTATION_SPECS.map((spec) => {
                  const Icon = spec.icon;
                  return (
                    <div
                      key={spec.label}
                      className="rounded-2xl bg-white/[0.045] hover:bg-white/[0.08] border border-white/[0.09] px-3.5 py-3 transition-colors"
                    >
                      <Icon
                        aria-hidden="true"
                        className="w-4 h-4 text-[#8be31a] mb-2"
                      />
                      <dt className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        {spec.label}
                      </dt>
                      <dd className="text-sm font-extrabold text-white tabular-nums mt-0.5">
                        {spec.value}
                      </dd>
                    </div>
                  );
                })}
              </dl>

              {/* CTA Row + Value Anchor */}
              <div className="pt-2 space-y-4">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <Link
                    href="/products/macbook-pro-16-m3-max-space-black"
                    className="group/btn inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white hover:bg-slate-100 text-[#081f4d] text-xs sm:text-sm font-extrabold tracking-tight shadow-[0_16px_38px_-10px_rgba(255,255,255,0.32)] transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    <span>Configure MacBook Pro</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="w-4 h-4 transition-transform duration-150 group-hover/btn:translate-x-0.5"
                    />
                  </Link>

                  <Link
                    href="/categories/laptops-computers"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.07] hover:bg-white/[0.14] backdrop-blur-md text-white border border-white/[0.16] hover:border-white/30 text-xs sm:text-sm font-bold tracking-tight transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    <span>All Creator Laptops</span>
                  </Link>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-slate-400">
                  <span className="text-slate-200 font-bold tabular-nums">
                    From $3,499
                  </span>
                  <span aria-hidden="true" className="text-slate-600">
                    &bull;
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#7be000]" aria-hidden="true" />
                    2-Year Official Warranty
                  </span>
                  <span aria-hidden="true" className="text-slate-600 hidden sm:inline">
                    &bull;
                  </span>
                  <span className="hidden sm:inline">Free Worldwide Air Express</span>
                </div>
              </div>
            </div>

            {/* Right Full-Bleed Macro Studio Photography Column */}
            <div className="lg:col-span-5 relative min-h-[300px] sm:min-h-[380px] lg:min-h-full overflow-hidden bg-[#040a18]">
              <Image
                src={promoWorkstationImg}
                alt="Macro studio view of dark aluminum creator laptop with illuminated Liquid Retina XDR prism glow"
                fill
                loading="lazy"
                placeholder="blur"
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04] select-none"
              />

              {/* Seamless Left-to-Right Blend into Midnight Navy Panel (Desktop) */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#050e22] via-[#050e22]/60 to-transparent pointer-events-none"
              />

              {/* Seamless Top Fade on Mobile/Tablet */}
              <div
                aria-hidden="true"
                className="lg:hidden absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#050e22] to-transparent pointer-events-none"
              />

              {/* Subtle Bottom-Right Frosted Display Spec Badge */}
              <div className="absolute bottom-5 right-5 left-5 sm:left-auto z-10">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[#050e22]/80 backdrop-blur-xl border border-white/[0.14] shadow-xl">
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full bg-[#7be000] shadow-[0_0_8px_#7be000]"
                  />
                  <div className="text-left">
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-300">
                      XDR Peak Brightness
                    </p>
                    <p className="text-xs font-extrabold text-white tabular-nums">
                      1,600 nits &middot; 1,000,000:1 Contrast
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
