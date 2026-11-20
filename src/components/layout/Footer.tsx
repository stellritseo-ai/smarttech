'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Truck, RotateCcw, Headphones, Mail, ArrowRight } from 'lucide-react';
import { INITIAL_CATEGORIES } from '@/data/seedData';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      {/* 4 Core Value Pillars */}
      <div className="border-b border-slate-800/80 bg-slate-900/60 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-600/10 border border-brand-500/20 text-brand-400 flex items-center justify-center shrink-0">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm">Free Express Shipping</h4>
                <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                  Complimentary air delivery on all domestic orders over $99.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-600/10 border border-brand-500/20 text-brand-400 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm">2-Year Full Warranty</h4>
                <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                  Comprehensive factory and hardware coverage on every device.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-600/10 border border-brand-500/20 text-brand-400 flex items-center justify-center shrink-0">
                <RotateCcw className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm">30-Day Money Back</h4>
                <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                  No-questions-asked returns and exchanges in original condition.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-600/10 border border-brand-500/20 text-brand-400 flex items-center justify-center shrink-0">
                <Headphones className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm">24/7 Expert Support</h4>
                <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                  Direct consultation with verified electronics product specialists.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand info & newsletter */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-9 h-9 rounded-xl bg-white text-slate-950 flex items-center justify-center font-black text-lg shadow-md">
                ST<span className="text-brand-600 text-sm ml-0.5">•</span>
              </div>
              <span className="font-extrabold tracking-tight text-xl text-white">
                SMART TECH SHOPPING
              </span>
            </Link>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Curating independent, premium technology retail for creators, gamers, and modern homes.
              Engineered with precision from Silicon Valley.
            </p>

            <div className="pt-2">
              <h5 className="text-white text-xs font-bold uppercase tracking-wider mb-2">
                Join the Tech Insider Circle
              </h5>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert('Thank you for subscribing to Smart Tech Shopping Insider!');
                }}
                className="flex max-w-sm gap-2"
              >
                <div className="relative flex-1">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 transition"
                  />
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-brand-600 hover:bg-brand-500 text-white rounded-xl text-xs font-semibold transition shrink-0"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          {/* Departments */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 tracking-wide">Departments</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              {INITIAL_CATEGORIES.slice(0, 6).map((c) => (
                <li key={c.slug}>
                  <Link href={`/categories/${c.slug}`} className="hover:text-white transition">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 tracking-wide">Customer Care</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link href="/track-order" className="hover:text-white transition">
                  Track Your Shipment
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-white transition">
                  Order History & Invoices
                </Link>
              </li>
              <li>
                <Link href="/shipping-returns" className="hover:text-white transition">
                  Shipping & Return Policies
                </Link>
              </li>
              <li>
                <Link href="/warranty" className="hover:text-white transition">
                  2-Year Hardware Warranty
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition">
                  Contact Specialist Team
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 tracking-wide">Company & Legal</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link href="/about" className="hover:text-white transition">
                  About Smart Tech Shopping
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition">
                  Tech Journal & Reviews
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-brand-400 hover:text-brand-300 transition">
                  Staff Admin Portal &rarr;
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800/80 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>&copy; {new Date().getFullYear()} Smart Tech Shopping Inc. All rights reserved.</p>
          <div className="flex items-center space-x-4 text-slate-400">
            <span>Encrypted 256-Bit SSL Checkout</span>
            <span>&bull;</span>
            <span>Cloudinary CDN Accelerated</span>
            <span>&bull;</span>
            <span>MongoDB Atlas Secured</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

