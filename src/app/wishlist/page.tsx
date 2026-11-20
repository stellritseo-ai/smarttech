'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, ArrowRight, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { INITIAL_PRODUCTS } from '@/data/seedData';
import ProductCard from '@/components/products/ProductCard';

export default function WishlistPage() {
  const { wishlist, toggleWishlist } = useCart();

  const wishlistedProducts = INITIAL_PRODUCTS.filter((p, idx) =>
    wishlist.includes(`prod_${idx + 1}`) || wishlist.includes(p.slug) || wishlist.includes(p.sku)
  ).map((p, idx) => ({
    _id: `prod_${idx + 1}`,
    ...p,
    category: { name: p.categorySlug, slug: p.categorySlug },
    brand: { name: p.brandSlug, slug: p.brandSlug },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }));

  return (
    <div className="bg-slate-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <nav className="text-xs text-slate-500 mb-2 flex items-center gap-1.5">
            <Link href="/" className="hover:text-slate-900">Home</Link>
            <span>/</span>
            <span className="text-slate-900 font-semibold">Wishlist</span>
          </nav>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Saved Wishlist ({wishlist.length})
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Keep track of your favorite gadgets, accessories, and dream workstation upgrades.
          </p>
        </div>

        {wishlist.length === 0 ? (
          <div className="bg-white rounded-3xl p-16 text-center border border-slate-200/90 shadow-subtle max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-full bg-red-50 text-red-500 flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 fill-current" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Your wishlist is empty</h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Explore our store and click the heart icon on any device to save it here for later.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-slate-900 text-white rounded-full text-xs font-semibold hover:bg-brand-600 transition"
            >
              Discover Flagship Products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlistedProducts.map((prod) => (
              <ProductCard key={prod._id} product={prod as any} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

