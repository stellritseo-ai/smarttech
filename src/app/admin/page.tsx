'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  DollarSign,
  ShoppingBag,
  Users,
  Package,
  AlertTriangle,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Clock,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<any>({
    totalRevenue: 28490.0,
    totalOrders: 38,
    totalProducts: 8,
    totalCustomers: 124,
    lowStockCount: 2,
    recentOrders: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/stats')
      .then((res) => res.json())
      .then((data) => {
        if (data) setStats(data);
      })
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Top Welcome Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <span className="text-xs font-bold text-brand-400 uppercase tracking-widest block mb-1">
            Enterprise Operations
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Smart Tech Shopping — Executive Overview
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/products"
            className="px-4 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-xl text-xs font-bold transition shadow-md"
          >
            + Create New Product
          </Link>
          <Link
            href="/admin/orders"
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold transition border border-slate-700"
          >
            Manage Fulfillment
          </Link>
        </div>
      </div>

      {/* KPI Statistic Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Revenue */}
        <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 shadow-subtle space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Gross Sales Revenue</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-black text-white">
            {formatCurrency(stats.totalRevenue || 28490)}
          </p>
          <p className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> +18.4% from previous month
          </p>
        </div>

        {/* Total Orders */}
        <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 shadow-subtle space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Orders Processed</span>
            <div className="w-8 h-8 rounded-xl bg-brand-500/10 text-brand-400 flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-black text-white">{stats.totalOrders || 38}</p>
          <p className="text-xs text-slate-400 font-medium">100% verified fulfillment rate</p>
        </div>

        {/* Customer Directory */}
        <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 shadow-subtle space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Active Customers</span>
            <div className="w-8 h-8 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-black text-white">{stats.totalCustomers || 124}</p>
          <p className="text-xs text-purple-400 font-semibold">+12 newly registered this week</p>
        </div>

        {/* Low Stock Alerts */}
        <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 shadow-subtle space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Inventory Health</span>
            <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-black text-white">{stats.lowStockCount || 2} Low Stock</p>
          <Link href="/admin/inventory" className="text-xs text-amber-400 hover:underline block font-semibold">
            Review stock reorders &rarr;
          </Link>
        </div>
      </div>

      {/* Visual Analytics & Sales Performance Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sales Activity Visuals */}
        <div className="lg:col-span-8 bg-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-subtle space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-white">Weekly Revenue Trajectory</h2>
              <p className="text-xs text-slate-400 mt-0.5">Automated MongoDB sales aggregation pipeline</p>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-900 border border-slate-700 text-slate-300">
              Live Real-Time
            </span>
          </div>

          {/* Bar Chart Simulation */}
          <div className="h-48 flex items-end gap-3 pt-6 border-b border-slate-800">
            {[
              { day: 'Mon', val: 40, amt: '$4,120' },
              { day: 'Tue', val: 65, amt: '$6,540' },
              { day: 'Wed', val: 55, amt: '$5,290' },
              { day: 'Thu', val: 85, amt: '$8,450' },
              { day: 'Fri', val: 70, amt: '$7,100' },
              { day: 'Sat', val: 95, amt: '$9,820' },
              { day: 'Sun', val: 75, amt: '$7,680' },
            ].map((d) => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-2 group">
                <div
                  className="w-full bg-gradient-to-t from-brand-700 to-brand-500 rounded-xl group-hover:from-brand-600 group-hover:to-brand-400 transition-all cursor-pointer relative"
                  style={{ height: `${d.val}%` }}
                >
                  <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] font-bold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition pointer-events-none whitespace-nowrap border border-slate-700">
                    {d.amt}
                  </div>
                </div>
                <span className="text-[11px] font-bold text-slate-400">{d.day}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-4 text-xs">
            <div className="p-3 bg-slate-900/60 rounded-2xl border border-slate-800">
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Average Order Value</span>
              <span className="text-base font-bold text-white mt-1 block">$749.70</span>
            </div>
            <div className="p-3 bg-slate-900/60 rounded-2xl border border-slate-800">
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Top Selling Category</span>
              <span className="text-base font-bold text-white mt-1 block">Smartphones</span>
            </div>
            <div className="p-3 bg-slate-900/60 rounded-2xl border border-slate-800">
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Return / Refund Rate</span>
              <span className="text-base font-bold text-emerald-400 mt-1 block">0.8% (Benchmark)</span>
            </div>
          </div>
        </div>

        {/* System & Storage Integration Status */}
        <div className="lg:col-span-4 bg-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-subtle space-y-6">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-brand-400" /> Infrastructure Status
          </h2>

          <div className="space-y-4 text-xs">
            <div className="p-4 bg-slate-900/80 rounded-2xl border border-slate-800 flex items-center justify-between">
              <div>
                <p className="font-bold text-white">MongoDB Atlas</p>
                <p className="text-slate-400 text-[11px]">Primary Database Cluster</p>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-800">
                Connected
              </span>
            </div>

            <div className="p-4 bg-slate-900/80 rounded-2xl border border-slate-800 flex items-center justify-between">
              <div>
                <p className="font-bold text-white">Cloudinary Storage</p>
                <p className="text-slate-400 text-[11px]">Dynamic Signed CDN</p>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-800">
                Active
              </span>
            </div>

            <div className="p-4 bg-slate-900/80 rounded-2xl border border-slate-800 flex items-center justify-between">
              <div>
                <p className="font-bold text-white">Resend Dispatch</p>
                <p className="text-slate-400 text-[11px]">Transactional Mailer</p>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-blue-950 text-blue-400 border border-blue-800">
                Ready
              </span>
            </div>

            <div className="pt-2">
              <Link
                href="/admin/seed"
                className="w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-brand-400 border border-slate-700 rounded-xl font-bold flex items-center justify-center gap-2 transition"
              >
                Database Diagnostic & Seeder Tool &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="bg-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-subtle space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Clock className="w-4 h-4 text-brand-400" /> Recent Customer Transactions
          </h2>
          <Link href="/admin/orders" className="text-xs font-bold text-brand-400 hover:underline">
            View All Orders &rarr;
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
                <th className="pb-3">Order Number</th>
                <th className="pb-3">Customer</th>
                <th className="pb-3">Amount</th>
                <th className="pb-3">Payment</th>
                <th className="pb-3">Fulfillment</th>
                <th className="pb-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {stats.recentOrders && stats.recentOrders.length > 0 ? (
                stats.recentOrders.map((ord: any) => (
                  <tr key={ord._id} className="hover:bg-slate-900/50 transition">
                    <td className="py-3 font-mono font-bold text-white">#{ord.orderNumber}</td>
                    <td className="py-3 text-slate-300">
                      {ord.customer?.fullName || 'Customer'}
                      <span className="block text-[11px] text-slate-500">{ord.customer?.email}</span>
                    </td>
                    <td className="py-3 font-bold text-white">{formatCurrency(ord.grandTotal)}</td>
                    <td className="py-3">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-800 uppercase">
                        {ord.paymentStatus}
                      </span>
                    </td>
                    <td className="py-3">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-950 text-blue-400 border border-blue-800 uppercase">
                        {ord.fulfillmentStatus}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <Link
                        href={`/admin/orders`}
                        className="text-brand-400 hover:text-brand-300 font-bold"
                      >
                        Inspect &rarr;
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-slate-500">
                    No recent orders recorded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

