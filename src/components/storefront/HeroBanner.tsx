'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image, { StaticImageData } from 'next/image';
import {
  ArrowRight,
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
  eyebrow: string;
  eyebrowTag: string;
  headlineTop: string;
  headlineAccent: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  featuredCard: {
    badge: string;
    title: string;
    subtitle: string;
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
      title: 'MacBook Pro 16" M3 Max',
      subtitle: 'Space Black · Ready for Same-Day Dispatch',
      href: '/products/macbook-pro-16-m3-max-space-black',
    },
    image: heroBanner1,
    imageAlt: 'Flagship aluminum laptop illuminated on a dark minimalist studio surface',
    imagePosition: 'object-[76%_center] sm:object-[70%_center] lg:object-center',
    accentGradient: 'from-white via-blue-100 to-[#98eb34]',
  },
  {
    id: 'flagship-smartphones',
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
      title: 'iPhone 16 Pro Max Titanium',
      subtitle: '256GB Unlocked · 2-Year Hardware Warranty',
      href: '/products/iphone-16-pro-max-natural-titanium',
    },
    image: heroBanner2,
    imageAlt: 'Matte graphite triple-camera flagship smartphone in dark studio lighting',
    imagePosition: 'object-[78%_center] sm:object-[74%_center] lg:object-center',
    accentGradient: 'from-white via-sky-200 to-brand-400',
  },
  {
    id: 'creator-optics',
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
      title: 'Canon EOS R6 Mark II',
      subtitle: 'Full-Frame 4K 60p · Authorized Official Stock',
      href: '/products/canon-eos-r6-mark-ii-mirrorless-camera',
    },
    image: heroBanner3,
    imageAlt: 'Full-frame mirrorless camera and prime lenses arranged on dark slate',
    imagePosition: 'object-[72%_center] sm:object-[68%_center] lg:object-center',
    accentGradient: 'from-white via-slate-100 to-[#98eb34]',
  },
  {
    id: 'drones-smart-tech',
    eyebrow: 'Drones & Connected Living',
    eyebrowTag: 'Trending Innovation',
    headlineTop: 'Smarter Tech For',
    headlineAccent: 'Home & Beyond.',
    description:
      'From 4K stabilized aerial drones and travel outdoor gadgets to smart thermostats, biometric locks, and intelligent home automation.',
    primaryCta: { label: 'Shop Smart Home', href: '/categories/smart-home' },
    secondaryCta: { label: 'Explore Drones', href: '/products?search=Drones' },
    featuredCard: {
      badge: 'Trending Now',
      title: 'Smart Home & Aerial Tech',
      subtitle: 'Matter Compatible · 24/7 Support Included',
      href: '/categories/smart-home',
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

  // Respect OS reduced-motion preference for auto-advance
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

  // Auto-advance timer synced to the exact remaining ms of the CSS progress bar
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

  // Touch swipe support on mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) > 48) {
      if (deltaX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured technology showcase"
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
      className="relative w-full overflow-hidden bg-[#040b1b] text-white min-h-[560px] sm:min-h-[620px] lg:min-h-[670px] flex flex-col justify-between"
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

      {/* Directional Editorial Scrim for Razor-Sharp Typography Contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] bg-gradient-to-r from-[#040b1b]/95 via-[#040b1b]/75 sm:via-[#040b1b]/65 lg:via-[#040b1b]/55 to-[#040b1b]/30 sm:to-transparent pointer-events-none"
      />

      {/* Top & Bottom Edge Framing Vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] bg-gradient-to-b from-[#040b1b]/50 via-transparent to-[#040b1b]/85 pointer-events-none"
      />

      {/* Subtle Ambient Brand Glow */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -left-24 z-[2] w-[460px] h-[460px] rounded-full bg-brand-600/15 blur-[130px] pointer-events-none"
      />

      {/* Polite status region for assistive technologies (only announces user-initiated changes) */}
      <p className="visually-hidden" role="status" aria-live="polite" aria-atomic="true">
        {statusMessage}
      </p>

      {/* Main Active Slide Content */}
      <div className="relative z-10 flex-1 flex items-center w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 lg:pt-20 pb-8">
        <div
          key={activeSlide.id}
          role="group"
          aria-roledescription="slide"
          aria-label={`${activeIndex + 1} of ${totalSlides}`}
          className="hero-content-enter w-full flex flex-col lg:flex-row lg:items-end justify-between gap-10"
        >
          {/* Left Editorial Column */}
          <div className="max-w-xl space-y-5 sm:space-y-6">
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.08] backdrop-blur-md border border-white/[0.15] shadow-sm">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#7be000] shadow-[0_0_8px_#7be000] motion-safe:animate-pulse"
              />
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-white/95">
                {activeSlide.eyebrow}
              </span>
              <span aria-hidden="true" className="hidden sm:inline-block w-px h-3 bg-white/20" />
              <span className="hidden sm:inline text-[11px] font-medium text-slate-300">
                {activeSlide.eyebrowTag}
              </span>
            </div>

            {/* Display Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-black tracking-[-0.03em] text-white leading-[1.05] text-balance">
              {activeSlide.headlineTop}{' '}
              <span
                className={`block bg-gradient-to-r ${activeSlide.accentGradient} bg-clip-text text-transparent`}
              >
                {activeSlide.headlineAccent}
              </span>
            </h1>

            {/* Concise Value Proposition */}
            <p className="text-sm sm:text-base lg:text-[17px] text-slate-300/95 max-w-lg leading-relaxed font-normal">
              {activeSlide.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <Link
                href={activeSlide.primaryCta.href}
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white hover:bg-slate-100 text-[#081f4d] text-sm font-extrabold tracking-tight shadow-[0_16px_38px_-10px_rgba(255,255,255,0.35)] transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span>{activeSlide.primaryCta.label}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>

              <Link
                href={activeSlide.secondaryCta.href}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] backdrop-blur-md text-white border border-white/[0.18] hover:border-white/30 text-sm font-bold tracking-tight transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span>{activeSlide.secondaryCta.label}</span>
              </Link>
            </div>

            {/* Precision Metrics Strip */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-6 border-t border-white/[0.12] max-w-md">
              <div>
                <p className="text-xl sm:text-2xl font-black text-white tabular-nums tracking-tight">
                  100%
                </p>
                <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5 flex items-center gap-1">
                  <ShieldCheck
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-[#7be000] shrink-0 hidden sm:inline"
                  />
                  <span>Authentic Gear</span>
                </p>
              </div>

              <div>
                <p className="text-xl sm:text-2xl font-black text-white tabular-nums tracking-tight">
                  2-Year
                </p>
                <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5 flex items-center gap-1">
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
                <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5 flex items-center gap-1">
                  <Star
                    aria-hidden="true"
                    className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0 hidden sm:inline"
                  />
                  <span>Verified Rating</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Bottom Floating Glass Hardware Callout (Desktop) */}
          <div className="hidden lg:block shrink-0">
            <Link
              href={activeSlide.featuredCard.href}
              className="group flex items-center gap-4 bg-[#061128]/75 hover:bg-[#081938]/90 backdrop-blur-xl border border-white/[0.14] hover:border-white/25 rounded-2xl p-4 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.65)] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#7be000]" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#98eb34]">
                    {activeSlide.featuredCard.badge}
                  </span>
                </div>
                <p className="text-sm font-extrabold text-white tracking-tight">
                  {activeSlide.featuredCard.title}
                </p>
                <p className="text-[11px] text-slate-300/90">
                  {activeSlide.featuredCard.subtitle}
                </p>
              </div>

              <span className="w-10 h-10 rounded-xl bg-white text-[#081f4d] group-hover:bg-[#7be000] flex items-center justify-center shrink-0 transition-colors duration-150">
                <ArrowRight
                  aria-hidden="true"
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Carousel Controls Dock */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6 sm:pb-7">
        <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/[0.08]">
          {/* Slide Progress Markers + Counter */}
          <div className="flex items-center gap-4">
            <span className="text-[11px] font-mono font-bold text-slate-300 tabular-nums tracking-wider select-none">
              0{activeIndex + 1} <span className="text-slate-600">/</span> 0{totalSlides}
            </span>

            <nav aria-label="Choose a slide" className="flex items-center gap-1.5">
              {HERO_SLIDES.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goToSlide(index, true)}
                    aria-current={isActive ? 'true' : undefined}
                    aria-label={`Go to slide ${index + 1} of ${totalSlides}: ${slide.eyebrow}`}
                    className="group py-3 px-1 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded"
                  >
                    <span
                      className={`relative block h-1.5 rounded-full overflow-hidden transition-all duration-300 ${
                        isActive
                          ? 'w-12 sm:w-16 bg-white/25'
                          : 'w-5 sm:w-6 bg-white/20 group-hover:bg-white/40'
                      }`}
                    >
                      {isActive && (
                        <span
                          key={`progress-${activeIndex}`}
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
          </div>

          {/* Previous / Pause-Play / Next Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPausedByUser((p) => !p)}
              aria-label={isPausedByUser ? 'Resume automatic slideshow' : 'Pause automatic slideshow'}
              aria-pressed={isPausedByUser}
              className="w-9 h-9 rounded-full bg-white/[0.08] hover:bg-white/[0.16] backdrop-blur-md border border-white/[0.14] text-white/90 hover:text-white flex items-center justify-center transition touch-manipulation active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
              className="w-9 h-9 rounded-full bg-white/[0.08] hover:bg-white/[0.16] backdrop-blur-md border border-white/[0.14] text-white/90 hover:text-white flex items-center justify-center transition touch-manipulation active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="w-9 h-9 rounded-full bg-white/[0.08] hover:bg-white/[0.16] backdrop-blur-md border border-white/[0.14] text-white/90 hover:text-white flex items-center justify-center transition touch-manipulation active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
