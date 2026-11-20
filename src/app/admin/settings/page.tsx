'use client';

import React, { useState } from 'react';
import { Settings, ShieldCheck, Check, Save } from 'lucide-react';
import { INITIAL_STORE_SETTINGS } from '@/data/seedData';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState(INITIAL_STORE_SETTINGS);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="border-b border-slate-800 pb-6">
        <span className="text-xs font-bold text-brand-400 uppercase tracking-widest block mb-1">
          Global Configuration
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Store Settings & Commerce Rules
        </h1>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Store Profile */}
        <div className="bg-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-subtle space-y-4 text-xs">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-2">
            Store Identity & Contact
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="font-bold text-slate-300 block mb-1">Store Name</label>
              <input
                type="text"
                value={settings.storeName}
                onChange={(e) => setSettings({ ...settings, storeName: e.target.value })}
                className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white"
              />
            </div>
            <div>
              <label className="font-bold text-slate-300 block mb-1">Official Support Email</label>
              <input
                type="email"
                value={settings.storeEmail}
                onChange={(e) => setSettings({ ...settings, storeEmail: e.target.value })}
                className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="font-bold text-slate-300 block mb-1">Support Phone</label>
              <input
                type="text"
                value={settings.storePhone}
                onChange={(e) => setSettings({ ...settings, storePhone: e.target.value })}
                className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white"
              />
            </div>
            <div>
              <label className="font-bold text-slate-300 block mb-1">HQ Address</label>
              <input
                type="text"
                value={settings.storeAddress}
                onChange={(e) => setSettings({ ...settings, storeAddress: e.target.value })}
                className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white"
              />
            </div>
          </div>
        </div>

        {/* Financial & Shipping Rules */}
        <div className="bg-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-subtle space-y-4 text-xs">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-2">
            Tax, Currency & Shipping
          </h2>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="font-bold text-slate-300 block mb-1">Base Currency</label>
              <input
                type="text"
                value={settings.currency}
                onChange={(e) => setSettings({ ...settings, currency: e.target.value })}
                className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white font-mono"
              />
            </div>
            <div>
              <label className="font-bold text-slate-300 block mb-1">Free Shipping Min ($)</label>
              <input
                type="number"
                value={settings.freeShippingThreshold}
                onChange={(e) =>
                  setSettings({ ...settings, freeShippingThreshold: Number(e.target.value) })
                }
                className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white"
              />
            </div>
            <div>
              <label className="font-bold text-slate-300 block mb-1">Tax Percentage (%)</label>
              <input
                type="number"
                step="0.1"
                value={settings.taxRatePercentage}
                onChange={(e) =>
                  setSettings({ ...settings, taxRatePercentage: Number(e.target.value) })
                }
                className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white"
              />
            </div>
          </div>
        </div>

        {/* Announcement Bar */}
        <div className="bg-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-subtle space-y-4 text-xs">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-2">
            Top Announcement Bar
          </h2>
          <div>
            <label className="font-bold text-slate-300 block mb-1">Banner Announcement Text</label>
            <input
              type="text"
              value={settings.announcementBarText}
              onChange={(e) => setSettings({ ...settings, announcementBarText: e.target.value })}
              className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white"
            />
          </div>
        </div>

        <button
          type="submit"
          className="px-8 py-3.5 bg-brand-600 hover:bg-brand-500 text-white rounded-xl font-bold text-xs flex items-center gap-2 transition shadow-lg shadow-brand-600/30"
        >
          {saved ? (
            <>
              <Check className="w-4 h-4" /> Settings Saved!
            </>
          ) : (
            <>
              <Save className="w-4 h-4" /> Save Store Configuration
            </>
          )}
        </button>
      </form>
    </div>
  );
}

