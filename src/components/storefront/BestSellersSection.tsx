'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { IProduct } from '@/types';
import ProductCard from '@/components/products/ProductCard';
import { ArrowRight, Flame } from 'lucide-react';

interface BestSellersSectionProps {
  products: IProduct[];
}

export default function BestSellersSection({ products }: BestSellersSectionProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'smartphones' | 'laptops' | 'audio'>('all');

  const filteredProducts = products.filter((p) => {
    if (activeTab === 'all') return true;
    const catSlug = typeof p.category === 'object' ? p.category.slug : (p as any).categorySlug;
    if (activeTab === 'smartphones') return catSlug === 'smartphones';
    if (activeTab === 'laptops') return catSlug === 'laptops-computers';
    if (activeTab === 'audio') return catSlug === 'audio-entertainment';
    return true;
  });

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 uppercase tracking-wider mb-1">
              <Flame className="w-4 h-4 fill-amber-500" />
              <span>Customer Favorites</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Best Sellers & Trending Gear
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-lg">
              The most requested hardware this week, backed by our 2-year warranty and same-day dispatch.
            </p>
          </div>

          {/* Department Filter Pills */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl self-start">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                activeTab === 'all'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Tech
            </button>
            <button
              onClick={() => setActiveTab('smartphones')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                activeTab === 'smartphones'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Smartphones
            </button>
            <button
              onClick={() => setActiveTab('laptops')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                activeTab === 'laptops'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Computing
            </button>
            <button
              onClick={() => setActiveTab('audio')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                activeTab === 'audio'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Audio & Hi-Fi
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.slice(0, 8).map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-full text-xs font-bold shadow-md transition"
          >
            Explore Complete Catalog <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
