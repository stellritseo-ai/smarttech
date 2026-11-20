'use client';

import React, { useState } from 'react';
import { Users, Mail, Phone, ShoppingBag, ShieldCheck } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

export default function AdminCustomersPage() {
  const [customers] = useState([
    {
      _id: 'cust_1',
      name: 'Alex Johnson',
      email: 'customer@smarttechshopping.com',
      phone: '+1 (415) 555-2671',
      city: 'San Francisco, CA',
      ordersCount: 4,
      totalSpent: 3840.0,
      joined: 'Nov 2024',
      status: 'VIP Customer',
    },
    {
      _id: 'cust_2',
      name: 'Marcus Wright',
      email: 'marcus.w@example.com',
      phone: '+1 (212) 555-0199',
      city: 'New York, NY',
      ordersCount: 2,
      totalSpent: 2498.0,
      joined: 'Dec 2024',
      status: 'Verified',
    },
    {
      _id: 'cust_3',
      name: 'Sarah Jenkins',
      email: 'sarah.j@example.com',
      phone: '+1 (312) 555-8321',
      city: 'Chicago, IL',
      ordersCount: 3,
      totalSpent: 3647.0,
      joined: 'Jan 2025',
      status: 'Verified',
    },
    {
      _id: 'cust_4',
      name: 'Elena Vance',
      email: 'elena.v@example.com',
      phone: '+1 (206) 555-4491',
      city: 'Seattle, WA',
      ordersCount: 1,
      totalSpent: 1149.0,
      joined: 'Feb 2025',
      status: 'Verified',
    },
  ]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <span className="text-xs font-bold text-brand-400 uppercase tracking-widest block mb-1">
            CRM & Member Profiles
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Customer Directory ({customers.length})
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {customers.map((c) => (
          <div
            key={c._id}
            className="bg-slate-950 p-6 rounded-3xl border border-slate-800 shadow-subtle space-y-4 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-2xl bg-brand-600 text-white font-bold text-base flex items-center justify-center">
                  {c.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">{c.name}</h3>
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-800">
                    {c.status}
                  </span>
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-slate-400 pt-2 border-t border-slate-800">
                <p className="flex items-center gap-2 text-slate-300">
                  <Mail className="w-3.5 h-3.5 text-slate-500" /> {c.email}
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-slate-500" /> {c.phone}
                </p>
                <p className="text-slate-500">{c.city}</p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 flex justify-between items-center text-xs">
              <div>
                <span className="text-[10px] text-slate-500 block uppercase font-bold">Lifetime Value</span>
                <span className="font-bold text-white font-mono">{formatCurrency(c.totalSpent)}</span>
              </div>
              <span className="px-2.5 py-1 rounded-xl bg-slate-900 border border-slate-800 font-bold text-brand-400">
                {c.ordersCount} orders
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

