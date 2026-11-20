'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Trash2, Plus, Minus, ArrowRight, ShieldCheck, Tag, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/lib/utils';

export default function CartPage() {
  const {
    items,
    updateQuantity,
    removeItem,
    clearCart,
    subtotal,
    discountAmount,
    couponCode,
    applyCoupon,
    removeCoupon,
    shippingAmount,
    grandTotal,
  } = useCart();

  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const [promoLoading, setPromoLoading] = useState(false);

  const freeShippingThreshold = 99;
  const progressToFreeShipping = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    setPromoLoading(true);
    setPromoError('');
    const res = await applyCoupon(promoInput);
    setPromoLoading(false);
    if (!res.success) setPromoError(res.message);
    else setPromoInput('');
  };

  if (items.length === 0) {
    return (
      <div className="bg-slate-50 min-h-screen py-20 flex items-center justify-center">
        <div className="max-w-md w-full mx-auto text-center px-4">
          <div className="w-20 h-20 rounded-3xl bg-white border border-slate-200 text-slate-400 flex items-center justify-center mx-auto mb-6 shadow-subtle">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Your Cart is Empty</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
            Discover cutting-edge flagship smartphones, creator laptops, and acoustic gear.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 mt-6 px-8 py-3.5 bg-slate-900 hover:bg-brand-600 text-white rounded-full text-xs font-bold shadow-md transition"
          >
            Explore Catalog <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-8">
          Shopping Cart ({items.reduce((acc, i) => acc + i.quantity, 0)})
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Items Area */}
          <div className="lg:col-span-8 space-y-4">
            {/* Free shipping banner */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-subtle text-xs">
              {remainingForFreeShipping > 0 ? (
                <p className="text-slate-600 mb-2 font-medium">
                  Add <span className="font-bold text-brand-600">{formatCurrency(remainingForFreeShipping)}</span> more
                  to unlock <span className="font-bold text-slate-900">Complimentary Express Air Shipping</span>!
                </p>
              ) : (
                <p className="text-emerald-700 font-bold mb-2">
                  ✓ You have unlocked FREE Worldwide Express Shipping!
                </p>
              )}
              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-brand-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progressToFreeShipping}%` }}
                />
              </div>
            </div>

            {/* Items Card */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-subtle divide-y divide-slate-100 overflow-hidden">
              {items.map((item) => (
                <div key={`${item.productId}-${item.variantId || 'main'}`} className="p-6 flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-20 h-20 rounded-2xl bg-slate-50 border border-slate-200/80 relative shrink-0 overflow-hidden">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div>
                      <Link href={`/products/${item.slug}`} className="text-sm font-bold text-slate-900 hover:text-brand-600 transition truncate block max-w-md">
                        {item.name}
                      </Link>
                      {item.variantTitle && (
                        <p className="text-xs text-slate-500 mt-0.5">{item.variantTitle}</p>
                      )}
                      <p className="text-xs text-slate-400 font-mono mt-0.5">SKU: {item.sku}</p>
                      <p className="text-sm font-black text-slate-900 mt-2 sm:hidden">
                        {formatCurrency(item.price)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between w-full sm:w-auto gap-6">
                    <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50">
                      <button
                        onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)}
                        className="p-2 hover:bg-slate-100 text-slate-600 rounded-l-xl transition"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-xs font-bold text-slate-800">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
                        className="p-2 hover:bg-slate-100 text-slate-600 rounded-r-xl transition"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="hidden sm:block text-right">
                      <p className="text-sm font-black text-slate-900">
                        {formatCurrency(item.price * item.quantity)}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {formatCurrency(item.price)} each
                      </p>
                    </div>

                    <button
                      onClick={() => removeItem(item.productId, item.variantId)}
                      className="p-2 text-slate-400 hover:text-red-600 transition rounded-lg hover:bg-red-50"
                      title="Remove product"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center pt-2">
              <Link href="/products" className="text-xs font-bold text-brand-600 hover:text-brand-700">
                &larr; Continue Shopping
              </Link>
              <button
                onClick={clearCart}
                className="text-xs text-slate-400 hover:text-red-600 transition"
              >
                Clear Entire Cart
              </button>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-subtle space-y-5">
              <h2 className="text-base font-bold text-slate-900">Order Summary</h2>

              {/* Coupon input */}
              {couponCode ? (
                <div className="flex items-center justify-between p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs">
                  <div className="flex items-center gap-2 text-emerald-800 font-medium">
                    <Tag className="w-4 h-4 text-emerald-600" />
                    <span>Coupon <strong>{couponCode}</strong> applied</span>
                  </div>
                  <button onClick={removeCoupon} className="text-slate-500 hover:text-red-600 font-bold">
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Promo code (e.g. WELCOME10)"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs uppercase font-mono"
                  />
                  <button
                    type="submit"
                    disabled={promoLoading}
                    className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-semibold hover:bg-slate-800 transition"
                  >
                    {promoLoading ? '...' : 'Apply'}
                  </button>
                </form>
              )}
              {promoError && <p className="text-[11px] text-red-600">{promoError}</p>}

              {/* Line items */}
              <div className="space-y-2 text-xs text-slate-600 divide-y divide-slate-100">
                <div className="flex justify-between pt-2">
                  <span>Subtotal</span>
                  <span className="font-bold text-slate-900">{formatCurrency(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between pt-2 text-emerald-600 font-medium">
                    <span>Coupon Discount</span>
                    <span>-{formatCurrency(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between pt-2">
                  <span>Estimated Shipping</span>
                  <span className="font-medium text-slate-900">
                    {shippingAmount === 0 ? 'FREE' : formatCurrency(shippingAmount)}
                  </span>
                </div>
                <div className="flex justify-between pt-2">
                  <span>Estimated Sales Tax (8.5%)</span>
                  <span className="font-medium text-slate-900">
                    {formatCurrency((Math.max(0, subtotal - discountAmount) * 0.085))}
                  </span>
                </div>
                <div className="flex justify-between pt-3 text-base font-black text-slate-900">
                  <span>Total</span>
                  <span>{formatCurrency(grandTotal)}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="w-full py-4 bg-brand-600 hover:bg-brand-500 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-brand-500/25 transition"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>256-Bit SSL Encrypted &bull; 2-Year Warranty</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

