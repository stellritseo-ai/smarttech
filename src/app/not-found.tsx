import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Search, HelpCircle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="bg-slate-50 min-h-screen py-24 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/90 shadow-subtle text-center space-y-4">
        <div className="w-16 h-16 rounded-3xl bg-brand-50 text-brand-600 flex items-center justify-center mx-auto shadow-sm">
          <HelpCircle className="w-8 h-8" />
        </div>

        <span className="text-[11px] font-bold text-brand-600 uppercase tracking-widest block">
          404 &bull; Page Not Found
        </span>

        <h1 className="text-2xl font-black text-slate-900 tracking-tight">
          Device or Page Not Located
        </h1>

        <p className="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto">
          The requested page or electronics product catalog link may have moved or is temporarily unavailable.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-full text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Return Home
          </Link>
          <Link
            href="/products"
            className="px-6 py-3 bg-brand-600 hover:bg-brand-500 text-white rounded-full text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-md shadow-brand-500/20"
          >
            <Search className="w-3.5 h-3.5" /> Browse Products
          </Link>
        </div>
      </div>
    </div>
  );
}

