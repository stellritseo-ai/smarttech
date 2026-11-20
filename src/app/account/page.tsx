'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Package,
  User as UserIcon,
  MapPin,
  Clock,
  ShieldCheck,
  LogOut,
  ExternalLink,
  Truck,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { formatCurrency } from '@/lib/utils';

export default function AccountPage() {
  const router = useRouter();
  const { user, logout, isLoading } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'orders' | 'profile' | 'addresses'>('orders');

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login');
    }
  }, [user, isLoading, router]);

  useEffect(() => {
    if (user) {
      fetch('/api/orders')
        .then((res) => res.json())
        .then((data) => {
          if (data.orders) setOrders(data.orders);
        })
        .catch(() => {});
    }
  }, [user]);

  if (isLoading || !user) {
    return (
      <div className="bg-slate-50 min-h-screen py-24 flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-brand-600 border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-subtle mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-brand-600 text-white font-black text-xl flex items-center justify-center shadow-md">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">{user.name}</h1>
              <p className="text-xs text-slate-500">{user.email} &bull; Member since 2025</p>
              <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-brand-50 text-brand-700">
                {user.role} Status Active
              </span>
            </div>
          </div>

          <button
            onClick={() => {
              logout();
              router.push('/');
            }}
            className="px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-bold flex items-center gap-2 transition"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Navigation */}
          <div className="lg:col-span-3 space-y-2">
            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full text-left px-4 py-3 rounded-2xl text-xs font-bold flex items-center gap-3 transition ${
                activeTab === 'orders'
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200/80'
              }`}
            >
              <Package className="w-4 h-4" /> Order History ({orders.length})
            </button>

            <button
              onClick={() => setActiveTab('profile')}
              className={`w-full text-left px-4 py-3 rounded-2xl text-xs font-bold flex items-center gap-3 transition ${
                activeTab === 'profile'
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200/80'
              }`}
            >
              <UserIcon className="w-4 h-4" /> Profile Details
            </button>

            <button
              onClick={() => setActiveTab('addresses')}
              className={`w-full text-left px-4 py-3 rounded-2xl text-xs font-bold flex items-center gap-3 transition ${
                activeTab === 'addresses'
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200/80'
              }`}
            >
              <MapPin className="w-4 h-4" /> Saved Addresses
            </button>
          </div>

          {/* Right Content View */}
          <div className="lg:col-span-9">
            {activeTab === 'orders' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-base font-bold text-slate-900">Your Recent Orders</h2>
                  <span className="text-xs text-slate-400">Total {orders.length} placed</span>
                </div>

                {orders.length === 0 ? (
                  <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/90 shadow-subtle">
                    <Package className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                    <p className="text-sm font-bold text-slate-900">No orders placed yet</p>
                    <p className="text-xs text-slate-500 mt-1">
                      Check out our new flagship arrivals and start your order.
                    </p>
                    <Link
                      href="/products"
                      className="inline-block mt-4 px-6 py-2.5 bg-brand-600 hover:bg-brand-500 text-white rounded-full text-xs font-bold transition shadow-sm"
                    >
                      Shop Flagship Products
                    </Link>
                  </div>
                ) : (
                  orders.map((ord) => (
                    <div
                      key={ord._id}
                      className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-subtle space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-4 gap-2 text-xs">
                        <div>
                          <p className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
                            Order Number
                          </p>
                          <p className="text-sm font-black text-slate-900 font-mono">#{ord.orderNumber}</p>
                        </div>
                        <div>
                          <p className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
                            Date Placed
                          </p>
                          <p className="text-slate-700 font-medium">
                            {new Date(ord.createdAt).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </p>
                        </div>
                        <div>
                          <p className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
                            Total Amount
                          </p>
                          <p className="font-bold text-slate-900">{formatCurrency(ord.grandTotal)}</p>
                        </div>
                        <div>
                          <span
                            className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase ${
                              ord.fulfillmentStatus === 'delivered'
                                ? 'bg-emerald-100 text-emerald-800'
                                : ord.fulfillmentStatus === 'shipped'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {ord.fulfillmentStatus}
                          </span>
                        </div>
                      </div>

                      <div className="divide-y divide-slate-100">
                        {ord.items?.map((item: any, i: number) => (
                          <div key={i} className="py-2 flex items-center justify-between text-xs">
                            <span className="font-semibold text-slate-800">
                              {item.productName} &times; {item.quantity}
                            </span>
                            <span className="font-mono text-slate-600">{formatCurrency(item.totalPrice)}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-2 flex justify-between items-center text-xs">
                        <Link
                          href={`/order-success/${ord.orderNumber}`}
                          className="font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1"
                        >
                          View Receipt & Invoice <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                        <Link
                          href="/track-order"
                          className="text-slate-600 hover:text-slate-900 font-semibold flex items-center gap-1"
                        >
                          <Truck className="w-3.5 h-3.5" /> Track Shipment
                        </Link>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-subtle space-y-4 text-xs">
                <h2 className="text-base font-bold text-slate-900 mb-4">Customer Account Profile</h2>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Full Legal Name</label>
                  <input
                    type="text"
                    defaultValue={user.name}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl max-w-md"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Primary Email</label>
                  <input
                    type="email"
                    disabled
                    defaultValue={user.email}
                    className="w-full p-3 bg-slate-100 border border-slate-200 rounded-xl max-w-md text-slate-500"
                  />
                </div>
                <div className="pt-2">
                  <button className="px-6 py-2.5 bg-slate-900 text-white font-bold rounded-xl text-xs hover:bg-slate-800 transition">
                    Save Profile Updates
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'addresses' && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-subtle space-y-4 text-xs">
                <h2 className="text-base font-bold text-slate-900 mb-4">Saved Shipping Address</h2>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 max-w-md">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-brand-50 text-brand-600 uppercase">
                    Default Address
                  </span>
                  <p className="font-bold text-slate-900 mt-2">{user.name}</p>
                  <p className="text-slate-600 mt-0.5">742 Evergreen Terrace, Suite 400</p>
                  <p className="text-slate-600">San Francisco, CA 94107 &bull; United States</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

