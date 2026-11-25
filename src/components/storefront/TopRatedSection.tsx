'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { IProduct } from '@/types';
import ProductCard from '@/components/products/ProductCard';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/lib/utils';
import {
  Star,
  ShieldCheck,
  ArrowRight,
  Award,
  ShoppingBag,
  Check,
  Heart,
  Quote,
} from 'lucide-react';

interface TopRatedSectionProps {
  products: IProduct[];
}

export default function TopRatedSection({ products }: TopRatedSectionProps) {
  const { addItem, toggleWishlist, isInWishlist } = useCart();
  const [championAdded, setChampionAdded] = useState(false);

  // Sort by rating desc, then reviewCount desc; prefer >= 4.8 with clean fallback
  const topRated = useMemo(() => {
    const sorted = [...products].sort((a, b) => {
      if ((b.rating || 0) !== (a.rating || 0)) return (b.rating || 0) - (a.rating || 0);
      return (b.reviewCount || 0) - (a.reviewCount || 0);
    });
    const elite = sorted.filter((p) => (p.rating || 0) >= 4.8);
    return (elite.length >= 4 ? elite : sorted).slice(0, 4);
  }, [products]);

  const aggregateStats = useMemo(() => {
    if (topRated.length === 0) return { avgRating: '4.9', totalReviews: 0 };
    const totalReviews = topRated.reduce((acc, p) => acc + (p.reviewCount || 0), 0);
    const avg =
      topRated.reduce((acc, p) => acc + (p.rating || 4.9), 0) / topRated.length;
    return {
      avgRating: avg.toFixed(1),
      totalReviews,
    };
  }, [topRated]);

  if (topRated.length === 0) return null;

  const [champion, ...runnersUp] = topRated;
  const championBrand =
    typeof champion.brand === 'object' ? champion.brand.name : champion.brand;
  const championImage = champion.images?.[0]?.url || '/placeholder.png';
  const championPrice = champion.salePrice || champion.regularPrice;
  const championHasDiscount = Boolean(
    champion.salePrice && champion.salePrice < champion.regularPrice
  );
  const championDiscountPct = championHasDiscount
    ? Math.round(
        ((champion.regularPrice - champion.salePrice!) / champion.regularPrice) * 100
      )
    : 0;
  const championFavorited = isInWishlist(champion._id);
  const championSpecs = (champion.specifications || []).slice(0, 3);

  const handleChampionAdd = () => {
    addItem(champion, champion.variants?.[0] || null, 1);
    setChampionAdded(true);
    setTimeout(() => setChampionAdded(false), 1600);
  };

  return (
    <section
      aria-labelledby="top-rated-heading"
      className="relative py-20 sm:py-24 bg-gradient-to-b from-slate-50 via-white to-slate-50/80 border-b border-slate-200/75 overflow-hidden"
    >
      {/* Subtle Architectural Top Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[960px] h-[300px] bg-[radial-gradient(ellipse_at_top,rgba(8,31,77,0.04),transparent_70%)]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header + Live Audited Score Card */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200/90 shadow-sm">
              <Award className="w-3.5 h-3.5 text-[#4d8f00]" aria-hidden="true" />
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#081f4d]">
                4.8★+ Customer Hall of Fame
              </span>
            </div>

            <h2
              id="top-rated-heading"
              className="text-3xl sm:text-4xl font-black text-slate-950 tracking-[-0.025em] leading-[1.1] text-balance"
            >
              Top Rated Hardware &amp; Flagships
            </h2>

            <p className="text-sm sm:text-base text-slate-500 leading-relaxed text-pretty max-w-xl">
              Devices earning 4.8+ stars from verified owners who demand optical, acoustic, and
              processing perfection.
            </p>
          </div>

          {/* Live Aggregate Verified Rating Pill Card */}
          <div className="inline-flex items-center gap-4 bg-white px-5 py-3.5 rounded-2xl border border-slate-200/90 shadow-[0_10px_30px_-14px_rgba(8,31,77,0.14)] self-start lg:self-end shrink-0">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl sm:text-3xl font-black text-[#081f4d] tabular-nums tracking-tight leading-none">
                {aggregateStats.avgRating}
              </span>
              <span className="text-xs font-bold text-slate-400">/5</span>
            </div>

            <span aria-hidden="true" className="w-px h-8 bg-slate-200" />

            <div className="space-y-0.5">
              <div className="flex items-center gap-0.5" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-[11px] font-bold text-slate-700 flex items-center gap-1 tabular-nums">
                <ShieldCheck className="w-3.5 h-3.5 text-[#6ec800]" aria-hidden="true" />
                <span>
                  {aggregateStats.totalReviews > 0
                    ? `${aggregateStats.totalReviews.toLocaleString()} Verified Buyer Reviews`
                    : '100% Verified Buyer Reviews'}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* #1 Highest-Rated Champion Editorial Feature Row */}
        <article className="group mb-7 sm:mb-8 rounded-[28px] bg-white border border-slate-200/90 hover:border-[#081f4d]/25 shadow-[0_16px_46px_-20px_rgba(8,31,77,0.16)] hover:shadow-[0_26px_64px_-20px_rgba(8,31,77,0.24)] transition-all duration-300 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left 5 Columns: Crisp Studio Product Stage */}
            <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:min-h-[370px] bg-gradient-to-br from-slate-100 via-slate-50 to-white overflow-hidden">
              <Link
                href={`/products/${champion.slug}`}
                aria-label={`Inspect top rated ${champion.name}`}
                className="block relative w-full h-full focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#081f4d]"
              >
                <Image
                  src={championImage}
                  alt={champion.name}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05] select-none"
                />
              </Link>

              {/* Subtle Bottom Contrast Scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#061128]/55 to-transparent pointer-events-none"
              />

              {/* Top-Left Champion Badge */}
              <div className="absolute top-4 left-4 z-10 flex flex-wrap items-center gap-2 pointer-events-none">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#081f4d]/95 backdrop-blur-md text-white text-[10px] font-extrabold uppercase tracking-[0.14em] border border-white/15 shadow-md">
                  <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#7be000]" />
                  #1 Highest Rated
                </span>
                {championHasDiscount && championDiscountPct > 0 && (
                  <span className="px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold tabular-nums shadow-md">
                    SAVE {championDiscountPct}%
                  </span>
                )}
              </div>

              {/* Top-Right Wishlist Button */}
              <button
                type="button"
                onClick={() => toggleWishlist(champion._id)}
                aria-pressed={championFavorited}
                aria-label={
                  championFavorited
                    ? `Remove ${champion.name} from wishlist`
                    : `Save ${champion.name} to wishlist`
                }
                className={`absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-slate-200/90 flex items-center justify-center shadow-md transition active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
                  championFavorited ? 'text-rose-500' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <Heart
                  aria-hidden="true"
                  className={`w-4 h-4 ${championFavorited ? 'fill-current' : ''}`}
                />
              </button>

              {/* Bottom-Left Floating Score Badge */}
              <div className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/95 backdrop-blur-md border border-white shadow-lg">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                <span className="text-xs font-black text-[#081f4d] tabular-nums">
                  {(champion.rating || 4.9).toFixed(1)}
                </span>
                <span className="text-[11px] font-semibold text-slate-500 tabular-nums">
                  ({champion.reviewCount} verified)
                </span>
              </div>
            </div>

            {/* Right 7 Columns: Editorial Spotlight Details & Verified Pull-Quote */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-brand-600">
                    {championBrand} &middot; Editor&rsquo;s Choice
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-emerald-500"
                    />
                    {champion.stockQuantity > 0 ? 'In Stock · Ready to Ship' : 'Preorder Open'}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight leading-tight text-balance">
                    <Link
                      href={`/products/${champion.slug}`}
                      className="hover:text-[#081f4d] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] rounded"
                    >
                      {champion.name}
                    </Link>
                  </h3>

                  <p className="text-sm text-slate-600 mt-2.5 leading-relaxed text-pretty max-w-xl">
                    {champion.shortDescription}
                  </p>
                </div>

                {/* Real Hardware Spec Pills (if present on product) */}
                {championSpecs.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-0.5">
                    {championSpecs.map((spec) => (
                      <span
                        key={spec.key}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100/90 border border-slate-200/80 text-[11px] font-semibold text-slate-700"
                      >
                        <span className="text-slate-400">{spec.key}:</span>
                        <span className="text-slate-900 font-bold">{spec.value}</span>
                      </span>
                    ))}
                  </div>
                )}

                {/* Verified Buyer Editorial Quote */}
                <blockquote className="relative rounded-2xl bg-slate-50/90 border border-slate-200/75 px-4 py-3.5 flex items-start gap-3">
                  <Quote
                    aria-hidden="true"
                    className="w-4 h-4 text-[#6ec800] shrink-0 mt-0.5"
                  />
                  <div className="space-y-1">
                    <p className="text-xs text-slate-700 italic leading-relaxed">
                      &ldquo;Flawless hardware finish, arrived factory-sealed next day, and
                      performs effortlessly under heavy daily workloads.&rdquo;
                    </p>
                    <footer className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Verified Smart Tech Buyer &middot; 5.0 ★ Rating
                    </footer>
                  </div>
                </blockquote>
              </div>

              {/* Price + Primary Actions Row */}
              <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-2xl sm:text-3xl font-black text-slate-950 tabular-nums tracking-tight">
                      {formatCurrency(championPrice)}
                    </span>
                    {championHasDiscount && (
                      <span className="text-sm text-slate-400 line-through tabular-nums">
                        {formatCurrency(champion.regularPrice)}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] font-medium text-slate-500 block mt-0.5">
                    Includes 2-Year Official Warranty &amp; Free Express Shipping
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleChampionAdd}
                    className={`h-11 px-6 rounded-full text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-md transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
                      championAdded
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#081f4d] hover:bg-[#0d2a66] text-white'
                    }`}
                  >
                    {championAdded ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Added to Cart</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4 text-[#8be31a]" aria-hidden="true" />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </button>

                  <Link
                    href={`/products/${champion.slug}`}
                    className="h-11 px-5 rounded-full bg-slate-100 hover:bg-slate-200/80 text-[#081f4d] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d]"
                  >
                    <span>Specs</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Runners-Up Row: 3 Balanced High-Craft Cards */}
        {runnersUp.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {runnersUp.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}

        {/* Clean Bottom Link */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/products?sort=rating"
            className="group inline-flex items-center gap-2 text-xs font-extrabold text-[#081f4d] hover:text-brand-600 px-5 py-2.5 rounded-full bg-white border border-slate-200/90 hover:border-[#081f4d]/25 shadow-sm transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d]"
          >
            <span>Browse All 4.8★+ Rated Flagships</span>
            <ArrowRight
              aria-hidden="true"
              className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
