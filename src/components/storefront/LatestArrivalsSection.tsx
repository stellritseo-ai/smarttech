'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Heart,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import { IProduct } from '@/types';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/lib/utils';

interface LatestArrivalsSectionProps {
  products: IProduct[];
}

export default function LatestArrivalsSection({ products }: LatestArrivalsSectionProps) {
  const { addItem, toggleWishlist, isInWishlist } = useCart();
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  // Prioritize explicit isNewArrival products, then fill cleanly to 5 latest items
  const latestDrops = useMemo(() => {
    const newArrivals = products.filter((p) => p.isNewArrival);
    const others = products.filter((p) => !p.isNewArrival);
    return [...newArrivals, ...others].slice(0, 5);
  }, [products]);

  if (latestDrops.length === 0) return null;

  const [featuredDrop, ...gridDrops] = latestDrops;

  const handleQuickAdd = (product: IProduct) => {
    addItem(product, product.variants?.[0] || null, 1);
    setAddedIds((prev) => ({ ...prev, [product._id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product._id]: false }));
    }, 1500);
  };

  const featuredBrand =
    typeof featuredDrop.brand === 'object' ? featuredDrop.brand.name : featuredDrop.brand;
  const featuredImage = featuredDrop.images?.[0]?.url || '/placeholder.png';
  const featuredPrice = featuredDrop.salePrice || featuredDrop.regularPrice;
  const featuredHasDiscount = Boolean(
    featuredDrop.salePrice && featuredDrop.salePrice < featuredDrop.regularPrice
  );
  const featuredDiscountPct = featuredHasDiscount
    ? Math.round(
        ((featuredDrop.regularPrice - featuredDrop.salePrice!) / featuredDrop.regularPrice) * 100
      )
    : 0;
  const featuredFav = isInWishlist(featuredDrop._id);
  const featuredAdded = Boolean(addedIds[featuredDrop._id]);

  return (
    <section
      aria-labelledby="latest-arrivals-heading"
      className="relative py-20 sm:py-24 bg-white border-b border-slate-200/75 overflow-hidden"
    >
      <div className="w-[95%] mx-auto">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="space-y-2.5 flex-1 min-w-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#081f4d]/[0.05] border border-[#081f4d]/10">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-[#6ec800] shadow-[0_0_6px_#6ec800] motion-safe:animate-pulse"
              />
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#081f4d]">
                Just Dropped &middot; New Releases
              </span>
            </div>

            <h2
              id="latest-arrivals-heading"
              className="text-2xl sm:text-3xl lg:text-[34px] xl:text-[38px] font-black text-slate-950 tracking-[-0.03em] leading-[1.1] lg:whitespace-nowrap"
            >
              Latest Arrivals.{' '}
              <span className="text-slate-400 font-bold">Fresh off the flagship line.</span>
            </h2>

            <p className="text-sm sm:text-base text-slate-500 leading-relaxed text-pretty max-w-xl">
              Be the first to own newly released hardware, smart home breakthroughs, and studio
              flagships — factory-sealed and ready for immediate dispatch.
            </p>
          </div>

          <Link
            href="/products?sort=newest"
            className="group inline-flex items-center justify-center gap-2 self-start md:self-auto px-5 py-3 rounded-full bg-[#081f4d] hover:bg-[#0d2a66] text-white text-xs font-bold tracking-wide shadow-[0_10px_24px_-8px_rgba(8,31,77,0.45)] transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] shrink-0"
          >
            <span>Explore All New Arrivals</span>
            <ArrowRight
              aria-hidden="true"
              className="w-3.5 h-3.5 text-[#8be31a] transition-transform duration-150 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Asymmetric Launch Drop Showcase: 1 Tall Flagship Spotlight + 4 Crisp 2x2 Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Left 5 Columns: Tall Flagship Drop #01 Editorial Card */}
          <article className="lg:col-span-5 group relative rounded-[28px] overflow-hidden bg-[#050e22] text-white border border-[#081f4d]/15 shadow-[0_24px_60px_-18px_rgba(8,31,77,0.38)] hover:shadow-[0_32px_74px_-18px_rgba(8,31,77,0.52)] transition-all duration-300 flex flex-col justify-between min-h-[470px] sm:min-h-[520px]">
            {/* Full-Bleed Product Photography */}
            <Image
              src={featuredImage}
              alt={featuredDrop.name}
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06] select-none"
            />

            {/* Multi-Stop Editorial Dark Scrim */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#040b1b] via-[#040b1b]/70 via-45% to-[#040b1b]/20 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-[28px] pointer-events-none"
            />

            {/* Top Floating Badges + Wishlist */}
            <div className="relative z-10 p-5 sm:p-6 flex items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#061128]/80 backdrop-blur-md border border-white/15 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white shadow-md">
                  <Sparkles className="w-3 h-3 text-[#8be31a]" aria-hidden="true" />
                  Featured Drop &middot; 01
                </span>
                {featuredHasDiscount && featuredDiscountPct > 0 && (
                  <span className="px-2.5 py-1 rounded-full bg-[#6ec800] text-[#05142e] text-[10px] font-black tabular-nums shadow-md">
                    -{featuredDiscountPct}%
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => toggleWishlist(featuredDrop._id)}
                aria-pressed={featuredFav}
                aria-label={
                  featuredFav
                    ? `Remove ${featuredDrop.name} from wishlist`
                    : `Save ${featuredDrop.name} to wishlist`
                }
                className={`w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/20 flex items-center justify-center transition active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  featuredFav ? 'text-rose-400' : 'text-white'
                }`}
              >
                <Heart
                  aria-hidden="true"
                  className={`w-4 h-4 ${featuredFav ? 'fill-current' : ''}`}
                />
              </button>
            </div>

            {/* Bottom Editorial Launch Details */}
            <div className="relative z-10 p-5 sm:p-7 pt-16 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#98eb34]">
                    {featuredBrand}
                  </span>
                  <div className="inline-flex items-center gap-1 text-xs font-bold text-white tabular-nums">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                    <span>{(featuredDrop.rating || 4.9).toFixed(1)}</span>
                    <span className="text-slate-400 font-medium">({featuredDrop.reviewCount})</span>
                  </div>
                </div>

                <h3 className="text-2xl sm:text-[26px] font-black text-white tracking-tight leading-tight text-balance">
                  <Link
                    href={`/products/${featuredDrop.slug}`}
                    className="hover:text-[#d8ff99] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded"
                  >
                    {featuredDrop.name}
                  </Link>
                </h3>

                <p className="text-xs sm:text-[13px] text-slate-300/90 leading-relaxed line-clamp-2 text-pretty">
                  {featuredDrop.shortDescription}
                </p>
              </div>

              {/* Price + Direct Launch CTAs */}
              <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black text-white tabular-nums tracking-tight">
                      {formatCurrency(featuredPrice)}
                    </span>
                    {featuredHasDiscount && (
                      <span className="text-xs text-slate-400 line-through tabular-nums">
                        {formatCurrency(featuredDrop.regularPrice)}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] font-semibold text-emerald-400 block mt-0.5">
                    In Stock &middot; Ships Today
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleQuickAdd(featuredDrop)}
                    className={`h-10 px-5 rounded-full text-xs font-extrabold inline-flex items-center gap-1.5 transition-all duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      featuredAdded
                        ? 'bg-emerald-500 text-white'
                        : 'bg-white hover:bg-[#8be31a] text-[#081f4d]'
                    }`}
                  >
                    {featuredAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Added</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </button>

                  <Link
                    href={`/products/${featuredDrop.slug}`}
                    aria-label={`Inspect ${featuredDrop.name}`}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </article>

          {/* Right 7 Columns: 2x2 Crisp New-Release Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {gridDrops.map((product, index) => {
              const brandName =
                typeof product.brand === 'object' ? product.brand.name : product.brand;
              const imgUrl = product.images?.[0]?.url || '/placeholder.png';
              const price = product.salePrice || product.regularPrice;
              const hasDiscount = Boolean(
                product.salePrice && product.salePrice < product.regularPrice
              );
              const discountPct = hasDiscount
                ? Math.round(((product.regularPrice - product.salePrice!) / product.regularPrice) * 100)
                : 0;
              const isFav = isInWishlist(product._id);
              const isAdded = Boolean(addedIds[product._id]);
              const dropNum = String(index + 2).padStart(2, '0');

              return (
                <article
                  key={product._id}
                  className="group relative rounded-[22px] bg-white border border-slate-200/90 hover:border-[#081f4d]/25 shadow-[0_6px_24px_-12px_rgba(8,31,77,0.10)] hover:shadow-[0_20px_44px_-14px_rgba(8,31,77,0.20)] transition-all duration-300 overflow-hidden flex flex-col justify-between"
                >
                  {/* 16:10 Clean Studio Media Stage */}
                  <div className="relative aspect-[16/10] xl:aspect-[16/9] w-full bg-gradient-to-b from-slate-50 to-slate-100/80 overflow-hidden">
                    <Link
                      href={`/products/${product.slug}`}
                      aria-label={`View ${product.name}`}
                      className="block relative w-full h-full focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#081f4d]"
                    >
                      <Image
                        src={imgUrl}
                        alt={product.name}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 28vw"
                        className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.07] select-none"
                      />
                    </Link>

                    {/* Top-Left New Drop Pill */}
                    <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 pointer-events-none">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#081f4d]/90 backdrop-blur-md text-white text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                        <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#7be000]" />
                        New &middot; {dropNum}
                      </span>
                      {hasDiscount && discountPct > 0 && (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold tabular-nums shadow-sm">
                          -{discountPct}%
                        </span>
                      )}
                    </div>

                    {/* Top-Right Wishlist Button */}
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product._id)}
                      aria-pressed={isFav}
                      aria-label={
                        isFav
                          ? `Remove ${product.name} from wishlist`
                          : `Save ${product.name} to wishlist`
                      }
                      className={`absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-slate-200/80 flex items-center justify-center shadow-sm transition active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
                        isFav ? 'text-rose-500' : 'text-slate-400 hover:text-slate-800'
                      }`}
                    >
                      <Heart
                        aria-hidden="true"
                        className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`}
                      />
                    </button>
                  </div>

                  {/* Card Details */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-brand-600 truncate">
                          {brandName}
                        </span>
                        <div className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-700 tabular-nums shrink-0">
                          <Star
                            className="w-3 h-3 fill-amber-400 text-amber-400"
                            aria-hidden="true"
                          />
                          <span>{(product.rating || 4.8).toFixed(1)}</span>
                        </div>
                      </div>

                      <h3 className="text-[14px] font-bold text-slate-950 leading-snug line-clamp-2 min-h-[2.45rem]">
                        <Link
                          href={`/products/${product.slug}`}
                          className="hover:text-[#081f4d] group-hover:text-[#081f4d] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] rounded"
                        >
                          {product.name}
                        </Link>
                      </h3>
                    </div>

                    {/* Price + Quick Add Footer */}
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-base font-black text-slate-950 tabular-nums tracking-tight">
                            {formatCurrency(price)}
                          </span>
                          {hasDiscount && (
                            <span className="text-[11px] text-slate-400 line-through tabular-nums">
                              {formatCurrency(product.regularPrice)}
                            </span>
                          )}
                        </div>
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 mt-0.5">
                          <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          In Stock
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleQuickAdd(product)}
                        aria-label={
                          isAdded ? `${product.name} added to cart` : `Add ${product.name} to cart`
                        }
                        className={`h-9 px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-all duration-150 shadow-sm shrink-0 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
                          isAdded
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#081f4d] hover:bg-[#0d2a66] text-white'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3.5 h-3.5 text-[#8be31a]" aria-hidden="true" />
                            <span>Add</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Minimalist Launch Guarantee Footer Bar */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-center sm:justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-medium">
            <span className="inline-flex items-center gap-1.5">
              <PackageCheck className="w-4 h-4 text-[#6ec800]" aria-hidden="true" />
              Factory-Sealed Launch Units
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-[#6ec800]" aria-hidden="true" />
              Same-Day Insured Express
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#6ec800]" aria-hidden="true" />
              2-Year Official Coverage
            </span>
          </div>

          <Link
            href="/products?sort=newest"
            className="text-xs font-extrabold text-[#081f4d] hover:text-brand-600 inline-flex items-center gap-1 transition-colors"
          >
            <span>See Full Release Archive</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
