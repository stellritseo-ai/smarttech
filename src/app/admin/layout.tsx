'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  Layers,
  ShoppingBag,
  Boxes,
  Users,
  FileText,
  Settings,
  Database,
  ExternalLink,
  ShieldCheck,
  LogOut,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, logout, isAdmin } = useAuth();

  const navItems = [
    { name: 'Overview Analytics', href: '/admin', icon: LayoutDashboard },
    { name: 'Products & Media', href: '/admin/products', icon: Package },
    { name: 'Categories', href: '/admin/categories', icon: Layers },
    { name: 'Orders & Fulfillment', href: '/admin/orders', icon: ShoppingBag },
    { name: 'Inventory & Stock', href: '/admin/inventory', icon: Boxes },
    { name: 'Customer Directory', href: '/admin/customers', icon: Users },
    { name: 'Content & CMS', href: '/admin/content', icon: FileText },
    { name: 'Store Settings', href: '/admin/settings', icon: Settings },
    { name: 'Database Seeder', href: '/admin/seed', icon: Database },
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-slate-950 border-r border-slate-800 flex flex-col justify-between shrink-0">
        <div>
          {/* Logo Header */}
          <div className="p-6 border-b border-slate-800/80 flex items-center justify-between">
            <Link href="/admin" className="flex items-center space-x-2">
              <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center text-white font-black text-base shadow-md">
                ST
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-sm tracking-tight text-white">
                  ADMIN CONTROL
                </span>
                <span className="text-[10px] font-semibold tracking-wider text-brand-400 uppercase">
                  Smart Tech Shopping
                </span>
              </div>
            </Link>
          </div>

          {/* Navigation Items */}
          <nav className="p-4 space-y-1.5 text-xs font-semibold">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition ${
                    isActive
                      ? 'bg-brand-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-slate-900'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Footer */}
        <div className="p-4 border-t border-slate-800/80 space-y-3">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs text-slate-300 font-semibold transition"
          >
            <span>View Live Storefront</span>
            <ExternalLink className="w-3.5 h-3.5 text-brand-400" />
          </Link>

          <div className="flex items-center justify-between px-2 pt-2 text-xs text-slate-400">
            <div className="flex items-center gap-2 truncate">
              <div className="w-6 h-6 rounded-full bg-slate-800 text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                {user?.name?.charAt(0) || 'A'}
              </div>
              <span className="truncate">{user?.email || 'admin@smarttechshopping.com'}</span>
            </div>
            <button
              onClick={() => logout()}
              title="Sign Out"
              className="p-1 hover:text-red-400 text-slate-500 transition"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Admin Content Canvas */}
      <main className="flex-1 overflow-y-auto bg-slate-900 min-h-screen p-6 sm:p-10">
        {children}
      </main>
    </div>
  );
}

