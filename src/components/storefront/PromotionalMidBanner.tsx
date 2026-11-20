'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Laptop, Cpu, Sparkles } from 'lucide-react';

export default function PromotionalMidBanner() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 text-white border border-slate-800 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="p-8 sm:p-12 lg:p-16 lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-950/80 border border-brand-800/60 text-xs font-semibold text-brand-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Professional Creator Edition</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white leading-tight">
                Extreme Computing Power. <br />
                Liquid Retina XDR Display.
              </h2>

              <p className="text-sm text-slate-400 max-w-lg leading-relaxed">
                Take heavy 8K video timelines, complex 3D rendering and local AI modeling in your stride with Apple M3 Max and 36GB unified memory.
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/products/macbook-pro-16-m3-max-space-black"
                  className="px-6 py-3 bg-white hover:bg-slate-100 text-slate-950 rounded-full font-bold text-xs shadow-lg transition flex items-center gap-2"
                >
                  Configure MacBook Pro <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/categories/laptops-computers"
                  className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 rounded-full font-bold text-xs transition"
                >
                  All Creator Laptops
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative aspect-square max-h-[380px] w-full p-8 flex items-center justify-center">
              <div className="relative w-full h-full rounded-2xl overflow-hidden border border-slate-800">
                <Image
                  src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80"
                  alt="MacBook Pro Studio Showcase"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 400px"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

