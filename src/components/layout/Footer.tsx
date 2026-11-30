'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Lock,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { INITIAL_CATEGORIES } from '@/data/seedData';
import logoImg from '@/app/assets/logo.png';

const PAYMENT_BADGES = ['VISA', 'Mastercard', 'AMEX', 'Apple Pay', 'PayPal'];

const DISCOVER_LINKS = [
  { label: 'Trending Now', href: '/products?sort=trending' },
  { label: 'Best Sellers', href: '/products?sort=popular' },
  { label: 'Featured Deals', href: '/products?featured=true' },
  { label: 'Smart Home Hub', href: '/categories/smart-home' },
  { label: 'Tech Journal', href: '/blog' },
];

const CUSTOMER_CARE_LINKS = [
  { label: 'Track Your Shipment', href: '/track-order' },
  { label: 'Order History & Invoices', href: '/account' },
  { label: 'Shipping & Returns', href: '/shipping-returns' },
  { label: '2-Year Hardware Warranty', href: '/warranty' },
  { label: 'Contact Specialist Team', href: '/contact' },
];

const COMPANY_LINKS = [
  { label: 'About Smart Tech', href: '/about' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-[#040b18] text-slate-300 overflow-hidden border-t border-white/10">
      {/* Signature Smart Tech Brand Accent Hairline (mirrors Navbar top ribbon) */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-[#081f4d] via-[#6ec800] to-[#2563eb] opacity-90"
      />

      {/* Subtle Ambient Architectural Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 w-[520px] h-[320px] rounded-full bg-[#081f4d]/40 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-1/4 w-[420px] h-[260px] rounded-full bg-[#6ec800]/10 blur-[120px]"
      />

      {/* Main 95%-Width Architectural Footer Grid */}
      <div className="relative z-10 w-[95%] mx-auto pt-16 pb-10 sm:pt-20 sm:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-14">
          {/* Left Brand Identity, 24/7 Support & Insider Signup (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <Link
              href="/"
              aria-label="Smart Tech Shopping — Home"
              className="inline-flex items-center px-3.5 py-2 rounded-2xl bg-white shadow-[0_12px_30px_-10px_rgba(0,0,0,0.6)] hover:opacity-95 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8be31a]"
            >
              <Image
                src={logoImg}
                alt="Smart Tech Shopping"
                className="h-9 sm:h-10 w-auto object-contain select-none"
              />
            </Link>

            <p className="text-[13.5px] text-slate-400 leading-relaxed max-w-md">
              Curating flagship consumer technology, smart-home ecosystems, and precision creator
              hardware — engineered for modern living and backed by our 2-year warranty.
            </p>

            {/* 24/7 Concierge Email Badge */}
            <a
              href="mailto:Smarttechshopping1@gmail.com"
              className="group inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#8be31a]/40 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8be31a]"
            >
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8be31a] opacity-60" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#7be000]" />
              </span>
              <div className="text-left">
                <span className="block text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#98eb34]">
                  Available 24/7 Support
                </span>
                <span className="block text-[12.5px] font-semibold text-white group-hover:text-[#98eb34] transition-colors">
                  Smarttechshopping1@gmail.com
                </span>
              </div>
              <ArrowUpRight
                className="w-4 h-4 text-slate-400 group-hover:text-[#8be31a] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all ml-1 shrink-0"
                aria-hidden="true"
              />
            </a>

            {/* Inline Insider Dispatch Form */}
            <div className="pt-1 max-w-md">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-slate-300 mb-2.5">
                Tech Insider Dispatch
              </p>

              {subscribed ? (
                <div className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-[#8be31a] shrink-0" aria-hidden="true" />
                  <span>Subscribed — welcome to Smart Tech Insider.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex items-center gap-2">
                  <label htmlFor="footer-newsletter-email" className="sr-only">
                    Email address for Smart Tech Insider
                  </label>
                  <div className="relative flex-1">
                    <Mail
                      className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="footer-newsletter-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="w-full h-11 pl-10 pr-3.5 bg-white/5 hover:bg-white/10 focus:bg-white/10 border border-white/10 focus:border-[#8be31a]/60 rounded-full text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#8be31a]/25 transition-all"
                    />
                  </div>
                  <button
                    type="submit"
                    className="h-11 px-5 rounded-full bg-[#7be000] hover:bg-[#8be31a] text-[#040b18] text-xs font-extrabold inline-flex items-center gap-1.5 shadow-[0_10px_24px_-8px_rgba(123,224,0,0.45)] transition-all active:scale-[0.98] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8be31a]"
                  >
                    <span>Join</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right 4 Balanced Directory Columns (8 cols) */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8 xl:gap-10 pt-1">
            {/* Column 1: Departments */}
            <div>
              <h4 className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-white mb-5 flex items-center gap-2">
                <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#7be000]" />
                Departments
              </h4>
              <ul className="space-y-3 text-[13px] text-slate-400">
                {INITIAL_CATEGORIES.slice(0, 6).map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/categories/${c.slug}`}
                      className="inline-flex items-center gap-1 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded"
                    >
                      {c.name}
                    </Link>
                  </li>
                ))}
                <li className="pt-1">
                  <Link
                    href="/products"
                    className="group inline-flex items-center gap-1 text-[12.5px] font-bold text-[#98eb34] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8be31a] rounded"
                  >
                    <span>Browse All Tech</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 2: Discover */}
            <div>
              <h4 className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-white mb-5 flex items-center gap-2">
                <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                Discover
              </h4>
              <ul className="space-y-3 text-[13px] text-slate-400">
                {DISCOVER_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Customer Care */}
            <div>
              <h4 className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-white mb-5 flex items-center gap-2">
                <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                Customer Care
              </h4>
              <ul className="space-y-3 text-[13px] text-slate-400">
                {CUSTOMER_CARE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Company & Legal */}
            <div>
              <h4 className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-white mb-5 flex items-center gap-2">
                <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                Company
              </h4>
              <ul className="space-y-3 text-[13px] text-slate-400">
                {COMPANY_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li className="pt-2">
                  <Link
                    href="/admin"
                    className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-[11.5px] font-bold text-slate-200 hover:text-white transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-[#8be31a]" aria-hidden="true" />
                    <span>Staff Portal</span>
                    <ArrowUpRight
                      className="w-3 h-3 text-slate-400 group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Ledger: Copyright, Trust Badges, Payment Chips & Back-To-Top */}
        <div className="mt-14 pt-7 border-t border-white/10 flex flex-col xl:flex-row items-center justify-between gap-5 text-xs">
          {/* Left: Copyright & Encryption Guarantee */}
          <div className="flex flex-wrap items-center justify-center xl:justify-start gap-x-4 gap-y-2 text-slate-400">
            <p className="text-slate-400">
              &copy; {new Date().getFullYear()}{' '}
              <span className="text-slate-200 font-semibold">Smart Tech Shopping Inc.</span> All
              rights reserved.
            </p>
            <span aria-hidden="true" className="hidden sm:inline text-white/15">
              |
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11.5px] text-slate-300">
              <Lock className="w-3.5 h-3.5 text-[#7be000]" aria-hidden="true" />
              <span>256-Bit SSL Encrypted Checkout</span>
            </span>
          </div>

          {/* Right: Payment Chips, Region Pill & Back to Top */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <div
              aria-label="Accepted payment methods"
              className="flex flex-wrap items-center justify-center gap-1.5"
            >
              {PAYMENT_BADGES.map((method) => (
                <span
                  key={method}
                  className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] font-extrabold tracking-wider text-slate-200 select-none"
                >
                  {method}
                </span>
              ))}
            </div>

            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[10.5px] font-mono text-slate-300">
              <Globe className="w-3 h-3 text-[#7be000]" aria-hidden="true" />
              <span>USD $ &middot; US/CA</span>
            </span>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 hover:bg-[#7be000] border border-white/10 hover:border-[#7be000] text-[11px] font-bold text-slate-200 hover:text-[#040b18] transition-all active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8be31a]"
            >
              <span>Top</span>
              <ArrowUp className="w-3 h-3" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
