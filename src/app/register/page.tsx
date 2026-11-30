'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  Tag,
  User,
  Zap,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import logoImg from '@/app/assets/logo.png';

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const passwordStrength = useMemo(() => {
    if (!password) return { score: 0, label: '', color: 'bg-slate-200' };
    let score = 1;
    if (password.length >= 8) score += 1;
    if (/[A-Z]/.test(password) && /[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    if (score <= 1) return { score: 1, label: 'Weak', color: 'bg-rose-500' };
    if (score === 2) return { score: 2, label: 'Fair', color: 'bg-amber-500' };
    if (score === 3) return { score: 3, label: 'Strong', color: 'bg-emerald-500' };
    return { score: 4, label: 'Excellent', color: 'bg-[#6ec800]' };
  }, [password]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 6) {
      setErrorMsg('Please choose a password with at least 6 characters.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    const res = await register(name.trim(), email.trim(), password, phone.trim() || undefined);
    setLoading(false);

    if (res.success) {
      router.push('/account');
    } else {
      setErrorMsg(res.error || 'Could not complete registration. Please try again.');
    }
  };

  return (
    <div className="min-h-[calc(100vh-110px)] bg-[#f4f6f9] py-10 sm:py-16 flex items-center">
      <div className="w-[95%] max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-stretch">
          {/* Left Panel (5 cols): Obsidian Member Perks */}
          <div className="lg:col-span-5 relative rounded-[30px] overflow-hidden bg-[#061128] text-white p-7 sm:p-10 shadow-[0_28px_72px_-26px_rgba(6,17,40,0.48)] flex flex-col justify-between">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#081f4d] via-[#7be000] to-[#2563eb]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#2563eb]/20 blur-[100px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-20 w-72 h-72 rounded-full bg-[#6ec800]/15 blur-[100px]"
            />

            <div className="relative z-10 space-y-7">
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

              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#7be000]/15 border border-[#7be000]/30 text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#98eb34]">
                  Free Visitor Membership
                </span>
                <h1 className="text-3xl sm:text-[34px] font-black tracking-[-0.03em] leading-[1.1]">
                  Unlock faster checkout &amp; member pricing.
                </h1>
                <p className="text-sm text-slate-300/90 leading-relaxed">
                  Create your free Smart Tech Shopping account in under 30 seconds and enjoy
                  end-to-end hardware protection.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/10 text-xs">
                  <Tag className="w-4 h-4 text-[#8be31a] shrink-0" aria-hidden="true" />
                  <span className="font-semibold text-slate-200">
                    Instant $50 welcome credit on qualifying flagship orders
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/10 text-xs">
                  <Zap className="w-4 h-4 text-brand-400 shrink-0" aria-hidden="true" />
                  <span className="font-semibold text-slate-200">
                    One-click address book &amp; instant invoice downloads
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/10 text-xs">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                  <span className="font-semibold text-slate-200">
                    Automatic 2-year OEM warranty &amp; 30-day returns
                  </span>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-8 pt-6 border-t border-white/10 flex items-center gap-2 text-xs text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-[#7be000] shrink-0" aria-hidden="true" />
              <span>Zero subscription fees &middot; Cancel or update anytime</span>
            </div>
          </div>

          {/* Right Panel (7 cols): Registration Form */}
          <div className="lg:col-span-7 bg-white rounded-[30px] p-7 sm:p-10 xl:p-12 border border-slate-200/85 shadow-[0_20px_60px_-28px_rgba(8,31,77,0.16)] flex flex-col justify-between">
            <div>
              <div className="mb-7">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#081f4d]">
                  <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#7be000]" />
                  New Customer Account
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-[-0.025em] mt-2">
                  Create your visitor account
                </h2>
                <p className="text-[13px] text-slate-500 mt-1.5">
                  Start tracking orders, building wishlists, and unlocking exclusive member drops.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="register-name"
                      className="block text-xs font-extrabold text-slate-800 mb-1.5"
                    >
                      Full Name
                    </label>
                    <div className="relative">
                      <User
                        className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="register-name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Alex Johnson"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full h-12 pl-11 pr-4 bg-slate-50/90 hover:bg-slate-50 focus:bg-white border border-slate-200 hover:border-slate-300 focus:border-[#081f4d] rounded-2xl text-[13.5px] text-slate-900 placeholder-slate-400 font-medium focus:outline-none focus:ring-4 focus:ring-[#081f4d]/10 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="register-phone"
                      className="block text-xs font-extrabold text-slate-800 mb-1.5"
                    >
                      Phone Number <span className="text-slate-400 font-medium">(Optional)</span>
                    </label>
                    <div className="relative">
                      <Phone
                        className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="register-phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+1 (555) 000-0000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full h-12 pl-11 pr-4 bg-slate-50/90 hover:bg-slate-50 focus:bg-white border border-slate-200 hover:border-slate-300 focus:border-[#081f4d] rounded-2xl text-[13.5px] text-slate-900 placeholder-slate-400 font-medium focus:outline-none focus:ring-4 focus:ring-[#081f4d]/10 transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="register-email"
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
                      id="register-email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="alex@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full h-12 pl-11 pr-4 bg-slate-50/90 hover:bg-slate-50 focus:bg-white border border-slate-200 hover:border-slate-300 focus:border-[#081f4d] rounded-2xl text-[13.5px] text-slate-900 placeholder-slate-400 font-medium focus:outline-none focus:ring-4 focus:ring-[#081f4d]/10 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="register-password"
                    className="block text-xs font-extrabold text-slate-800 mb-1.5"
                  >
                    Create Password
                  </label>
                  <div className="relative">
                    <Lock
                      className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="register-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      autoComplete="new-password"
                      placeholder="Minimum 8 characters recommended"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full h-12 pl-11 pr-12 bg-slate-50/90 hover:bg-slate-50 focus:bg-white border border-slate-200 hover:border-slate-300 focus:border-[#081f4d] rounded-2xl text-[13.5px] text-slate-900 placeholder-slate-400 font-medium focus:outline-none focus:ring-4 focus:ring-[#081f4d]/10 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Eye className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  {/* Password Strength Meter */}
                  {password && (
                    <div className="mt-2.5 flex items-center gap-2.5">
                      <div className="flex-1 grid grid-cols-4 gap-1.5">
                        {[1, 2, 3, 4].map((step) => (
                          <div
                            key={step}
                            className={`h-1.5 rounded-full transition-colors ${
                              step <= passwordStrength.score
                                ? passwordStrength.color
                                : 'bg-slate-200'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[11px] font-bold text-slate-500 min-w-[54px] text-right">
                        {passwordStrength.label}
                      </span>
                    </div>
                  )}
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-start gap-2.5"
                  >
                    <AlertCircle
                      className="w-4 h-4 text-rose-500 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-12 mt-2 rounded-full bg-[#081f4d] hover:bg-[#061128] text-white text-[13px] font-extrabold tracking-wide shadow-[0_14px_30px_-10px_rgba(8,31,77,0.55)] transition-all active:scale-[0.985] disabled:opacity-55 inline-flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d]"
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-[#8be31a] animate-spin" />
                      <span>Creating Account...</span>
                    </>
                  ) : (
                    <>
                      <span>Create Free Account</span>
                      <ArrowRight className="w-4 h-4 text-[#8be31a]" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            </div>

            <div className="mt-7 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
              <span className="text-slate-500">Already have a visitor account?</span>
              <Link
                href="/login"
                className="inline-flex items-center gap-1 font-extrabold text-[#081f4d] hover:text-brand-600 transition-colors"
              >
                <span>Sign In Instead</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
