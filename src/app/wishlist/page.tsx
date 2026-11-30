'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Heart, ShieldCheck, ShoppingBag, Sparkles } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { INITIAL_PRODUCTS } from '@/data/seedData';
import ProductCard from '@/components/products/ProductCard';
import { formatCurrency } from '@/lib/utils';

export default function WishlistPage() {
  const { wishlist, addItem } = useCart();

  const wishlistedProducts = INITIAL_PRODUCTS.filter(
    (p, idx) =>
      wishlist.includes(`prod_${idx + 1}`) ||
      wishlist.includes(p.slug) ||
      wishlist.includes(p.sku)
  ).map((p, idx) => ({
    _id: `prod_${idx + 1}`,
    ...p,
    category: { name: p.categorySlug, slug: p.categorySlug },
    brand: { name: p.brandSlug, slug: p.brandSlug },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }));

  const totalWishlistValue = wishlistedProducts.reduce(
    (sum, p) => sum + (p.salePrice ?? p.regularPrice),
    0
  );

  const handleMoveAllToBag = () => {
    wishlistedProducts.forEach((prod) => {
      addItem(prod as any, null, 1);
    });
  };

  return (
    <div className="bg-[#f4f6f9] min-h-screen py-10 sm:py-12">
      <div className="w-[95%] mx-auto space-y-8">
        {/* Dark Obsidian Wishlist Hero Header */}
        <div className="relative rounded-[28px] overflow-hidden bg-[#061128] text-white p-6 sm:p-8 lg:p-10 shadow-[0_24px_64px_-26px_rgba(6,17,40,0.46)]">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#081f4d] via-[#7be000] to-[#2563eb]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 right-1/4 w-72 h-72 rounded-full bg-[#2563eb]/20 blur-[100px]"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5">
              <nav
                aria-label="Breadcrumb"
                className="text-xs text-slate-400 flex items-center gap-2"
              >
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <span aria-hidden="true">/</span>
                <Link href="/account" className="hover:text-white transition-colors">
                  Account
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-[#98eb34] font-semibold">Saved Wishlist</span>
              </nav>

              <h1 className="text-3xl sm:text-4xl font-black tracking-[-0.03em] text-white">
                Saved Wishlist.{' '}
                <span className="text-slate-400 font-bold tabular-nums">
                  {wishlist.length} {wishlist.length === 1 ? 'device' : 'devices'}
                </span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
                Curate your dream smart-home, audio, and creator upgrades — move any saved hardware
                to your shopping bag in a single click.
              </p>
            </div>

            {wishlistedProducts.length > 0 && (
              <div className="flex flex-wrap items-center gap-3">
                <div className="px-4 py-2.5 rounded-2xl bg-white/5 border border-white/10">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Collection Value
                  </span>
                  <span className="text-base font-black text-white tabular-nums">
                    {formatCurrency(totalWishlistValue)} USD
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleMoveAllToBag}
                  className="h-11 px-5 rounded-full bg-[#7be000] hover:bg-[#8be31a] text-[#040b18] text-xs font-extrabold inline-flex items-center gap-2 transition-all active:scale-[0.98]"
                >
                  <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                  <span>Add All to Bag</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Empty State or 4-Column Product Grid */}
        {wishlistedProducts.length === 0 ? (
          <div className="bg-white rounded-[28px] p-12 sm:p-16 text-center border border-slate-200/80 shadow-[0_14px_40px_-24px_rgba(8,31,77,0.14)] max-w-xl mx-auto space-y-5">
            <div className="w-16 h-16 rounded-2xl bg-rose-50 border border-rose-100 text-rose-500 flex items-center justify-center mx-auto">
              <Heart className="w-8 h-8 fill-current" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-xl font-black text-slate-950 tracking-tight">
                Your wishlist is ready to curate
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-md mx-auto">
                Tap the heart icon on any device across our catalog to track availability, compare
                specs, and save for later.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#081f4d] hover:bg-[#061128] text-white text-xs font-extrabold transition-all shadow-md"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#8be31a]" aria-hidden="true" />
                <span>Discover Flagship Products</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/account"
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-[#f4f6f9] hover:bg-slate-200/75 text-slate-700 text-xs font-bold transition-colors"
              >
                Back to Account
              </Link>
            </div>
            <p className="text-[11px] text-slate-400 inline-flex items-center gap-1.5 pt-2">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
              Every item includes 2-year OEM warranty &amp; 30-day returns
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {wishlistedProducts.map((prod) => (
              <ProductCard key={prod._id} product={prod as any} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
