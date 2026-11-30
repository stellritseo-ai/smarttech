'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image, { StaticImageData } from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ShieldCheck,
  Star,
  Truck,
} from 'lucide-react';
import heroBanner1 from '@/app/assets/hero-banner.jpg';
import heroBanner2 from '@/app/assets/hero-banner-2.jpg';
import heroBanner3 from '@/app/assets/hero-banner-3.jpg';
import heroBanner4 from '@/app/assets/hero-banner-4.jpg';

interface HeroSlide {
  id: string;
  chapterLabel: string;
  eyebrow: string;
  eyebrowTag: string;
  headlineTop: string;
  headlineAccent: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  featuredCard: {
    badge: string;
    priceLabel: string;
    title: string;
    specs: string[];
    href: string;
  };
  image: StaticImageData;
  imageAlt: string;
  imagePosition: string;
  accentGradient: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'creator-laptops',
    chapterLabel: 'Workstations',
    eyebrow: 'Next-Gen Flagship Series',
    eyebrowTag: 'Free Express Over $99',
    headlineTop: 'Technology That',
    headlineAccent: 'Moves You Forward.',
    description:
      'Curated flagship laptops, precision workstations, and everyday tech essentials — engineered for peak performance and backed by a 2-year official warranty.',
    primaryCta: { label: 'Explore Collection', href: '/products' },
    secondaryCta: { label: 'Shop Laptops & PCs', href: '/categories/laptops-computers' },
    featuredCard: {
      badge: 'Featured Flagship',
      priceLabel: '$3,199 USD',
      title: 'MacBook Pro 16" M3 Max',
      specs: ['M3 Max Silicon', '36GB Unified', 'Ships Today'],
      href: '/products/macbook-pro-16-m3-max-space-black',
    },
    image: heroBanner1,
    imageAlt: 'Flagship aluminum laptop illuminated on a dark minimalist studio surface',
    imagePosition: 'object-[76%_center] sm:object-[70%_center] lg:object-center',
    accentGradient: 'from-white via-blue-100 to-[#98eb34]',
  },
  {
    id: 'flagship-smartphones',
    chapterLabel: 'Smart Phones',
    eyebrow: 'Smart Phones & Accessories',
    eyebrowTag: 'Factory Unlocked Global',
    headlineTop: 'Precision Titanium.',
    headlineAccent: 'Built For Tomorrow.',
    description:
      'Pro-grade triple-camera systems, blazing flagship silicon, and magnetic wireless charging gear — verified authentic and dispatched worldwide.',
    primaryCta: { label: 'Shop Smart Phones', href: '/categories/smartphones' },
    secondaryCta: { label: 'Charging & Watches', href: '/categories/accessories' },
    featuredCard: {
      badge: 'New Arrival',
      priceLabel: '$1,199 USD',
      title: 'iPhone 16 Pro Max Titanium',
      specs: ['256GB Unlocked', '5x Telephoto', '2-Yr Warranty'],
      href: '/products/iphone-16-pro-max-natural-titanium',
    },
    image: heroBanner2,
    imageAlt: 'Matte graphite triple-camera flagship smartphone in dark studio lighting',
    imagePosition: 'object-[78%_center] sm:object-[74%_center] lg:object-center',
    accentGradient: 'from-white via-sky-200 to-brand-400',
  },
  {
    id: 'creator-optics',
    chapterLabel: 'Creator Optics',
    eyebrow: 'Cameras & Creator Optics',
    eyebrowTag: 'Studio-Grade Precision',
    headlineTop: 'Capture Every Frame',
    headlineAccent: 'In Cinema Clarity.',
    description:
      'Full-frame mirrorless cameras, fast f/1.4 prime lenses, and studio accessories handpicked for photographers, filmmakers, and modern creators.',
    primaryCta: { label: 'Shop Cameras', href: '/categories/cameras-photography' },
    secondaryCta: { label: 'View Best Sellers', href: '/products?sort=rating' },
    featuredCard: {
      badge: 'Creator Choice',
      priceLabel: '$2,299 USD',
      title: 'Canon EOS R6 Mark II',
      specs: ['24.2MP Full-Frame', '4K 60p Raw', '40fps Burst'],
      href: '/products/canon-eos-r6-mark-ii-mirrorless-camera',
    },
    image: heroBanner3,
    imageAlt: 'Full-frame mirrorless camera and prime lenses arranged on dark slate',
    imagePosition: 'object-[72%_center] sm:object-[68%_center] lg:object-center',
    accentGradient: 'from-white via-slate-100 to-[#98eb34]',
  },
  {
    id: 'drones-smart-tech',
    chapterLabel: 'Drones & Smart Home',
    eyebrow: 'Drones & Connected Living',
    eyebrowTag: 'Trending Innovation',
    headlineTop: 'Smarter Tech For',
    headlineAccent: 'Home & Beyond.',
    description:
      'From 4K stabilized aerial drones and travel outdoor gadgets to smart thermostats, biometric locks, and intelligent home automation.',
    primaryCta: { label: 'Explore Drones', href: '/products?search=Drones' },
    secondaryCta: { label: 'Shop Smart Home', href: '/categories/smart-home' },
    featuredCard: {
      badge: 'Trending Now',
      priceLabel: '$759 USD',
      title: 'DJI Mini 3 Pro Fly More',
      specs: ['4K/60fps HDR', 'Under 249g', '34-Min Flight'],
      href: '/products/dji-mini-3-pro-4k-camera-drone',
    },
    image: heroBanner4,
    imageAlt: 'Hovering aerial quadcopter drone with illuminated LEDs at twilight',
    imagePosition: 'object-[68%_center] sm:object-[66%_center] lg:object-center',
    accentGradient: 'from-white via-cyan-200 to-[#98eb34]',
  },
];

const SLIDE_DURATION_MS = 6000;

export default function HeroBanner() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPausedByUser, setIsPausedByUser] = useState(false);
  const [isHoveredOrFocused, setIsHoveredOrFocused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const touchStartXRef = useRef<number | null>(null);
  const remainingMsRef = useRef<number>(SLIDE_DURATION_MS);
  const slideStartedAtRef = useRef<number>(Date.now());
  const totalSlides = HERO_SLIDES.length;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const isAutoplayPaused = isPausedByUser || isHoveredOrFocused || prefersReducedMotion;

  const goToSlide = useCallback(
    (index: number, announce = true) => {
      const normalized = ((index % totalSlides) + totalSlides) % totalSlides;
      remainingMsRef.current = SLIDE_DURATION_MS;
      slideStartedAtRef.current = Date.now();
      setActiveIndex(normalized);
      if (announce) {
        const slide = HERO_SLIDES[normalized];
        setStatusMessage(
          `Slide ${normalized + 1} of ${totalSlides}: ${slide.headlineTop} ${slide.headlineAccent}`
        );
      }
    },
    [totalSlides]
  );

  const handlePrev = useCallback(() => {
    goToSlide(activeIndex - 1, true);
  }, [activeIndex, goToSlide]);

  const handleNext = useCallback(() => {
    goToSlide(activeIndex + 1, true);
  }, [activeIndex, goToSlide]);

  useEffect(() => {
    if (isAutoplayPaused) return;

    slideStartedAtRef.current = Date.now();
    const waitMs = Math.max(100, remainingMsRef.current);

    const timer = setTimeout(() => {
      goToSlide(activeIndex + 1, false);
    }, waitMs);

    return () => {
      clearTimeout(timer);
      const elapsed = Date.now() - slideStartedAtRef.current;
      remainingMsRef.current = Math.max(0, remainingMsRef.current - elapsed);
    };
  }, [activeIndex, isAutoplayPaused, goToSlide]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) > 48) {
      if (deltaX < 0) handleNext();
      else handlePrev();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') handleNext();
    if (e.key === 'ArrowLeft') handlePrev();
  };

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured technology showcase"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHoveredOrFocused(true)}
      onMouseLeave={() => setIsHoveredOrFocused(false)}
      onFocusCapture={() => setIsHoveredOrFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setIsHoveredOrFocused(false);
        }
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full overflow-hidden bg-[#040b18] text-white min-h-[550px] sm:min-h-[600px] lg:min-h-[640px] flex flex-col justify-between"
    >
      {/* Full-Bleed Animated Background Slides Layer */}
      <div className="absolute inset-0">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? 'opacity-100 z-[1]' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.imageAlt}
                fill
                priority={index === 0}
                fetchPriority={index === 0 ? 'high' : 'low'}
                loading={index === 0 ? 'eager' : 'lazy'}
                sizes="100vw"
                placeholder="blur"
                className={`object-cover select-none ${slide.imagePosition} ${
                  isActive ? 'hero-ken-burns' : ''
                }`}
              />
            </div>
          );
        })}
      </div>

      {/* Multi-Stop Directional Editorial Scrim for Razor-Sharp Contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] bg-gradient-to-r from-[#040b18]/95 via-[#040b18]/75 sm:via-[#040b18]/65 lg:via-[#040b18]/50 to-[#040b18]/25 sm:to-transparent pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] bg-gradient-to-b from-[#040b18]/45 via-transparent to-[#040b18]/90 pointer-events-none"
      />

      {/* Subtle Ambient Brand Glow */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -left-24 z-[2] w-[460px] h-[460px] rounded-full bg-[#2563eb]/15 blur-[130px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-12 right-1/4 z-[2] w-[360px] h-[360px] rounded-full bg-[#6ec800]/10 blur-[130px] pointer-events-none"
      />

      {/* Polite SR-only live status */}
      <p className="visually-hidden" role="status" aria-live="polite" aria-atomic="true">
        {statusMessage}
      </p>

      {/* Main Active Slide Content — Aligned to 95% Site Width */}
      <div className="relative z-10 flex-1 flex items-center w-[95%] mx-auto pt-12 sm:pt-14 lg:pt-16 pb-8">
        <div
          key={activeSlide.id}
          role="group"
          aria-roledescription="slide"
          aria-label={`${activeIndex + 1} of ${totalSlides}`}
          className="hero-content-enter w-full flex flex-col lg:flex-row lg:items-end justify-between gap-10"
        >
          {/* Left Editorial Column */}
          <div className="max-w-2xl space-y-5 sm:space-y-6">
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 shadow-sm">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#7be000] shadow-[0_0_8px_#7be000] motion-safe:animate-pulse"
              />
              <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-white">
                {activeSlide.eyebrow}
              </span>
              <span aria-hidden="true" className="hidden sm:inline-block w-px h-3 bg-white/20" />
              <span className="hidden sm:inline text-[11px] font-semibold text-[#98eb34]">
                {activeSlide.eyebrowTag}
              </span>
            </div>

            {/* Display Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[58px] xl:text-[64px] font-semibold tracking-[-0.03em] text-white leading-[1.05] text-balance">
              {activeSlide.headlineTop}{' '}
              <span
                className={`block bg-gradient-to-r ${activeSlide.accentGradient} bg-clip-text text-transparent`}
              >
                {activeSlide.headlineAccent}
              </span>
            </h1>

            {/* Concise Value Proposition */}
            <p className="text-sm sm:text-base lg:text-[17px] text-slate-300/95 max-w-xl leading-relaxed font-normal">
              {activeSlide.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <Link
                href={activeSlide.primaryCta.href}
                className="group inline-flex items-center justify-center gap-2.5 h-12 sm:h-[52px] px-7 rounded-full bg-white hover:bg-[#7be000] text-[#061128] text-sm font-black tracking-tight shadow-[0_18px_42px_-12px_rgba(255,255,255,0.4)] hover:shadow-[0_18px_42px_-12px_rgba(123,224,0,0.55)] transition-all duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span>{activeSlide.primaryCta.label}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>

              <Link
                href={activeSlide.secondaryCta.href}
                className="inline-flex items-center justify-center gap-2 h-12 sm:h-[52px] px-7 rounded-full bg-white/10 hover:bg-white/15 backdrop-blur-md text-white border border-white/20 hover:border-white/35 text-sm font-bold tracking-tight transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span>{activeSlide.secondaryCta.label}</span>
              </Link>
            </div>

            {/* Precision Metrics Ledger */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-6 border-t border-white/15 max-w-md">
              <div>
                <p className="text-xl sm:text-2xl font-black text-white tabular-nums tracking-tight">
                  100%
                </p>
                <p className="text-[11px] sm:text-xs text-slate-300 mt-0.5 flex items-center gap-1.5">
                  <ShieldCheck
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-[#7be000] shrink-0 hidden sm:inline"
                  />
                  <span>Authentic OEM</span>
                </p>
              </div>

              <div>
                <p className="text-xl sm:text-2xl font-black text-white tabular-nums tracking-tight">
                  2-Year
                </p>
                <p className="text-[11px] sm:text-xs text-slate-300 mt-0.5 flex items-center gap-1.5">
                  <Truck
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-brand-400 shrink-0 hidden sm:inline"
                  />
                  <span>Full Warranty</span>
                </p>
              </div>

              <div>
                <p className="text-xl sm:text-2xl font-black text-white tabular-nums tracking-tight">
                  4.9/5
                </p>
                <p className="text-[11px] sm:text-xs text-slate-300 mt-0.5 flex items-center gap-1.5">
                  <Star
                    aria-hidden="true"
                    className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0 hidden sm:inline"
                  />
                  <span>Verified Rating</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Bottom Floating Glass Hardware Spotlight Card (Desktop) */}
          <div className="hidden lg:block shrink-0 w-[340px] xl:w-[360px]">
            <Link
              href={activeSlide.featuredCard.href}
              className="group block rounded-[24px] bg-[#061128]/80 hover:bg-[#081938]/90 backdrop-blur-xl border border-white/15 hover:border-[#8be31a]/45 p-5 shadow-[0_26px_60px_-14px_rgba(0,0,0,0.72)] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white space-y-4"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#98eb34]">
                  <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#7be000]" />
                  {activeSlide.featuredCard.badge}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[11px] font-black text-white tabular-nums">
                  {activeSlide.featuredCard.priceLabel}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-base font-black text-white tracking-tight truncate group-hover:text-[#98eb34] transition-colors">
                    {activeSlide.featuredCard.title}
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5 mt-2">
                    {activeSlide.featuredCard.specs.map((spec) => (
                      <span
                        key={spec}
                        className="px-2 py-0.5 rounded-md bg-white/10 text-[10px] font-semibold text-slate-200"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                <span className="w-10 h-10 rounded-xl bg-white text-[#081f4d] group-hover:bg-[#7be000] flex items-center justify-center shrink-0 transition-colors duration-150">
                  <ArrowUpRight
                    aria-hidden="true"
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Editorial Chapter Dock — Aligned to 95% Width */}
      <div className="relative z-10 w-[95%] mx-auto pb-5 sm:pb-6">
        <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/10">
          {/* Desktop Interactive Chapter Tabs with Synced Progress Bars */}
          <nav
            aria-label="Choose a showcase chapter"
            className="hidden md:grid grid-cols-4 gap-3 flex-1 max-w-3xl"
          >
            {HERO_SLIDES.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goToSlide(index, true)}
                  aria-current={isActive ? 'true' : undefined}
                  className="group text-left py-1.5 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-lg space-y-2"
                >
                  <div className="flex items-center gap-2 text-[11px] font-bold">
                    <span
                      className={`font-mono tabular-nums transition-colors ${
                        isActive ? 'text-[#98eb34]' : 'text-slate-500 group-hover:text-slate-300'
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <span
                      className={`truncate transition-colors ${
                        isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'
                      }`}
                    >
                      {slide.chapterLabel}
                    </span>
                  </div>

                  <span className="relative block h-1 w-full rounded-full bg-white/15 overflow-hidden">
                    {isActive && (
                      <span
                        key={`chapter-progress-${activeIndex}`}
                        className={`absolute inset-0 rounded-full bg-gradient-to-r from-[#7be000] to-white ${
                          prefersReducedMotion
                            ? 'scale-x-100'
                            : `hero-progress-fill ${
                                isAutoplayPaused ? 'hero-progress-paused' : ''
                              }`
                        }`}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Compact Mobile Progress Indicators */}
          <div className="flex md:hidden items-center gap-3">
            <span className="text-[11px] font-mono font-bold text-slate-300 tabular-nums select-none">
              0{activeIndex + 1} <span className="text-slate-600">/</span> 0{totalSlides}
            </span>
            <div className="flex items-center gap-1.5">
              {HERO_SLIDES.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goToSlide(index, true)}
                    aria-label={`Go to slide ${index + 1}`}
                    className="py-2 px-0.5"
                  >
                    <span
                      className={`relative block h-1.5 rounded-full overflow-hidden transition-all duration-300 ${
                        isActive ? 'w-10 bg-white/25' : 'w-4 bg-white/20'
                      }`}
                    >
                      {isActive && (
                        <span
                          key={`mobile-progress-${activeIndex}`}
                          className={`absolute inset-0 rounded-full bg-gradient-to-r from-[#7be000] to-white ${
                            prefersReducedMotion
                              ? 'scale-x-100'
                              : `hero-progress-fill ${
                                  isAutoplayPaused ? 'hero-progress-paused' : ''
                                }`
                          }`}
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Pause / Prev / Next Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsPausedByUser((p) => !p)}
              aria-label={isPausedByUser ? 'Resume automatic slideshow' : 'Pause automatic slideshow'}
              aria-pressed={isPausedByUser}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-white flex items-center justify-center transition touch-manipulation active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {isPausedByUser ? (
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" aria-hidden="true" />
              ) : (
                <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-white flex items-center justify-center transition touch-manipulation active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-white flex items-center justify-center transition touch-manipulation active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Hairline Bottom Accent Separator */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none"
      />
    </section>
  );
}
