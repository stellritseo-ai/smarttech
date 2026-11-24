'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles, Shield, Zap } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">
      {/* Background Gradient & Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(37,99,235,0.25),rgba(255,255,255,0))]" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headline and CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-brand-400">
              <Sparkles className="w-3.5 h-3.5 text-brand-400" />
              <span>Next-Gen Flagship Series Now Available</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.08]">
              Technology That <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-brand-400">
                Moves You Forward.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Discover innovative technology, everyday essentials and smarter ways to live, work and play.
              Handcrafted electronics curated with precision.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <Link
                href="/products"
                className="w-full sm:w-auto px-8 py-4 bg-brand-600 hover:bg-brand-500 text-white rounded-full font-bold text-sm shadow-xl shadow-brand-600/30 flex items-center justify-center gap-2 transition hover:scale-105"
              >
                Explore Products <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/categories/smartphones"
                className="w-full sm:w-auto px-8 py-4 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 rounded-full font-bold text-sm flex items-center justify-center gap-2 transition"
              >
                Shop Flagship Series
              </Link>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-900/80 max-w-lg mx-auto lg:mx-0">
              <div>
                <p className="text-2xl font-black text-white">100%</p>
                <p className="text-xs text-slate-500 mt-0.5">Authentic Hardware</p>
              </div>
              <div>
                <p className="text-2xl font-black text-white">2-Year</p>
                <p className="text-xs text-slate-500 mt-0.5">Full Warranty</p>
              </div>
              <div>
                <p className="text-2xl font-black text-white">4.9/5</p>
                <p className="text-xs text-slate-500 mt-0.5">Customer Rating</p>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Asset */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-square max-w-md mx-auto rounded-3xl overflow-hidden border border-slate-800/80 shadow-2xl bg-gradient-to-tr from-slate-900 to-slate-800/40 p-4">
              <div className="relative w-full h-full rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=1000&q=85"
                  alt="Flagship Smartphone Experience"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 500px"
                />
              </div>

              {/* Floating feature pills */}
              <div className="absolute bottom-8 left-8 right-8 bg-slate-900/90 backdrop-blur-md border border-slate-700/60 p-4 rounded-2xl shadow-xl flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-brand-400 uppercase tracking-widest block">
                    Featured Flagship
                  </span>
                  <p className="text-sm font-bold text-white mt-0.5">
                    Titanium Pro Series 256GB
                  </p>
                  <span className="text-xs text-slate-400">Available for Immediate Dispatch</span>
                </div>
                <Link
                  href="/products/iphone-16-pro-max-natural-titanium"
                  className="w-10 h-10 rounded-xl bg-brand-600 hover:bg-brand-500 text-white flex items-center justify-center transition"
                >
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
