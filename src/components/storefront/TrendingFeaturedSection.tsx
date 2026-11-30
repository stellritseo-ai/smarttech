'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Check, Heart, Star } from 'lucide-react';
import { IProduct } from '@/types';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/lib/utils';

type CtaVariant = 'Add To Cart' | 'Buy Now' | 'Quick Add';

interface ColorSwatch {
  name: string;
  hex: string;
}

interface MatrixProductItem {
  product: IProduct;
  isOnSale: boolean;
  showComparePrice?: boolean;
  hasFromPrice?: boolean;
  showReviews?: boolean;
  swatches: ColorSwatch[];
  ctaLabel: CtaVariant;
}

function createMatrixItem(data: {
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
  showComparePrice?: boolean;
  hasFromPrice?: boolean;
  showReviews?: boolean;
  swatches?: ColorSwatch[];
  ctaLabel: CtaVariant;
}): MatrixProductItem {
  const now = new Date().toISOString();
  const swatches = data.swatches ?? [];
  return {
    isOnSale: data.isOnSale,
    showComparePrice: data.showComparePrice,
    hasFromPrice: data.hasFromPrice,
    showReviews: data.showReviews,
    swatches,
    ctaLabel: data.ctaLabel,
    product: {
      _id: data.id,
      name: data.name,
      slug: data.slug,
      sku: data.id.toUpperCase(),
      brand: data.brand,
      category: {
        _id: data.categorySlug,
        name: data.categorySlug,
        slug: data.categorySlug,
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
      salePrice: data.salePrice,
      currency: 'USD',
      stockQuantity: 24,
      hasVariants: swatches.length > 0,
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

const TRENDING_NOW_ITEMS: MatrixProductItem[] = [
  createMatrixItem({
    id: 'tf-tcl-65-roku-tv',
    name: 'TCL 65" 4K UHD HDR Smart Roku TV (65S435)',
    slug: 'sony-wh1000xm5-wireless-noise-cancelling-silver',
    brand: 'TCL',
    categorySlug: 'smart-home',
    image: '/assets/trending-featured/tv-roku-65.jpg',
    regularPrice: 416.99,
    salePrice: 355.99,
    rating: 4.8,
    reviewCount: 42,
    isOnSale: true,
    showComparePrice: true,
    ctaLabel: 'Add To Cart',
  }),
  createMatrixItem({
    id: 'tf-rv-backup-camera',
    name: 'See Every Angle: Crystal-Clear RV Backup Camera Monitor',
    slug: 'sony-wh1000xm5-wireless-noise-cancelling-silver',
    brand: 'SmartVision',
    categorySlug: 'smart-home',
    image: '/assets/trending-featured/dash-cam-monitor.jpg',
    regularPrice: 299.59,
    rating: 4.7,
    reviewCount: 19,
    isOnSale: false,
    ctaLabel: 'Buy Now',
  }),
  createMatrixItem({
    id: 'tf-projector-screen-180',
    name: 'Projector Screen: Massive 180" Display, 4K HD',
    slug: 'sony-wh1000xm5-wireless-noise-cancelling-silver',
    brand: 'CineView',
    categorySlug: 'audio-entertainment',
    image: '/assets/trending-featured/projector-screen-180.jpg',
    regularPrice: 58.64,
    rating: 4.8,
    reviewCount: 31,
    isOnSale: false,
    hasFromPrice: true,
    ctaLabel: 'Quick Add',
  }),
  createMatrixItem({
    id: 'tf-vivo-projector-screen',
    name: 'Vivo Projector Screen (HD) | Manual Pull Down',
    slug: 'sony-wh1000xm5-wireless-noise-cancelling-silver',
    brand: 'VIVO',
    categorySlug: 'audio-entertainment',
    image: '/assets/trending-featured/vivo-projector.jpg',
    regularPrice: 106.94,
    rating: 4.9,
    reviewCount: 27,
    isOnSale: false,
    hasFromPrice: true,
    swatches: [
      { name: 'Matte Black', hex: '#0f172a' },
      { name: 'Pearl White', hex: '#f8fafc' },
    ],
    ctaLabel: 'Quick Add',
  }),
  createMatrixItem({
    id: 'tf-roku-ultra-dolby',
    name: 'Roku Ultra: Streaming Device With Dolby Atmos',
    slug: 'sony-wh1000xm5-wireless-noise-cancelling-silver',
    brand: 'Roku',
    categorySlug: 'audio-entertainment',
    image: '/assets/trending-featured/roku-streaming.jpg',
    regularPrice: 106.99,
    salePrice: 85.99,
    rating: 4.9,
    reviewCount: 64,
    isOnSale: true,
    showComparePrice: true,
    ctaLabel: 'Add To Cart',
  }),
  createMatrixItem({
    id: 'tf-asus-rog-strix-g16',
    name: 'ASUS ROG Strix G16 (2023) Gaming Laptop RTX',
    slug: 'macbook-pro-16-m3-max-space-black',
    brand: 'ASUS ROG',
    categorySlug: 'gaming-gear',
    image: '/assets/trending-featured/rog-strix-g16.jpg',
    regularPrice: 1299.77,
    rating: 4.9,
    reviewCount: 38,
    isOnSale: false,
    ctaLabel: 'Buy Now',
  }),
  createMatrixItem({
    id: 'tf-tcl-55-q7-qled',
    name: 'TCL 55-Inch Q7 QLED 4K Smart Google TV',
    slug: 'sony-playstation-5-pro-console-2tb',
    brand: 'TCL',
    categorySlug: 'audio-entertainment',
    image: '/assets/trending-featured/qled-tv-55.jpg',
    regularPrice: 598.0,
    rating: 4.8,
    reviewCount: 51,
    isOnSale: false,
    ctaLabel: 'Buy Now',
  }),
  createMatrixItem({
    id: 'tf-tcl-65-q7-qled',
    name: 'TCL 65-Inch Q7 QLED 4K Smart Google TV',
    slug: 'sony-playstation-5-pro-console-2tb',
    brand: 'TCL',
    categorySlug: 'audio-entertainment',
    image: '/assets/trending-featured/qled-tv-65.jpg',
    regularPrice: 698.0,
    rating: 4.9,
    reviewCount: 62,
    isOnSale: false,
    ctaLabel: 'Buy Now',
  }),
];

const FEATURED_PRODUCTS_ITEMS: MatrixProductItem[] = [
  createMatrixItem({
    id: 'tf-fast-charging-wall',
    name: 'Fast Charging 3.0 Wall Charger — Power More',
    slug: 'iphone-16-pro-max-natural-titanium',
    brand: 'VoltEdge',
    categorySlug: 'accessories',
    image: '/assets/trending-featured/wall-charger-usb.jpg',
    regularPrice: 9.0,
    rating: 4.7,
    reviewCount: 83,
    isOnSale: false,
    ctaLabel: 'Buy Now',
  }),
  createMatrixItem({
    id: 'tf-belkin-magsafe-3in1',
    name: 'Belkin MagSafe 3-In-1 Wireless Charger Station',
    slug: 'iphone-16-pro-max-natural-titanium',
    brand: 'Belkin',
    categorySlug: 'accessories',
    image: '/assets/trending-featured/magsafe-3in1.jpg',
    regularPrice: 186.99,
    salePrice: 155.99,
    rating: 4.9,
    reviewCount: 47,
    isOnSale: true,
    showComparePrice: true,
    ctaLabel: 'Add To Cart',
  }),
  createMatrixItem({
    id: 'tf-mini-led-night-light',
    name: 'Mini LED Night Light With USB Plug & Charger',
    slug: 'iphone-16-pro-max-natural-titanium',
    brand: 'LumiSmart',
    categorySlug: 'smart-home',
    image: '/assets/trending-featured/mini-night-light.jpg',
    regularPrice: 12.99,
    salePrice: 7.99,
    rating: 4.8,
    reviewCount: 29,
    isOnSale: true,
    showComparePrice: false,
    ctaLabel: 'Quick Add',
  }),
  createMatrixItem({
    id: 'tf-anker-100w-usbc',
    name: 'Anker 100W USB-C Charger For MacBook & Pro',
    slug: 'macbook-pro-16-m3-max-space-black',
    brand: 'Anker',
    categorySlug: 'accessories',
    image: '/assets/trending-featured/anker-gan-100w.jpg',
    regularPrice: 21.99,
    rating: 4.9,
    reviewCount: 112,
    isOnSale: false,
    ctaLabel: 'Buy Now',
  }),
  createMatrixItem({
    id: 'tf-twelve-south-butterfly',
    name: 'Twelve South Butterfly 2-In-1 USB-C MagSafe',
    slug: 'iphone-16-pro-max-natural-titanium',
    brand: 'Twelve South',
    categorySlug: 'accessories',
    image: '/assets/trending-featured/butterfly-travel.jpg',
    regularPrice: 130.0,
    rating: 4.9,
    reviewCount: 24,
    isOnSale: false,
    ctaLabel: 'Buy Now',
  }),
  createMatrixItem({
    id: 'tf-austere-iii-power-hub',
    name: 'Power Up & Charge Everything: Austere III Hub',
    slug: 'macbook-pro-16-m3-max-space-black',
    brand: 'Austere',
    categorySlug: 'accessories',
    image: '/assets/trending-featured/power-hub-surge.jpg',
    regularPrice: 80.0,
    rating: 4.8,
    reviewCount: 18,
    isOnSale: false,
    ctaLabel: 'Buy Now',
  }),
  createMatrixItem({
    id: 'tf-aukey-lca3-3in1',
    name: 'AUKEY LC-A3 3-In-1 Wireless Charger For iPhone',
    slug: 'iphone-16-pro-max-natural-titanium',
    brand: 'AUKEY',
    categorySlug: 'accessories',
    image: '/assets/trending-featured/aukey-dock-3in1.jpg',
    regularPrice: 39.99,
    rating: 5.0,
    reviewCount: 9,
    isOnSale: false,
    showReviews: true,
    ctaLabel: 'Add To Cart',
  }),
  createMatrixItem({
    id: 'tf-nomad-stand-one-max',
    name: 'Nomad Stand One Max: 3-In-1 MagSafe Charger',
    slug: 'iphone-16-pro-max-natural-titanium',
    brand: 'Nomad',
    categorySlug: 'accessories',
    image: '/assets/trending-featured/nomad-stand-max.jpg',
    regularPrice: 180.0,
    rating: 4.9,
    reviewCount: 33,
    isOnSale: false,
    ctaLabel: 'Buy Now',
  }),
];

export default function TrendingFeaturedSection() {
  const router = useRouter();
  const { addItem, toggleWishlist, isInWishlist } = useCart();
  const [selectedSwatches, setSelectedSwatches] = useState<Record<string, number>>({});
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const handleAction = (item: MatrixProductItem) => {
    const { product, ctaLabel } = item;
    addItem(product, product.variants?.[0] || null, 1);

    if (ctaLabel === 'Buy Now') {
      router.push('/checkout');
      return;
    }

    setAddedIds((prev) => ({ ...prev, [product._id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product._id]: false }));
    }, 1500);
  };

  const renderPanel = (config: {
    id: string;
    title: string;
    viewAllHref: string;
    items: MatrixProductItem[];
  }) => {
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

        {/* 4x2 Symmetrical Dual-Row Product Matrix */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5">
          {config.items.map((item) => {
            const {
              product,
              isOnSale,
              showComparePrice,
              hasFromPrice,
              showReviews,
              swatches,
              ctaLabel,
            } = item;

            const imgUrl = product.images?.[0]?.url || '/placeholder.png';
            const currentPrice = product.salePrice ?? product.regularPrice;
            const activeSwatchIdx = selectedSwatches[product._id] ?? 0;
            const isFav = isInWishlist(product._id);
            const isAdded = Boolean(addedIds[product._id]);
            const filledStars = Math.round(product.rating || 5);

            return (
              <article
                key={product._id}
                className="group relative bg-white rounded-2xl border border-slate-200/75 hover:border-[#081f4d]/25 p-3 shadow-[0_4px_16px_-12px_rgba(8,31,77,0.08)] hover:shadow-[0_16px_34px_-14px_rgba(8,31,77,0.18)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Clean Square Studio Media Stage */}
                  <div className="relative aspect-square w-full rounded-xl bg-slate-50 overflow-hidden mb-2.5">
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
                        sizes="(max-width: 640px) 50vw, (max-width: 1280px) 25vw, 13vw"
                        className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.06] select-none"
                      />
                    </Link>

                    {/* Soft Blush Sale Badge (matching reference) */}
                    {isOnSale && (
                      <span className="absolute top-1.5 left-1.5 z-10 px-2 py-0.5 rounded-md bg-rose-50/95 backdrop-blur-sm border border-rose-200/80 text-rose-600 text-[9.5px] font-bold tracking-wide shadow-sm pointer-events-none">
                        Sale
                      </span>
                    )}

                    {/* Subtle Top-Right Wishlist Button */}
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product._id)}
                      aria-pressed={isFav}
                      aria-label={
                        isFav
                          ? `Remove ${product.name} from wishlist`
                          : `Save ${product.name} to wishlist`
                      }
                      className={`absolute top-1.5 right-1.5 z-10 w-6 h-6 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-slate-200/80 flex items-center justify-center shadow-sm transition-all active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
                        isFav
                          ? 'text-rose-500 opacity-100'
                          : 'text-slate-400 hover:text-slate-800 opacity-0 group-hover:opacity-100 focus-visible:opacity-100'
                      }`}
                    >
                      <Heart
                        aria-hidden="true"
                        className={`w-3 h-3 ${isFav ? 'fill-current' : ''}`}
                      />
                    </button>
                  </div>

                  {/* Fixed-Height Centered 2-Line Title */}
                  <h3 className="text-[12px] font-semibold text-slate-900 leading-[1.34] line-clamp-2 min-h-[2.05rem] text-center px-0.5">
                    <Link
                      href={`/products/${product.slug}`}
                      className="hover:text-[#081f4d] group-hover:text-[#081f4d] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] rounded"
                    >
                      {product.name}
                    </Link>
                  </h3>

                  {/* Fixed-Height Centered Price Slot (keeps Row 1 & Row 2 aligned) */}
                  <div className="min-h-[2.25rem] mt-1.5 flex flex-col items-center justify-center text-center">
                    {showComparePrice && product.salePrice !== undefined && (
                      <span className="text-[10px] text-slate-400 line-through tabular-nums leading-none mb-0.5 whitespace-nowrap">
                        {formatCurrency(product.regularPrice)} USD
                      </span>
                    )}
                    <div className="flex items-baseline justify-center gap-1 whitespace-nowrap">
                      {hasFromPrice && (
                        <span className="text-[10px] font-medium text-slate-400">From</span>
                      )}
                      <span
                        className={`text-[12px] font-black tabular-nums tracking-tight ${
                          isOnSale ? 'text-rose-600' : 'text-slate-950'
                        }`}
                      >
                        {formatCurrency(currentPrice)}{' '}
                        <span className="text-[10px] font-bold">USD</span>
                      </span>
                    </div>
                  </div>

                  {/* Fixed-Height Meta Slot: Swatches OR 5-Star Reviews OR Subtle Accent Spacer */}
                  <div className="h-5 mt-1 flex items-center justify-center gap-1">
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
                              className={`w-2.5 h-2.5 ${
                                starIdx <= filledStars
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'text-slate-200'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-[9.5px] font-medium text-slate-500 tabular-nums whitespace-nowrap">
                          {product.reviewCount} reviews
                        </span>
                      </>
                    ) : swatches.length > 0 ? (
                      <div className="flex items-center justify-center gap-1.5">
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
                              className={`w-3.5 h-3.5 rounded-full p-[1.5px] transition-transform active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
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
                      </div>
                    ) : (
                      <span className="text-[9.5px] font-semibold text-emerald-700/90 inline-flex items-center gap-1">
                        <span
                          aria-hidden="true"
                          className="w-1 h-1 rounded-full bg-emerald-500"
                        />
                        In Stock
                      </span>
                    )}
                  </div>
                </div>

                {/* Razor-Aligned Bottom Pill CTA (Add To Cart / Buy Now / Quick Add) */}
                <div className="mt-3">
                  <button
                    type="button"
                    onClick={() => handleAction(item)}
                    className={`w-full h-9 rounded-full text-[11px] font-extrabold tracking-[0.01em] inline-flex items-center justify-center gap-1 transition-all duration-150 active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
                      isAdded
                        ? 'bg-emerald-600 border-[1.5px] border-emerald-600 text-white shadow-sm'
                        : 'bg-white hover:bg-[#081f4d] border-[1.5px] border-[#081f4d]/85 hover:border-[#081f4d] text-[#081f4d] hover:text-white'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3 h-3" aria-hidden="true" />
                        <span>Added</span>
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
    );
  };

  return (
    <section
      aria-label="Trending Now and Featured Products"
      className="relative py-16 sm:py-20 bg-white border-b border-slate-200/75"
    >
      <div className="w-[95%] mx-auto">
        <div className="relative grid grid-cols-1 xl:grid-cols-2 gap-12 xl:gap-10">
          {/* Architectural Vertical Hairline Divider Between Panels on Wide Desktop */}
          <div
            aria-hidden="true"
            className="hidden xl:block absolute inset-y-2 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-slate-200 to-transparent pointer-events-none"
          />

          {/* Left 50%: Trending Now (4x2 Matrix) */}
          {renderPanel({
            id: 'trending-now-heading',
            title: 'Trending Now',
            viewAllHref: '/products?sort=trending',
            items: TRENDING_NOW_ITEMS,
          })}

          {/* Right 50%: Featured Products (4x2 Matrix) */}
          {renderPanel({
            id: 'featured-products-heading',
            title: 'Featured Products',
            viewAllHref: '/products?featured=true',
            items: FEATURED_PRODUCTS_ITEMS,
          })}
        </div>
      </div>
    </section>
  );
}
