'use client';

import React, { useMemo, useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Gamepad2,
  Heart,
  Pause,
  Play,
  Star,
} from 'lucide-react';
import { IProduct } from '@/types';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/lib/utils';
import gamingBannerImg from '@/app/assets/gaming-computer-banner.jpg';

interface GamingComputerSectionProps {
  products: IProduct[];
}

const AUTO_SCROLL_SPEED_PX_PER_SEC = 42;

function makeGamingProduct(data: {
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
  badge?: string;
}): { product: IProduct; badge?: string } {
  const now = new Date().toISOString();
  return {
    badge: data.badge,
    product: {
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
      stockQuantity: 18,
      hasVariants: false,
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

const CURATED_GAMING_ITEMS = [
  makeGamingProduct({
    id: 'curated-bionik-pro-kit',
    name: 'Bionik Pro Kit For PlayStation 5 — Headset & Dual Charging Bundle',
    slug: 'sony-playstation-5-pro-console-2tb',
    brand: 'Bionik',
    categorySlug: 'gaming-gear',
    image: '/assets/gaming/gaming-headset-kit.jpg',
    regularPrice: 54.99,
    salePrice: 39.41,
    rating: 4.8,
    reviewCount: 42,
    badge: 'Pro Bundle',
  }),
  makeGamingProduct({
    id: 'curated-asus-rog-flow-z13',
    name: 'ASUS ROG Flow Z13 (2024) RTX Gaming Tablet & Detachable Deck',
    slug: 'macbook-pro-16-m3-max-space-black',
    brand: 'ASUS ROG',
    categorySlug: 'laptops-computers',
    image: '/assets/gaming/gaming-laptop-rog.jpg',
    regularPrice: 1549.0,
    salePrice: 1398.01,
    rating: 4.9,
    reviewCount: 28,
    badge: 'RTX Ready',
  }),
  makeGamingProduct({
    id: 'curated-corsair-xeneon-oled',
    name: 'Corsair XENEON 27QHD240: 27" 240Hz OLED Gaming Monitor',
    slug: 'sony-playstation-5-pro-console-2tb',
    brand: 'Corsair',
    categorySlug: 'gaming-gear',
    image: '/assets/gaming/oled-gaming-monitor.jpg',
    regularPrice: 999.99,
    salePrice: 899.99,
    rating: 4.9,
    reviewCount: 36,
    badge: '240Hz OLED',
  }),
  makeGamingProduct({
    id: 'curated-dell-ultrasharp-4k',
    name: 'Dell UltraSharp 27 4K Monitor: Unleash Stunning Visuals For Work & Play',
    slug: 'macbook-pro-16-m3-max-space-black',
    brand: 'Dell',
    categorySlug: 'laptops-computers',
    image: '/assets/gaming/studio-4k-monitor.jpg',
    regularPrice: 1249.0,
    salePrice: 1129.99,
    rating: 4.9,
    reviewCount: 51,
    badge: '4K Studio',
  }),
];

function getCategorySlug(product: IProduct): string {
  if (typeof product.category === 'object' && product.category?.slug) {
    return product.category.slug;
  }
  return (product as any).categorySlug || '';
}

export default function GamingComputerSection({ products }: GamingComputerSectionProps) {
  const { addItem, toggleWishlist, isInWishlist } = useCart();

  const scrollerRef = useRef<HTMLDivElement>(null);
  const firstSetRef = useRef<HTMLDivElement>(null);

  const isHoveredRef = useRef(false);
  const isFocusedRef = useRef(false);
  const isTouchingRef = useRef(false);
  const touchResumeTimerRef = useRef<number | null>(null);
  const fractionalScrollRef = useRef(0);

  const [isPausedByUser, setIsPausedByUser] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  // Combine curated esports accessories with live gaming/computing catalog items
  const showcaseItems = useMemo(() => {
    const liveMatching = products
      .filter((p) => {
        const slug = getCategorySlug(p);
        return slug === 'gaming-gear' || slug === 'laptops-computers';
      })
      .map((p) => ({ product: p, badge: 'Flagship' }));

    return [...CURATED_GAMING_ITEMS, ...liveMatching].slice(0, 8);
  }, [products]);

  const shouldLoop = showcaseItems.length >= 2;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const measureLoopWidth = useCallback(() => {
    const setEl = firstSetRef.current;
    const scrollerEl = scrollerRef.current;
    if (!setEl || !scrollerEl) return 0;
    const styles = window.getComputedStyle(scrollerEl);
    const gap = parseFloat(styles.columnGap || styles.gap || '16') || 16;
    return setEl.scrollWidth + gap;
  }, []);

  // Seamless manual-scroll wrap
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || !shouldLoop) return;

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const singleSetWidth = measureLoopWidth();
        if (singleSetWidth > 0 && el.scrollLeft >= singleSetWidth) {
          el.scrollLeft -= singleSetWidth;
        }
      });
    };

    el.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      el.removeEventListener('scroll', onScroll);
    };
  }, [shouldLoop, measureLoopWidth]);

  // Smooth infinite auto-scroll (stops immediately on hover, focus, touch, or pause)
  useEffect(() => {
    if (!shouldLoop || isPausedByUser || prefersReducedMotion) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const el = scrollerRef.current;
      const shouldAdvance =
        el &&
        !isHoveredRef.current &&
        !isFocusedRef.current &&
        !isTouchingRef.current &&
        !document.hidden;

      if (shouldAdvance) {
        const singleSetWidth = measureLoopWidth();
        if (singleSetWidth > 0) {
          fractionalScrollRef.current += AUTO_SCROLL_SPEED_PX_PER_SEC * dt;
          if (fractionalScrollRef.current >= 0.5) {
            const delta = fractionalScrollRef.current;
            fractionalScrollRef.current = 0;
            let nextLeft = el.scrollLeft + delta;
            if (nextLeft >= singleSetWidth) {
              nextLeft -= singleSetWidth;
            }
            el.scrollLeft = nextLeft;
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [shouldLoop, isPausedByUser, prefersReducedMotion, measureLoopWidth]);

  useEffect(() => {
    return () => {
      if (touchResumeTimerRef.current) {
        window.clearTimeout(touchResumeTimerRef.current);
      }
    };
  }, []);

  const handleBuyNow = (product: IProduct) => {
    addItem(product, product.variants?.[0] || null, 1);
    setAddedIds((prev) => ({ ...prev, [product._id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product._id]: false }));
    }, 1500);
  };

  const renderCard = (
    entry: { product: IProduct; badge?: string },
    isClone: boolean
  ) => {
    const { product, badge } = entry;
    const imgUrl = product.images?.[0]?.url || '/placeholder.png';
    const price = product.salePrice || product.regularPrice;
    const hasDiscount = Boolean(product.salePrice && product.salePrice < product.regularPrice);
    const discountPct = hasDiscount
      ? Math.round(((product.regularPrice - product.salePrice!) / product.regularPrice) * 100)
      : 0;
    const isFav = isInWishlist(product._id);
    const isAdded = Boolean(addedIds[product._id]);

    return (
      <article
        key={isClone ? `${product._id}-clone` : product._id}
        aria-hidden={isClone ? true : undefined}
        className="group relative flex-none w-[calc((100cqi-16px)/1.25)] sm:w-[calc((100cqi-16px)/2)] md:w-[calc((100cqi-32px)/3)] lg:w-[calc((100cqi-48px)/4)] min-w-[210px] bg-white rounded-2xl border border-slate-200/85 hover:border-[#081f4d]/25 shadow-[0_6px_22px_-12px_rgba(8,31,77,0.10)] hover:shadow-[0_22px_44px_-14px_rgba(8,31,77,0.20)] hover:-translate-y-1 transition-all duration-300 p-4 flex flex-col justify-between"
      >
        <div>
          {/* Clean Square Studio Product Frame */}
          <div className="relative aspect-square w-full rounded-xl bg-slate-50/90 overflow-hidden mb-4">
            <Link
              href={`/products/${product.slug}`}
              tabIndex={isClone ? -1 : undefined}
              aria-label={isClone ? undefined : `View ${product.name}`}
              className="block relative w-full h-full focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#081f4d]"
            >
              <Image
                src={imgUrl}
                alt={isClone ? '' : product.name}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 80vw, (max-width: 1280px) 33vw, 22vw"
                className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.06] select-none"
              />
            </Link>

            {/* Subtle Top-Left Spec / Discount Pill */}
            <div className="absolute top-2.5 left-2.5 z-10 pointer-events-none">
              {hasDiscount && discountPct > 0 ? (
                <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[9px] font-extrabold tracking-wide tabular-nums shadow-sm">
                  SAVE {discountPct}%
                </span>
              ) : badge ? (
                <span className="px-2 py-0.5 rounded-full bg-[#081f4d]/90 backdrop-blur-sm text-white text-[9px] font-extrabold uppercase tracking-wider shadow-sm">
                  {badge}
                </span>
              ) : null}
            </div>

            {/* Top-Right Wishlist Toggle */}
            <button
              type="button"
              tabIndex={isClone ? -1 : undefined}
              onClick={() => toggleWishlist(product._id)}
              aria-pressed={isFav}
              aria-label={
                isFav ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`
              }
              className={`absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-slate-200/80 flex items-center justify-center shadow-sm transition active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
                isFav ? 'text-rose-500' : 'text-slate-400 hover:text-slate-800'
              }`}
            >
              <Heart aria-hidden="true" className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Centered Product Title */}
          <h3 className="text-[13px] font-bold text-slate-900 leading-snug line-clamp-2 min-h-[2.35rem] text-center px-1">
            <Link
              href={`/products/${product.slug}`}
              tabIndex={isClone ? -1 : undefined}
              className="hover:text-[#081f4d] group-hover:text-[#081f4d] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] rounded"
            >
              {product.name}
            </Link>
          </h3>

          {/* Centered Mini Rating */}
          <div className="flex items-center justify-center gap-1 mt-1.5 text-[11px] text-slate-500 tabular-nums">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" aria-hidden="true" />
            <span className="font-bold text-slate-700">{(product.rating || 4.9).toFixed(1)}</span>
            <span className="text-slate-400">({product.reviewCount})</span>
          </div>
        </div>

        {/* Centered USD Price + Signature Outlined Buy Now Pill */}
        <div className="mt-4 pt-3 border-t border-slate-100 space-y-3">
          <div className="text-center">
            <span className="text-[15px] font-black text-slate-950 tabular-nums tracking-tight">
              {formatCurrency(price)}{' '}
              <span className="text-xs font-bold text-slate-500">USD</span>
            </span>
            {hasDiscount && (
              <span className="block text-[11px] text-slate-400 line-through tabular-nums mt-0.5">
                {formatCurrency(product.regularPrice)} USD
              </span>
            )}
          </div>

          <button
            type="button"
            tabIndex={isClone ? -1 : undefined}
            onClick={() => handleBuyNow(product)}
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
              <span>Buy Now</span>
            )}
          </button>
        </div>
      </article>
    );
  };

  return (
    <section
      aria-labelledby="gaming-computer-heading"
      className="relative py-16 sm:py-20 bg-[#f4f6f9] border-b border-slate-200/80 overflow-hidden"
    >
      <div className="w-[95%] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Left Tall Portrait Gaming & Pro PC Lifestyle Banner */}
          <div className="lg:col-span-3 2xl:col-span-2 group relative rounded-[24px] overflow-hidden bg-[#061128] border border-black/[0.08] shadow-[0_22px_50px_-18px_rgba(8,31,77,0.32)] min-h-[280px] sm:min-h-[320px] lg:min-h-full flex flex-col justify-between">
            <Image
              src={gamingBannerImg}
              alt="Esports gamer wearing pro headset in front of illuminated tournament monitor setup"
              fill
              loading="lazy"
              placeholder="blur"
              sizes="(max-width: 1024px) 100vw, 26vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05] select-none"
            />

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#061128]/35 via-transparent to-[#061128]/85 pointer-events-none"
            />

            <div className="relative z-10 p-4 sm:p-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#061128]/90 backdrop-blur-md text-white text-[10px] font-extrabold uppercase tracking-[0.14em] border border-white/15 shadow-md">
                <Gamepad2 className="w-3.5 h-3.5 text-[#8be31a]" aria-hidden="true" />
                Gaming &amp; Pro PC
              </span>
            </div>

            <div className="relative z-10 p-4 sm:p-5 pt-0">
              <div className="rounded-2xl bg-[#061128]/85 backdrop-blur-xl border border-white/15 p-4 text-white space-y-2.5 shadow-xl">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#98eb34]">
                    Zero-Latency Battlestations
                  </p>
                  <p className="text-sm font-extrabold leading-snug mt-0.5">
                    Built To Dominate Every Frame.
                  </p>
                  <p className="text-[11px] text-slate-300/90 mt-1 leading-relaxed">
                    240Hz OLED displays, RTX rigs &amp; pro esports peripherals.
                  </p>
                </div>

                <Link
                  href="/categories/gaming-gear"
                  className="group/cta inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#98eb34] hover:text-white transition-colors"
                >
                  <span>Shop Gaming Gear</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="w-3.5 h-3.5 transition-transform duration-150 group-hover/cta:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Main Infinite Auto-Scrolling Gaming & Computer Showcase */}
          <div className="lg:col-span-9 2xl:col-span-10 flex flex-col justify-between min-w-0">
            {/* Top Editorial Header Row */}
            <div className="space-y-3 mb-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2
                  id="gaming-computer-heading"
                  className="text-xl sm:text-2xl font-black text-slate-950 tracking-[-0.025em] leading-snug"
                >
                  Explore Gaming &amp;{' '}
                  <span className="text-[#081f4d]">Computer Accessories</span>
                </h2>

                <div className="flex items-center gap-3.5 shrink-0">
                  {shouldLoop && (
                    <button
                      type="button"
                      onClick={() => setIsPausedByUser((p) => !p)}
                      aria-pressed={isPausedByUser}
                      aria-label={
                        isPausedByUser
                          ? 'Resume gaming products auto-scroll'
                          : 'Pause gaming products auto-scroll'
                      }
                      className="w-8 h-8 rounded-full bg-white hover:bg-slate-100 border border-slate-200 text-[#081f4d] flex items-center justify-center shadow-sm transition active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d]"
                    >
                      {isPausedByUser ? (
                        <Play className="w-3.5 h-3.5 fill-current ml-0.5" aria-hidden="true" />
                      ) : (
                        <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                      )}
                    </button>
                  )}

                  <Link
                    href="/categories/gaming-gear"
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
              </div>

              {/* Signature Underline Bar matching Reference Layout */}
              <div className="relative h-[2px] w-full bg-slate-200/80 rounded-full overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-2/5 sm:w-[38%] rounded-full bg-gradient-to-r from-[#081f4d] via-brand-600 to-[#6ec800]"
                />
              </div>
            </div>

            {/* Infinite 4-Card Auto-Scrolling Track (stops immediately on hover, focus, or touch) */}
            <div
              style={{ containerType: 'inline-size' }}
              className="flex-1 w-full min-w-0"
              onMouseEnter={() => {
                isHoveredRef.current = true;
              }}
              onMouseLeave={() => {
                isHoveredRef.current = false;
              }}
              onFocusCapture={() => {
                isFocusedRef.current = true;
              }}
              onBlurCapture={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                  isFocusedRef.current = false;
                }
              }}
              onTouchStart={() => {
                isTouchingRef.current = true;
                if (touchResumeTimerRef.current) {
                  window.clearTimeout(touchResumeTimerRef.current);
                }
              }}
              onTouchEnd={() => {
                touchResumeTimerRef.current = window.setTimeout(() => {
                  isTouchingRef.current = false;
                }, 1500);
              }}
            >
              <div
                ref={scrollerRef}
                className="no-scrollbar flex items-stretch gap-4 overflow-x-auto overscroll-x-contain py-1.5 -my-1.5"
              >
                <div ref={firstSetRef} className="flex items-stretch gap-4 shrink-0">
                  {showcaseItems.map((entry) => renderCard(entry, false))}
                </div>

                {shouldLoop && (
                  <div aria-hidden="true" className="flex items-stretch gap-4 shrink-0">
                    {showcaseItems.map((entry) => renderCard(entry, true))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
