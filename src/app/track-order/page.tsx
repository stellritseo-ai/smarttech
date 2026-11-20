'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, Truck, CheckCircle2, Clock, PackageCheck, AlertCircle } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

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

  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="w-12 h-12 rounded-2xl bg-slate-900 text-brand-400 flex items-center justify-center mx-auto mb-3 shadow-md">
            <Truck className="w-6 h-6" />
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Track Your Shipment
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-md mx-auto">
            Enter your Smart Tech Shopping order number to check real-time air dispatch and courier tracking.
          </p>
        </div>

        {/* Search Form */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-subtle mb-8">
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                required
                placeholder="Enter order number (e.g. STS-982341)"
                value={orderQuery}
                onChange={(e) => setOrderQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold uppercase focus:outline-none focus:border-brand-500"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-brand-600 hover:bg-brand-500 text-white rounded-xl text-xs font-bold transition shadow-md shrink-0 disabled:opacity-50"
            >
              {loading ? 'Searching...' : 'Track Package'}
            </button>
          </form>
        </div>

        {/* Results */}
        {searched && (
          <div>
            {order ? (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-subtle space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-4 gap-2">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                      Order Reference
                    </span>
                    <h2 className="text-lg font-black text-slate-900 font-mono">
                      #{order.orderNumber}
                    </h2>
                  </div>
                  <div>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800 uppercase">
                      {order.fulfillmentStatus}
                    </span>
                  </div>
                </div>

                {/* Progress Timeline */}
                <div className="py-4">
                  <div className="grid grid-cols-4 gap-2 text-center text-xs">
                    <div className="space-y-2">
                      <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-sm">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <span className="font-bold text-slate-900 block text-[11px]">Placed</span>
                    </div>
                    <div className="space-y-2">
                      <div className="w-8 h-8 rounded-full bg-brand-600 text-white flex items-center justify-center mx-auto shadow-sm">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <span className="font-bold text-slate-900 block text-[11px]">Processing</span>
                    </div>
                    <div className="space-y-2">
                      <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center mx-auto">
                        <Truck className="w-4 h-4" />
                      </div>
                      <span className="font-bold text-slate-500 block text-[11px]">Air Transit</span>
                    </div>
                    <div className="space-y-2">
                      <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center mx-auto">
                        <PackageCheck className="w-4 h-4" />
                      </div>
                      <span className="font-bold text-slate-500 block text-[11px]">Delivered</span>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50 rounded-2xl p-4 text-xs space-y-2 text-slate-600">
                  <p>
                    <strong>Carrier:</strong>{' '}
                    {order.shipmentDetails?.carrier || 'FedEx Priority Air / DHL Express'}
                  </p>
                  <p>
                    <strong>Tracking Reference:</strong>{' '}
                    <span className="font-mono font-bold text-slate-900">
                      {order.shipmentDetails?.trackingNumber || 'TRK-984210948US'}
                    </span>
                  </p>
                  <p>
                    <strong>Destination:</strong> {order.shippingAddress?.city},{' '}
                    {order.shippingAddress?.state} {order.shippingAddress?.country}
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-8 border border-slate-200 text-center">
                <AlertCircle className="w-8 h-8 text-amber-500 mx-auto mb-2" />
                <h3 className="font-bold text-slate-900 text-sm">Order Not Found</h3>
                <p className="text-xs text-slate-500 mt-1">
                  We could not locate an order matching &ldquo;{orderQuery}&rdquo;. Please verify the order number.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

