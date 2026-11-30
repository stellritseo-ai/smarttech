'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Heart,
  Star,
} from 'lucide-react';
import { IProduct } from '@/types';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/lib/utils';
import hobbyBannerImg from '@/app/assets/hobby-toys-banner.jpg';

interface SwatchOption {
  name: string;
  hex: string;
}

interface HobbyCardItem {
  product: IProduct;
  isOnSale: boolean;
  hasFromPrice: boolean;
  showReviews: boolean;
  swatches: SwatchOption[];
  extraSwatches?: number;
}

function createHobbyItem(data: {
  id: string;
  name: string;
  slug: string;
  brand: string;
  image: string;
  regularPrice: number;
  salePrice: number;
  rating: number;
  reviewCount: number;
  showReviews: boolean;
  swatches: SwatchOption[];
  extraSwatches?: number;
}): HobbyCardItem {
  const now = new Date().toISOString();
  return {
    isOnSale: true,
    hasFromPrice: true,
    showReviews: data.showReviews,
    swatches: data.swatches,
    extraSwatches: data.extraSwatches,
    product: {
      _id: data.id,
      name: data.name,
      slug: data.slug,
      sku: data.id.toUpperCase(),
      brand: data.brand,
      category: { _id: 'hobby-toys', name: 'Hobby & Toys', slug: 'hobby-toys' },
      shortDescription: data.name,
      fullDescription: data.name,
      images: [
        {
          publicId: data.id,
          url: data.image,
          secureUrl: data.image,
          altText: data.name,
        },
      ],
      specifications: [],
      regularPrice: data.regularPrice,
      salePrice: data.salePrice,
      currency: 'USD',
      stockQuantity: 15,
      hasVariants: data.swatches.length > 0,
      status: 'active',
      isFeatured: true,
      rating: data.rating,
      reviewCount: data.reviewCount,
      tags: [],
      createdAt: now,
      updatedAt: now,
    },
  };
}

const HOBBY_TOYS_ITEMS: HobbyCardItem[] = [
  createHobbyItem({
    id: 'dji-mini-3-fly-more-combo',
    name: 'DJI Mini 3 Fly More Combo Kit — Professional 4K HD Video Camera',
    slug: 'canon-eos-r6-mark-ii-mirrorless-camera',
    brand: 'DJI',
    image: '/assets/hobby-toys/dji-mini-3-combo.jpg',
    regularPrice: 2096.5,
    salePrice: 1497.5,
    rating: 5.0,
    reviewCount: 2,
    showReviews: true,
    swatches: [
      { name: 'Standard RC-N1', hex: '#f8fafc' },
      { name: 'DJI RC Screen', hex: '#e2e8f0' },
      { name: 'Fly More Kit', hex: '#cbd5e1' },
      { name: 'Fly More Plus', hex: '#94a3b8' },
    ],
    extraSwatches: 2,
  }),
  createHobbyItem({
    id: 'dji-fpv-combo-camera-drone',
    name: 'DJI FPV Combo Camera Drone With Super-Wide 150° FOV & HD Transmission',
    slug: 'canon-eos-r6-mark-ii-mirrorless-camera',
    brand: 'DJI',
    image: '/assets/hobby-toys/dji-fpv-combo.jpg',
    regularPrice: 3496.5,
    salePrice: 2497.5,
    rating: 4.9,
    reviewCount: 11,
    showReviews: false,
    swatches: [{ name: 'Obsidian FPV Combo', hex: '#f1f5f9' }],
  }),
  createHobbyItem({
    id: 'dji-mini-3-pro-4k-60fps',
    name: 'DJI Mini 3 Pro Drone — 4K/60fps Video, 34-Min Max Flight Time',
    slug: 'canon-eos-r6-mark-ii-mirrorless-camera',
    brand: 'DJI',
    image: '/assets/hobby-toys/dji-mini-3-pro.jpg',
    regularPrice: 2901.5,
    salePrice: 2072.5,
    rating: 5.0,
    reviewCount: 5,
    showReviews: true,
    swatches: [
      { name: 'Mini 3 Pro RC-N1', hex: '#f8fafc' },
      { name: 'Mini 3 Pro DJI RC', hex: '#e2e8f0' },
      { name: 'Pro Fly More', hex: '#cbd5e1' },
      { name: 'Pro Cine Pack', hex: '#64748b' },
    ],
    extraSwatches: 4,
  }),
  createHobbyItem({
    id: 'dji-mavic-mini-2-4k-gps',
    name: 'DJI Mavic Mini 2 — 4K Camera Drone With GPS And 10km HD Range',
    slug: 'canon-eos-r6-mark-ii-mirrorless-camera',
    brand: 'DJI',
    image: '/assets/hobby-toys/dji-mavic-mini-2.jpg',
    regularPrice: 1697.5,
    salePrice: 1212.5,
    rating: 5.0,
    reviewCount: 104,
    showReviews: true,
    swatches: [
      { name: 'Standard + 128GB', hex: '#f8fafc' },
      { name: 'Combo + 256GB', hex: '#e2e8f0' },
      { name: 'Pro Travel Bundle', hex: '#cbd5e1' },
    ],
  }),
  createHobbyItem({
    id: 'dji-avata-2-cinewhoop-fpv',
    name: 'DJI Avata 2 CineWhoop FPV Combo — Motion 3 Controller & Goggles',
    slug: 'canon-eos-r6-mark-ii-mirrorless-camera',
    brand: 'DJI',
    image: '/assets/hobby-toys/dji-avata-fpv.jpg',
    regularPrice: 1199.0,
    salePrice: 989.0,
    rating: 4.9,
    reviewCount: 37,
    showReviews: true,
    swatches: [
      { name: 'Single Battery', hex: '#334155' },
      { name: '3-Battery Fly More', hex: '#0f172a' },
    ],
  }),
  createHobbyItem({
    id: 'smart-rc-collector-model',
    name: 'Precision RC Collector Touring Car — Proportional 2.4GHz Hobby Kit',
    slug: 'canon-eos-r6-mark-ii-mirrorless-camera',
    brand: 'HobbyPro',
    image: '/assets/hobby-toys/rc-hobby-crawler.jpg',
    regularPrice: 349.0,
    salePrice: 269.0,
    rating: 4.8,
    reviewCount: 19,
    showReviews: true,
    swatches: [
      { name: 'Ivory Classic', hex: '#f8fafc' },
      { name: 'Racing Yellow', hex: '#facc15' },
      { name: 'Midnight Navy', hex: '#081f4d' },
    ],
  }),
];

export default function HobbyToysSection() {
  const { addItem, toggleWishlist, isInWishlist } = useCart();

  const [offset, setOffset] = useState(0);
  const [selectedSwatches, setSelectedSwatches] = useState<Record<string, number>>({});
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const visibleFour = Array.from(
    { length: 4 },
    (_, i) => HOBBY_TOYS_ITEMS[(offset + i) % HOBBY_TOYS_ITEMS.length]
  );

  const handlePrev = () => {
    setOffset((prev) => (prev === 0 ? HOBBY_TOYS_ITEMS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setOffset((prev) => (prev + 1) % HOBBY_TOYS_ITEMS.length);
  };

  const handleQuickAdd = (product: IProduct) => {
    addItem(product, product.variants?.[0] || null, 1);
    setAddedIds((prev) => ({ ...prev, [product._id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product._id]: false }));
    }, 1500);
  };

  return (
    <section
      aria-labelledby="hobby-toys-heading"
      className="relative py-16 sm:py-20 bg-[#f4f6f9] border-b border-slate-200/80 overflow-hidden"
    >
      <div className="w-[95%] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Left Tall Portrait Hobby & FPV Lifestyle Banner */}
          <div className="lg:col-span-3 2xl:col-span-2 group relative rounded-[24px] overflow-hidden bg-[#061128] border border-black/[0.08] shadow-[0_22px_50px_-18px_rgba(8,31,77,0.28)] min-h-[280px] sm:min-h-[320px] lg:min-h-full flex flex-col justify-between">
            <Image
              src={hobbyBannerImg}
              alt="Compact white 4K aerial camera drone hovering in close-up focus"
              fill
              loading="lazy"
              placeholder="blur"
              sizes="(max-width: 1024px) 100vw, 26vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05] select-none"
            />

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#061128]/30 via-transparent to-[#061128]/85 pointer-events-none"
            />

            <div className="relative z-10 p-4 sm:p-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#061128]/90 backdrop-blur-md text-white text-[10px] font-extrabold uppercase tracking-[0.14em] border border-white/15 shadow-md">
                <Compass className="w-3.5 h-3.5 text-[#8be31a]" aria-hidden="true" />
                Hobby &amp; Toys
              </span>
            </div>

            <div className="relative z-10 p-4 sm:p-5 pt-0">
              <div className="rounded-2xl bg-[#061128]/85 backdrop-blur-xl border border-white/15 p-4 text-white space-y-2.5 shadow-xl">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#98eb34]">
                    Aerial &amp; RC Innovation
                  </p>
                  <p className="text-sm font-extrabold leading-snug mt-0.5">
                    Fly, Capture &amp; Explore Beyond.
                  </p>
                  <p className="text-[11px] text-slate-300/90 mt-1 leading-relaxed">
                    4K FPV flight combos, smart RC kits &amp; official warranty.
                  </p>
                </div>

                <Link
                  href="/products?search=Hobby+Toys"
                  className="group/cta inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#98eb34] hover:text-white transition-colors"
                >
                  <span>Shop Hobby &amp; Toys</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="w-3.5 h-3.5 transition-transform duration-150 group-hover/cta:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Main 4-Card Hobby & Toys Showcase */}
          <div className="lg:col-span-9 2xl:col-span-10 flex flex-col justify-between min-w-0">
            {/* Editorial Header Strip */}
            <div className="space-y-3 mb-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2
                  id="hobby-toys-heading"
                  className="text-xl sm:text-2xl font-black text-slate-950 tracking-[-0.025em] leading-snug"
                >
                  Hobby &amp; <span className="text-[#081f4d]">Toys</span>
                </h2>

                <Link
                  href="/products?search=Hobby+Toys"
                  className="group inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-slate-900 hover:text-brand-600 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#081f4d] rounded"
                >
                  <span className="underline decoration-slate-400 underline-offset-4 group-hover:decoration-brand-600">
                    View All
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>

              {/* Signature Short Underline Bar matching Reference Image */}
              <div className="relative h-[2px] w-full bg-slate-200/80 rounded-full overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-28 sm:w-36 rounded-full bg-gradient-to-r from-[#081f4d] via-[#081f4d] to-[#6ec800]"
                />
              </div>
            </div>

            {/* 4-Card Interactive Stage with Floating Circular Arrows */}
            <div className="relative flex-1">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous Hobby & Toys products"
                className="absolute left-1.5 sm:-left-3 top-[31%] -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/95 hover:bg-[#081f4d] text-[#081f4d] hover:text-white border border-slate-200/90 hover:border-[#081f4d] shadow-[0_8px_22px_rgba(8,31,77,0.16)] flex items-center justify-center touch-manipulation transition-all duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d]"
              >
                <ChevronLeft className="w-4 h-4 stroke-[2.25]" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next Hobby & Toys products"
                className="absolute right-1.5 sm:-right-3 top-[31%] -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/95 hover:bg-[#081f4d] text-[#081f4d] hover:text-white border border-slate-200/90 hover:border-[#081f4d] shadow-[0_8px_22px_rgba(8,31,77,0.16)] flex items-center justify-center touch-manipulation transition-all duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d]"
              >
                <ChevronRight className="w-4 h-4 stroke-[2.25]" aria-hidden="true" />
              </button>

              <div
                key={`hobby-offset-${offset}`}
                className="hero-content-enter grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 xl:gap-5 h-full"
              >
                {visibleFour.map((item) => {
                  const { product, isOnSale, hasFromPrice, showReviews, swatches, extraSwatches } =
                    item;
                  const imgUrl = product.images?.[0]?.url || '/placeholder.png';
                  const price = product.salePrice || product.regularPrice;
                  const activeSwatchIdx = selectedSwatches[product._id] ?? 0;
                  const isFav = isInWishlist(product._id);
                  const isAdded = Boolean(addedIds[product._id]);
                  const filledStars = Math.round(product.rating || 5);

                  return (
                    <article
                      key={product._id}
                      className="group relative bg-white rounded-2xl border border-slate-200/85 hover:border-[#081f4d]/25 shadow-[0_6px_22px_-12px_rgba(8,31,77,0.10)] hover:shadow-[0_22px_44px_-14px_rgba(8,31,77,0.20)] hover:-translate-y-1 transition-all duration-300 p-4 flex flex-col justify-between"
                    >
                      <div>
                        {/* Clean Square Studio Product Frame */}
                        <div className="relative aspect-square w-full rounded-xl bg-slate-50/90 overflow-hidden mb-3.5">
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
                              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 22vw"
                              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.06] select-none"
                            />
                          </Link>

                          {/* Soft Blush Sale Badge */}
                          {isOnSale && (
                            <span className="absolute top-2.5 left-2.5 z-10 px-2.5 py-0.5 rounded-md bg-rose-50/95 backdrop-blur-sm border border-rose-200/80 text-rose-600 text-[10px] font-bold tracking-wide shadow-sm pointer-events-none">
                              Sale
                            </span>
                          )}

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
                            className={`absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-slate-200/80 flex items-center justify-center shadow-sm transition active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
                              isFav ? 'text-rose-500' : 'text-slate-400 hover:text-slate-800'
                            }`}
                          >
                            <Heart
                              aria-hidden="true"
                              className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`}
                            />
                          </button>
                        </div>

                        {/* Centered 2-Line Product Title */}
                        <h3 className="text-[12.5px] font-bold text-slate-900 leading-snug line-clamp-2 min-h-[2.35rem] text-center px-0.5">
                          <Link
                            href={`/products/${product.slug}`}
                            className="hover:text-[#081f4d] group-hover:text-[#081f4d] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] rounded"
                          >
                            {product.name}
                          </Link>
                        </h3>

                        {/* Fixed-Height 5-Star Review Row */}
                        <div className="h-5 mt-1.5 flex items-center justify-center gap-1">
                          {showReviews ? (
                            <>
                              <div
                                className="flex items-center gap-0.5"
                                aria-label={`Rated ${(product.rating || 5).toFixed(1)} out of 5 stars`}
                              >
                                {[1, 2, 3, 4, 5].map((starIdx) => (
                                  <Star
                                    key={starIdx}
                                    aria-hidden="true"
                                    className={`w-3 h-3 ${
                                      starIdx <= filledStars
                                        ? 'fill-amber-400 text-amber-400'
                                        : 'text-slate-200'
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="text-[10.5px] font-medium text-slate-500 tabular-nums">
                                {product.reviewCount} reviews
                              </span>
                            </>
                          ) : (
                            <span className="text-[10px] font-semibold text-emerald-700 inline-flex items-center gap-1">
                              <span
                                aria-hidden="true"
                                className="w-1.5 h-1.5 rounded-full bg-emerald-500"
                              />
                              In Stock &middot; Fast Ship
                            </span>
                          )}
                        </div>

                        {/* Fixed-Height Compare-At + From Sale USD Price */}
                        <div className="min-h-[2.6rem] mt-1.5 flex flex-col items-center justify-center text-center">
                          <span className="text-[11px] font-semibold text-slate-400 line-through tabular-nums leading-none mb-0.5">
                            {formatCurrency(product.regularPrice)} USD
                          </span>
                          <div className="flex items-baseline justify-center gap-1">
                            {hasFromPrice && (
                              <span className="text-[11px] font-medium text-slate-400">From</span>
                            )}
                            <span className="text-[14px] font-black text-rose-600 tabular-nums tracking-tight">
                              {formatCurrency(price)}{' '}
                              <span className="text-[11px] font-bold">USD</span>
                            </span>
                          </div>
                        </div>

                        {/* Fixed-Height Interactive Variant Swatches Row */}
                        <div className="h-6 mt-2 flex items-center justify-center gap-1.5">
                          {swatches.map((swatch, sIdx) => {
                            const isSelected = activeSwatchIdx === sIdx;
                            return (
                              <button
                                key={swatch.name}
                                type="button"
                                onClick={() =>
                                  setSelectedSwatches((prev) => ({
                                    ...prev,
                                    [product._id]: sIdx,
                                  }))
                                }
                                title={swatch.name}
                                aria-label={`Select ${swatch.name} option`}
                                aria-pressed={isSelected}
                                className={`w-4 h-4 rounded-full p-[1.5px] transition-transform active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
                                  isSelected
                                    ? 'ring-[1.5px] ring-[#081f4d] ring-offset-1'
                                    : 'ring-1 ring-slate-200 hover:ring-slate-400'
                                }`}
                              >
                                <span
                                  className="block w-full h-full rounded-full border border-black/10"
                                  style={{ backgroundColor: swatch.hex }}
                                />
                              </button>
                            );
                          })}
                          {extraSwatches && extraSwatches > 0 && (
                            <span className="text-[10.5px] font-bold text-slate-400 tabular-nums">
                              +{extraSwatches}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Razor-Aligned Full-Width Signature Outlined Quick Add Pill */}
                      <div className="mt-4">
                        <button
                          type="button"
                          onClick={() => handleQuickAdd(product)}
                          className={`w-full h-9 rounded-full text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
                            isAdded
                              ? 'bg-emerald-600 border-[1.5px] border-emerald-600 text-white shadow-sm'
                              : 'bg-white hover:bg-[#081f4d] border-[1.5px] border-[#081f4d] text-[#081f4d] hover:text-white'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Added To Cart</span>
                            </>
                          ) : (
                            <span>Quick Add</span>
                          )}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
