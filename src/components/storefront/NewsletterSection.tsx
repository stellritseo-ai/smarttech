'use client';

import React, { useState } from 'react';
import { Mail, CheckCircle2, Shield, ArrowRight } from 'lucide-react';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
  };

  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_120%,rgba(37,99,235,0.2),transparent)]" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-xs font-semibold text-brand-400">
          <Mail className="w-3.5 h-3.5" />
          <span>Exclusive Insider Access</span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
          Join the Smart Tech Insider Circle.
        </h2>

        <p className="text-slate-400 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed">
          Be the first to access limited-quantity flagship drops, private member discounts, and architectural hardware breakdowns.
        </p>

        {subscribed ? (
          <div className="p-6 bg-slate-800/80 rounded-2xl border border-emerald-500/40 text-emerald-300 max-w-md mx-auto flex items-center justify-center gap-2 text-sm font-bold animate-in fade-in">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>Welcome to the circle! Check your inbox for $50 off code.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto pt-2">
            <div className="relative flex-1">
              <input
                type="email"
                required
                placeholder="Enter your corporate or personal email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 bg-slate-800 border border-slate-700 rounded-full text-xs text-white placeholder-slate-400 focus:outline-none focus:border-brand-500 transition"
              />
              <Mail className="w-4 h-4 text-slate-400 absolute left-4 top-4" />
            </div>
            <button
              type="submit"
              className="px-6 py-3.5 bg-brand-600 hover:bg-brand-500 text-white rounded-full text-xs font-bold transition shadow-lg shadow-brand-600/30 shrink-0 flex items-center justify-center gap-1.5"
            >
              Join Circle <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        )}

        <div className="flex items-center justify-center gap-6 text-[11px] text-slate-500 pt-2">
          <span className="flex items-center gap-1">
            <Shield className="w-3 h-3 text-slate-400" /> Zero spam policy
          </span>
          <span>&bull;</span>
          <span>Unsubscribe anytime in 1-click</span>
          <span>&bull;</span>
          <span>Instant $50 welcome coupon</span>
        </div>
      </div>
    </section>
  );
}
