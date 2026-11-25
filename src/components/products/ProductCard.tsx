'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, Eye, ShoppingBag, Star, Check } from 'lucide-react';
import { IProduct } from '@/types';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/lib/utils';
import QuickViewModal from './QuickViewModal';

interface ProductCardProps {
  product: IProduct;
  rank?: number;
}

export default function ProductCard({ product, rank }: ProductCardProps) {
  const { addItem, toggleWishlist, isInWishlist } = useCart();
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const isFavorited = isInWishlist(product._id);
  const brandName = typeof product.brand === 'object' ? product.brand.name : product.brand;
  const primaryImage = product.images?.[0]?.url || '/placeholder.png';
  const secondaryImage = product.images?.[1]?.url || null;

  const currentPrice = product.salePrice || product.regularPrice;
  const hasDiscount = Boolean(product.salePrice && product.salePrice < product.regularPrice);
  const discountPct = hasDiscount
    ? Math.round(((product.regularPrice - product.salePrice!) / product.regularPrice) * 100)
    : 0;
  const filledStars = Math.round(product.rating || 5);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product, product.variants?.[0] || null, 1);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1500);
  };

  return (
    <>
      <article className="group relative bg-white border border-slate-200/85 hover:border-[#081f4d]/25 rounded-2xl overflow-hidden shadow-[0_4px_20px_-10px_rgba(8,31,77,0.10)] hover:shadow-[0_22px_46px_-14px_rgba(8,31,77,0.22)] transition-all duration-300 flex flex-col justify-between">
        {/* Top-Left Merchandising Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col items-start gap-1.5 pointer-events-none">
          {rank && rank <= 3 && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold tracking-wider uppercase bg-[#081f4d]/90 backdrop-blur-md text-white border border-white/15 shadow-sm tabular-nums">
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#7be000]" />
              #{rank} Best Seller
            </span>
          )}
          {hasDiscount && discountPct > 0 && (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold tracking-wide bg-emerald-600 text-white shadow-sm tabular-nums">
              SAVE {discountPct}%
            </span>
          )}
          {product.isNewArrival && !rank && (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold tracking-wider uppercase bg-brand-600 text-white shadow-sm">
              NEW
            </span>
          )}
        </div>

        {/* Wishlist Toggle Button */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product._id);
          }}
          aria-pressed={isFavorited}
          aria-label={
            isFavorited
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-slate-200/90 flex items-center justify-center transition-all duration-150 shadow-sm active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
            isFavorited ? 'text-rose-500' : 'text-slate-400 hover:text-slate-800'
          }`}
        >
          <Heart
            aria-hidden="true"
            className={`w-4 h-4 transition-transform duration-150 ${
              isFavorited ? 'fill-current scale-110' : ''
            }`}
          />
        </button>

        {/* Product Image Stage */}
        <div className="relative aspect-square bg-gradient-to-b from-slate-50 to-slate-100/70 overflow-hidden">
          <Link
            href={`/products/${product.slug}`}
            aria-label={`View details for ${product.name}`}
            className="block relative w-full h-full focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#081f4d]"
          >
            <Image
              src={primaryImage}
              alt={product.name}
              fill
              loading="lazy"
              className={`object-cover transition-all duration-500 ease-out group-hover:scale-[1.06] select-none ${
                secondaryImage ? 'group-hover:opacity-0' : ''
              }`}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
            {secondaryImage && (
              <Image
                src={secondaryImage}
                alt={`${product.name} alternate view`}
                fill
                loading="lazy"
                className="object-cover opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out group-hover:scale-[1.06] select-none"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
            )}
          </Link>

          {/* Quick View Floating Pill (Reveals on hover, keyboard focus, or touch) */}
          <div className="card-hover-reveal absolute inset-x-3 bottom-3 z-10 opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-200">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                setQuickViewOpen(true);
              }}
              className="w-full py-2 px-3 bg-white/95 hover:bg-white backdrop-blur-md text-[#081f4d] border border-slate-200/90 rounded-xl text-xs font-bold shadow-[0_8px_20px_-6px_rgba(8,31,77,0.25)] flex items-center justify-center gap-1.5 transition active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d]"
            >
              <Eye className="w-3.5 h-3.5 text-brand-600" aria-hidden="true" />
              <span>Quick View</span>
            </button>
          </div>
        </div>

        {/* Merchandising Details */}
        <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between bg-white">
          <div>
            {/* Brand Kicker + Stock Indicator */}
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-[10px] font-extrabold text-brand-600 uppercase tracking-[0.14em] truncate">
                {brandName}
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 shrink-0">
                <span
                  aria-hidden="true"
                  className={`w-1.5 h-1.5 rounded-full ${
                    product.stockQuantity > 0 ? 'bg-emerald-500' : 'bg-amber-400'
                  }`}
                />
                {product.stockQuantity > 0 ? 'In Stock' : 'Preorder'}
              </span>
            </div>

            {/* Product Name */}
            <h3 className="text-[14px] font-bold text-slate-900 leading-snug line-clamp-2 min-h-[2.5rem]">
              <Link
                href={`/products/${product.slug}`}
                className="hover:text-[#081f4d] group-hover:text-[#081f4d] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] rounded"
              >
                {product.name}
              </Link>
            </h3>

            {/* 5-Star Rating Row */}
            <div className="flex items-center gap-1.5 mt-2">
              <div
                className="flex items-center gap-0.5 text-amber-400"
                aria-label={`Rated ${(product.rating || 5).toFixed(1)} out of 5 stars`}
              >
                {[1, 2, 3, 4, 5].map((starIdx) => (
                  <Star
                    key={starIdx}
                    aria-hidden="true"
                    className={`w-3 h-3 ${
                      starIdx <= filledStars ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-bold text-slate-800 tabular-nums">
                {(product.rating || 5).toFixed(1)}
              </span>
              <span className="text-[11px] text-slate-400 tabular-nums">
                ({product.reviewCount})
              </span>
            </div>
          </div>

          {/* Price & Add-to-Cart Footer */}
          <div className="pt-3.5 mt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-baseline gap-1.5 flex-wrap">
                <span className="text-lg font-black text-slate-950 tabular-nums tracking-tight">
                  {formatCurrency(currentPrice)}
                </span>
                {hasDiscount && (
                  <span className="text-xs text-slate-400 line-through tabular-nums">
                    {formatCurrency(product.regularPrice)}
                  </span>
                )}
              </div>
              <span className="text-[10px] text-slate-400 font-medium block mt-0.5 truncate">
                2-Yr Official Warranty
              </span>
            </div>

            <button
              type="button"
              onClick={handleQuickAdd}
              aria-label={
                addedAnimation ? `${product.name} added to cart` : `Add ${product.name} to cart`
              }
              className={`h-10 px-3.5 rounded-xl text-xs font-bold transition-all duration-150 shadow-sm flex items-center justify-center gap-1.5 shrink-0 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
                addedAnimation
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#081f4d] hover:bg-[#0d2a66] text-white'
              }`}
            >
              {addedAnimation ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5 text-[#8be31a]" aria-hidden="true" />
                  <span>Add</span>
                </>
              )}
            </button>
          </div>
        </div>
      </article>

      {/* Quick View Modal */}
      {quickViewOpen && (
        <QuickViewModal product={product} onClose={() => setQuickViewOpen(false)} />
      )}
    </>
  );
}
