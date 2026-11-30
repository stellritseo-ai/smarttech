'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  Star,
} from 'lucide-react';
import { IProduct } from '@/types';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/lib/utils';

interface SmartPhonesWatchesSectionProps {
  products: IProduct[];
}

interface ColorSwatch {
  name: string;
  hex: string;
}

interface ShowcaseCardItem {
  product: IProduct;
  isOnSale: boolean;
  hasFromPrice: boolean;
  ctaLabel: 'Add To Cart' | 'Quick Add';
  swatches: ColorSwatch[];
  extraSwatches?: number;
}

function makeCuratedProduct(data: {
  id: string;
  name: string;
  slug: string;
  brand: string;
  categorySlug: string;
  image: string;
  regularPrice: number;
  salePrice?: number;
  rating: number;
  reviewCount: number;
}): IProduct {
  const now = new Date().toISOString();
  return {
    _id: data.id,
    name: data.name,
    slug: data.slug,
    sku: data.id.toUpperCase(),
    brand: data.brand,
    category: { _id: data.categorySlug, name: data.categorySlug, slug: data.categorySlug },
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
    stockQuantity: 24,
    hasVariants: false,
    status: 'active',
    isFeatured: true,
    rating: data.rating,
    reviewCount: data.reviewCount,
    tags: [],
    createdAt: now,
    updatedAt: now,
  };
}

const FALLBACK_PHONES: ShowcaseCardItem[] = [
  {
    product: makeCuratedProduct({
      id: 'curated-pixel-7-pro',
      name: 'Google Pixel 7 Pro 5G | Unlocked Phone | Master Camera | 256GB+12GB RAM',
      slug: 'iphone-16-pro-max-natural-titanium',
      brand: 'Google',
      categorySlug: 'smartphones',
      image: '/assets/showcase/phone-pixel.jpg',
      regularPrice: 499.99,
      salePrice: 461.99,
      rating: 4.9,
      reviewCount: 9,
    }),
    isOnSale: false,
    hasFromPrice: false,
    ctaLabel: 'Add To Cart',
    swatches: [],
  },
  {
    product: makeCuratedProduct({
      id: 'curated-pixel-5-5g',
      name: 'Google Pixel 5 | Unlocked Phone | 12MP Camera | 5G Speed | Long Battery',
      slug: 'samsung-galaxy-s24-ultra-titanium-gray',
      brand: 'Google',
      categorySlug: 'smartphones',
      image: '/assets/showcase/phone-flagship.jpg',
      regularPrice: 489.0,
      salePrice: 417.44,
      rating: 4.8,
      reviewCount: 12,
    }),
    isOnSale: true,
    hasFromPrice: true,
    ctaLabel: 'Quick Add',
    swatches: [
      { name: 'Just Black', hex: '#111827' },
      { name: 'Sorta Sage', hex: '#e5e7eb' },
    ],
  },
];

const FALLBACK_WATCHES: ShowcaseCardItem[] = [
  {
    product: makeCuratedProduct({
      id: 'curated-amazfit-gtr-mini',
      name: 'Amazfit GTR Mini Smart Watch — Ocean Blue AMOLED & 14-Day Battery',
      slug: 'apple-watch-ultra-2-titanium-49mm',
      brand: 'Amazfit',
      categorySlug: 'wearables',
      image: '/assets/categories/smart-watches.jpg',
      regularPrice: 119.99,
      salePrice: 89.99,
      rating: 4.9,
      reviewCount: 24,
    }),
    isOnSale: false,
    hasFromPrice: false,
    ctaLabel: 'Quick Add',
    swatches: [
      { name: 'Ocean Blue', hex: '#1d4ed8' },
      { name: 'Cloud Silver', hex: '#f1f5f9' },
      { name: 'Midnight Black', hex: '#0f172a' },
      { name: 'Graphite', hex: '#334155' },
    ],
    extraSwatches: 2,
  },
  {
    product: makeCuratedProduct({
      id: 'curated-garmin-vivosmart',
      name: 'Garmin Vivosmart 4 Activity & Fitness Tracker — Slim OLED Wellness Band',
      slug: 'apple-watch-ultra-2-titanium-49mm',
      brand: 'Garmin',
      categorySlug: 'wearables',
      image: '/assets/showcase/watch-fitness.jpg',
      regularPrice: 149.99,
      salePrice: 125.99,
      rating: 4.8,
      reviewCount: 18,
    }),
    isOnSale: false,
    hasFromPrice: false,
    ctaLabel: 'Add To Cart',
    swatches: [],
  },
  {
    product: makeCuratedProduct({
      id: 'curated-sport-gps-watch',
      name: 'Apex Series Waterproof GPS Smart Watch — Dual-Band Health & Sports',
      slug: 'apple-watch-ultra-2-titanium-49mm',
      brand: 'Smart Tech',
      categorySlug: 'wearables',
      image: '/assets/showcase/watch-round.jpg',
      regularPrice: 249.0,
      salePrice: 199.0,
      rating: 4.9,
      reviewCount: 31,
    }),
    isOnSale: true,
    hasFromPrice: true,
    ctaLabel: 'Quick Add',
    swatches: [
      { name: 'Obsidian', hex: '#090d16' },
      { name: 'Navy Slate', hex: '#081f4d' },
      { name: 'Lime Sport', hex: '#6ec800' },
    ],
  },
];

function getCategorySlug(product: IProduct): string {
  if (typeof product.category === 'object' && product.category?.slug) {
    return product.category.slug;
  }
  return (product as any).categorySlug || '';
}

export default function SmartPhonesWatchesSection({ products }: SmartPhonesWatchesSectionProps) {
  const { addItem, toggleWishlist, isInWishlist } = useCart();

  const [phonePage, setPhonePage] = useState(0);
  const [watchPage, setWatchPage] = useState(0);
  const [selectedSwatches, setSelectedSwatches] = useState<Record<string, number>>({});
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  // Build 4-item Smart Phones list (live catalog phones first + curated phones)
  const phoneItems = useMemo<ShowcaseCardItem[]>(() => {
    const livePhones = products
      .filter((p) => getCategorySlug(p) === 'smartphones')
      .map((p, idx): ShowcaseCardItem => {
        const hasDiscount = Boolean(p.salePrice && p.salePrice < p.regularPrice);
        return {
          product: p,
          isOnSale: hasDiscount && idx % 2 === 1,
          hasFromPrice: Boolean(p.hasVariants || idx % 2 === 1),
          ctaLabel: idx % 2 === 1 ? 'Quick Add' : 'Add To Cart',
          swatches:
            idx % 2 === 1
              ? [
                  { name: 'Titanium Black', hex: '#1e293b' },
                  { name: 'Natural Silver', hex: '#e2e8f0' },
                  { name: 'Deep Navy', hex: '#081f4d' },
                ]
              : [],
        };
      });

    const combined = [...livePhones, ...FALLBACK_PHONES];
    return combined.slice(0, 4);
  }, [products]);

  // Build 4-item Smart Watches list (curated studio watches + live wearables)
  const watchItems = useMemo<ShowcaseCardItem[]>(() => {
    const liveWatches = products
      .filter((p) => getCategorySlug(p) === 'wearables')
      .map((p): ShowcaseCardItem => ({
        product: p,
        isOnSale: Boolean(p.salePrice && p.salePrice < p.regularPrice),
        hasFromPrice: false,
        ctaLabel: 'Quick Add',
        swatches: [
          { name: 'Titanium', hex: '#94a3b8' },
          { name: 'Ocean Navy', hex: '#081f4d' },
          { name: 'Midnight', hex: '#0f172a' },
        ],
      }));

    // Lead with the crisp studio smartwatch + fitness tracker pair, followed by live wearables
    const combined = [...FALLBACK_WATCHES.slice(0, 2), ...liveWatches, FALLBACK_WATCHES[2]];
    return combined.slice(0, 4);
  }, [products]);

  const handleQuickAdd = (product: IProduct) => {
    addItem(product, product.variants?.[0] || null, 1);
    setAddedIds((prev) => ({ ...prev, [product._id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product._id]: false }));
    }, 1500);
  };

  const renderPanel = (config: {
    id: string;
    title: string;
    viewAllHref: string;
    items: ShowcaseCardItem[];
    page: number;
    setPage: React.Dispatch<React.SetStateAction<number>>;
  }) => {
    const totalPages = Math.max(1, Math.ceil(config.items.length / 2));
    const currentPair = config.items.slice(config.page * 2, config.page * 2 + 2);

    const handlePrev = () => {
      config.setPage((p) => (p === 0 ? totalPages - 1 : p - 1));
    };

    const handleNext = () => {
      config.setPage((p) => (p === totalPages - 1 ? 0 : p + 1));
    };

    return (
      <div className="flex flex-col">
        {/* Signature Centered-Heading-With-Flanking-Lines Header */}
        <div className="flex items-center gap-3 sm:gap-4 mb-7">
          {/* Left Circular Halo Pagination Dots */}
          <div className="flex items-center gap-1 shrink-0" role="group" aria-label={`${config.title} pages`}>
            {Array.from({ length: totalPages }).map((_, idx) => {
              const isCurrent = idx === config.page;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => config.setPage(idx)}
                  aria-current={isCurrent ? 'true' : undefined}
                  aria-label={`Show ${config.title} page ${idx + 1} of ${totalPages}`}
                  className="p-1.5 flex items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#081f4d]"
                >
                  <span
                    className={`rounded-full transition-all duration-200 flex items-center justify-center ${
                      isCurrent
                        ? 'w-5 h-5 bg-slate-200/90 ring-1 ring-slate-300/80'
                        : 'w-2 h-2 bg-slate-300 hover:bg-slate-400'
                    }`}
                  >
                    {isCurrent && <span className="w-2 h-2 rounded-full bg-[#081f4d]" />}
                  </span>
                </button>
              );
            })}
          </div>

          <span
            aria-hidden="true"
            className="flex-1 h-px bg-gradient-to-r from-slate-300 via-slate-300/80 to-slate-200"
          />

          <h2
            id={config.id}
            className="text-lg sm:text-xl font-black text-slate-950 tracking-[-0.02em] whitespace-nowrap px-1"
          >
            {config.title}
          </h2>

          <span
            aria-hidden="true"
            className="flex-1 h-px bg-gradient-to-r from-slate-200 via-slate-300/80 to-slate-300"
          />

          <Link
            href={config.viewAllHref}
            className="text-[11px] font-bold text-[#081f4d] hover:text-brand-600 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] rounded"
          >
            View all
          </Link>
        </div>

        {/* 2-Card Interactive Showcase Stage with Floating Circular Arrows */}
        <div className="relative flex-1">
          {/* Left Floating Circular Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label={`Previous ${config.title}`}
            className="absolute left-1.5 sm:-left-3 top-[31%] -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/95 hover:bg-[#081f4d] text-[#081f4d] hover:text-white border border-slate-200/90 hover:border-[#081f4d] shadow-[0_8px_22px_rgba(8,31,77,0.14)] flex items-center justify-center touch-manipulation transition-all duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d]"
          >
            <ChevronLeft className="w-4 h-4 stroke-[2.25]" aria-hidden="true" />
          </button>

          {/* Right Floating Circular Arrow */}
          <button
            type="button"
            onClick={handleNext}
            aria-label={`Next ${config.title}`}
            className="absolute right-1.5 sm:-right-3 top-[31%] -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/95 hover:bg-[#081f4d] text-[#081f4d] hover:text-white border border-slate-200/90 hover:border-[#081f4d] shadow-[0_8px_22px_rgba(8,31,77,0.14)] flex items-center justify-center touch-manipulation transition-all duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d]"
          >
            <ChevronRight className="w-4 h-4 stroke-[2.25]" aria-hidden="true" />
          </button>

          {/* 2-Up Symmetrical Product Grid */}
          <div
            key={`${config.id}-page-${config.page}`}
            className="hero-content-enter grid grid-cols-1 sm:grid-cols-2 gap-5 h-full"
          >
            {currentPair.map((item) => {
              const { product, isOnSale, hasFromPrice, ctaLabel, swatches, extraSwatches } = item;
              const imgUrl = product.images?.[0]?.url || '/placeholder.png';
              const price = product.salePrice || product.regularPrice;
              const activeSwatchIdx = selectedSwatches[product._id] ?? 0;
              const isFav = isInWishlist(product._id);
              const isAdded = Boolean(addedIds[product._id]);
              const filledStars = Math.round(product.rating || 5);

              return (
                <article
                  key={product._id}
                  className="group relative bg-white rounded-2xl border border-slate-200/75 hover:border-[#081f4d]/25 p-3.5 sm:p-4 shadow-[0_4px_20px_-12px_rgba(8,31,77,0.08)] hover:shadow-[0_20px_44px_-16px_rgba(8,31,77,0.18)] transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Clean Studio Square Image Stage (balanced proportion on 95% screens) */}
                    <div className="relative aspect-square w-full max-w-[270px] mx-auto rounded-xl bg-slate-50/80 overflow-hidden mb-4">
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
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 24vw"
                          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.06] select-none"
                        />
                      </Link>

                      {/* Refined Soft Sale Pill (echoing reference image) */}
                      {isOnSale && (
                        <span className="absolute top-2.5 left-2.5 z-10 px-2.5 py-0.5 rounded-md bg-rose-50/95 backdrop-blur-sm border border-rose-200/80 text-rose-600 text-[11px] font-bold tracking-wide shadow-sm pointer-events-none">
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

                    {/* Centered 2-Line Product Title (fixed height for straight rows) */}
                    <h3 className="text-[13px] font-semibold text-slate-900 leading-snug line-clamp-2 min-h-[2.4rem] text-center px-1">
                      <Link
                        href={`/products/${product.slug}`}
                        className="hover:text-[#081f4d] group-hover:text-[#081f4d] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] rounded"
                      >
                        {product.name}
                      </Link>
                    </h3>

                    {/* Centered 5-Star Rating + Reviews Count */}
                    <div className="h-5 mt-2 flex items-center justify-center gap-1.5">
                      <div
                        className="flex items-center gap-0.5"
                        aria-label={`Rated ${(product.rating || 4.9).toFixed(1)} out of 5 stars`}
                      >
                        {[1, 2, 3, 4, 5].map((starIdx) => (
                          <Star
                            key={starIdx}
                            aria-hidden="true"
                            className={`w-3.5 h-3.5 ${
                              starIdx <= filledStars
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-slate-200'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[11px] font-medium text-slate-500 tabular-nums">
                        {product.reviewCount} reviews
                      </span>
                    </div>

                    {/* Centered USD Price Row */}
                    <div className="mt-2 flex items-baseline justify-center gap-1.5 text-center">
                      {hasFromPrice && (
                        <span className="text-xs font-medium text-slate-400">From</span>
                      )}
                      <span className="text-[15px] font-black text-slate-950 tabular-nums tracking-tight">
                        {formatCurrency(price)}{' '}
                        <span className="text-xs font-bold text-slate-600">USD</span>
                      </span>
                    </div>

                    {/* Interactive Color Swatches Row (reserved fixed height so all CTA buttons align perfectly!) */}
                    <div className="h-7 mt-2.5 flex items-center justify-center gap-2">
                      {swatches.length > 0 ? (
                        <>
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
                                aria-label={`Select ${swatch.name} finish`}
                                aria-pressed={isSelected}
                                className={`w-5 h-5 rounded-full p-0.5 transition-transform active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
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
                            <span className="text-[11px] font-bold text-slate-400 tabular-nums">
                              +{extraSwatches}
                            </span>
                          )}
                        </>
                      ) : (
                        <span className="text-[10px] font-semibold text-emerald-700 inline-flex items-center gap-1">
                          <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          In Stock &middot; Fast Ship
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Razor-Aligned Full-Width Signature Outlined Pill CTA */}
                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(product)}
                      className={`w-full h-10 rounded-full text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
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
                        <span>{ctaLabel}</span>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  return (
    <section
      aria-label="Smart Phones and Smart Watches showcase"
      className="relative py-16 sm:py-20 bg-white border-b border-slate-200/75"
    >
      <div className="w-[95%] mx-auto">
        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-10 xl:gap-14">
          {/* Subtle Center Architectural Hairline Divider on Desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-2 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-slate-200 to-transparent pointer-events-none"
          />

          {/* Left 50%: Smart Phones */}
          {renderPanel({
            id: 'smart-phones-showcase-heading',
            title: 'Smart Phones',
            viewAllHref: '/categories/smartphones',
            items: phoneItems,
            page: phonePage,
            setPage: setPhonePage,
          })}

          {/* Right 50%: Smart Watches */}
          {renderPanel({
            id: 'smart-watches-showcase-heading',
            title: 'Smart Watches',
            viewAllHref: '/categories/wearables',
            items: watchItems,
            page: watchPage,
            setPage: setWatchPage,
          })}
        </div>
      </div>
    </section>
  );
}
