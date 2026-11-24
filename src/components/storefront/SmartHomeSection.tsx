'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Volume2, Home, Wifi, Sparkles } from 'lucide-react';

export default function SmartHomeSection() {
  return (
    <section className="py-20 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Visual Showcase */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-slate-200 shadow-xl bg-slate-100">
              <Image
                src="https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1000&q=85"
                alt="Sonos Spatial Audio Smart Home Setup"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 600px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-brand-600 text-white shadow-sm uppercase tracking-wider">
                  Spatial Audio & Dolby Atmos
                </span>
                <h3 className="text-xl font-bold mt-2">Sonos Era 300 Smart Speaker System</h3>
                <p className="text-xs text-slate-300 mt-1">Multi-room wireless architecture with automated Trueplay tuning.</p>
              </div>
            </div>
          </div>

          {/* Text & Feature Highlights */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800">
              <Home className="w-3.5 h-3.5 text-emerald-600" />
              <span>Smart Home & Ambient Acoustics</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              A Smarter, More Immersive Living Environment.
            </h2>

            <p className="text-sm text-slate-600 leading-relaxed">
              Transform your living space with intelligent soundbars, lossless multi-room streaming, mesh Wi-Fi 7 networking, and intelligent automated illumination.
            </p>

            <div className="grid grid-cols-2 gap-4 text-xs pt-2">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
                <Volume2 className="w-5 h-5 text-brand-600 mb-2" />
                <h4 className="font-bold text-slate-900">Lossless Acoustics</h4>
                <p className="text-slate-500 mt-1">Dolby Atmos Music & Hi-Res audio output.</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
                <Wifi className="w-5 h-5 text-purple-600 mb-2" />
                <h4 className="font-bold text-slate-900">Mesh Connectivity</h4>
                <p className="text-slate-500 mt-1">Zero dead zones with low-latency Wi-Fi 6E/7.</p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/categories/smart-home"
                className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-full font-bold text-xs shadow-md transition flex items-center gap-2"
              >
                Shop Smart Home Devices <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/products/sonos-era-300-dolby-atmos-white"
                className="px-6 py-3 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded-full font-bold text-xs transition"
              >
                View Sonos Era 300
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
