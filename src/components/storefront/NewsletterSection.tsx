'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  ShieldCheck,
  Sparkles,
  Tag,
  Zap,
} from 'lucide-react';

const INTEREST_OPTIONS = ['Smart Home', 'Audio & TV', 'Gaming & PC', 'Drones & RC'];

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [selectedInterests, setSelectedInterests] = useState<string[]>(['Smart Home']);
  const [subscribed, setSubscribed] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const toggleInterest = (topic: string) => {
    setSelectedInterests((prev) =>
      prev.includes(topic) ? prev.filter((item) => item !== topic) : [...prev, topic]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
  };

  const handleCopyCode = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText('INSIDER50');
      }
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    }
  };

  return (
    <section
      aria-labelledby="newsletter-insider-heading"
      className="relative py-14 sm:py-20 bg-gradient-to-b from-white via-[#f4f6f9] to-[#f4f6f9]"
    >
      <div className="w-[95%] mx-auto">
        {/* Sculpted Midnight-Obsidian VIP Invitation Container */}
        <div className="relative rounded-[32px] overflow-hidden bg-[#061128] border border-[#081f4d]/20 shadow-[0_32px_80px_-28px_rgba(6,17,40,0.48)] px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16 text-white">
          {/* Top Signature Smart Tech Hairline */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#081f4d] via-[#7be000] to-[#2563eb]"
          />

          {/* Ambient Studio Radial Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -left-24 w-[420px] h-[420px] rounded-full bg-[#2563eb]/20 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -right-20 w-[380px] h-[380px] rounded-full bg-[#6ec800]/15 blur-[110px]"
          />

          {/* Subtle Architectural Grid Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.18)_1px,transparent_0)] [background-size:28px_28px]"
          />

          {/* Balanced 12-Column Editorial Split */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left (7 cols): VIP Editorial Pitch & Member Perks */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#98eb34]">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-[#7be000] shadow-[0_0_8px_#7be000] motion-safe:animate-pulse"
                />
                <span>VIP Tech Insider Circle</span>
                <span aria-hidden="true" className="text-white/30">
                  &bull;
                </span>
                <span className="text-white">$50 Welcome Credit</span>
              </div>

              <div className="space-y-3">
                <h2
                  id="newsletter-insider-heading"
                  className="text-3xl sm:text-4xl lg:text-[42px] font-black tracking-[-0.03em] leading-[1.08] text-white"
                >
                  First access to flagship drops.{' '}
                  <span className="text-slate-400 font-bold">
                    Private pricing &amp; lab notes.
                  </span>
                </h2>

                <p className="text-sm sm:text-[15px] text-slate-300/90 max-w-xl leading-relaxed">
                  Join 48,000+ engineers, creators, and smart-home builders receiving early-access
                  hardware allocations, private member pricing, and independent benchmark dispatches.
                </p>
              </div>

              {/* 3 Concise Value Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
                <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/5 border border-white/10">
                  <span className="w-9 h-9 rounded-xl bg-[#7be000]/15 border border-[#7be000]/30 text-[#98eb34] flex items-center justify-center shrink-0">
                    <Tag className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-white">Instant $50 Off</p>
                    <p className="text-[11px] text-slate-400 truncate">Orders over $299</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/5 border border-white/10">
                  <span className="w-9 h-9 rounded-xl bg-brand-500/15 border border-brand-400/30 text-brand-300 flex items-center justify-center shrink-0">
                    <Zap className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-white">48h Early Drops</p>
                    <p className="text-[11px] text-slate-400 truncate">Priority stock access</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/5 border border-white/10">
                  <span className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-white">Zero Spam</p>
                    <p className="text-[11px] text-slate-400 truncate">1-click unsubscribe</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right (5 cols): Frosted Interactive Insider Access Card */}
            <div className="lg:col-span-5">
              <div className="rounded-[24px] bg-white/5 backdrop-blur-xl border border-white/15 p-6 sm:p-7 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)]">
                {subscribed ? (
                  <div className="hero-content-enter space-y-5 text-center py-2">
                    <div className="w-12 h-12 rounded-2xl bg-[#7be000]/15 border border-[#7be000]/35 text-[#8be31a] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-lg font-black text-white tracking-tight">
                        Welcome to the Insider Circle
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        Your welcome credit is active now. Apply this code at checkout for $50 off
                        your next flagship order:
                      </p>
                    </div>

                    {/* Interactive Click-To-Copy Welcome Code */}
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="w-full h-12 px-4 rounded-2xl bg-[#040b18] hover:bg-black/60 border border-[#7be000]/45 flex items-center justify-between gap-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8be31a]"
                    >
                      <span className="text-sm font-mono font-black tracking-[0.2em] text-[#98eb34]">
                        INSIDER50
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-[11px] font-bold text-white">
                        {copiedCode ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#8be31a]" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Copy Code</span>
                          </>
                        )}
                      </span>
                    </button>

                    {selectedInterests.length > 0 && (
                      <p className="text-[11px] text-slate-400">
                        Curating drops for:{' '}
                        <span className="text-slate-200 font-semibold">
                          {selectedInterests.join(', ')}
                        </span>
                      </p>
                    )}
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-slate-300 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-[#8be31a]" aria-hidden="true" />
                          Tailor your drops
                        </span>
                        <span className="text-[10.5px] font-semibold text-slate-400">
                          Optional
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {INTEREST_OPTIONS.map((topic) => {
                          const isSelected = selectedInterests.includes(topic);
                          return (
                            <button
                              key={topic}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => toggleInterest(topic)}
                              className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8be31a] ${
                                isSelected
                                  ? 'bg-[#7be000]/20 border border-[#7be000]/50 text-[#98eb34]'
                                  : 'bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300'
                              }`}
                            >
                              {topic}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label htmlFor="vip-insider-email" className="sr-only">
                        Work or personal email address
                      </label>
                      <div className="relative">
                        <Mail
                          className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          id="vip-insider-email"
                          type="email"
                          required
                          placeholder="Enter your work or personal email..."
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full h-12 pl-11 pr-4 bg-[#040b18]/80 hover:bg-[#040b18] focus:bg-[#040b18] border border-white/15 focus:border-[#8be31a] rounded-full text-[13px] text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#8be31a]/30 transition-all"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full h-12 px-6 rounded-full bg-[#7be000] hover:bg-[#8be31a] text-[#040b18] text-[13px] font-black tracking-tight shadow-[0_14px_32px_-10px_rgba(123,224,0,0.55)] inline-flex items-center justify-center gap-2 transition-all active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8be31a]"
                      >
                        <span>Claim $50 Insider Access</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    <p className="text-[11px] text-slate-400 text-center">
                      Instant code delivered on screen &amp; inbox &middot; Unsubscribe anytime
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
