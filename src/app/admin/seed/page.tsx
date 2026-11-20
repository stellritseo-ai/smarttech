'use client';

import React, { useState } from 'react';
import { Database, RefreshCw, CheckCircle2, AlertCircle, ShieldAlert, Sparkles } from 'lucide-react';

export default function AdminSeedPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleRunSeed = async (force: boolean) => {
    if (force && !confirm('WARNING: Force reseed will wipe existing collections and rebuild them fresh. Continue?')) {
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const res = await fetch('/api/seed', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ force }),
      });
      const data = await res.json();
      setResult(data);
    } catch (e: any) {
      setResult({ success: false, message: e.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="border-b border-slate-800 pb-6">
        <span className="text-xs font-bold text-brand-400 uppercase tracking-widest block mb-1">
          Database Tooling
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          MongoDB Atlas 24-Collection Seeder & Diagnostics
        </h1>
      </div>

      <div className="bg-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-subtle space-y-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-brand-600/10 border border-brand-500/20 text-brand-400 flex items-center justify-center shrink-0">
            <Database className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h2 className="text-base font-bold text-white">Seed Enterprise Electronics Catalog</h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Populates all 24 required MongoDB collections: users, products, categories, brands, productVariants, inventory, inventoryTransactions, carts, wishlists, orders, payments, refunds, shipments, coupons, promotions, reviews, blogPosts, blogCategories, newsletterSubscribers, homepageBanners, storeSettings, and auditLogs.
            </p>
          </div>
        </div>

        {/* 24 Collections Checklist */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono text-slate-400 bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
          {[
            'users',
            'customerProfiles',
            'addresses',
            'products',
            'categories',
            'brands',
            'productVariants',
            'inventory',
            'inventoryTransactions',
            'carts',
            'wishlists',
            'orders',
            'payments',
            'refunds',
            'shipments',
            'coupons',
            'promotions',
            'reviews',
            'blogPosts',
            'blogCategories',
            'newsletterSubscribers',
            'homepageBanners',
            'storeSettings',
            'auditLogs',
          ].map((col, idx) => (
            <div key={col} className="flex items-center gap-1.5 text-slate-300">
              <span className="text-brand-400">{idx + 1}.</span> {col}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 pt-2">
          <button
            onClick={() => handleRunSeed(false)}
            disabled={loading}
            className="px-6 py-3 bg-brand-600 hover:bg-brand-500 text-white rounded-xl font-bold text-xs flex items-center gap-2 shadow-lg shadow-brand-600/25 transition disabled:opacity-50"
          >
            {loading ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Database className="w-4 h-4" />
            )}
            Run Safe Seed (Populate if Empty)
          </button>

          <button
            onClick={() => handleRunSeed(true)}
            disabled={loading}
            className="px-6 py-3 bg-slate-900 hover:bg-red-950/60 text-slate-300 hover:text-red-300 border border-slate-800 hover:border-red-800 rounded-xl font-bold text-xs flex items-center gap-2 transition disabled:opacity-50"
          >
            <ShieldAlert className="w-4 h-4" /> Force Full Wipe & Reseed
          </button>
        </div>

        {result && (
          <div
            className={`p-5 rounded-2xl border text-xs leading-relaxed ${
              result.success
                ? 'bg-emerald-950/40 border-emerald-800 text-emerald-300'
                : 'bg-red-950/40 border-red-800 text-red-300'
            }`}
          >
            <div className="flex items-center gap-2 font-bold text-sm mb-1">
              {result.success ? (
                <>
                  <CheckCircle2 className="w-4 h-4" /> Seeder Execution Complete
                </>
              ) : (
                <>
                  <AlertCircle className="w-4 h-4" /> Seeder Notice
                </>
              )}
            </div>
            <p>{result.message}</p>
            {result.adminAccount && (
              <p className="mt-2 font-mono text-[11px] text-slate-300">
                Admin login: {result.adminAccount} / Admin@123456
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

