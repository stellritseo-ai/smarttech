'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Bell, Check, ChevronLeft, ChevronRight, Heart, Star } from 'lucide-react';
import { IProduct } from '@/types';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/lib/utils';

interface ColorSwatch {
  name: string;
  hex: string;
}

interface DualShowcaseItem {
  product: IProduct;
  isOnSale: boolean;
  isSoldOut?: boolean;
  hasFromPrice?: boolean;
  showComparePrice?: boolean;
  showReviews?: boolean;
  swatches: ColorSwatch[];
}

function createItem(data: {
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
  isOnSale: boolean;
  isSoldOut?: boolean;
  hasFromPrice?: boolean;
  showComparePrice?: boolean;
  showReviews?: boolean;
  swatches: ColorSwatch[];
}): DualShowcaseItem {
  const now = new Date().toISOString();
  return {
    isOnSale: data.isOnSale,
    isSoldOut: data.isSoldOut,
    hasFromPrice: data.hasFromPrice,
    showComparePrice: data.showComparePrice,
    showReviews: data.showReviews,
    swatches: data.swatches,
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
      stockQuantity: data.isSoldOut ? 0 : 20,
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

const DRONE_ITEMS: DualShowcaseItem[] = [
  createItem({
    id: 'drone-stunt-four-axis',
    name: 'Remote Control Stunt Drone Four-Axis Aircraft — Blue',
    slug: 'canon-eos-r6-mark-ii-mirrorless-camera',
    brand: 'AeroTech',
    categorySlug: 'drones',
    image: '/assets/drones-pets/drone-stunt.jpg',
    regularPrice: 55.62,
    rating: 4.8,
    reviewCount: 7,
    isOnSale: false,
    hasFromPrice: true,
    showReviews: false,
    swatches: [
      { name: 'Cobalt Blue', hex: '#2563eb' },
      { name: 'Crimson Red', hex: '#ef4444' },
    ],
  }),
  createItem({
    id: 'drone-s136-gps-4k',
    name: 'Foldable Quadcopter S136 GPS RC Drone With 4K HD Dual Camera',
    slug: 'canon-eos-r6-mark-ii-mirrorless-camera',
    brand: 'SkyPro',
    categorySlug: 'drones',
    image: '/assets/drones-pets/drone-gps-4k.jpg',
    regularPrice: 129.99,
    salePrice: 102.99,
    rating: 5.0,
    reviewCount: 1,
    isOnSale: true,
    showReviews: true,
    swatches: [],
  }),
  createItem({
    id: 'drone-sowofa-mini-rc',
    name: 'SOWOFA Mini RC War-Plane With WiFi 720p HD Camera — RTF',
    slug: 'canon-eos-r6-mark-ii-mirrorless-camera',
    brand: 'SOWOFA',
    categorySlug: 'drones',
    image: '/assets/drones-pets/drone-mini-rc.jpg',
    regularPrice: 139.99,
    salePrice: 109.99,
    rating: 4.9,
    reviewCount: 5,
    isOnSale: true,
    showReviews: false,
    swatches: [],
  }),
  createItem({
    id: 'drone-pro-gimbal-4k',
    name: 'AeroPro 4K 3-Axis Gimbal Foldable Camera Drone — 40-Min Flight',
    slug: 'canon-eos-r6-mark-ii-mirrorless-camera',
    brand: 'AeroPro',
    categorySlug: 'drones',
    image: '/assets/drones-pets/drone-pro-gimbal.jpg',
    regularPrice: 299.99,
    salePrice: 249.99,
    rating: 4.9,
    reviewCount: 14,
    isOnSale: true,
    hasFromPrice: true,
    showReviews: true,
    swatches: [
      { name: 'Arctic White', hex: '#f1f5f9' },
      { name: 'Stealth Black', hex: '#0f172a' },
    ],
  }),
];

const PET_GADGET_ITEMS: DualShowcaseItem[] = [
  createItem({
    id: 'pet-paw-cleaner-cup',
    name: 'Dog Paw Cleaner Cup Clean Brush Soft Silicone Pet Washer',
    slug: 'sonos-era-300-dolby-atmos-white',
    brand: 'PawTech',
    categorySlug: 'pet-gadgets',
    image: '/assets/drones-pets/pet-paw-cleaner.jpg',
    regularPrice: 32.69,
    salePrice: 23.35,
    rating: 5.0,
    reviewCount: 6,
    isOnSale: true,
    hasFromPrice: true,
    showComparePrice: true,
    showReviews: true,
    swatches: [
      { name: 'Ice White', hex: '#f8fafc' },
      { name: 'Sky Tint', hex: '#bae6fd' },
      { name: 'Soft Sage', hex: '#d9f99d' },
    ],
  }),
  createItem({
    id: 'pet-solar-robot-dog',
    name: 'Solar Robot Assembly Toy With Running Electronic Pet Dog',
    slug: 'sonos-era-300-dolby-atmos-white',
    brand: 'RoboPet',
    categorySlug: 'pet-gadgets',
    image: '/assets/drones-pets/pet-robot-toy.jpg',
    regularPrice: 62.37,
    salePrice: 13.99,
    rating: 4.8,
    reviewCount: 9,
    isOnSale: true,
    isSoldOut: true,
    showComparePrice: true,
    showReviews: false,
    swatches: [{ name: 'Solar Yellow', hex: '#facc15' }],
  }),
  createItem({
    id: 'pet-led-collar-tag',
    name: 'Pet Dog LED Light Lamp Tag Collar Pendant Night Glow',
    slug: 'sonos-era-300-dolby-atmos-white',
    brand: 'LumiPet',
    categorySlug: 'pet-gadgets',
    image: '/assets/drones-pets/pet-led-collar.jpg',
    regularPrice: 20.23,
    salePrice: 14.45,
    rating: 5.0,
    reviewCount: 1,
    isOnSale: true,
    hasFromPrice: true,
    showComparePrice: true,
    showReviews: true,
    swatches: [
      { name: 'Pure White', hex: '#f8fafc' },
      { name: 'Signal Red', hex: '#ef4444' },
      { name: 'Neon Green', hex: '#6ec800' },
    ],
  }),
  createItem({
    id: 'pet-smart-wifi-feeder',
    name: 'Smart Auto Pet Feeder & HD Treat Camera — Wi-Fi App Control',
    slug: 'sonos-era-300-dolby-atmos-white',
    brand: 'SmartPet',
    categorySlug: 'pet-gadgets',
    image: '/assets/drones-pets/pet-smart-feeder.jpg',
    regularPrice: 109.99,
    salePrice: 89.99,
    rating: 4.9,
    reviewCount: 19,
    isOnSale: true,
    hasFromPrice: true,
    showComparePrice: true,
    showReviews: true,
    swatches: [
      { name: 'Matte White', hex: '#f1f5f9' },
      { name: 'Charcoal', hex: '#1e293b' },
    ],
  }),
];

export default function DronesPetGadgetsSection() {
  const { addItem, toggleWishlist, isInWishlist } = useCart();

  const [droneOffset, setDroneOffset] = useState(0);
  const [petOffset, setPetOffset] = useState(0);
  const [selectedSwatches, setSelectedSwatches] = useState<Record<string, number>>({});
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});
  const [notifiedIds, setNotifiedIds] = useState<Record<string, boolean>>({});

  const getWindowOfThree = (items: DualShowcaseItem[], offset: number) => {
    return Array.from({ length: 3 }, (_, i) => items[(offset + i) % items.length]);
  };

  const handleQuickAdd = (product: IProduct) => {
    addItem(product, product.variants?.[0] || null, 1);
    setAddedIds((prev) => ({ ...prev, [product._id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product._id]: false }));
    }, 1500);
  };

  const handleNotifyMe = (productId: string) => {
    setNotifiedIds((prev) => ({ ...prev, [productId]: true }));
  };

  const renderPanel = (config: {
    id: string;
    title: string;
    viewAllHref: string;
    items: DualShowcaseItem[];
    offset: number;
    setOffset: React.Dispatch<React.SetStateAction<number>>;
  }) => {
    const visibleThree = getWindowOfThree(config.items, config.offset);

    const handlePrev = () => {
      config.setOffset((prev) => (prev === 0 ? config.items.length - 1 : prev - 1));
    };

    const handleNext = () => {
      config.setOffset((prev) => (prev + 1) % config.items.length);
    };

    return (
      <div className="flex flex-col">
        {/* Signature Centered-Title-With-Flanking-Lines Header */}
        <div className="flex items-center gap-3 sm:gap-4 mb-6">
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

        {/* 3-Card Interactive Showcase Stage with Floating Circular Arrows */}
        <div className="relative flex-1">
          <button
            type="button"
            onClick={handlePrev}
            aria-label={`Previous ${config.title}`}
            className="absolute -left-2 sm:-left-3 top-[28%] -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/95 hover:bg-[#081f4d] text-[#081f4d] hover:text-white border border-slate-200/90 hover:border-[#081f4d] shadow-[0_8px_22px_rgba(8,31,77,0.14)] flex items-center justify-center touch-manipulation transition-all duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d]"
          >
            <ChevronLeft className="w-4 h-4 stroke-[2.25]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label={`Next ${config.title}`}
            className="absolute -right-2 sm:-right-3 top-[28%] -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/95 hover:bg-[#081f4d] text-[#081f4d] hover:text-white border border-slate-200/90 hover:border-[#081f4d] shadow-[0_8px_22px_rgba(8,31,77,0.14)] flex items-center justify-center touch-manipulation transition-all duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d]"
          >
            <ChevronRight className="w-4 h-4 stroke-[2.25]" aria-hidden="true" />
          </button>

          {/* 3-Column Symmetrical Product Grid */}
          <div
            key={`${config.id}-offset-${config.offset}`}
            className="hero-content-enter grid grid-cols-1 sm:grid-cols-3 gap-4 h-full"
          >
            {visibleThree.map((item) => {
              const {
                product,
                isOnSale,
                isSoldOut,
                hasFromPrice,
                showComparePrice,
                showReviews,
                swatches,
              } = item;
              const imgUrl = product.images?.[0]?.url || '/placeholder.png';
              const currentPrice = product.salePrice || product.regularPrice;
              const activeSwatchIdx = selectedSwatches[product._id] ?? 0;
              const isFav = isInWishlist(product._id);
              const isAdded = Boolean(addedIds[product._id]);
              const isNotified = Boolean(notifiedIds[product._id]);
              const filledStars = Math.round(product.rating || 5);

              return (
                <article
                  key={product._id}
                  className="group relative bg-white rounded-2xl border border-slate-200/75 hover:border-[#081f4d]/25 p-3 shadow-[0_4px_18px_-12px_rgba(8,31,77,0.08)] hover:shadow-[0_18px_38px_-14px_rgba(8,31,77,0.18)] transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Square Clean Studio Media Frame */}
                    <div className="relative aspect-square w-full rounded-xl bg-slate-50/80 overflow-hidden mb-3.5">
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
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 17vw"
                          className={`object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.07] select-none ${
                            isSoldOut ? 'opacity-85' : ''
                          }`}
                        />
                      </Link>

                      {/* Stacked Sale & Sold Out Badges (matching reference) */}
                      <div className="absolute top-2 left-2 z-10 flex flex-col items-start gap-1 pointer-events-none">
                        {isOnSale && (
                          <span className="px-2 py-0.5 rounded-md bg-rose-50/95 backdrop-blur-sm border border-rose-200/80 text-rose-600 text-[10px] font-bold tracking-wide shadow-sm">
                            Sale
                          </span>
                        )}
                        {isSoldOut && (
                          <span className="px-2 py-0.5 rounded-md bg-white/95 backdrop-blur-sm border border-slate-200/90 text-slate-600 text-[10px] font-bold tracking-wide shadow-sm">
                            Sold Out
                          </span>
                        )}
                      </div>

                      {/* Top-Right Wishlist Toggle */}
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product._id)}
                        aria-pressed={isFav}
                        aria-label={
                          isFav
                            ? `Remove ${product.name} from wishlist`
                            : `Save ${product.name} to wishlist`
                        }
                        className={`absolute top-2 right-2 z-10 w-7 h-7 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-slate-200/80 flex items-center justify-center shadow-sm transition active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
                          isFav ? 'text-rose-500' : 'text-slate-400 hover:text-slate-800'
                        }`}
                      >
                        <Heart
                          aria-hidden="true"
                          className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`}
                        />
                      </button>
                    </div>

                    {/* Fixed-Height Centered 2-Line Title */}
                    <h3 className="text-[12.5px] font-semibold text-slate-900 leading-snug line-clamp-2 min-h-[2.3rem] text-center px-0.5">
                      <Link
                        href={`/products/${product.slug}`}
                        className="hover:text-[#081f4d] group-hover:text-[#081f4d] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] rounded"
                      >
                        {product.name}
                      </Link>
                    </h3>

                    {/* Fixed-Height Centered 5-Star Review Row */}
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
                            {product.reviewCount} {product.reviewCount === 1 ? 'review' : 'reviews'}
                          </span>
                        </>
                      ) : (
                        <span className="text-[10px] font-medium text-slate-400">
                          {isSoldOut ? 'Restocking Soon' : 'Verified Quality'}
                        </span>
                      )}
                    </div>

                    {/* Fixed-Height Centered Price Row */}
                    <div className="min-h-[2.4rem] mt-1.5 flex flex-col items-center justify-center text-center">
                      {showComparePrice && product.salePrice && (
                        <span className="text-[11px] text-slate-400 line-through tabular-nums leading-none mb-0.5">
                          {formatCurrency(product.regularPrice)} USD
                        </span>
                      )}
                      <div className="flex items-baseline justify-center gap-1 flex-wrap">
                        {hasFromPrice && (
                          <span className="text-[11px] font-medium text-slate-400">From</span>
                        )}
                        <span
                          className={`text-[13.5px] font-black tabular-nums tracking-tight ${
                            isOnSale ? 'text-rose-600' : 'text-slate-950'
                          }`}
                        >
                          {formatCurrency(currentPrice)}{' '}
                          <span className="text-[11px] font-bold">USD</span>
                        </span>
                      </div>
                    </div>

                    {/* Fixed-Height Interactive Color Swatches Row */}
                    <div className="h-6 mt-2 flex items-center justify-center gap-1.5">
                      {swatches.length > 0 ? (
                        swatches.map((swatch, sIdx) => {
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
                        })
                      ) : (
                        <span className="text-[10px] font-semibold text-emerald-700 inline-flex items-center gap-1">
                          <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          In Stock
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Razor-Aligned Bottom Pill CTA (Quick Add or Notify Me) */}
                  <div className="mt-3.5">
                    {isSoldOut ? (
                      <button
                        type="button"
                        onClick={() => handleNotifyMe(product._id)}
                        className={`w-full h-9 rounded-full text-[11.5px] font-extrabold inline-flex items-center justify-center gap-1.5 transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
                          isNotified
                            ? 'bg-[#081f4d] border-[1.5px] border-[#081f4d] text-white'
                            : 'bg-slate-50 hover:bg-slate-900 border-[1.5px] border-slate-300 hover:border-slate-900 text-slate-700 hover:text-white'
                        }`}
                      >
                        {isNotified ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#8be31a]" aria-hidden="true" />
                            <span>Notified</span>
                          </>
                        ) : (
                          <>
                            <Bell className="w-3 h-3" aria-hidden="true" />
                            <span>Notify Me</span>
                          </>
                        )}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleQuickAdd(product)}
                        className={`w-full h-9 rounded-full text-[11.5px] font-extrabold inline-flex items-center justify-center gap-1.5 transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
                          isAdded
                            ? 'bg-emerald-600 border-[1.5px] border-emerald-600 text-white shadow-sm'
                            : 'bg-white hover:bg-[#081f4d] border-[1.5px] border-[#081f4d] text-[#081f4d] hover:text-white'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Added</span>
                          </>
                        ) : (
                          <span>Quick Add</span>
                        )}
                      </button>
                    )}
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
      aria-label="Drones and Pet Gadgets showcase"
      className="relative py-16 sm:py-20 bg-white border-b border-slate-200/75"
    >
      <div className="w-[95%] mx-auto">
        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-10 xl:gap-14">
          {/* Subtle Vertical Architectural Hairline Divider on Desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-2 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-slate-200 to-transparent pointer-events-none"
          />

          {/* Left 50%: Drones (3 cards visible) */}
          {renderPanel({
            id: 'drones-showcase-heading',
            title: 'Drones',
            viewAllHref: '/products?search=Drones',
            items: DRONE_ITEMS,
            offset: droneOffset,
            setOffset: setDroneOffset,
          })}

          {/* Right 50%: Pet Gadgets (3 cards visible) */}
          {renderPanel({
            id: 'pet-gadgets-showcase-heading',
            title: 'Pet Gadgets',
            viewAllHref: '/products?search=Pet+Gadgets',
            items: PET_GADGET_ITEMS,
            offset: petOffset,
            setOffset: setPetOffset,
          })}
        </div>
      </div>
    </section>
  );
}
