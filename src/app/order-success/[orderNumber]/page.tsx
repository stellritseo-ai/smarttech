'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  CheckCircle2,
  Package,
  Printer,
  ShieldCheck,
  Truck,
  User as UserIcon,
} from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

export default function OrderSuccessPage({ params }: { params: { orderNumber: string } }) {
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/orders/${params.orderNumber}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.order) setOrder(data.order);
      })
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, [params.orderNumber]);

  if (loading) {
    return (
      <div className="bg-[#f4f6f9] min-h-screen py-28 flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 rounded-full border-[3px] border-[#081f4d]/20 border-t-[#081f4d] animate-spin mx-auto" />
          <p className="text-xs text-slate-500 font-bold uppercase tracking-[0.16em]">
            Loading Official Receipt...
          </p>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="bg-[#f4f6f9] min-h-screen py-24 flex items-center justify-center px-4">
        <div className="bg-white rounded-[28px] p-10 border border-slate-200/80 shadow-sm text-center max-w-md w-full space-y-4">
          <h2 className="text-xl font-black text-slate-950">Order Receipt Not Found</h2>
          <p className="text-xs text-slate-500 leading-relaxed">
            Order #{params.orderNumber} could not be retrieved. Please check your order number in
            your account history.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <Link
              href="/account"
              className="px-5 py-2.5 rounded-full bg-[#081f4d] text-white text-xs font-extrabold"
            >
              My Account
            </Link>
            <Link
              href="/"
              className="px-5 py-2.5 rounded-full bg-[#f4f6f9] text-slate-700 text-xs font-bold"
            >
              Homepage
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f4f6f9] min-h-screen py-10 sm:py-14">
      <div className="w-[95%] max-w-5xl mx-auto space-y-7">
        {/* Flagship Dark-Obsidian Confirmation Hero */}
        <div className="relative rounded-[28px] overflow-hidden bg-[#061128] text-white p-7 sm:p-10 lg:p-12 shadow-[0_28px_72px_-26px_rgba(6,17,40,0.48)] text-center">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#081f4d] via-[#7be000] to-[#2563eb]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-56 rounded-full bg-[#6ec800]/15 blur-[100px]"
          />

          <div className="relative z-10 space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-[#7be000]/15 border border-[#7be000]/35 text-[#8be31a] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
            </div>

            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#98eb34]">
              Order Confirmed &middot; Preparing Express Dispatch
            </span>

            <h1 className="text-3xl sm:text-4xl font-black tracking-[-0.03em] text-white">
              Thank You, {order.customer?.fullName?.split(' ')[0] || 'Valued Member'}!
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
              Your order <strong className="text-white font-mono">#{order.orderNumber}</strong> is
              confirmed. An official tax receipt has been sent to{' '}
              <strong className="text-white">{order.customer?.email}</strong>.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="h-11 px-5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-extrabold inline-flex items-center gap-2 transition-all"
              >
                <Printer className="w-4 h-4 text-[#8be31a]" aria-hidden="true" />
                <span>Print Tax Invoice</span>
              </button>
              <Link
                href="/track-order"
                className="h-11 px-6 rounded-full bg-[#7be000] hover:bg-[#8be31a] text-[#040b18] text-xs font-black inline-flex items-center gap-2 transition-all"
              >
                <Truck className="w-4 h-4" aria-hidden="true" />
                <span>Track Logistics</span>
              </Link>
              <Link
                href="/account"
                className="h-11 px-5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-xs font-bold inline-flex items-center gap-2 transition-all"
              >
                <UserIcon className="w-4 h-4" aria-hidden="true" />
                <span>My Account</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Receipt & Shipping Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Line Items & Financial Summary (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-[26px] p-6 sm:p-8 border border-slate-200/80 shadow-[0_12px_36px_-22px_rgba(8,31,77,0.14)] space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h2 className="text-base font-black text-slate-950 flex items-center gap-2">
                <Package className="w-4 h-4 text-[#081f4d]" aria-hidden="true" />
                Items in this Shipment
              </h2>
              <span className="text-xs font-bold text-slate-400 tabular-nums">
                {order.items?.length || 0} item(s)
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {order.items?.map((item: any, idx: number) => (
                <div key={idx} className="py-3.5 flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200/70 relative shrink-0 overflow-hidden">
                    {item.image && (
                      <Image
                        src={item.image}
                        alt={item.productName}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="flex-1 min-w-0 text-xs">
                    <p className="font-extrabold text-slate-950 truncate">{item.productName}</p>
                    {item.variantTitle && (
                      <p className="text-slate-500 mt-0.5">{item.variantTitle}</p>
                    )}
                    <p className="text-slate-400 mt-0.5 tabular-nums">Qty: {item.quantity}</p>
                  </div>
                  <span className="text-xs font-black text-slate-950 tabular-nums">
                    {formatCurrency(item.totalPrice)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-100 pt-4 space-y-2.5 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-slate-900 tabular-nums">
                  {formatCurrency(order.subtotal)}
                </span>
              </div>
              {order.discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Member Discount</span>
                  <span className="tabular-nums">-{formatCurrency(order.discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Express Air Shipping</span>
                <span className="font-bold text-slate-900 tabular-nums">
                  {order.shippingAmount === 0 ? 'FREE' : formatCurrency(order.shippingAmount)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Sales Tax</span>
                <span className="font-bold text-slate-900 tabular-nums">
                  {formatCurrency(order.taxAmount)}
                </span>
              </div>
              <div className="flex justify-between pt-4 border-t border-slate-200 text-base font-black text-slate-950">
                <span>Total Paid</span>
                <span className="tabular-nums">{formatCurrency(order.grandTotal)} USD</span>
              </div>
            </div>
          </div>

          {/* Delivery & Warranty Column (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-[26px] p-6 sm:p-7 border border-slate-200/80 shadow-[0_12px_36px_-22px_rgba(8,31,77,0.14)] text-xs space-y-4">
              <h3 className="font-black text-slate-950 text-sm flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#081f4d]" aria-hidden="true" />
                Delivery Details
              </h3>
              <div className="text-slate-600 leading-relaxed space-y-0.5">
                <p className="font-extrabold text-slate-950">{order.shippingAddress?.fullName}</p>
                <p>{order.shippingAddress?.street}</p>
                {order.shippingAddress?.apartment && <p>{order.shippingAddress?.apartment}</p>}
                <p>
                  {order.shippingAddress?.city}, {order.shippingAddress?.state}{' '}
                  {order.shippingAddress?.postalCode}
                </p>
                <p>{order.shippingAddress?.country}</p>
                {order.shippingAddress?.phone && (
                  <p className="pt-1.5 text-slate-400">Phone: {order.shippingAddress?.phone}</p>
                )}
              </div>

              <div className="border-t border-slate-100 pt-4">
                <span className="text-slate-400 font-extrabold block uppercase tracking-wider text-[10px]">
                  Payment Verification
                </span>
                <p className="font-extrabold text-slate-900 capitalize mt-1">
                  {order.paymentMethod} &middot;{' '}
                  <span className="text-emerald-700 uppercase">{order.paymentStatus}</span>
                </p>
              </div>
            </div>

            <div className="rounded-[26px] p-6 bg-[#081f4d] text-white border border-white/10 shadow-lg flex items-start gap-3.5 text-xs">
              <span className="w-10 h-10 rounded-xl bg-[#7be000]/15 border border-[#7be000]/30 text-[#8be31a] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-black text-sm text-white">2-Year OEM Warranty Active</p>
                <p className="text-slate-300 mt-1 leading-relaxed">
                  Every device serial number in this shipment is automatically registered under
                  Smart Tech Shopping&apos;s 24-month replacement and specialist protection plan.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center pt-4">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#081f4d] hover:bg-[#061128] text-white rounded-full text-xs font-extrabold transition-all shadow-md"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-4 h-4 text-[#8be31a]" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
