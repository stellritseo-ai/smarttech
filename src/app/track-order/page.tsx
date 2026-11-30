'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Package,
  PackageCheck,
  Search,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

const STAGES = [
  { key: 'pending', label: 'Order Placed', icon: CheckCircle2 },
  { key: 'processing', label: 'Quality Check', icon: Package },
  { key: 'shipped', label: 'Express Air Transit', icon: Truck },
  { key: 'delivered', label: 'Delivered', icon: PackageCheck },
];

function getStageIndex(status?: string): number {
  const normalized = (status || 'processing').toLowerCase();
  const idx = STAGES.findIndex((s) => s.key === normalized);
  return idx === -1 ? 1 : idx;
}

export default function TrackOrderPage() {
  const [orderQuery, setOrderQuery] = useState('STS-982341');
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderQuery.trim()) return;

    setLoading(true);
    setSearched(true);

    try {
      const cleanNum = orderQuery.trim().toUpperCase().replace('#', '');
      const res = await fetch(`/api/orders/${cleanNum}`);
      if (res.ok) {
        const data = await res.json();
        setOrder(data.order);
      } else {
        setOrder(null);
      }
    } catch {
      setOrder(null);
    } finally {
      setLoading(false);
    }
  };

  const activeStage = getStageIndex(order?.fulfillmentStatus);

  return (
    <div className="bg-[#f4f6f9] min-h-screen py-10 sm:py-14">
      <div className="w-[95%] max-w-5xl mx-auto space-y-7">
        {/* Obsidian Shipment Tracker Header */}
        <div className="relative rounded-[28px] overflow-hidden bg-[#061128] text-white p-7 sm:p-10 shadow-[0_26px_68px_-26px_rgba(6,17,40,0.48)]">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#081f4d] via-[#7be000] to-[#2563eb]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#2563eb]/20 blur-[100px]"
          />

          <div className="relative z-10 space-y-6">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#98eb34]">
                <Truck className="w-3.5 h-3.5" aria-hidden="true" />
                Live Express Air Logistics
              </span>
              <h1 className="text-3xl sm:text-4xl font-black tracking-[-0.03em] text-white">
                Track Your Shipment.
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
                Enter your Smart Tech Shopping order reference to view live dispatch status, courier
                telemetry, and estimated delivery windows.
              </p>
            </div>

            {/* Search Input Bar */}
            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2.5 max-w-2xl">
              <label htmlFor="track-order-input" className="sr-only">
                Order reference number
              </label>
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="track-order-input"
                  type="text"
                  required
                  placeholder="Enter order number (e.g. STS-982341)"
                  value={orderQuery}
                  onChange={(e) => setOrderQuery(e.target.value)}
                  className="w-full h-12 pl-11 pr-4 bg-white/10 hover:bg-white/15 focus:bg-white text-white focus:text-slate-950 placeholder-slate-400 border border-white/15 focus:border-[#8be31a] rounded-full text-xs font-mono font-bold uppercase tracking-wider focus:outline-none transition-all"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="h-12 px-7 rounded-full bg-[#7be000] hover:bg-[#8be31a] text-[#040b18] text-xs font-black tracking-wide inline-flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-55 shrink-0"
              >
                <span>{loading ? 'Locating...' : 'Track Package'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>

        {/* Tracking Results */}
        {searched && (
          <div className="hero-content-enter">
            {order ? (
              <div className="bg-white rounded-[28px] p-6 sm:p-9 border border-slate-200/80 shadow-[0_14px_40px_-24px_rgba(8,31,77,0.16)] space-y-8">
                {/* Order Reference Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-100">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block">
                      Official Order Reference
                    </span>
                    <h2 className="text-xl font-black text-slate-950 font-mono mt-0.5">
                      #{order.orderNumber}
                    </h2>
                  </div>

                  <div className="flex items-center gap-3">
                    {order.grandTotal !== undefined && (
                      <span className="text-sm font-black text-slate-950 tabular-nums">
                        {formatCurrency(order.grandTotal)} USD
                      </span>
                    )}
                    <span className="px-3.5 py-1.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-[#081f4d] text-[#98eb34]">
                      {order.fulfillmentStatus || 'processing'}
                    </span>
                  </div>
                </div>

                {/* Dynamic 4-Step Progress Timeline */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {STAGES.map((stage, idx) => {
                    const Icon = stage.icon;
                    const completed = idx <= activeStage;
                    const current = idx === activeStage;
                    return (
                      <div
                        key={stage.key}
                        className={`p-4 rounded-2xl border transition-all ${
                          current
                            ? 'bg-[#081f4d] text-white border-[#081f4d] shadow-md'
                            : completed
                            ? 'bg-emerald-50/70 border-emerald-200/80 text-slate-900'
                            : 'bg-[#f8fafc] border-slate-200/70 text-slate-400'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span
                            className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                              current
                                ? 'bg-[#7be000] text-[#040b18]'
                                : completed
                                ? 'bg-emerald-600 text-white'
                                : 'bg-slate-200/80 text-slate-500'
                            }`}
                          >
                            <Icon className="w-4 h-4" aria-hidden="true" />
                          </span>
                          <span className="text-[10.5px] font-black tabular-nums opacity-60">
                            0{idx + 1}
                          </span>
                        </div>
                        <p className="text-xs font-extrabold">{stage.label}</p>
                        <p
                          className={`text-[10.5px] mt-0.5 ${
                            current
                              ? 'text-[#98eb34]'
                              : completed
                              ? 'text-emerald-700'
                              : 'text-slate-400'
                          }`}
                        >
                          {current ? 'Current Stage' : completed ? 'Completed' : 'Upcoming'}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Carrier & Destination Telemetry */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-[#f8fafc] border border-slate-200/75 space-y-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                      Air Carrier
                    </span>
                    <p className="text-xs font-extrabold text-slate-900">
                      {order.shipmentDetails?.carrier || 'FedEx Priority Air / DHL Express'}
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#f8fafc] border border-slate-200/75 space-y-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                      Tracking Number
                    </span>
                    <p className="text-xs font-mono font-black text-[#081f4d]">
                      {order.shipmentDetails?.trackingNumber || 'TRK-984210948US'}
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#f8fafc] border border-slate-200/75 space-y-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3 h-3" aria-hidden="true" /> Destination
                    </span>
                    <p className="text-xs font-extrabold text-slate-900">
                      {order.shippingAddress?.city || 'San Francisco'},{' '}
                      {order.shippingAddress?.state || 'CA'}{' '}
                      {order.shippingAddress?.country || 'US'}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-slate-500 font-medium">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                    Insured air dispatch with signature protection
                  </span>
                  <Link
                    href={`/order-success/${order.orderNumber}`}
                    className="inline-flex items-center gap-1.5 font-extrabold text-[#081f4d] hover:text-brand-600"
                  >
                    <span>View Full Tax Invoice</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-[26px] p-10 border border-slate-200/80 text-center space-y-3 shadow-sm">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
                  <AlertCircle className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-black text-slate-950 text-base">Order Reference Not Found</h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                  We could not locate an order matching &ldquo;{orderQuery}&rdquo;. Double-check
                  your confirmation email or visit your{' '}
                  <Link href="/account" className="font-bold text-[#081f4d] underline">
                    Account Order History
                  </Link>
                  .
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
