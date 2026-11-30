'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Heart,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import logoImg from '@/app/assets/logo.png';

export default function LoginPage() {
  const router = useRouter();
  const { login, user, isAdmin, isLoading } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Redirect already authenticated visitor directly to their account hub
  useEffect(() => {
    if (!isLoading && user && !isAdmin) {
      router.replace('/account');
    }
  }, [user, isAdmin, isLoading, router]);

  const fillDemoVisitor = () => {
    setEmail('customer@smarttechshopping.com');
    setPassword('Customer@123456');
    setErrorMsg('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    const res = await login(email.trim(), password, { portal: 'visitor' });
    setLoading(false);

    if (res.success) {
      router.push('/account');
    } else {
      setErrorMsg(res.error || 'Invalid email or password. Please try again.');
    }
  };

  return (
    <div className="min-h-[calc(100vh-110px)] bg-[#f4f6f9] py-10 sm:py-16 flex items-center">
      <div className="w-[95%] max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-stretch">
          {/* Left Panel (6 cols): Dark Midnight-Obsidian Member Experience */}
          <div className="lg:col-span-6 relative rounded-[30px] overflow-hidden bg-[#061128] text-white p-7 sm:p-10 xl:p-12 shadow-[0_28px_72px_-26px_rgba(6,17,40,0.48)] flex flex-col justify-between">
            {/* Top Signature Brand Accent Hairline */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#081f4d] via-[#7be000] to-[#2563eb]"
            />

            {/* Ambient Radial Studio Glows */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#2563eb]/20 blur-[100px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-20 w-72 h-72 rounded-full bg-[#6ec800]/15 blur-[100px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.18)_1px,transparent_0)] [background-size:26px_26px]"
            />

            <div className="relative z-10 space-y-8">
              {/* Official Brand Logo Capsule */}
              <div className="flex items-center justify-between gap-4">
                <Link
                  href="/"
                  aria-label="Smart Tech Shopping — Home"
                  className="inline-flex items-center px-3.5 py-2 rounded-2xl bg-white shadow-lg"
                >
                  <Image
                    src={logoImg}
                    alt="Smart Tech Shopping"
                    className="h-8 sm:h-9 w-auto object-contain select-none"
                  />
                </Link>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#98eb34]">
                  <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#7be000]" />
                  Member Access
                </span>
              </div>

              {/* Headline */}
              <div className="space-y-3">
                <h1 className="text-3xl sm:text-4xl font-black tracking-[-0.03em] leading-[1.08] text-white">
                  Welcome back to your{' '}
                  <span className="text-[#98eb34]">Smart Tech</span> hub.
                </h1>
                <p className="text-sm text-slate-300/90 leading-relaxed max-w-md">
                  Sign in to track express air shipments, manage your saved hardware wishlist,
                  download official invoices, and access 2-year warranty support.
                </p>
              </div>

              {/* 3 Member Privileges */}
              <div className="space-y-3 pt-1">
                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <span className="w-10 h-10 rounded-xl bg-[#7be000]/15 border border-[#7be000]/30 text-[#98eb34] flex items-center justify-center shrink-0">
                    <Truck className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[13px] font-extrabold text-white">
                      Live Air Dispatch &amp; Order History
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                      Follow every package from dispatch to doorstep with instant tax receipts.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <span className="w-10 h-10 rounded-xl bg-brand-500/15 border border-brand-400/30 text-brand-300 flex items-center justify-center shrink-0">
                    <Heart className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[13px] font-extrabold text-white">
                      Synced Wishlist &amp; Express Checkout
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                      Save favorite devices and check out in seconds with saved delivery addresses.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <span className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[13px] font-extrabold text-white">
                      2-Year Hardware Warranty Protection
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                      Automatic OEM serial registration and 24/7 certified specialist support.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Verified Social Proof */}
            <div className="relative z-10 mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="font-bold text-white tabular-nums">4.9 / 5</span>
                <span className="text-slate-400">from 48,000+ shoppers</span>
              </div>

              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-300">
                <Lock className="w-3.5 h-3.5 text-[#7be000]" aria-hidden="true" />
                256-Bit SSL Protected
              </span>
            </div>
          </div>

          {/* Right Panel (6 cols): Crisp Visitor-Only Sign-In Form */}
          <div className="lg:col-span-6 bg-white rounded-[30px] p-7 sm:p-10 xl:p-12 border border-slate-200/85 shadow-[0_20px_60px_-28px_rgba(8,31,77,0.16)] flex flex-col justify-between">
            <div>
              <div className="mb-7">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#081f4d]">
                  <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#7be000]" />
                  Customer Sign In
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-[-0.025em] mt-2">
                  Sign in to your account
                </h2>
                <p className="text-[13px] text-slate-500 mt-1.5 leading-relaxed">
                  Enter your visitor email and password to access your orders, wishlist, and
                  profile.
                </p>
              </div>

              {/* One-Click Demo Visitor Fill Helper (Customer Only — No Admin Credentials) */}
              <div className="mb-6 p-3.5 rounded-2xl bg-[#f4f6f9] border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5 min-w-0">
                  <span className="w-8 h-8 rounded-xl bg-white border border-slate-200/90 text-[#081f4d] flex items-center justify-center shrink-0 shadow-sm">
                    <Sparkles className="w-4 h-4 text-[#6ec800]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11.5px] font-extrabold text-slate-900">
                      Quick Visitor Preview
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">
                      customer@smarttechshopping.com
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={fillDemoVisitor}
                  className="px-3.5 py-2 rounded-full bg-white hover:bg-[#081f4d] text-[#081f4d] hover:text-white border border-[#081f4d]/25 hover:border-[#081f4d] text-[11px] font-extrabold transition-all whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d]"
                >
                  Use Demo Account
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Email */}
                <div>
                  <label
                    htmlFor="visitor-login-email"
                    className="block text-xs font-extrabold text-slate-800 mb-1.5"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail
                      className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="visitor-login-email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full h-12 pl-11 pr-4 bg-slate-50/90 hover:bg-slate-50 focus:bg-white border border-slate-200 hover:border-slate-300 focus:border-[#081f4d] rounded-2xl text-[13.5px] text-slate-900 placeholder-slate-400 font-medium focus:outline-none focus:ring-4 focus:ring-[#081f4d]/10 transition-all"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="visitor-login-password"
                      className="text-xs font-extrabold text-slate-800"
                    >
                      Password
                    </label>
                    <Link
                      href="/contact"
                      className="text-xs font-bold text-[#081f4d] hover:text-brand-600 transition-colors"
                    >
                      Need help signing in?
                    </Link>
                  </div>
                  <div className="relative">
                    <Lock
                      className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="visitor-login-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full h-12 pl-11 pr-12 bg-slate-50/90 hover:bg-slate-50 focus:bg-white border border-slate-200 hover:border-slate-300 focus:border-[#081f4d] rounded-2xl text-[13.5px] text-slate-900 placeholder-slate-400 font-medium focus:outline-none focus:ring-4 focus:ring-[#081f4d]/10 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-[#081f4d]"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Eye className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Keep Me Signed In */}
                <div className="flex items-center justify-between pt-0.5">
                  <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={rememberMe}
                      onClick={() => setRememberMe((prev) => !prev)}
                      className={`w-4 h-4 rounded-md border flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
                        rememberMe
                          ? 'bg-[#081f4d] border-[#081f4d] text-white'
                          : 'bg-white border-slate-300'
                      }`}
                    >
                      {rememberMe && <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />}
                    </button>
                    <span className="text-xs font-semibold text-slate-600">
                      Keep me signed in for 7 days
                    </span>
                  </label>
                </div>

                {/* Error Alert */}
                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-start gap-2.5"
                  >
                    <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Submit CTA */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-12 rounded-full bg-[#081f4d] hover:bg-[#061128] text-white text-[13px] font-extrabold tracking-wide shadow-[0_14px_30px_-10px_rgba(8,31,77,0.55)] transition-all active:scale-[0.985] disabled:opacity-55 inline-flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d]"
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-[#8be31a] animate-spin" />
                      <span>Signing In...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In to Account</span>
                      <ArrowRight className="w-4 h-4 text-[#8be31a]" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Footer Switch to Registration */}
            <div className="mt-8 pt-6 border-t border-slate-100 space-y-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
                <span className="text-slate-500">New to Smart Tech Shopping?</span>
                <Link
                  href="/register"
                  className="inline-flex items-center gap-1 font-extrabold text-[#081f4d] hover:text-brand-600 transition-colors"
                >
                  <span>Create a Free Visitor Account</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="flex items-center justify-center gap-3 text-[11px] text-slate-400">
                <Link href="/privacy" className="hover:text-slate-700 transition-colors">
                  Privacy Policy
                </Link>
                <span aria-hidden="true">&bull;</span>
                <Link href="/terms" className="hover:text-slate-700 transition-colors">
                  Terms of Service
                </Link>
                <span aria-hidden="true">&bull;</span>
                <Link href="/track-order" className="hover:text-slate-700 transition-colors">
                  Guest Order Tracking
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
