'use client';

import React, { useRef, useState, useEffect, useCallback, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ArrowUpRight, Pause, Play } from 'lucide-react';

type CategoryGroup = 'all' | 'mobile-pc' | 'gaming' | 'home-smart' | 'outdoor-drones';

interface QuickCategoryItem {
  id: string;
  label: string;
  subtitle: string;
  group: Exclude<CategoryGroup, 'all'>;
  href: string;
  image: string;
  alt: string;
}

const GROUP_FILTERS: { id: CategoryGroup; label: string }[] = [
  { id: 'all', label: 'All (16)' },
  { id: 'mobile-pc', label: 'Mobile & PC' },
  { id: 'gaming', label: 'Gaming' },
  { id: 'home-smart', label: 'Home & Smart' },
  { id: 'outdoor-drones', label: 'Travel & Drones' },
];

const SHOP_BY_CATEGORIES: QuickCategoryItem[] = [
  {
    id: 'smart-phones',
    label: 'Smart Phones',
    subtitle: 'Flagship Mobile',
    group: 'mobile-pc',
    href: '/products?category=smartphones&search=Smart+Phones',
    image: '/assets/categories/smart-phones.jpg',
    alt: 'Modern flagship smartphone on studio desk',
  },
  {
    id: 'smart-watches',
    label: 'Smart Watches',
    subtitle: 'Wearable Tech',
    group: 'mobile-pc',
    href: '/products?category=wearables&search=Smart+Watches',
    image: '/assets/categories/smart-watches.jpg',
    alt: 'Smartwatch with vibrant illuminated display',
  },
  {
    id: 'tablets',
    label: 'Tablets',
    subtitle: 'Touch & Stylus',
    group: 'mobile-pc',
    href: '/products?search=Tablets',
    image: '/assets/categories/tablets.jpg',
    alt: 'Pro tablet with digital stylus on dark slate surface',
  },
  {
    id: 'charging-accessories',
    label: 'Charging Accessories',
    subtitle: 'Fast GaN Power',
    group: 'mobile-pc',
    href: '/products?category=accessories&search=Charging+Accessories',
    image: '/assets/categories/charging-accessories.jpg',
    alt: 'Sleek portable fast-charging power bank accessory',
  },
  {
    id: 'laptops',
    label: 'Laptops',
    subtitle: 'Ultra-Portable',
    group: 'mobile-pc',
    href: '/products?category=laptops-computers&search=Laptops',
    image: '/assets/categories/laptops.jpg',
    alt: 'Minimalist aluminum laptop on clean wooden workspace',
  },
  {
    id: 'desktop-computers',
    label: 'Desktop Computers',
    subtitle: 'Pro Workstations',
    group: 'mobile-pc',
    href: '/products?category=laptops-computers&search=Desktop+Computers',
    image: '/assets/categories/desktop-computers.jpg',
    alt: 'All-in-one desktop computer workstation with ambient lighting',
  },
  {
    id: 'gaming-consoles',
    label: 'Gaming Consoles',
    subtitle: 'Next-Gen Play',
    group: 'gaming',
    href: '/products?category=gaming-gear&search=Gaming+Consoles',
    image: '/assets/categories/gaming-consoles.jpg',
    alt: 'Next-generation white and black gaming console',
  },
  {
    id: 'gaming-furniture',
    label: 'Gaming Furniture',
    subtitle: 'Battlestations',
    group: 'gaming',
    href: '/products?category=gaming-gear&search=Gaming+Furniture',
    image: '/assets/categories/gaming-furniture.jpg',
    alt: 'Ergonomic esports gaming desk and chair setup',
  },
  {
    id: 'led-lamps-lights',
    label: 'LED Lamps & Lights',
    subtitle: 'Ambient Glow',
    group: 'home-smart',
    href: '/products?search=LED+Lamps',
    image: '/assets/categories/led-lamps-lights.jpg',
    alt: 'Minimalist modern LED pendant lamp casting warm light',
  },
  {
    id: 'indoor-gardening',
    label: 'Indoor Gardening',
    subtitle: 'Smart Planters',
    group: 'home-smart',
    href: '/products?search=Indoor+Gardening',
    image: '/assets/categories/indoor-gardening.jpg',
    alt: 'Potted indoor succulent in minimalist ceramic planter',
  },
  {
    id: 'kitchen-gadgets',
    label: 'Kitchen Gadgets',
    subtitle: 'Modern Culinary',
    group: 'home-smart',
    href: '/products?search=Kitchen+Gadgets',
    image: '/assets/categories/kitchen-gadgets.jpg',
    alt: 'Modern kitchen counter with stainless steel cookware and smart appliances',
  },
  {
    id: 'smart-tv',
    label: 'Smart Tv',
    subtitle: '4K & Ambient',
    group: 'home-smart',
    href: '/products?category=smart-home&search=Smart+TVs',
    image: '/assets/categories/smart-tv.jpg',
    alt: 'Smart TV displaying streaming apps with subtle rear LED backlight',
  },
  {
    id: 'smart-assistants',
    label: 'Smart Assistants',
    subtitle: 'Voice Control',
    group: 'home-smart',
    href: '/products?category=smart-home&search=Smart+Assistants',
    image: '/assets/categories/smart-assistants.jpg',
    alt: 'Fabric-wrapped smart voice assistant speaker',
  },
  {
    id: 'smart-locks',
    label: 'Smart Locks',
    subtitle: 'Keyless Entry',
    group: 'home-smart',
    href: '/products?category=smart-home&search=Smart+Locks',
    image: '/assets/categories/smart-locks.jpg',
    alt: 'Modern smart door lock operated with mobile app',
  },
  {
    id: 'travel-accessories',
    label: 'Travel Accessories',
    subtitle: 'Outdoor Gear',
    group: 'outdoor-drones',
    href: '/products?search=Travel+Outdoor+Gadgets',
    image: '/assets/categories/travel-accessories.jpg',
    alt: 'Outdoor adventure camping tent overlooking sunlit forest',
  },
  {
    id: 'drones',
    label: 'Drones',
    subtitle: '4K Aerial',
    group: 'outdoor-drones',
    href: '/products?search=Drones',
    image: '/assets/categories/drones.jpg',
    alt: 'White 4K aerial camera quadcopter drone hovering in twilight',
  },
];

// Smooth glide velocity (pixels per second, framerate-independent)
const AUTO_SCROLL_SPEED_PX_PER_SEC = 48;

export default function ShopByCategorySection() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const firstSetRef = useRef<HTMLDivElement>(null);

  const isHoveredRef = useRef(false);
  const isFocusedRef = useRef(false);
  const isTouchingRef = useRef(false);
  const manualStepUntilRef = useRef(0);
  const touchResumeTimerRef = useRef<number | null>(null);
  const fractionalScrollRef = useRef(0);

  const [activeGroup, setActiveGroup] = useState<CategoryGroup>('all');
  const [isPausedByUser, setIsPausedByUser] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isInfiniteActive, setIsInfiniteActive] = useState(true);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  const visibleCategories = useMemo(() => {
    if (activeGroup === 'all') return SHOP_BY_CATEGORIES;
    return SHOP_BY_CATEGORIES.filter((c) => c.group === activeGroup);
  }, [activeGroup]);

  // Only duplicate items for infinite marquee when there are enough cards to overflow
  const shouldLoop = visibleCategories.length >= 5;

  // Respect OS reduced-motion setting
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
    if (!setEl) return 0;
    // Include the flex gap between set 1 and set 2 (16px on sm+, 14px on mobile)
    const styles = window.getComputedStyle(scrollerRef.current!);
    const gap = parseFloat(styles.columnGap || styles.gap || '16') || 16;
    return setEl.scrollWidth + gap;
  }, []);

  const syncScrollMetrics = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const singleSetWidth = measureLoopWidth();
    const overflows = singleSetWidth > el.clientWidth + 8;
    setIsInfiniteActive(shouldLoop && overflows);

    if (shouldLoop && overflows && singleSetWidth > 0) {
      setCanScrollLeft(true);
      setCanScrollRight(true);
      const normalized = ((el.scrollLeft % singleSetWidth) + singleSetWidth) % singleSetWidth;
      setScrollProgress(normalized / singleSetWidth);
    } else {
      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
      setCanScrollLeft(el.scrollLeft > 4);
      setCanScrollRight(maxScroll > 4 && el.scrollLeft < maxScroll - 4);
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollLeft / maxScroll)) : 0);
    }
  }, [measureLoopWidth, shouldLoop]);

  // Reset scroll cleanly when switching category filter group
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollLeft = 0;
    fractionalScrollRef.current = 0;
    const id = requestAnimationFrame(syncScrollMetrics);
    return () => cancelAnimationFrame(id);
  }, [activeGroup, syncScrollMetrics]);

  // Listen for manual scrolls & window resizes
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    syncScrollMetrics();
    let rafId = 0;

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        // Keep manual horizontal wheel/drag scrolling seamlessly wrapped when looping
        if (shouldLoop) {
          const singleSetWidth = measureLoopWidth();
          if (singleSetWidth > el.clientWidth + 8) {
            if (el.scrollLeft >= singleSetWidth) {
              el.scrollLeft -= singleSetWidth;
            }
          }
        }
        syncScrollMetrics();
      });
    };

    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', syncScrollMetrics);

    return () => {
      cancelAnimationFrame(rafId);
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', syncScrollMetrics);
    };
  }, [shouldLoop, measureLoopWidth, syncScrollMetrics]);

  // 60/120fps framerate-independent infinite auto-slide loop (stops immediately on hover/focus/touch/pause)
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
        if (singleSetWidth > el.clientWidth + 8) {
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

  // Cleanup touch resume timer
  useEffect(() => {
    return () => {
      if (touchResumeTimerRef.current) {
        window.clearTimeout(touchResumeTimerRef.current);
      }
    };
  }, []);

  const scrollByCards = (direction: 'prev' | 'next') => {
    const el = scrollerRef.current;
    if (!el) return;

    const step = Math.max(260, Math.floor(el.clientWidth * 0.65));
    const singleSetWidth = measureLoopWidth();

    // Seamlessly wrap if clicking Prev while near 0 in infinite mode
    if (isInfiniteActive && direction === 'prev' && el.scrollLeft < step && singleSetWidth > 0) {
      el.scrollLeft += singleSetWidth;
    }

    manualStepUntilRef.current = performance.now() + 550;
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const renderCard = (category: QuickCategoryItem, idx: number, isClone: boolean) => (
    <Link
      key={isClone ? `${category.id}-clone` : category.id}
      href={category.href}
      tabIndex={isClone ? -1 : undefined}
      aria-hidden={isClone ? true : undefined}
      className="group flex-none w-[158px] sm:w-[174px] lg:w-[186px] flex flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-2xl"
    >
      {/* Signature Crisp White-Framed Studio Tile */}
      <div className="relative p-1.5 rounded-[18px] bg-white shadow-[0_14px_32px_-12px_rgba(4,11,27,0.48)] ring-1 ring-white/75 group-hover:ring-[#b8ff5c] group-hover:-translate-y-1.5 group-hover:shadow-[0_24px_46px_-12px_rgba(4,11,27,0.68)] transition-all duration-300 ease-out">
        <div className="relative aspect-[4/3] w-full rounded-[12px] overflow-hidden bg-slate-100">
          <Image
            src={category.image}
            alt={isClone ? '' : category.alt}
            fill
            loading="lazy"
            sizes="190px"
            className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.09] select-none"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#050e22]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />

          <span
            aria-hidden="true"
            className="absolute top-2 left-2 px-1.5 py-0.5 rounded-md bg-[#050e22]/70 backdrop-blur-md text-[9px] font-mono font-bold text-white/95 tabular-nums opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          >
            {String(idx + 1).padStart(2, '0')}
          </span>

          <span
            aria-hidden="true"
            className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white/95 text-[#081f4d] shadow-md flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200"
          >
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>

      {/* Centered Title + Micro Subtitle */}
      <div className="mt-2.5 text-center px-1">
        <span className="block text-[12.5px] sm:text-[13px] font-bold tracking-tight text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)] group-hover:text-[#dcffa6] transition-colors truncate">
          {category.label}
        </span>
        <span className="block text-[10px] font-medium text-white/70 drop-shadow-[0_1px_1px_rgba(0,0,0,0.45)] truncate mt-0.5">
          {category.subtitle}
        </span>
      </div>
    </Link>
  );

  const showProgressBar = isInfiniteActive || canScrollLeft || canScrollRight;

  return (
    <section
      aria-labelledby="shop-by-categories-heading"
      className="relative w-full overflow-hidden border-b border-white/10 py-10 sm:py-12 bg-[linear-gradient(112deg,#7bc237_0%,#5ca929_23%,#1a3a2b_52%,#09152b_80%,#050b18_100%)]"
    >
      {/* Dimensional Top Highlight & Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.08] via-transparent to-black/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[18%] w-[540px] h-[220px] rounded-full bg-[#b8ff5c]/20 blur-3xl"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header + Quick Group Pills + Pause/Play + View All */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap items-center justify-between lg:justify-start gap-3">
            <div className="flex items-center gap-3">
              <h2
                id="shop-by-categories-heading"
                className="text-xl sm:text-2xl lg:text-[26px] font-black tracking-[-0.025em] text-[#05101f]"
              >
                Shop By Categories
              </h2>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#05101f]/10 border border-[#05101f]/15 text-[10px] font-extrabold uppercase tracking-wider text-[#05101f] tabular-nums">
                {visibleCategories.length} Items
              </span>
            </div>

            <Link
              href="/products"
              className="lg:hidden group inline-flex items-center gap-1 text-xs font-bold text-white hover:text-[#b8ff5c] transition-colors py-1 rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span className="underline decoration-white/60 underline-offset-4">View all</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex items-center justify-between lg:justify-end gap-3">
            <div
              role="group"
              aria-label="Filter category strip"
              className="no-scrollbar flex flex-nowrap items-center gap-1 p-1 rounded-full bg-[#050e20]/35 backdrop-blur-md border border-white/15 overflow-x-auto max-w-full"
            >
              {GROUP_FILTERS.map((group) => {
                const isSelected = activeGroup === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveGroup(group.id)}
                    className={`flex-none px-3 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      isSelected
                        ? 'bg-white text-[#081f4d] shadow-sm'
                        : 'text-white/85 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {group.label}
                  </button>
                );
              })}
            </div>

            {isInfiniteActive && (
              <button
                type="button"
                onClick={() => setIsPausedByUser((p) => !p)}
                aria-pressed={isPausedByUser}
                aria-label={isPausedByUser ? 'Resume category auto-slide' : 'Pause category auto-slide'}
                className="w-8 h-8 rounded-full bg-[#050e20]/40 hover:bg-[#050e20]/65 backdrop-blur-md border border-white/15 text-white/90 hover:text-white flex items-center justify-center shrink-0 transition active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
              className="hidden lg:inline-flex group items-center gap-1.5 text-sm font-bold text-white hover:text-[#b8ff5c] transition-colors py-1 rounded shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <span className="underline decoration-white/60 underline-offset-4 group-hover:decoration-[#b8ff5c]">
                View all
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>

        {/* Infinite Auto-Sliding Carousel Track (pauses instantly on hover, focus, or touch) */}
        <div
          className="relative"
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
          {/* Left Floating Circular Control */}
          <button
            type="button"
            onClick={() => scrollByCards('prev')}
            disabled={!canScrollLeft}
            aria-label="Scroll categories left"
            className={`absolute left-1 sm:left-2 top-[40%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-[#081f4d] border border-white shadow-[0_12px_28px_rgba(4,11,27,0.45)] flex items-center justify-center touch-manipulation transition-all duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
              canScrollLeft
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-90 pointer-events-none'
            }`}
          >
            <ChevronLeft className="w-5 h-5 stroke-[2.25]" aria-hidden="true" />
          </button>

          {/* Right Floating Circular Control */}
          <button
            type="button"
            onClick={() => scrollByCards('next')}
            disabled={!canScrollRight}
            aria-label="Scroll categories right"
            className={`absolute right-1 sm:right-2 top-[40%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-[#081f4d] border border-white shadow-[0_12px_28px_rgba(4,11,27,0.45)] flex items-center justify-center touch-manipulation transition-all duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
              canScrollRight
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-90 pointer-events-none'
            }`}
          >
            <ChevronRight className="w-5 h-5 stroke-[2.25]" aria-hidden="true" />
          </button>

          {/* Scrollable Track with Transparent Gradient Edge-Fade Mask */}
          <div
            ref={scrollerRef}
            className={`category-strip-scroller no-scrollbar flex items-stretch gap-3.5 sm:gap-4 overflow-x-auto overscroll-x-contain py-2.5 px-0.5 ${
              canScrollLeft ? 'more-start' : ''
            } ${canScrollRight ? 'more-end' : ''}`}
          >
            {/* Primary Accessible Category Set */}
            <div ref={firstSetRef} className="flex items-stretch gap-3.5 sm:gap-4 shrink-0">
              {visibleCategories.map((category, idx) => renderCard(category, idx, false))}
            </div>

            {/* Seamless Visual Clone Set for Infinite Loop (hidden from AT & tab order) */}
            {shouldLoop && (
              <div
                aria-hidden="true"
                className="flex items-stretch gap-3.5 sm:gap-4 shrink-0"
              >
                {visibleCategories.map((category, idx) => renderCard(category, idx, true))}
              </div>
            )}
          </div>
        </div>

        {/* Live Scroll Progress Rail */}
        {showProgressBar && (
          <div className="mt-4 flex items-center justify-center gap-3" aria-hidden="true">
            <div className="relative h-1 w-36 sm:w-48 rounded-full bg-white/15 overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 w-1/3 rounded-full bg-gradient-to-r from-[#98eb34] to-white"
                style={{
                  transform: `translateX(${scrollProgress * 200}%)`,
                }}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
