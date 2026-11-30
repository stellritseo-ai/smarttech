'use client';

import React, { useMemo, useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Gift,
  Heart,
  Pause,
  Play,
  ShoppingBag,
  Star,
} from 'lucide-react';
import { IProduct } from '@/types';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/lib/utils';
import smartGiftingBannerImg from '@/app/assets/smart-gifting-banner.jpg';

interface SmartGiftingSectionProps {
  products: IProduct[];
}

const ITEMS_PER_PAGE = 4;
const AUTO_SCROLL_SPEED_PX_PER_SEC = 42;

export default function SmartGiftingSection({ products }: SmartGiftingSectionProps) {
  const { addItem, toggleWishlist, isInWishlist } = useCart();

  const scrollerRef = useRef<HTMLDivElement>(null);
  const firstSetRef = useRef<HTMLDivElement>(null);

  const isHoveredRef = useRef(false);
  const isFocusedRef = useRef(false);
  const isTouchingRef = useRef(false);
  const manualStepUntilRef = useRef(0);
  const touchResumeTimerRef = useRef<number | null>(null);
  const fractionalScrollRef = useRef(0);

  const [activePage, setActivePage] = useState(0);
  const [isPausedByUser, setIsPausedByUser] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  // Curate up to 8 gift-worthy products for continuous infinite scrolling
  const giftProducts = useMemo(() => {
    const sorted = [...products].sort((a, b) => {
      const aScore = (a.isFeatured ? 2 : 0) + (a.isTrending ? 1 : 0);
      const bScore = (b.isFeatured ? 2 : 0) + (b.isTrending ? 1 : 0);
      if (bScore !== aScore) return bScore - aScore;
      return (a.salePrice || a.regularPrice) - (b.salePrice || b.regularPrice);
    });
    return sorted.slice(0, 8);
  }, [products]);

  const totalPages = Math.max(1, Math.ceil(giftProducts.length / ITEMS_PER_PAGE));
  const shouldLoop = giftProducts.length >= 2;

  // Respect OS reduced-motion preference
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

  // Keep pagination dot synced to live scroll position and seamlessly wrap manual scrolls
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    let rafId = 0;
    const syncState = () => {
      const singleSetWidth = measureLoopWidth();
      if (singleSetWidth > 0) {
        if (shouldLoop && el.scrollLeft >= singleSetWidth) {
          el.scrollLeft -= singleSetWidth;
        }
        const normalized = ((el.scrollLeft % singleSetWidth) + singleSetWidth) % singleSetWidth;
        const pageIdx = Math.floor((normalized / singleSetWidth) * totalPages) % totalPages;
        setActivePage((prev) => (prev === pageIdx ? prev : pageIdx));
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(syncState);
    };

    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', syncState);

    return () => {
      cancelAnimationFrame(rafId);
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', syncState);
    };
  }, [shouldLoop, totalPages, measureLoopWidth]);

  // Smooth 60/120fps infinite auto-scroll (halts immediately on hover, focus, touch, or pause)
  useEffect(() => {
    if (!shouldLoop || isPausedByUser || prefersReducedMotion) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const el = scrollerRef.current;
      const isStepping = now < manualStepUntilRef.current;
      const shouldAdvance =
        el &&
        !isHoveredRef.current &&
        !isFocusedRef.current &&
        !isTouchingRef.current &&
        !isStepping &&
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

  if (giftProducts.length === 0) return null;

  const jumpToPage = (pageIdx: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const singleSetWidth = measureLoopWidth();
    if (singleSetWidth <= 0) return;

    const targetLeft = (pageIdx / totalPages) * singleSetWidth;
    setActivePage(pageIdx);
    manualStepUntilRef.current = performance.now() + 600;
    el.scrollTo({
      left: targetLeft,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const handleAddToCart = (product: IProduct) => {
    addItem(product, product.variants?.[0] || null, 1);
    setAddedIds((prev) => ({ ...prev, [product._id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product._id]: false }));
    }, 1500);
  };

  const renderGiftCard = (product: IProduct, idx: number, isClone: boolean) => {
    const imgUrl = product.images?.[0]?.url || '/placeholder.png';
    const price = product.salePrice || product.regularPrice;
    const hasDiscount = Boolean(product.salePrice && product.salePrice < product.regularPrice);
    const discountPct = hasDiscount
      ? Math.round(((product.regularPrice - product.salePrice!) / product.regularPrice) * 100)
      : 0;
    const isFav = isInWishlist(product._id);
    const isAdded = Boolean(addedIds[product._id]);
    const isPrimaryHighlight = idx === 0;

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

            {/* Subtle Top-Left Gift / Discount Pill */}
            <div className="absolute top-2.5 left-2.5 z-10 pointer-events-none">
              {hasDiscount && discountPct > 0 ? (
                <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[9px] font-extrabold tracking-wide tabular-nums shadow-sm">
                  SAVE {discountPct}%
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded-full bg-[#081f4d]/90 backdrop-blur-sm text-white text-[9px] font-extrabold uppercase tracking-wider shadow-sm">
                  Gift Pick
                </span>
              )}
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
            <span className="font-bold text-slate-700">{(product.rating || 4.8).toFixed(1)}</span>
            <span className="text-slate-400">({product.reviewCount})</span>
          </div>
        </div>

        {/* Centered USD Price + Signature Outlined Pill Button */}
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
            onClick={() => handleAddToCart(product)}
            className={`w-full h-10 rounded-full text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
              isAdded
                ? 'bg-emerald-600 border-[1.5px] border-emerald-600 text-white shadow-sm'
                : isPrimaryHighlight
                ? 'bg-[#081f4d] hover:bg-[#0d2a66] border-[1.5px] border-[#081f4d] text-white shadow-sm'
                : 'bg-white hover:bg-[#081f4d] border-[1.5px] border-[#081f4d] text-[#081f4d] hover:text-white'
            }`}
          >
            {isAdded ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Added To Cart</span>
              </>
            ) : (
              <>
                <ShoppingBag
                  aria-hidden="true"
                  className={`w-3.5 h-3.5 ${isPrimaryHighlight ? 'text-[#8be31a]' : ''}`}
                />
                <span>{isPrimaryHighlight ? 'Buy Now' : 'Add To Cart'}</span>
              </>
            )}
          </button>
        </div>
      </article>
    );
  };

  return (
    <section
      aria-labelledby="smart-gifting-heading"
      className="relative py-16 sm:py-20 bg-[#f4f6f9] border-y border-slate-200/80 overflow-hidden"
    >
      <div className="w-[95%] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Left Tall Portrait Lifestyle Banner */}
          <div className="lg:col-span-3 2xl:col-span-2 group relative rounded-[24px] overflow-hidden bg-[#f7d246] border border-black/[0.06] shadow-[0_20px_48px_-18px_rgba(8,31,77,0.22)] min-h-[280px] sm:min-h-[320px] lg:min-h-full flex flex-col justify-between">
            <Image
              src={smartGiftingBannerImg}
              alt="Matte black wireless headphones flat-lay on vibrant golden studio backdrop"
              fill
              loading="lazy"
              placeholder="blur"
              sizes="(max-width: 1024px) 100vw, 26vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05] select-none"
            />

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-[#061128]/75 pointer-events-none"
            />

            <div className="relative z-10 p-4 sm:p-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#061128]/90 backdrop-blur-md text-white text-[10px] font-extrabold uppercase tracking-[0.14em] border border-white/15 shadow-md">
                <Gift className="w-3 h-3 text-[#8be31a]" aria-hidden="true" />
                Smart Gifting
              </span>
            </div>

            <div className="relative z-10 p-4 sm:p-5 pt-0">
              <div className="rounded-2xl bg-[#061128]/85 backdrop-blur-xl border border-white/15 p-4 text-white space-y-2.5 shadow-xl">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#98eb34]">
                    Curated For Every Occasion
                  </p>
                  <p className="text-sm font-extrabold leading-snug mt-0.5">
                    Gift-Ready Tech, Delivered Fast.
                  </p>
                  <p className="text-[11px] text-slate-300/90 mt-1 leading-relaxed">
                    Free express over $99 &middot; 2-Year official warranty included.
                  </p>
                </div>

                <Link
                  href="/products"
                  className="group/cta inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#98eb34] hover:text-white transition-colors"
                >
                  <span>Shop All Tech Gifts</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="w-3.5 h-3.5 transition-transform duration-150 group-hover/cta:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Main Infinite Auto-Scrolling Gift Showcase */}
          <div className="lg:col-span-9 2xl:col-span-10 flex flex-col justify-between min-w-0">
            {/* Top Editorial Header Row */}
            <div className="space-y-3 mb-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="min-w-0">
                  <h2
                    id="smart-gifting-heading"
                    className="text-xl sm:text-2xl font-black text-slate-950 tracking-[-0.025em] leading-snug"
                  >
                    Smart Gifting Wonders:{' '}
                    <span className="text-[#081f4d]">Tech Gifts For Every Occasion</span>
                  </h2>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  {totalPages > 1 && (
                    <div
                      role="group"
                      aria-label="Gift showcase pages"
                      className="flex items-center gap-1"
                    >
                      {Array.from({ length: totalPages }).map((_, idx) => {
                        const isCurrent = idx === activePage;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => jumpToPage(idx)}
                            aria-current={isCurrent ? 'true' : undefined}
                            aria-label={`Jump to gift picks page ${idx + 1} of ${totalPages}`}
                            className="p-2 flex items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#081f4d]"
                          >
                            <span
                              className={`block rounded-full transition-all duration-200 ${
                                isCurrent
                                  ? 'w-5 h-5 bg-slate-300/80 ring-1 ring-slate-300 flex items-center justify-center'
                                  : 'w-2 h-2 bg-slate-300 hover:bg-slate-400'
                              }`}
                            >
                              {isCurrent && (
                                <span className="w-2 h-2 rounded-full bg-[#081f4d]" />
                              )}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {shouldLoop && (
                    <button
                      type="button"
                      onClick={() => setIsPausedByUser((p) => !p)}
                      aria-pressed={isPausedByUser}
                      aria-label={isPausedByUser ? 'Resume gift auto-scroll' : 'Pause gift auto-scroll'}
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
                    href="/products"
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

              {/* Signature Underline Bar */}
              <div className="relative h-[2px] w-full bg-slate-200/80 rounded-full overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-3/5 sm:w-1/2 rounded-full bg-gradient-to-r from-[#081f4d] via-[#081f4d] to-[#6ec800]"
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
                {/* Primary Accessible Set */}
                <div ref={firstSetRef} className="flex items-stretch gap-4 shrink-0">
                  {giftProducts.map((product, idx) => renderGiftCard(product, idx, false))}
                </div>

                {/* Seamless Visual Clone Set for Infinite Loop */}
                {shouldLoop && (
                  <div aria-hidden="true" className="flex items-stretch gap-4 shrink-0">
                    {giftProducts.map((product, idx) => renderGiftCard(product, idx, true))}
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
