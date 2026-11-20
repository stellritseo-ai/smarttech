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
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem, toggleWishlist, isInWishlist } = useCart();
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const isFavorited = isInWishlist(product._id);
  const brandName = typeof product.brand === 'object' ? product.brand.name : product.brand;
  const primaryImage = product.images?.[0]?.url || '/placeholder.png';
  const secondaryImage = product.images?.[1]?.url || primaryImage;

  const currentPrice = product.salePrice || product.regularPrice;
  const hasDiscount = product.salePrice && product.salePrice < product.regularPrice;
  const discountAmount = hasDiscount ? product.regularPrice - product.salePrice! : 0;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product, product.variants?.[0] || null, 1);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1500);
  };

  return (
    <>
      <div className="group relative bg-white border border-slate-200/90 rounded-2xl overflow-hidden hover:shadow-hover hover:border-slate-300 transition-all duration-300 flex flex-col justify-between">
        {/* Top Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
          {hasDiscount && (
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-red-600 text-white shadow-sm">
              SAVE {formatCurrency(discountAmount)}
            </span>
          )}
          {product.isNewArrival && (
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-brand-600 text-white shadow-sm">
              NEW
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product._id);
          }}
          className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm border border-slate-200 flex items-center justify-center transition shadow-sm hover:scale-110 ${
            isFavorited ? 'text-red-500 fill-red-500' : 'text-slate-400 hover:text-slate-700'
          }`}
          title="Save to Wishlist"
        >
          <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
        </button>

        {/* Product Image with Hover Flip */}
        <Link href={`/products/${product.slug}`} className="block relative aspect-square bg-slate-50 overflow-hidden">
          <Image
            src={primaryImage}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />

          {/* Quick View Button on Hover */}
          <div className="absolute inset-x-0 bottom-3 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 px-4">
            <button
              onClick={(e) => {
                e.preventDefault();
                setQuickViewOpen(true);
              }}
              className="w-full py-2 bg-white/95 backdrop-blur-sm hover:bg-white text-slate-900 border border-slate-200 rounded-xl text-xs font-bold shadow-md flex items-center justify-center gap-1.5 transition"
            >
              <Eye className="w-3.5 h-3.5 text-slate-600" /> Quick View
            </button>
          </div>
        </Link>

        {/* Content */}
        <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between">
          <div>
            <p className="text-[11px] font-bold text-brand-600 uppercase tracking-wider mb-1">
              {brandName}
            </p>
            <Link href={`/products/${product.slug}`} className="block group-hover:text-brand-600 transition">
              <h3 className="text-sm font-semibold text-slate-900 line-clamp-2 leading-snug">
                {product.name}
              </h3>
            </Link>

            {/* Ratings */}
            <div className="flex items-center gap-1.5 mt-2">
              <div className="flex items-center text-amber-400">
                <Star className="w-3.5 h-3.5 fill-current" />
              </div>
              <span className="text-xs font-bold text-slate-800">{product.rating.toFixed(1)}</span>
              <span className="text-xs text-slate-400">({product.reviewCount})</span>
            </div>
          </div>

          {/* Pricing & Add to Cart button */}
          <div className="pt-4 mt-3 border-t border-slate-100 flex items-center justify-between gap-2">
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-base sm:text-lg font-black text-slate-900">
                  {formatCurrency(currentPrice)}
                </span>
                {hasDiscount && (
                  <span className="text-xs text-slate-400 line-through">
                    {formatCurrency(product.regularPrice)}
                  </span>
                )}
              </div>
              <span className="text-[10px] text-emerald-600 font-semibold block">
                {product.stockQuantity > 0 ? 'In Stock & Ready to Ship' : 'Backorder Available'}
              </span>
            </div>

            <button
              onClick={handleQuickAdd}
              className={`p-2.5 rounded-xl font-medium transition shadow-sm flex items-center justify-center ${
                addedAnimation
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-900 hover:bg-brand-600 text-white'
              }`}
              title="Add to Cart"
            >
              {addedAnimation ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      {quickViewOpen && (
        <QuickViewModal product={product} onClose={() => setQuickViewOpen(false)} />
      )}
    </>
  );
}

