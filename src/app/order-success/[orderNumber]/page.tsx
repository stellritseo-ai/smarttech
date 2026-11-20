'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { CheckCircle2, Printer, ArrowRight, Package, Truck, ShieldCheck, Mail } from 'lucide-react';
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
      <div className="bg-slate-50 min-h-screen py-24 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-brand-600 border-t-transparent animate-spin mx-auto mb-4" />
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
            Loading Official Receipt...
          </p>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="bg-slate-50 min-h-screen py-24 flex items-center justify-center">
        <div className="text-center max-w-sm px-4">
          <h2 className="text-xl font-bold text-slate-900">Order Not Found</h2>
          <p className="text-xs text-slate-500 mt-2">
            Order #{params.orderNumber} could not be retrieved.
          </p>
          <Link href="/" className="inline-block mt-4 text-xs font-bold text-brand-600 underline">
            Return to Homepage
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Banner */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-subtle text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block mb-1">
            Order Confirmed &bull; Preparing for Dispatch
          </span>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Thank You, {order.customer?.fullName?.split(' ')[0]}!
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-md mx-auto leading-relaxed">
            Your order <strong>#{order.orderNumber}</strong> has been received and confirmed.
            A confirmation receipt has been dispatched to <strong>{order.customer?.email}</strong>.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            <button
              onClick={() => window.print()}
              className="px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-2 transition"
            >
              <Printer className="w-4 h-4" /> Print Tax Invoice
            </button>
            <Link
              href="/track-order"
              className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-brand-600 text-white text-xs font-bold flex items-center gap-2 transition"
            >
              <Truck className="w-4 h-4" /> Track Logistics
            </Link>
          </div>
        </div>

        {/* Order Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Items */}
          <div className="md:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-subtle space-y-4">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Package className="w-4 h-4 text-brand-600" /> Items in this Shipment
            </h2>

            <div className="divide-y divide-slate-100">
              {order.items?.map((item: any, idx: number) => (
                <div key={idx} className="py-3 flex items-center gap-3">
                  <div className="w-16 h-16 rounded-xl bg-slate-50 border border-slate-100 relative shrink-0 overflow-hidden">
                    <Image src={item.image} alt={item.productName} fill className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0 text-xs">
                    <p className="font-bold text-slate-900 truncate">{item.productName}</p>
                    {item.variantTitle && <p className="text-slate-500">{item.variantTitle}</p>}
                    <p className="text-slate-400">Qty: {item.quantity}</p>
                  </div>
                  <span className="text-xs font-bold text-slate-900">
                    {formatCurrency(item.totalPrice)}
                  </span>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="border-t border-slate-100 pt-4 space-y-2 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-slate-900">{formatCurrency(order.subtotal)}</span>
              </div>
              {order.discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 font-medium">
                  <span>Discount</span>
                  <span>-{formatCurrency(order.discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-bold text-slate-900">
                  {order.shippingAmount === 0 ? 'FREE' : formatCurrency(order.shippingAmount)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Sales Tax</span>
                <span className="font-bold text-slate-900">{formatCurrency(order.taxAmount)}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-slate-200 text-base font-black text-slate-900">
                <span>Total Paid</span>
                <span>{formatCurrency(order.grandTotal)}</span>
              </div>
            </div>
          </div>

          {/* Shipping Address & Info */}
          <div className="md:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-subtle text-xs space-y-4">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Truck className="w-4 h-4 text-brand-600" /> Delivery Address
              </h3>
              <div className="text-slate-600 leading-relaxed">
                <p className="font-bold text-slate-900">{order.shippingAddress?.fullName}</p>
                <p>{order.shippingAddress?.street}</p>
                {order.shippingAddress?.apartment && <p>{order.shippingAddress?.apartment}</p>}
                <p>{order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.postalCode}</p>
                <p>{order.shippingAddress?.country}</p>
                <p className="mt-2 text-slate-500">Phone: {order.shippingAddress?.phone}</p>
              </div>

              <div className="border-t border-slate-100 pt-3">
                <span className="text-slate-400 font-semibold block uppercase tracking-wider text-[10px]">
                  Payment Method
                </span>
                <p className="font-bold text-slate-800 capitalize mt-0.5">
                  {order.paymentMethod} &bull; Status: <span className="text-emerald-600 uppercase">{order.paymentStatus}</span>
                </p>
              </div>
            </div>

            <div className="bg-brand-50 rounded-3xl p-6 border border-brand-100 text-xs text-brand-900 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">2-Year Hardware Warranty Active</p>
                <p className="text-brand-700/80 mt-1 leading-relaxed">
                  Your device serial numbers have been registered in our warranty database. Enjoy full manufacturer and repair protection.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-full text-xs font-bold transition shadow-md"
          >
            Continue Shopping <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

