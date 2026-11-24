'use client';

import React from 'react';
import Link from 'next/link';
import { IProduct } from '@/types';
import ProductCard from '@/components/products/ProductCard';
import { Star, ShieldCheck, ArrowRight } from 'lucide-react';

interface TopRatedSectionProps {
  products: IProduct[];
}

export default function TopRatedSection({ products }: TopRatedSectionProps) {
  const topRated = products.filter((p) => p.rating >= 4.8).slice(0, 4);

  return (
    <section className="py-20 bg-slate-50 border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 uppercase tracking-wider mb-1">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>Highest Customer Satisfaction</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Top Rated Hardware & Flagships
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-lg">
              Devices holding a 4.8+ star rating from verified customers who demand absolute optical, acoustic, and processing perfection.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-slate-700 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-xs">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>100% Verified Buyer Reviews</span>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {topRated.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
