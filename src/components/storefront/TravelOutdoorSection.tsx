'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  Heart,
  Star,
} from 'lucide-react';
import { IProduct } from '@/types';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/lib/utils';
import travelOutdoorBannerImg from '../../../public/assets/travel-outdoor-banner.jpg';

interface TravelGadgetItem {
  product: IProduct;
  badge?: string;
}

function createTravelItem(data: {
  id: string;
  name: string;
  slug: string;
  brand: string;
  image: string;
  regularPrice: number;
  rating: number;
  reviewCount: number;
  badge?: string;
}): TravelGadgetItem {
  const now = new Date().toISOString();
  return {
    badge: data.badge,
    product: {
      _id: data.id,
      name: data.name,
      slug: data.slug,
      sku: data.id.toUpperCase(),
      brand: data.brand,
      category: {
        _id: 'cameras-photography',
        name: 'Travel & Outdoor',
        slug: 'cameras-photography',
      },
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
      currency: 'USD',
      stockQuantity: 28,
      hasVariants: false,
      status: 'active',
      isFeatured: true,
      rating: data.rating,
      reviewCount: data.reviewCount,
      tags: ['Travel', 'Outdoor'],
      createdAt: now,
      updatedAt: now,
    },
  };
}

const TRAVEL_OUTDOOR_ITEMS: TravelGadgetItem[] = [
  createTravelItem({
    id: 'travel-hd-monocular-scope',
    name: 'High-Power HD Monocular Telescope With Smartphone Mount',
    slug: 'sony-wh1000xm5-wireless-noise-cancelling-silver',
    brand: 'OptiTrail',
    image: '/assets/travel-outdoor/monocular-telescope.jpg',
    regularPrice: 29.97,
    rating: 4.8,
    reviewCount: 34,
    badge: 'Field Optics',
  }),
  createTravelItem({
    id: 'travel-buddy-car-dash-cam',
    name: 'Buddy — 2.5 Inch HD Camera Recorder Car Dash Cam With Night Vision',
    slug: 'sony-wh1000xm5-wireless-noise-cancelling-silver',
    brand: 'Buddy',
    image: '/assets/travel-outdoor/car-dash-cam.jpg',
    regularPrice: 29.99,
    rating: 4.7,
    reviewCount: 52,
    badge: 'Road Ready',
  }),
  createTravelItem({
    id: 'travel-16mp-action-cam',
    name: '16MP Wi-Fi Waterproof Action Sport Camera & Accessories',
    slug: 'sony-playstation-5-pro-console-2tb',
    brand: 'ApexCam',
    image: '/assets/travel-outdoor/action-sport-cam.jpg',
    regularPrice: 50.99,
    rating: 4.9,
    reviewCount: 41,
    badge: 'Waterproof 4K',
  }),
  createTravelItem({
    id: 'travel-canon-rebel-t100',
    name: 'Canon EOS Rebel T100 DSLR Camera With EF-S 18-55mm Lens',
    slug: 'iphone-16-pro-max-natural-titanium',
    brand: 'Canon',
    image: '/assets/travel-outdoor/canon-rebel-dslr.jpg',
    regularPrice: 379.0,
    rating: 4.9,
    reviewCount: 89,
    badge: 'Flagship Kit',
  }),
  createTravelItem({
    id: 'travel-flex-tripod-kit',
    name: 'FlexGrip All-Terrain Travel Tripod With Wireless Shutter',
    slug: 'iphone-16-pro-max-natural-titanium',
    brand: 'NomadGear',
    image: '/assets/travel-outdoor/travel-tripod-kit.jpg',
    regularPrice: 34.99,
    rating: 4.8,
    reviewCount: 27,
    badge: 'Ultra-Light',
  }),
  createTravelItem({
    id: 'travel-creator-rig-kit',
    name: 'Dual-Mount Action & DSLR Adventure Creator Rig Bundle',
    slug: 'macbook-pro-16-m3-max-space-black',
    brand: 'PeakMount',
    image: '/assets/travel-outdoor/creator-rig-kit.jpg',
    regularPrice: 149.0,
    rating: 4.9,
    reviewCount: 19,
    badge: 'Pro Bundle',
  }),
];

export default function TravelOutdoorSection() {
  const router = useRouter();
  const { addItem, toggleWishlist, isInWishlist } = useCart();
  const [offset, setOffset] = useState(0);

  const visibleFour = Array.from(
    { length: 4 },
    (_, i) => TRAVEL_OUTDOOR_ITEMS[(offset + i) % TRAVEL_OUTDOOR_ITEMS.length]
  );

  const handlePrev = () => {
    setOffset((prev) => (prev === 0 ? TRAVEL_OUTDOOR_ITEMS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setOffset((prev) => (prev + 1) % TRAVEL_OUTDOOR_ITEMS.length);
  };

  const handleBuyNow = (product: IProduct) => {
    addItem(product, product.variants?.[0] || null, 1);
    router.push('/checkout');
  };

  return (
    <section
      aria-labelledby="travel-outdoor-heading"
      className="relative py-16 sm:py-20 bg-[#f4f6f9] border-b border-slate-200/80 overflow-hidden"
    >
      <div className="w-[95%] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Left Portrait Travel & Camera Lifestyle Banner */}
          <div className="lg:col-span-3 2xl:col-span-2 group relative rounded-[24px] overflow-hidden bg-[#f7c800] border border-black/[0.08] shadow-[0_22px_50px_-18px_rgba(8,31,77,0.26)] min-h-[280px] sm:min-h-[320px] lg:min-h-full flex flex-col justify-between">
            <Image
              src={travelOutdoorBannerImg}
              alt="Travel photographer capturing a moment with a vibrant yellow camera"
              fill
              loading="lazy"
              placeholder="blur"
              sizes="(max-width: 1024px) 100vw, 24vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05] select-none"
            />

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#061128]/25 via-transparent to-[#061128]/85 pointer-events-none"
            />

            <div className="relative z-10 p-4 sm:p-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#061128]/90 backdrop-blur-md text-white text-[10px] font-extrabold uppercase tracking-[0.14em] border border-white/15 shadow-md">
                <Compass className="w-3.5 h-3.5 text-[#8be31a]" aria-hidden="true" />
                Travel &amp; Outdoor
              </span>
            </div>

            <div className="relative z-10 p-4 sm:p-5 pt-0">
              <div className="rounded-2xl bg-[#061128]/85 backdrop-blur-xl border border-white/15 p-4 text-white space-y-2.5 shadow-xl">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#98eb34]">
                    Expedition Tech
                  </p>
                  <p className="text-sm font-extrabold leading-snug mt-0.5">
                    Capture Every Horizon.
                  </p>
                  <p className="text-[11px] text-slate-300/90 mt-1 leading-relaxed">
                    Action optics, HD dash cams &amp; trail-ready DSLR kits.
                  </p>
                </div>

                <Link
                  href="/products?search=Outdoor+Travel"
                  className="group/cta inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#98eb34] hover:text-white transition-colors"
                >
                  <span>Explore Outdoor Gear</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="w-3.5 h-3.5 transition-transform duration-150 group-hover/cta:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Main 4-Card Travel Outdoor Gadgets Showcase */}
          <div className="lg:col-span-9 2xl:col-span-10 flex flex-col justify-between min-w-0">
            {/* Editorial Header Strip */}
            <div className="space-y-3 mb-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2
                  id="travel-outdoor-heading"
                  className="text-xl sm:text-2xl font-black text-slate-950 tracking-[-0.025em] leading-snug"
                >
                  Travel Outdoor <span className="text-[#081f4d]">Gadgets</span>
                </h2>

                <div className="flex items-center gap-4">
                  {/* Signature Halo Dot Page Controls */}
                  <div
                    role="group"
                    aria-label="Travel Outdoor carousel pages"
                    className="hidden sm:flex items-center gap-1.5"
                  >
                    {[0, 2, 4].map((startIdx, dotIdx) => {
                      const isActive = offset === startIdx || offset === startIdx + 1;
                      return (
                        <button
                          key={startIdx}
                          type="button"
                          onClick={() => setOffset(startIdx)}
                          aria-label={`Show Travel Outdoor set ${dotIdx + 1}`}
                          aria-pressed={isActive}
                          className={`w-5 h-5 rounded-full flex items-center justify-center transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
                            isActive ? 'bg-slate-300/80' : 'hover:bg-slate-200/70'
                          }`}
                        >
                          <span
                            className={`rounded-full transition-all ${
                              isActive ? 'w-2 h-2 bg-[#081f4d]' : 'w-1.5 h-1.5 bg-slate-400'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>

                  <Link
                    href="/products?search=Outdoor+Travel"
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

              {/* Signature Short Underline Accent Bar */}
              <div className="relative h-[2px] w-full bg-slate-200/80 rounded-full overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-36 sm:w-44 rounded-full bg-gradient-to-r from-[#081f4d] via-[#081f4d] to-[#6ec800]"
                />
              </div>
            </div>

            {/* 4-Card Interactive Stage with Floating Circular Arrows */}
            <div className="relative flex-1">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous Travel Outdoor products"
                className="absolute left-1.5 sm:-left-3 top-[32%] -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/95 hover:bg-[#081f4d] text-[#081f4d] hover:text-white border border-slate-200/90 hover:border-[#081f4d] shadow-[0_8px_22px_rgba(8,31,77,0.16)] flex items-center justify-center touch-manipulation transition-all duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d]"
              >
                <ChevronLeft className="w-4 h-4 stroke-[2.25]" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next Travel Outdoor products"
                className="absolute right-1.5 sm:-right-3 top-[32%] -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/95 hover:bg-[#081f4d] text-[#081f4d] hover:text-white border border-slate-200/90 hover:border-[#081f4d] shadow-[0_8px_22px_rgba(8,31,77,0.16)] flex items-center justify-center touch-manipulation transition-all duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d]"
              >
                <ChevronRight className="w-4 h-4 stroke-[2.25]" aria-hidden="true" />
              </button>

              <div
                key={`travel-offset-${offset}`}
                className="hero-content-enter grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 xl:gap-5 h-full"
              >
                {visibleFour.map(({ product, badge }) => {
                  const imgUrl = product.images?.[0]?.url || '/placeholder.png';
                  const price = product.salePrice ?? product.regularPrice;
                  const isFav = isInWishlist(product._id);

                  return (
                    <article
                      key={product._id}
                      className="group relative bg-white rounded-2xl border border-slate-200/85 hover:border-[#081f4d]/25 shadow-[0_6px_22px_-12px_rgba(8,31,77,0.10)] hover:shadow-[0_22px_44px_-14px_rgba(8,31,77,0.20)] hover:-translate-y-1 transition-all duration-300 p-4 flex flex-col justify-between"
                    >
                      <div>
                        {/* Clean Square Studio Media Frame */}
                        <div className="relative aspect-square w-full rounded-xl bg-slate-50/90 overflow-hidden mb-4">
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
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.06] select-none"
                            />
                          </Link>

                          {/* Subtle Category Micro-Tag */}
                          {badge && (
                            <span className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded-md bg-white/95 backdrop-blur-sm border border-slate-200/80 text-[#081f4d] text-[9.5px] font-extrabold tracking-wide shadow-sm pointer-events-none">
                              {badge}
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
                            className={`absolute top-2 right-2 z-10 w-7 h-7 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-slate-200/80 flex items-center justify-center shadow-sm transition-all active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
                              isFav
                                ? 'text-rose-500 opacity-100'
                                : 'text-slate-400 hover:text-slate-800 opacity-0 group-hover:opacity-100 focus-visible:opacity-100'
                            }`}
                          >
                            <Heart
                              aria-hidden="true"
                              className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`}
                            />
                          </button>
                        </div>

                        {/* Fixed-Height Centered 2-Line Title */}
                        <h3 className="text-[13px] font-bold text-slate-900 leading-snug line-clamp-2 min-h-[2.35rem] text-center px-0.5">
                          <Link
                            href={`/products/${product.slug}`}
                            className="hover:text-[#081f4d] group-hover:text-[#081f4d] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] rounded"
                          >
                            {product.name}
                          </Link>
                        </h3>

                        {/* Rating Micro-Row */}
                        <div className="flex items-center justify-center gap-1 mt-1.5 text-[11px] text-slate-500 tabular-nums">
                          <Star
                            aria-hidden="true"
                            className="w-3 h-3 fill-amber-400 text-amber-400"
                          />
                          <span className="font-bold text-slate-700">
                            {(product.rating || 4.8).toFixed(1)}
                          </span>
                          <span aria-hidden="true" className="text-slate-300">
                            &bull;
                          </span>
                          <span>{product.reviewCount} reviews</span>
                        </div>

                        {/* Centered Bold USD Price */}
                        <div className="mt-2.5 text-center">
                          <span className="text-[15px] font-black text-slate-950 tabular-nums tracking-tight">
                            {formatCurrency(price)}{' '}
                            <span className="text-[11.5px] font-extrabold text-slate-700">USD</span>
                          </span>
                        </div>
                      </div>

                      {/* Razor-Aligned Bottom Pill CTA (Buy Now) */}
                      <div className="mt-4">
                        <button
                          type="button"
                          onClick={() => handleBuyNow(product)}
                          className="w-full h-10 rounded-full bg-white hover:bg-[#081f4d] border-[1.5px] border-[#081f4d] text-[#081f4d] hover:text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d]"
                        >
                          <span>Buy Now</span>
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
