'use client';

import React, { useState } from 'react';
import { Boxes, AlertTriangle, ArrowUpDown, Plus, Minus, Search, Check } from 'lucide-react';
import { INITIAL_PRODUCTS } from '@/data/seedData';

export default function AdminInventoryPage() {
  const [items, setItems] = useState(
    INITIAL_PRODUCTS.map((p, i) => ({
      _id: `inv_${i + 1}`,
      sku: p.sku,
      name: p.name,
      stockQuantity: p.stockQuantity,
      lowStockThreshold: 10,
      location: 'Silicon Valley Hub',
    }))
  );

  const [search, setSearch] = useState('');
  const [adjustingSku, setAdjustingSku] = useState<string | null>(null);
  const [delta, setDelta] = useState<number>(10);

  const handleAdjust = (sku: string, change: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.sku === sku ? { ...item, stockQuantity: Math.max(0, item.stockQuantity + change) } : item
      )
    );
  };

  const filtered = items.filter(
    (i) => i.name.toLowerCase().includes(search.toLowerCase()) || i.sku.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <span className="text-xs font-bold text-brand-400 uppercase tracking-widest block mb-1">
            Warehouse Logistics
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Inventory & SKU Tracking ({items.length})
          </h1>
        </div>

        <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 flex items-center gap-3 text-xs">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-slate-300 font-semibold">Real-Time Sync with MongoDB</span>
        </div>
      </div>

      <div className="relative max-w-md">
        <input
          type="text"
          placeholder="Filter by SKU or device name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
        />
        <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
      </div>

      <div className="bg-slate-950 rounded-3xl border border-slate-800 shadow-subtle overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/60 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4">Device SKU</th>
                <th className="py-3.5 px-4">Product Name</th>
                <th className="py-3.5 px-4">Location</th>
                <th className="py-3.5 px-4">Available Units</th>
                <th className="py-3.5 px-4">Stock Status</th>
                <th className="py-3.5 px-4 text-right">Quick Stock Adjustment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filtered.map((item) => {
                const isLow = item.stockQuantity <= item.lowStockThreshold;
                return (
                  <tr key={item.sku} className="hover:bg-slate-900/40 transition">
                    <td className="py-3 px-4 font-mono font-bold text-white">{item.sku}</td>
                    <td className="py-3 px-4 font-medium text-slate-200 max-w-xs truncate">{item.name}</td>
                    <td className="py-3 px-4 text-slate-400">{item.location}</td>
                    <td className="py-3 px-4">
                      <span className={`font-mono text-sm font-bold ${isLow ? 'text-amber-400' : 'text-white'}`}>
                        {item.stockQuantity}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {isLow ? (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-950 text-amber-400 border border-amber-800">
                          Reorder Soon
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-800">
                          Optimal
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleAdjust(item.sku, -1)}
                          className="w-7 h-7 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold flex items-center justify-center transition"
                          title="Deduct 1"
                        >
                          -
                        </button>
                        <button
                          onClick={() => handleAdjust(item.sku, 5)}
                          className="px-2.5 py-1 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-bold text-[11px] transition shadow-sm"
                          title="Restock 5"
                        >
                          +5
                        </button>
                        <button
                          onClick={() => handleAdjust(item.sku, 20)}
                          className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-[11px] transition border border-slate-700"
                          title="Restock 20"
                        >
                          +20
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

