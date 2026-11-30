'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  CheckCircle2,
  ExternalLink,
  Heart,
  LayoutGrid,
  LogOut,
  Mail,
  MapPin,
  Package,
  Phone,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  Truck,
  User as UserIcon,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { INITIAL_PRODUCTS } from '@/data/seedData';
import { formatCurrency } from '@/lib/utils';

type AccountTab = 'overview' | 'orders' | 'wishlist' | 'profile' | 'addresses';

interface SavedAddress {
  id: string;
  label: string;
  recipient: string;
  street: string;
  cityStateZip: string;
  country: string;
  phone: string;
  isDefault: boolean;
}

const ORDER_STEPS = ['pending', 'processing', 'shipped', 'delivered'];

function getOrderStepIndex(status?: string): number {
  const s = (status || 'processing').toLowerCase();
  const idx = ORDER_STEPS.indexOf(s);
  return idx === -1 ? 1 : idx;
}

export default function AccountPage() {
  const router = useRouter();
  const { user, logout, isLoading } = useAuth();
  const { wishlist, toggleWishlist, addItem } = useCart();

  const [orders, setOrders] = useState<any[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<AccountTab>('overview');

  // Interactive Profile State
  const [profileName, setProfileName] = useState('');
  const [profilePhone, setProfilePhone] = useState('+1 (415) 890-2410');
  const [orderAlerts, setOrderAlerts] = useState(true);
  const [dropAlerts, setDropAlerts] = useState(true);
  const [profileSaved, setProfileSaved] = useState(false);

  // Interactive Address Book State
  const [addresses, setAddresses] = useState<SavedAddress[]>([
    {
      id: 'addr-primary',
      label: 'Home Residence',
      recipient: 'Alex Johnson',
      street: '742 Evergreen Terrace, Suite 400',
      cityStateZip: 'San Francisco, CA 94107',
      country: 'United States',
      phone: '+1 (415) 890-2410',
      isDefault: true,
    },
  ]);
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [newAddress, setNewAddress] = useState({
    label: 'Office',
    street: '',
    cityStateZip: '',
    country: 'United States',
    phone: '',
  });
  const [addedCartId, setAddedCartId] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace('/login');
    }
  }, [user, isLoading, router]);

  useEffect(() => {
    if (user) {
      setProfileName(user.name);
      setAddresses((prev) =>
        prev.map((a, idx) => (idx === 0 ? { ...a, recipient: user.name } : a))
      );

      fetch('/api/orders')
        .then((res) => res.json())
        .then((data) => {
          if (data.orders) setOrders(data.orders);
        })
        .catch(() => {})
        .finally(() => setOrdersLoading(false));
    }
  }, [user]);

  const wishlistedProducts = useMemo(() => {
    return INITIAL_PRODUCTS.filter(
      (p, idx) =>
        wishlist.includes(`prod_${idx + 1}`) ||
        wishlist.includes(p.slug) ||
        wishlist.includes(p.sku)
    ).map((p, idx) => ({
      _id: `prod_${idx + 1}`,
      ...p,
      category: { _id: p.categorySlug, name: p.categorySlug, slug: p.categorySlug },
      brand: p.brandSlug,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }));
  }, [wishlist]);

  const totalSpent = useMemo(
    () => orders.reduce((sum, ord) => sum + Number(ord.grandTotal || 0), 0),
    [orders]
  );

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2400);
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddress.street.trim() || !newAddress.cityStateZip.trim()) return;
    setAddresses((prev) => [
      ...prev,
      {
        id: `addr-${Date.now()}`,
        label: newAddress.label.trim() || 'Secondary Address',
        recipient: profileName || user?.name || 'Customer',
        street: newAddress.street.trim(),
        cityStateZip: newAddress.cityStateZip.trim(),
        country: newAddress.country.trim() || 'United States',
        phone: newAddress.phone.trim() || profilePhone,
        isDefault: prev.length === 0,
      },
    ]);
    setNewAddress({
      label: 'Office',
      street: '',
      cityStateZip: '',
      country: 'United States',
      phone: '',
    });
    setShowAddAddress(false);
  };

  const handleSetDefaultAddress = (id: string) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
  };

  const handleDeleteAddress = (id: string) => {
    setAddresses((prev) => {
      const next = prev.filter((a) => a.id !== id);
      if (next.length > 0 && !next.some((a) => a.isDefault)) {
        next[0] = { ...next[0], isDefault: true };
      }
      return next;
    });
  };

  const handleQuickMoveToCart = (prod: any) => {
    addItem(prod, prod.variants?.[0] || null, 1);
    setAddedCartId(prod._id);
    setTimeout(() => setAddedCartId(null), 1500);
  };

  if (isLoading || !user) {
    return (
      <div className="bg-[#f4f6f9] min-h-screen py-28 flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 rounded-full border-[3px] border-[#081f4d]/20 border-t-[#081f4d] animate-spin mx-auto" />
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
            Loading Your Member Hub...
          </p>
        </div>
      </div>
    );
  }

  const initials = (profileName || user.name)
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() || '')
    .join('');

  const navItems: { id: AccountTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'overview', label: 'Account Overview', icon: <LayoutGrid className="w-4 h-4" /> },
    {
      id: 'orders',
      label: 'Order History',
      icon: <Package className="w-4 h-4" />,
      badge: orders.length,
    },
    {
      id: 'wishlist',
      label: 'Saved Wishlist',
      icon: <Heart className="w-4 h-4" />,
      badge: wishlist.length,
    },
    { id: 'profile', label: 'Profile & Security', icon: <UserIcon className="w-4 h-4" /> },
    {
      id: 'addresses',
      label: 'Saved Addresses',
      icon: <MapPin className="w-4 h-4" />,
      badge: addresses.length,
    },
  ];

  return (
    <div className="bg-[#f4f6f9] min-h-screen py-10 sm:py-12">
      <div className="w-[95%] mx-auto space-y-7">
        {/* Flagship Dark-Obsidian Member Hero Header */}
        <div className="relative rounded-[28px] overflow-hidden bg-[#061128] text-white p-6 sm:p-8 lg:p-10 shadow-[0_26px_70px_-28px_rgba(6,17,40,0.5)]">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#081f4d] via-[#7be000] to-[#2563eb]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-[#2563eb]/20 blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/4 w-72 h-72 rounded-full bg-[#6ec800]/15 blur-[110px]"
          />

          <div className="relative z-10 flex flex-col xl:flex-row xl:items-center justify-between gap-7">
            {/* Member Identity */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <div className="relative w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl bg-gradient-to-br from-[#081f4d] to-[#1a3a7a] border border-white/20 flex items-center justify-center font-black text-2xl text-white shadow-xl shrink-0">
                <span>{initials}</span>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#7be000] border-2 border-[#061128] flex items-center justify-center"
                >
                  <Check className="w-3 h-3 text-[#061128] stroke-[3]" />
                </span>
              </div>

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#7be000]/15 border border-[#7be000]/35 text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#98eb34]">
                    Verified Member
                  </span>
                  <span className="text-xs text-slate-400">Member since 2025</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black tracking-[-0.025em] text-white">
                  Welcome back, {(profileName || user.name).split(' ')[0]}
                </h1>
                <p className="text-xs sm:text-[13px] text-slate-300 flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#7be000]" aria-hidden="true" />
                  <span>{user.email}</span>
                </p>
              </div>
            </div>

            {/* Quick Member KPIs + Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 flex-1 sm:flex-none">
                <div className="px-4 py-3 rounded-2xl bg-white/5 border border-white/10 min-w-[115px]">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Orders
                  </p>
                  <p className="text-lg font-black text-white tabular-nums mt-0.5">
                    {orders.length}
                  </p>
                </div>
                <div className="px-4 py-3 rounded-2xl bg-white/5 border border-white/10 min-w-[115px]">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Wishlist
                  </p>
                  <p className="text-lg font-black text-white tabular-nums mt-0.5">
                    {wishlist.length}
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-1 px-4 py-3 rounded-2xl bg-[#7be000]/10 border border-[#7be000]/30 min-w-[125px]">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#98eb34]">
                    Member Credit
                  </p>
                  <p className="text-lg font-black text-white tabular-nums mt-0.5">$50.00</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 w-full sm:w-auto">
                <Link
                  href="/products"
                  className="flex-1 sm:flex-none h-11 px-5 rounded-full bg-[#7be000] hover:bg-[#8be31a] text-[#040b18] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-lg transition-all active:scale-[0.98]"
                >
                  <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Shop Store</span>
                </Link>
                <button
                  type="button"
                  onClick={async () => {
                    await logout();
                    router.push('/');
                  }}
                  className="h-11 px-4 rounded-full bg-white/10 hover:bg-rose-500/20 border border-white/15 hover:border-rose-400/40 text-slate-200 hover:text-rose-200 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all"
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main 12-Column Member Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-start">
          {/* Left Navigation Rail (3 cols) */}
          <aside className="lg:col-span-3 space-y-4">
            <nav
              aria-label="Account sections"
              className="bg-white rounded-[24px] p-3 border border-slate-200/80 shadow-[0_10px_30px_-20px_rgba(8,31,77,0.12)] space-y-1"
            >
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full px-4 py-3 rounded-2xl text-[13px] font-bold flex items-center justify-between gap-3 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
                      isActive
                        ? 'bg-[#081f4d] text-white shadow-[0_10px_24px_-10px_rgba(8,31,77,0.55)]'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-[#081f4d]'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className={isActive ? 'text-[#8be31a]' : 'text-slate-400'}>
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    {item.badge !== undefined && (
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10.5px] font-extrabold tabular-nums ${
                          isActive
                            ? 'bg-white/15 text-[#98eb34]'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Quick Concierge Support Card */}
            <div className="bg-white rounded-[24px] p-5 border border-slate-200/80 shadow-[0_10px_30px_-20px_rgba(8,31,77,0.12)] space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-[#081f4d]/5 border border-[#081f4d]/10 text-[#081f4d] flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-extrabold text-slate-950">2-Year OEM Protection</p>
                  <p className="text-[11px] text-slate-500">24/7 specialist concierge</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <Link
                  href="/track-order"
                  className="px-3 py-2 rounded-xl bg-[#f4f6f9] hover:bg-[#081f4d] text-slate-700 hover:text-white text-[11px] font-bold text-center transition-colors"
                >
                  Track Parcel
                </Link>
                <Link
                  href="/contact"
                  className="px-3 py-2 rounded-xl bg-[#f4f6f9] hover:bg-[#081f4d] text-slate-700 hover:text-white text-[11px] font-bold text-center transition-colors"
                >
                  Get Support
                </Link>
              </div>
            </div>
          </aside>

          {/* Right Workspace Content (9 cols) */}
          <div className="lg:col-span-9 space-y-6">
            {/* TAB 1: ACCOUNT OVERVIEW */}
            {activeTab === 'overview' && (
              <div key="tab-overview" className="hero-content-enter space-y-6">
                {/* Summary Metric Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="bg-white rounded-[24px] p-6 border border-slate-200/80 shadow-[0_8px_28px_-18px_rgba(8,31,77,0.12)]">
                    <div className="flex items-center justify-between mb-3">
                      <span className="w-10 h-10 rounded-xl bg-[#081f4d] text-[#8be31a] flex items-center justify-center">
                        <Package className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                        Active
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-500">Total Lifetime Orders</p>
                    <p className="text-2xl font-black text-slate-950 tabular-nums mt-1">
                      {orders.length} Orders
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1 tabular-nums">
                      Total value: {formatCurrency(totalSpent)} USD
                    </p>
                  </div>

                  <div className="bg-white rounded-[24px] p-6 border border-slate-200/80 shadow-[0_8px_28px_-18px_rgba(8,31,77,0.12)]">
                    <div className="flex items-center justify-between mb-3">
                      <span className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 border border-rose-100 flex items-center justify-center">
                        <Heart className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveTab('wishlist')}
                        className="text-[11px] font-extrabold text-[#081f4d] hover:text-brand-600"
                      >
                        View all &rarr;
                      </button>
                    </div>
                    <p className="text-xs font-semibold text-slate-500">Saved Wishlist Devices</p>
                    <p className="text-2xl font-black text-slate-950 tabular-nums mt-1">
                      {wishlist.length} Saved
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Instant price-drop &amp; stock tracking
                    </p>
                  </div>

                  <div className="bg-white rounded-[24px] p-6 border border-slate-200/80 shadow-[0_8px_28px_-18px_rgba(8,31,77,0.12)]">
                    <div className="flex items-center justify-between mb-3">
                      <span className="w-10 h-10 rounded-xl bg-[#7be000]/15 text-[#3f7a00] border border-[#7be000]/30 flex items-center justify-center">
                        <Award className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <span className="text-[11px] font-mono font-extrabold text-[#081f4d] bg-slate-100 px-2.5 py-0.5 rounded-md">
                        INSIDER50
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-500">Welcome Member Credit</p>
                    <p className="text-2xl font-black text-slate-950 tabular-nums mt-1">$50.00</p>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Ready to apply at checkout ($299+)
                    </p>
                  </div>
                </div>

                {/* Recent Order Snapshot */}
                <div className="bg-white rounded-[26px] p-6 sm:p-7 border border-slate-200/80 shadow-[0_10px_30px_-20px_rgba(8,31,77,0.12)]">
                  <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100">
                    <div>
                      <h2 className="text-base font-black text-slate-950 tracking-tight">
                        Latest Shipment Activity
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Real-time dispatch and fulfillment overview
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('orders')}
                      className="text-xs font-extrabold text-[#081f4d] hover:text-brand-600 inline-flex items-center gap-1"
                    >
                      <span>All Orders</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  {ordersLoading ? (
                    <div className="py-8 text-center text-xs text-slate-400">
                      Checking recent orders...
                    </div>
                  ) : orders.length === 0 ? (
                    <div className="py-10 text-center space-y-3">
                      <div className="w-14 h-14 rounded-2xl bg-[#f4f6f9] border border-slate-200/80 text-slate-400 flex items-center justify-center mx-auto">
                        <Package className="w-6 h-6" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-sm font-extrabold text-slate-950">
                          No orders placed yet
                        </p>
                        <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                          Explore our flagship smart home, gaming, and audio collections with free
                          express air shipping over $99.
                        </p>
                      </div>
                      <Link
                        href="/products"
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#081f4d] hover:bg-[#061128] text-white text-xs font-extrabold transition-all"
                      >
                        <span>Explore Flagship Catalog</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#8be31a]" aria-hidden="true" />
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {orders.slice(0, 2).map((ord) => (
                        <div
                          key={ord._id}
                          className="p-4 sm:p-5 rounded-2xl bg-[#f8fafc] border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2.5">
                              <span className="font-mono font-black text-sm text-slate-950">
                                #{ord.orderNumber}
                              </span>
                              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-[#081f4d]/10 text-[#081f4d]">
                                {ord.fulfillmentStatus || 'processing'}
                              </span>
                            </div>
                            <p className="text-xs text-slate-500">
                              {ord.items?.length || 1} item(s) &middot; Placed{' '}
                              {new Date(ord.createdAt).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric',
                              })}
                            </p>
                          </div>

                          <div className="flex items-center gap-4">
                            <span className="text-sm font-black text-slate-950 tabular-nums">
                              {formatCurrency(ord.grandTotal)}
                            </span>
                            <Link
                              href={`/order-success/${ord.orderNumber}`}
                              className="px-4 py-2 rounded-full bg-white hover:bg-[#081f4d] text-[#081f4d] hover:text-white border border-slate-200 hover:border-[#081f4d] text-[11.5px] font-extrabold transition-all"
                            >
                              View Receipt
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Quick Destination Shortcuts */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Link
                    href="/track-order"
                    className="group p-5 rounded-[22px] bg-white border border-slate-200/80 hover:border-[#081f4d]/25 shadow-sm hover:shadow-md transition-all flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-xl bg-[#f4f6f9] text-[#081f4d] flex items-center justify-center">
                        <Truck className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-extrabold text-slate-950">Track Shipment</p>
                        <p className="text-[11px] text-slate-500">Live courier status</p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#081f4d] transition-colors" />
                  </Link>

                  <Link
                    href="/wishlist"
                    className="group p-5 rounded-[22px] bg-white border border-slate-200/80 hover:border-[#081f4d]/25 shadow-sm hover:shadow-md transition-all flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-xl bg-[#f4f6f9] text-rose-600 flex items-center justify-center">
                        <Heart className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-extrabold text-slate-950">Full Wishlist</p>
                        <p className="text-[11px] text-slate-500">{wishlist.length} saved items</p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#081f4d] transition-colors" />
                  </Link>

                  <Link
                    href="/warranty"
                    className="group p-5 rounded-[22px] bg-white border border-slate-200/80 hover:border-[#081f4d]/25 shadow-sm hover:shadow-md transition-all flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-xl bg-[#f4f6f9] text-emerald-700 flex items-center justify-center">
                        <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-extrabold text-slate-950">2-Year Warranty</p>
                        <p className="text-[11px] text-slate-500">Coverage &amp; claims</p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#081f4d] transition-colors" />
                  </Link>
                </div>
              </div>
            )}

            {/* TAB 2: ORDER HISTORY */}
            {activeTab === 'orders' && (
              <div key="tab-orders" className="hero-content-enter space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-black text-slate-950 tracking-tight">
                      Order History
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Download official invoices and track every air-dispatched parcel.
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700 tabular-nums">
                    {orders.length} Total
                  </span>
                </div>

                {orders.length === 0 ? (
                  <div className="bg-white rounded-[26px] p-14 text-center border border-slate-200/80 shadow-sm space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-[#f4f6f9] text-slate-400 flex items-center justify-center mx-auto">
                      <Package className="w-8 h-8" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-base font-black text-slate-950">No orders placed yet</p>
                      <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                        Once you place an order, your receipts, warranty serials, and live tracking
                        will appear right here.
                      </p>
                    </div>
                    <Link
                      href="/products"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#081f4d] hover:bg-[#061128] text-white text-xs font-extrabold transition-all"
                    >
                      <span>Start Shopping</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#8be31a]" aria-hidden="true" />
                    </Link>
                  </div>
                ) : (
                  orders.map((ord) => {
                    const stepIdx = getOrderStepIndex(ord.fulfillmentStatus);
                    return (
                      <article
                        key={ord._id}
                        className="bg-white rounded-[26px] p-6 sm:p-7 border border-slate-200/80 shadow-[0_10px_30px_-20px_rgba(8,31,77,0.12)] space-y-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
                          <div>
                            <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                              Order Number
                            </p>
                            <p className="text-base font-black text-slate-950 font-mono">
                              #{ord.orderNumber}
                            </p>
                          </div>
                          <div>
                            <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                              Date Placed
                            </p>
                            <p className="text-xs font-bold text-slate-700">
                              {new Date(ord.createdAt).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric',
                              })}
                            </p>
                          </div>
                          <div>
                            <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                              Total Paid
                            </p>
                            <p className="text-sm font-black text-slate-950 tabular-nums">
                              {formatCurrency(ord.grandTotal)} USD
                            </p>
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wide ${
                              ord.fulfillmentStatus === 'delivered'
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : ord.fulfillmentStatus === 'shipped'
                                ? 'bg-blue-50 text-blue-700 border border-blue-200'
                                : 'bg-amber-50 text-amber-700 border border-amber-200'
                            }`}
                          >
                            {ord.fulfillmentStatus || 'processing'}
                          </span>
                        </div>

                        {/* 4-Stage Visual Progress Track */}
                        <div className="grid grid-cols-4 gap-2">
                          {['Placed', 'Processing', 'Air Transit', 'Delivered'].map((label, i) => {
                            const done = i <= stepIdx;
                            return (
                              <div key={label} className="space-y-1.5">
                                <div
                                  className={`h-1.5 rounded-full transition-colors ${
                                    done ? 'bg-[#081f4d]' : 'bg-slate-200'
                                  }`}
                                />
                                <p
                                  className={`text-[10.5px] font-bold ${
                                    done ? 'text-[#081f4d]' : 'text-slate-400'
                                  }`}
                                >
                                  {label}
                                </p>
                              </div>
                            );
                          })}
                        </div>

                        <div className="divide-y divide-slate-100">
                          {ord.items?.map((item: any, i: number) => (
                            <div
                              key={i}
                              className="py-2.5 flex items-center justify-between gap-4 text-xs"
                            >
                              <span className="font-bold text-slate-800">
                                {item.productName}{' '}
                                <span className="text-slate-400 font-semibold">
                                  &times; {item.quantity}
                                </span>
                              </span>
                              <span className="font-mono font-bold text-slate-700 tabular-nums">
                                {formatCurrency(item.totalPrice)}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs">
                          <Link
                            href={`/order-success/${ord.orderNumber}`}
                            className="inline-flex items-center gap-1.5 font-extrabold text-[#081f4d] hover:text-brand-600 transition-colors"
                          >
                            <span>View Official Receipt</span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </Link>
                          <Link
                            href="/track-order"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#f4f6f9] hover:bg-[#081f4d] text-slate-700 hover:text-white font-bold transition-all"
                          >
                            <Truck className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Track Shipment</span>
                          </Link>
                        </div>
                      </article>
                    );
                  })
                )}
              </div>
            )}

            {/* TAB 3: SAVED WISHLIST */}
            {activeTab === 'wishlist' && (
              <div key="tab-wishlist" className="hero-content-enter space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-black text-slate-950 tracking-tight">
                      Saved Wishlist
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Move saved devices straight to your bag whenever you&apos;re ready.
                    </p>
                  </div>
                  <Link
                    href="/wishlist"
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-[#081f4d] hover:text-brand-600"
                  >
                    <span>Open Full Page</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>

                {wishlistedProducts.length === 0 ? (
                  <div className="bg-white rounded-[26px] p-14 text-center border border-slate-200/80 shadow-sm space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center mx-auto">
                      <Heart className="w-7 h-7" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-base font-black text-slate-950">
                        Your wishlist is empty
                      </p>
                      <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                        Tap the heart icon on any product across the store to save it here for quick
                        comparison and checkout.
                      </p>
                    </div>
                    <Link
                      href="/products"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#081f4d] hover:bg-[#061128] text-white text-xs font-extrabold transition-all"
                    >
                      <span>Browse Flagship Tech</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#8be31a]" aria-hidden="true" />
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                    {wishlistedProducts.map((prod) => {
                      const price = prod.salePrice ?? prod.regularPrice;
                      const isAdded = addedCartId === prod._id;
                      return (
                        <div
                          key={prod._id}
                          className="bg-white rounded-[22px] p-4 border border-slate-200/80 shadow-sm flex flex-col justify-between gap-4"
                        >
                          <div className="flex items-center gap-3.5">
                            <Link
                              href={`/products/${prod.slug}`}
                              className="relative w-20 h-20 rounded-xl bg-slate-50 overflow-hidden shrink-0 border border-slate-100"
                            >
                              {prod.images?.[0]?.url && (
                                <Image
                                  src={prod.images[0].url}
                                  alt={prod.name}
                                  fill
                                  sizes="80px"
                                  className="object-cover"
                                />
                              )}
                            </Link>
                            <div className="min-w-0 flex-1">
                              <Link
                                href={`/products/${prod.slug}`}
                                className="text-xs font-extrabold text-slate-950 hover:text-[#081f4d] line-clamp-2 leading-snug"
                              >
                                {prod.name}
                              </Link>
                              <p className="text-sm font-black text-slate-950 tabular-nums mt-1.5">
                                {formatCurrency(price)} USD
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleQuickMoveToCart(prod)}
                              className={`flex-1 h-9 rounded-full text-[11.5px] font-extrabold inline-flex items-center justify-center gap-1.5 transition-all ${
                                isAdded
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-[#081f4d] hover:bg-[#061128] text-white'
                              }`}
                            >
                              {isAdded ? (
                                <>
                                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Added to Bag</span>
                                </>
                              ) : (
                                <>
                                  <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Add to Bag</span>
                                </>
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleWishlist(prod._id)}
                              aria-label={`Remove ${prod.name} from wishlist`}
                              className="w-9 h-9 rounded-full bg-slate-100 hover:bg-rose-50 text-slate-500 hover:text-rose-600 flex items-center justify-center transition-colors shrink-0"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* TAB 4: PROFILE & SECURITY */}
            {activeTab === 'profile' && (
              <div key="tab-profile" className="hero-content-enter space-y-6">
                <form
                  onSubmit={handleSaveProfile}
                  className="bg-white rounded-[26px] p-6 sm:p-8 border border-slate-200/80 shadow-[0_10px_30px_-20px_rgba(8,31,77,0.12)] space-y-6"
                >
                  <div className="pb-4 border-b border-slate-100">
                    <h2 className="text-lg font-black text-slate-950 tracking-tight">
                      Personal Profile &amp; Preferences
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Keep your member contact details and delivery notifications up to date.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="profile-full-name"
                        className="block text-xs font-extrabold text-slate-800 mb-1.5"
                      >
                        Full Name
                      </label>
                      <div className="relative">
                        <UserIcon
                          className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          id="profile-full-name"
                          type="text"
                          value={profileName}
                          onChange={(e) => setProfileName(e.target.value)}
                          className="w-full h-11 pl-11 pr-4 bg-slate-50 focus:bg-white border border-slate-200 focus:border-[#081f4d] rounded-2xl text-[13px] font-semibold text-slate-900 focus:outline-none focus:ring-4 focus:ring-[#081f4d]/10 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="profile-phone"
                        className="block text-xs font-extrabold text-slate-800 mb-1.5"
                      >
                        Phone Number
                      </label>
                      <div className="relative">
                        <Phone
                          className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          id="profile-phone"
                          type="tel"
                          value={profilePhone}
                          onChange={(e) => setProfilePhone(e.target.value)}
                          className="w-full h-11 pl-11 pr-4 bg-slate-50 focus:bg-white border border-slate-200 focus:border-[#081f4d] rounded-2xl text-[13px] font-semibold text-slate-900 focus:outline-none focus:ring-4 focus:ring-[#081f4d]/10 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="profile-email"
                      className="block text-xs font-extrabold text-slate-800 mb-1.5"
                    >
                      Verified Email Address
                    </label>
                    <input
                      id="profile-email"
                      type="email"
                      disabled
                      value={user.email}
                      className="w-full max-w-md h-11 px-4 bg-slate-100 border border-slate-200 rounded-2xl text-[13px] font-medium text-slate-500 cursor-not-allowed"
                    />
                  </div>

                  {/* Notification Preference Toggles */}
                  <div className="pt-2 space-y-3 border-t border-slate-100">
                    <p className="text-xs font-extrabold text-slate-900 pt-2">
                      Communication Preferences
                    </p>

                    <label className="flex items-center justify-between p-4 rounded-2xl bg-[#f8fafc] border border-slate-200/80 cursor-pointer">
                      <div>
                        <p className="text-xs font-bold text-slate-900">
                          Shipment &amp; Air Dispatch Alerts
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Instant notifications for tracking milestones and delivery windows.
                        </p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={orderAlerts}
                        onClick={() => setOrderAlerts((prev) => !prev)}
                        className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 ${
                          orderAlerts ? 'bg-[#081f4d]' : 'bg-slate-300'
                        }`}
                      >
                        <span
                          className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                            orderAlerts ? 'translate-x-5' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </label>

                    <label className="flex items-center justify-between p-4 rounded-2xl bg-[#f8fafc] border border-slate-200/80 cursor-pointer">
                      <div>
                        <p className="text-xs font-bold text-slate-900">
                          VIP Early Flagship Drops &amp; Price Alerts
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Be notified 48 hours early when limited-stock releases go live.
                        </p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={dropAlerts}
                        onClick={() => setDropAlerts((prev) => !prev)}
                        className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 ${
                          dropAlerts ? 'bg-[#081f4d]' : 'bg-slate-300'
                        }`}
                      >
                        <span
                          className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                            dropAlerts ? 'translate-x-5' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </label>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="submit"
                      className="h-11 px-7 rounded-full bg-[#081f4d] hover:bg-[#061128] text-white text-xs font-extrabold inline-flex items-center gap-2 shadow-md transition-all active:scale-[0.98]"
                    >
                      <span>Save Profile Changes</span>
                    </button>
                    {profileSaved && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                        Profile updated successfully
                      </span>
                    )}
                  </div>
                </form>
              </div>
            )}

            {/* TAB 5: SAVED ADDRESSES */}
            {activeTab === 'addresses' && (
              <div key="tab-addresses" className="hero-content-enter space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-black text-slate-950 tracking-tight">
                      Saved Delivery Addresses
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Manage shipping destinations for 1-click express checkout.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowAddAddress((prev) => !prev)}
                    className="h-10 px-4 rounded-full bg-[#081f4d] hover:bg-[#061128] text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-all"
                  >
                    <Plus className="w-3.5 h-3.5 text-[#8be31a]" aria-hidden="true" />
                    <span>{showAddAddress ? 'Cancel' : 'Add New Address'}</span>
                  </button>
                </div>

                {showAddAddress && (
                  <form
                    onSubmit={handleAddAddress}
                    className="bg-white rounded-[24px] p-6 border border-[#081f4d]/20 shadow-sm space-y-4"
                  >
                    <p className="text-sm font-black text-slate-950">New Shipping Address</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Address Label (e.g. Home, Studio)"
                        value={newAddress.label}
                        onChange={(e) => setNewAddress({ ...newAddress, label: e.target.value })}
                        className="h-11 px-4 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#081f4d]"
                      />
                      <input
                        type="tel"
                        placeholder="Delivery Phone"
                        value={newAddress.phone}
                        onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                        className="h-11 px-4 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#081f4d]"
                      />
                      <input
                        type="text"
                        required
                        placeholder="Street Address & Suite"
                        value={newAddress.street}
                        onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                        className="h-11 px-4 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#081f4d]"
                      />
                      <input
                        type="text"
                        required
                        placeholder="City, State & Postal Code"
                        value={newAddress.cityStateZip}
                        onChange={(e) =>
                          setNewAddress({ ...newAddress, cityStateZip: e.target.value })
                        }
                        className="h-11 px-4 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#081f4d]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="h-10 px-6 rounded-full bg-[#7be000] hover:bg-[#8be31a] text-[#040b18] text-xs font-extrabold transition-all"
                    >
                      Save Shipping Address
                    </button>
                  </form>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className={`bg-white rounded-[24px] p-6 border transition-all flex flex-col justify-between gap-5 ${
                        addr.isDefault
                          ? 'border-[#081f4d]/35 shadow-[0_14px_34px_-20px_rgba(8,31,77,0.22)]'
                          : 'border-slate-200/80 shadow-sm'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-xs font-black text-slate-950">
                            <MapPin className="w-3.5 h-3.5 text-[#081f4d]" aria-hidden="true" />
                            {addr.label}
                          </span>
                          {addr.isDefault && (
                            <span className="px-2.5 py-0.5 rounded-full bg-[#7be000]/20 text-[#2f5c00] text-[10px] font-extrabold uppercase tracking-wider">
                              Default
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-slate-600 leading-relaxed pt-1">
                          <p className="font-bold text-slate-900">{addr.recipient}</p>
                          <p>{addr.street}</p>
                          <p>
                            {addr.cityStateZip} &middot; {addr.country}
                          </p>
                          <p className="text-slate-400 mt-1">{addr.phone}</p>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                        {!addr.isDefault ? (
                          <button
                            type="button"
                            onClick={() => handleSetDefaultAddress(addr.id)}
                            className="font-extrabold text-[#081f4d] hover:text-brand-600"
                          >
                            Set as Default
                          </button>
                        ) : (
                          <span className="text-[11px] font-semibold text-emerald-700 inline-flex items-center gap-1">
                            <Sparkles className="w-3 h-3" aria-hidden="true" />
                            Used for Express Checkout
                          </span>
                        )}
                        {addresses.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleDeleteAddress(addr.id)}
                            className="text-slate-400 hover:text-rose-600 font-bold transition-colors"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
