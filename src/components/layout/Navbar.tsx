'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, usePathname } from 'next/navigation';
import {
  Search,
  ShoppingBag,
  Heart,
  User as UserIcon,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  Truck,
  ArrowRight,
  LogOut,
  LayoutDashboard,
  Smartphone,
  Laptop,
  Headphones,
  Gamepad2,
  Camera,
  Home,
  Watch,
  Zap,
  Mail,
  TrendingUp,
  Star,
  PackageCheck,
  Lightbulb,
  Compass,
  Flame,
  BookOpen,
  Info,
  FileText,
  Lock,
  RotateCcw,
  Tag,
  Cpu,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { INITIAL_CATEGORIES } from '@/data/seedData';
import {
  NavMenuId,
  SHOP_CATEGORY_GROUPS,
  BEST_SELLING_ITEMS,
  TRENDING_ITEMS,
  BLOG_MENU_ITEMS,
  ABOUT_MENU_ITEMS,
  POLICY_MENU_ITEMS,
  ShopCategoryGroup,
} from '@/data/navigation';
import logoImg from '@/app/assets/logo.png';
import { formatCurrency } from '@/lib/utils';

const QUICK_SEARCHES = [
  'Smart Thermostat',
  'Smart Locks',
  'Bluetooth Speakers',
  'Laptops',
  'Drones',
  'Charging Pad',
];

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { itemCount, subtotal, setIsCartOpen, wishlist } = useCart();
  const { user, logout, isAdmin } = useAuth();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);

  const [activeMenu, setActiveMenu] = useState<NavMenuId | null>(null);
  const [pinnedMenu, setPinnedMenu] = useState<NavMenuId | null>(null);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpandedMenu, setMobileExpandedMenu] = useState<NavMenuId | null>('shop');
  const [isStuck, setIsStuck] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const primaryNavRef = useRef<HTMLElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const stickySentinelRef = useRef<HTMLDivElement>(null);
  const closeMenuTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelCloseMenuTimer = useCallback(() => {
    if (closeMenuTimerRef.current) {
      clearTimeout(closeMenuTimerRef.current);
      closeMenuTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => cancelCloseMenuTimer();
  }, [cancelCloseMenuTimer]);

  const closeAllDropdowns = useCallback(() => {
    cancelCloseMenuTimer();
    setShowSearchDropdown(false);
    setActiveMenu(null);
    setPinnedMenu(null);
    setUserDropdownOpen(false);
  }, [cancelCloseMenuTimer]);

  // Close transient menus automatically on route navigation
  useEffect(() => {
    closeAllDropdowns();
    setMobileMenuOpen(false);
  }, [pathname, closeAllDropdowns]);

  // IntersectionObserver fallback for stuck state (mirrors @container scroll-state(stuck: top))
  useEffect(() => {
    const sentinel = stickySentinelRef.current;
    if (!sentinel || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsStuck(!entry.isIntersecting);
      },
      { threshold: 0 }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  // Icon & tonal badge helpers
  const getShopGroupStyle = (iconKey: ShopCategoryGroup['iconKey']) => {
    switch (iconKey) {
      case 'smartphones':
        return {
          icon: <Smartphone className="w-4 h-4 text-brand-600" aria-hidden="true" />,
          well: 'bg-blue-50 border-blue-100',
          accent: 'text-brand-600',
        };
      case 'pc-laptops':
        return {
          icon: <Laptop className="w-4 h-4 text-indigo-600" aria-hidden="true" />,
          well: 'bg-indigo-50 border-indigo-100',
          accent: 'text-indigo-600',
        };
      case 'home-improvement':
        return {
          icon: <Lightbulb className="w-4 h-4 text-amber-600" aria-hidden="true" />,
          well: 'bg-amber-50 border-amber-100',
          accent: 'text-amber-600',
        };
      case 'smart-home':
        return {
          icon: <Home className="w-4 h-4 text-emerald-600" aria-hidden="true" />,
          well: 'bg-emerald-50 border-emerald-100',
          accent: 'text-emerald-600',
        };
      case 'hobby-toys':
        return {
          icon: <Gamepad2 className="w-4 h-4 text-violet-600" aria-hidden="true" />,
          well: 'bg-violet-50 border-violet-100',
          accent: 'text-violet-600',
        };
      case 'outdoor-camping':
        return {
          icon: <Compass className="w-4 h-4 text-teal-600" aria-hidden="true" />,
          well: 'bg-teal-50 border-teal-100',
          accent: 'text-teal-600',
        };
    }
  };

  const getSearchCategoryMeta = (slug: string) => {
    switch (slug) {
      case 'smartphones':
        return {
          icon: <Smartphone className="w-4 h-4 text-brand-600" aria-hidden="true" />,
          well: 'bg-blue-50 border-blue-100',
          tagline: 'Flagship phones & charging gear',
        };
      case 'laptops-computers':
        return {
          icon: <Laptop className="w-4 h-4 text-indigo-600" aria-hidden="true" />,
          well: 'bg-indigo-50 border-indigo-100',
          tagline: 'Laptops, desktops & gaming',
        };
      case 'audio-entertainment':
        return {
          icon: <Headphones className="w-4 h-4 text-sky-600" aria-hidden="true" />,
          well: 'bg-sky-50 border-sky-100',
          tagline: 'Bluetooth speakers & headsets',
        };
      case 'cameras-photography':
        return {
          icon: <Camera className="w-4 h-4 text-amber-600" aria-hidden="true" />,
          well: 'bg-amber-50 border-amber-100',
          tagline: 'Cameras, drones & optics',
        };
      case 'gaming-gear':
        return {
          icon: <Gamepad2 className="w-4 h-4 text-rose-600" aria-hidden="true" />,
          well: 'bg-rose-50 border-rose-100',
          tagline: 'Consoles, mice & keyboards',
        };
      case 'smart-home':
        return {
          icon: <Home className="w-4 h-4 text-emerald-600" aria-hidden="true" />,
          well: 'bg-emerald-50 border-emerald-100',
          tagline: 'Locks, thermostats & assistants',
        };
      case 'wearables':
        return {
          icon: <Watch className="w-4 h-4 text-cyan-600" aria-hidden="true" />,
          well: 'bg-cyan-50 border-cyan-100',
          tagline: 'Smart watches & wellness',
        };
      default:
        return {
          icon: <Zap className="w-4 h-4 text-lime-600" aria-hidden="true" />,
          well: 'bg-lime-50 border-lime-200',
          tagline: 'Power stations & charging pads',
        };
    }
  };

  // Global keyboard shortcuts (⌘K / Ctrl+K for search, Escape to dismiss all)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        closeAllDropdowns();
        searchInputRef.current?.focus();
        setShowSearchDropdown(true);
      }
      if (e.key === 'Escape') {
        closeAllDropdowns();
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [closeAllDropdowns]);

  // Debounced live product search
  useEffect(() => {
    if (!searchQuery.trim() || searchQuery.length < 2) {
      setSearchResults([]);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await fetch(
          `/api/products?search=${encodeURIComponent(searchQuery.trim())}&limit=5`,
          { signal: controller.signal }
        );
        if (res.ok) {
          const data = await res.json();
          setSearchResults(data.products || []);
          setShowSearchDropdown(true);
        }
      } catch (err: any) {
        if (err?.name !== 'AbortError') {
          console.error('Search error', err);
        }
      } finally {
        setIsSearching(false);
      }
    }, 200);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchQuery]);

  // Unified click-outside handler for Search, Primary Nav, and User Menu
  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      const target = event.target as Node;
      if (searchRef.current && !searchRef.current.contains(target)) {
        setShowSearchDropdown(false);
      }
      if (primaryNavRef.current && !primaryNavRef.current.contains(target)) {
        setActiveMenu(null);
        setPinnedMenu(null);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(target)) {
        setUserDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowSearchDropdown(false);
      setMobileMenuOpen(false);
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  // Hover preview (non-touch) + forgiving close-intent grace window + click-to-pin behavior
  const handleMenuPointerEnter = (id: NavMenuId, e: React.PointerEvent) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover)').matches &&
      e.pointerType !== 'touch'
    ) {
      cancelCloseMenuTimer();
      setShowSearchDropdown(false);
      setUserDropdownOpen(false);
      setActiveMenu(id);
      if (pinnedMenu && pinnedMenu !== id) {
        setPinnedMenu(null);
      }
    }
  };

  const handleMenuPointerLeave = (id: NavMenuId, e: React.PointerEvent) => {
    if (e.pointerType !== 'touch' && pinnedMenu !== id) {
      cancelCloseMenuTimer();
      closeMenuTimerRef.current = setTimeout(() => {
        setActiveMenu((prev) => (prev === id ? null : prev));
        closeMenuTimerRef.current = null;
      }, 180);
    }
  };

  const handleMenuTriggerClick = (id: NavMenuId) => {
    cancelCloseMenuTimer();
    setShowSearchDropdown(false);
    setUserDropdownOpen(false);
    if (activeMenu === id && pinnedMenu !== id) {
      // Pin open when already hover-previewed
      setPinnedMenu(id);
      return;
    }
    if (activeMenu === id && pinnedMenu === id) {
      setActiveMenu(null);
      setPinnedMenu(null);
      return;
    }
    setActiveMenu(id);
    setPinnedMenu(id);
  };

  const handlePrimaryNavBlur = (e: React.FocusEvent) => {
    if (
      e.relatedTarget &&
      primaryNavRef.current &&
      !primaryNavRef.current.contains(e.relatedTarget as Node)
    ) {
      setActiveMenu(null);
      setPinnedMenu(null);
    }
  };

  const handleUserFocusOut = (e: React.FocusEvent) => {
    if (
      e.relatedTarget &&
      userMenuRef.current &&
      !userMenuRef.current.contains(e.relatedTarget as Node)
    ) {
      setUserDropdownOpen(false);
    }
  };

  const renderShopGroupColumn = (group: ShopCategoryGroup) => {
    const style = getShopGroupStyle(group.iconKey);
    return (
      <div key={group.id} className="space-y-2.5">
        <Link
          href={group.href}
          onClick={closeAllDropdowns}
          className="group/heading flex items-center gap-2.5 pb-2 border-b border-slate-100"
        >
          <span
            className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 transition-transform duration-150 group-hover/heading:scale-105 ${style.well}`}
          >
            {style.icon}
          </span>
          <span className="text-xs font-extrabold text-[#081f4d] group-hover/heading:text-brand-600 transition-colors tracking-tight leading-snug">
            {group.title}
          </span>
        </Link>

        <ul className="space-y-0.5">
          {group.items.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                onClick={closeAllDropdowns}
                className="group/link flex items-center justify-between px-2 py-1.5 -mx-2 rounded-lg text-[12.5px] font-medium text-slate-600 hover:text-[#081f4d] hover:bg-slate-50 transition-all"
              >
                <span className="group-hover/link:translate-x-0.5 transition-transform">
                  {item.label}
                </span>
                <ChevronRight
                  aria-hidden="true"
                  className="w-3.5 h-3.5 text-slate-300 opacity-0 group-hover/link:opacity-100 group-hover/link:text-[#081f4d] transition-all shrink-0"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  const shopGroupById = (id: string) =>
    SHOP_CATEGORY_GROUPS.find((g) => g.id === id) as ShopCategoryGroup;

  const isShopActive = pathname.startsWith('/products') || pathname.startsWith('/categories');
  const isBlogActive = pathname.startsWith('/blog');
  const isAboutActive = pathname === '/about' || pathname === '/contact';
  const isPoliciesActive =
    pathname === '/privacy' || pathname === '/terms' || pathname === '/shipping-returns';

  const triggerClass = (isOpen: boolean, isRouteActive?: boolean) =>
    `relative h-12 inline-flex items-center gap-1.5 px-3 text-[13px] whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#081f4d] rounded-lg ${
      isOpen
        ? 'text-[#081f4d] font-bold'
        : isRouteActive
        ? 'text-[#081f4d] font-bold'
        : 'text-slate-600 hover:text-[#081f4d] font-semibold'
    }`;

  return (
    <>
      {/* Skip to main content for keyboard & assistive-tech users */}
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-[60] px-4 py-2.5 rounded-full bg-[#081f4d] text-white text-xs font-bold shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6ec800]"
      >
        Skip to main content
      </a>

      {/* 1. Top Micro Utility Ribbon */}
      <div className="relative bg-[#061128] text-slate-300 text-[11px] font-medium tracking-[0.01em] border-b border-white/[0.06]">
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-gradient-to-r from-[#081f4d] via-[#6ec800] to-[#2563eb] opacity-90"
        />

        <div className="w-[95%] mx-auto h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 mx-auto sm:mx-0 min-w-0">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider bg-[#6ec800]/15 text-[#98eb34] border border-[#6ec800]/30 shrink-0">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-[#7be000] shadow-[0_0_6px_#7be000] motion-safe:animate-pulse"
              />
              GLOBAL EXPRESS
            </span>
            <p className="text-slate-300/95 font-normal truncate">
              Free Express Air Shipping Over{' '}
              <strong className="text-white font-semibold tabular-nums">$99</strong>
              <span className="hidden xl:inline">
                <span aria-hidden="true" className="mx-2 text-slate-600">
                  •
                </span>
                <strong className="text-white font-semibold">2-Year Official Warranty</strong>
              </span>
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-slate-300 shrink-0">
            <a
              href="mailto:Smarttechshopping1@gmail.com"
              className="hover:text-white transition-colors flex items-center gap-1.5 py-1 rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Mail className="w-3.5 h-3.5 text-[#7be000] shrink-0" aria-hidden="true" />
              <span>
                Available 24/7 at{' '}
                <strong className="text-white font-semibold">Smarttechshopping1@gmail.com</strong>
              </span>
            </a>
            <span aria-hidden="true" className="hidden lg:inline-block w-px h-3 bg-white/15" />
            <Link
              href="/track-order"
              className="hidden lg:flex items-center gap-1.5 py-1 text-slate-400 hover:text-white transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Truck className="w-3.5 h-3.5 text-[#7be000]" aria-hidden="true" />
              <span>Track Order</span>
            </Link>
            <span aria-hidden="true" className="hidden xl:inline-block w-px h-3 bg-white/15" />
            <span className="hidden xl:inline-flex items-center gap-1 text-[10px] font-mono text-slate-400/90 bg-white/[0.04] px-2 py-0.5 rounded-md border border-white/[0.07]">
              USD $ &middot; US/CA
            </span>
          </div>
        </div>
      </div>

      {/* Zero-height sentinel for IntersectionObserver stuck detection */}
      <div
        ref={stickySentinelRef}
        aria-hidden="true"
        className="h-px w-full -mb-px pointer-events-none"
      />

      {/* 2. Sticky Glassmorphic Header */}
      <header className={`site-header-sticky w-full ${isStuck ? 'is-stuck' : ''}`}>
        <div className="site-header-surface">
          <div className="w-[95%] mx-auto">
            {/* Primary Row: Brand + Spotlight Search + Action Cluster */}
            <div className="relative z-20 flex items-center justify-between h-16 sm:h-[72px] gap-2 sm:gap-4 lg:gap-8">
              {/* Brand Logo */}
              <Link
                href="/"
                className="flex items-center shrink-0 rounded-xl transition duration-150 hover:opacity-90 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#081f4d]"
                aria-label="Smart Tech Shopping — Home"
              >
                <Image
                  src={logoImg}
                  alt="Smart Tech Shopping"
                  priority
                  className="h-9 sm:h-11 lg:h-[52px] w-auto object-contain select-none"
                />
              </Link>

              {/* Desktop Spotlight Search */}
              <div className="hidden md:flex flex-1 max-w-[540px] relative" ref={searchRef}>
                <form onSubmit={handleSearchSubmit} role="search" className="w-full relative">
                  <label htmlFor="global-product-search" className="sr-only">
                    Search products, brands, and categories
                  </label>
                  <div className="relative group">
                    <Search
                      aria-hidden="true"
                      className="w-4 h-4 text-slate-400 group-focus-within:text-[#081f4d] absolute left-4 top-1/2 -translate-y-1/2 transition-colors pointer-events-none"
                    />
                    <input
                      id="global-product-search"
                      ref={searchInputRef}
                      type="search"
                      autoComplete="off"
                      placeholder="Search smart home, phones, laptops, gaming, drones..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onFocus={() => {
                        setActiveMenu(null);
                        setPinnedMenu(null);
                        setUserDropdownOpen(false);
                        setShowSearchDropdown(true);
                      }}
                      aria-expanded={showSearchDropdown}
                      aria-controls="spotlight-search-popover"
                      className="w-full h-11 pl-11 pr-20 bg-slate-100/75 hover:bg-slate-100 focus:bg-white border border-slate-200/80 hover:border-slate-300/90 rounded-full text-[13px] text-slate-900 placeholder-slate-400/95 focus:outline-none focus:border-[#081f4d] focus:ring-4 focus:ring-[#081f4d]/10 transition-all duration-200 [&::-webkit-search-cancel-button]:hidden"
                    />

                    {searchQuery ? (
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery('');
                          setSearchResults([]);
                          searchInputRef.current?.focus();
                        }}
                        aria-label="Clear search query"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-200/70 transition active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#081f4d]"
                      >
                        <X className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    ) : (
                      <div
                        aria-hidden="true"
                        className="absolute right-3 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-0.5 pointer-events-none"
                      >
                        <kbd className="inline-flex items-center justify-center px-1.5 h-5 text-[10px] font-mono font-semibold text-slate-500 bg-white border border-slate-200/90 rounded-md shadow-[0_1px_0_rgba(15,23,42,0.06)]">
                          ⌘K
                        </kbd>
                      </div>
                    )}
                  </div>
                </form>

                {/* Screen-reader live region for search count */}
                <div className="sr-only" aria-live="polite" aria-atomic="true">
                  {!isSearching && searchQuery.trim().length >= 2
                    ? `${searchResults.length} products found for ${searchQuery}`
                    : ''}
                </div>

                {/* Spotlight Search Popover */}
                {showSearchDropdown && (
                  <div
                    id="spotlight-search-popover"
                    className="nav-popover-enter origin-top absolute top-full left-0 right-0 mt-2.5 bg-white border border-slate-200/90 rounded-2xl shadow-[0_24px_60px_-12px_rgba(8,31,77,0.24),0_4px_16px_-2px_rgba(15,23,42,0.08)] overflow-hidden z-50"
                  >
                    {searchQuery.trim().length >= 2 ? (
                      <div>
                        <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-500">
                          <span className="uppercase tracking-wider text-[10px] font-bold text-slate-400">
                            Catalog Matches
                          </span>
                          {isSearching ? (
                            <span className="text-brand-600 flex items-center gap-1.5 text-[11px]">
                              <span className="w-1.5 h-1.5 rounded-full bg-brand-500 motion-safe:animate-ping" />
                              Searching inventory…
                            </span>
                          ) : (
                            <span className="tabular-nums text-slate-400 text-[11px]">
                              {searchResults.length} shown
                            </span>
                          )}
                        </div>

                        {isSearching && searchResults.length === 0 ? (
                          <div className="p-4 space-y-3">
                            {[1, 2, 3].map((n) => (
                              <div key={n} className="flex items-center gap-3.5 animate-pulse">
                                <div className="w-12 h-12 rounded-xl bg-slate-100 shrink-0" />
                                <div className="flex-1 space-y-2">
                                  <div className="h-2.5 w-16 bg-slate-100 rounded" />
                                  <div className="h-3.5 w-3/4 bg-slate-100 rounded" />
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : searchResults.length > 0 ? (
                          <>
                            <div className="divide-y divide-slate-100 max-h-[380px] overflow-y-auto">
                              {searchResults.map((product) => {
                                const hasSale =
                                  product.salePrice && product.salePrice < product.regularPrice;
                                const discountPct = hasSale
                                  ? Math.round(
                                      ((product.regularPrice - product.salePrice) /
                                        product.regularPrice) *
                                        100
                                    )
                                  : 0;

                                return (
                                  <Link
                                    key={product._id}
                                    href={`/products/${product.slug}`}
                                    onClick={() => setShowSearchDropdown(false)}
                                    className="flex items-center gap-3.5 px-4 py-3 hover:bg-slate-50 transition-colors group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#081f4d]"
                                  >
                                    <div className="w-12 h-12 rounded-xl bg-slate-50 relative shrink-0 overflow-hidden border border-slate-200/70">
                                      {product.images?.[0]?.url && (
                                        <Image
                                          src={product.images[0].url}
                                          alt={product.name}
                                          fill
                                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                                          sizes="48px"
                                        />
                                      )}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <div className="flex items-center gap-2">
                                        <span className="text-[10px] font-bold text-brand-600 uppercase tracking-widest">
                                          {typeof product.brand === 'object'
                                            ? product.brand.name
                                            : product.brand}
                                        </span>
                                        {hasSale && discountPct > 0 && (
                                          <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/70 tabular-nums">
                                            -{discountPct}%
                                          </span>
                                        )}
                                      </div>
                                      <h4 className="text-[13px] font-semibold text-slate-900 truncate group-hover:text-[#081f4d] transition-colors mt-0.5">
                                        {product.name}
                                      </h4>
                                      <div className="flex items-center gap-2 mt-0.5">
                                        <span className="text-xs font-extrabold text-slate-950 tabular-nums">
                                          {formatCurrency(product.salePrice || product.regularPrice)}
                                        </span>
                                        {hasSale && (
                                          <span className="text-[11px] text-slate-400 line-through tabular-nums">
                                            {formatCurrency(product.regularPrice)}
                                          </span>
                                        )}
                                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600 ml-auto">
                                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                          In Stock
                                        </span>
                                      </div>
                                    </div>
                                    <ChevronRight
                                      aria-hidden="true"
                                      className="w-4 h-4 text-slate-300 group-hover:text-slate-600 group-hover:translate-x-0.5 transition-all shrink-0"
                                    />
                                  </Link>
                                );
                              })}
                            </div>

                            <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                              <button
                                type="button"
                                onClick={handleSearchSubmit}
                                className="text-xs font-bold text-[#081f4d] hover:text-brand-600 flex items-center gap-1.5 transition-colors"
                              >
                                <span>
                                  See all results for &ldquo;{searchQuery.trim()}&rdquo;
                                </span>
                                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                              <kbd className="text-[10px] font-mono text-slate-400 bg-white border border-slate-200 rounded px-1.5 py-0.5">
                                ↵ Enter
                              </kbd>
                            </div>
                          </>
                        ) : (
                          <div className="px-6 py-9 text-center">
                            <p className="text-xs font-semibold text-slate-700">
                              No devices matched &ldquo;{searchQuery.trim()}&rdquo;
                            </p>
                            <p className="text-[11px] text-slate-400 mt-1">
                              Try searching by category (Smart Locks, Drones, Laptops) or brand.
                            </p>
                          </div>
                        )}
                      </div>
                    ) : (
                      /* Idle Spotlight Suggestions */
                      <div>
                        <div className="p-4 space-y-4">
                          <div>
                            <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2.5">
                              <TrendingUp className="w-3 h-3 text-[#6ec800]" aria-hidden="true" />
                              <span>Trending Searches</span>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {QUICK_SEARCHES.map((term) => (
                                <button
                                  key={term}
                                  type="button"
                                  onClick={() => {
                                    setSearchQuery(term);
                                    setShowSearchDropdown(false);
                                    router.push(`/products?search=${encodeURIComponent(term)}`);
                                  }}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-[#081f4d] hover:text-white text-slate-700 text-xs font-medium transition-colors active:scale-[0.97]"
                                >
                                  <Search className="w-3 h-3 opacity-50" aria-hidden="true" />
                                  {term}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="border-t border-slate-100 pt-3.5">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
                              Explore Departments
                            </span>
                            <div className="grid grid-cols-2 gap-1.5">
                              {INITIAL_CATEGORIES.slice(0, 4).map((c) => {
                                const meta = getSearchCategoryMeta(c.slug);
                                return (
                                  <Link
                                    key={c.slug}
                                    href={`/categories/${c.slug}`}
                                    onClick={() => setShowSearchDropdown(false)}
                                    className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-slate-50 text-slate-700 transition group/item"
                                  >
                                    <div className={`p-2 rounded-lg border ${meta.well}`}>
                                      {meta.icon}
                                    </div>
                                    <div className="min-w-0">
                                      <span className="text-xs font-semibold text-slate-800 group-hover/item:text-[#081f4d] block truncate">
                                        {c.name}
                                      </span>
                                      <span className="text-[10px] text-slate-400 block truncate">
                                        {meta.tagline}
                                      </span>
                                    </div>
                                  </Link>
                                );
                              })}
                            </div>
                          </div>
                        </div>

                        <div className="px-4 py-2 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
                          <span>Press ⌘K anywhere to search catalog</span>
                          <span>ESC to close</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Right Precision Action Cluster */}
              <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
                {/* Wishlist */}
                <Link
                  href="/wishlist"
                  aria-label={
                    wishlist.length > 0 ? `Wishlist, ${wishlist.length} saved items` : 'Wishlist'
                  }
                  className="relative w-10 h-10 flex items-center justify-center rounded-full text-slate-700 hover:text-[#081f4d] hover:bg-slate-100 transition-all duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d]"
                >
                  <Heart
                    aria-hidden="true"
                    className={`w-[19px] h-[19px] stroke-[1.85] transition-colors ${
                      wishlist.length > 0 ? 'fill-rose-500/15 text-rose-600' : ''
                    }`}
                  />
                  {wishlist.length > 0 && (
                    <span
                      aria-hidden="true"
                      className="absolute top-1 right-1 min-w-[16px] h-4 px-1 bg-rose-500 text-white text-[9px] font-extrabold tabular-nums rounded-full flex items-center justify-center ring-2 ring-white"
                    >
                      {wishlist.length}
                    </span>
                  )}
                </Link>

                {/* User Account Pill / Popover */}
                <div className="relative" ref={userMenuRef} onBlur={handleUserFocusOut}>
                  {user ? (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setShowSearchDropdown(false);
                          setActiveMenu(null);
                          setPinnedMenu(null);
                          setUserDropdownOpen((v) => !v);
                        }}
                        aria-expanded={userDropdownOpen}
                        aria-controls="user-account-menu"
                        className="h-10 flex items-center gap-2 pl-1.5 pr-3 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200/90 text-xs font-semibold transition-all duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d]"
                      >
                        <span
                          aria-hidden="true"
                          className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#081f4d] to-brand-600 text-white text-[11px] flex items-center justify-center font-extrabold shadow-sm"
                        >
                          {user.name.charAt(0).toUpperCase()}
                        </span>
                        <span className="hidden sm:inline max-w-[84px] truncate">
                          {user.name.split(' ')[0]}
                        </span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                            userDropdownOpen ? 'rotate-180 text-slate-700' : ''
                          }`}
                        />
                      </button>

                      {userDropdownOpen && (
                        <div
                          id="user-account-menu"
                          className="nav-popover-enter origin-top-right absolute right-0 mt-2.5 w-64 bg-white border border-slate-200/90 rounded-2xl shadow-[0_24px_60px_-12px_rgba(8,31,77,0.24),0_4px_16px_-2px_rgba(15,23,42,0.08)] py-2 z-50"
                        >
                          <div className="px-4 py-3 border-b border-slate-100">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                              Signed In
                            </p>
                            <p className="text-xs font-bold text-slate-900 truncate mt-0.5">
                              {user.email}
                            </p>
                            <span className="inline-flex items-center gap-1 mt-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#081f4d]/5 text-[#081f4d] border border-[#081f4d]/10 capitalize">
                              <ShieldCheck className="w-3 h-3 text-[#6ec800]" aria-hidden="true" />
                              {user.role} Account
                            </span>
                          </div>

                          <div className="py-1">
                            {isAdmin && (
                              <Link
                                href="/admin"
                                onClick={() => setUserDropdownOpen(false)}
                                className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-[#081f4d] hover:bg-blue-50 font-bold transition-colors"
                              >
                                <LayoutDashboard
                                  className="w-4 h-4 text-brand-600"
                                  aria-hidden="true"
                                />
                                <span>Admin Control Portal</span>
                              </Link>
                            )}

                            <Link
                              href="/account"
                              onClick={() => setUserDropdownOpen(false)}
                              className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-slate-700 hover:bg-slate-50 font-medium transition-colors"
                            >
                              <UserIcon className="w-4 h-4 text-slate-400" aria-hidden="true" />
                              <span>Orders &amp; Addresses</span>
                            </Link>

                            <Link
                              href="/track-order"
                              onClick={() => setUserDropdownOpen(false)}
                              className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-slate-700 hover:bg-slate-50 font-medium transition-colors"
                            >
                              <PackageCheck className="w-4 h-4 text-slate-400" aria-hidden="true" />
                              <span>Track Active Shipments</span>
                            </Link>
                          </div>

                          <div className="border-t border-slate-100 mt-1 pt-1">
                            <button
                              type="button"
                              onClick={() => {
                                setUserDropdownOpen(false);
                                logout();
                              }}
                              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs text-rose-600 hover:bg-rose-50 text-left font-bold transition-colors"
                            >
                              <LogOut className="w-4 h-4" aria-hidden="true" />
                              <span>Sign Out</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href="/login"
                      className="h-10 inline-flex items-center gap-1.5 px-3.5 text-xs font-semibold text-slate-700 hover:text-[#081f4d] border border-transparent hover:border-slate-200/90 hover:bg-slate-50 rounded-full transition-all duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d]"
                    >
                      <UserIcon className="w-4 h-4 stroke-[1.9]" aria-hidden="true" />
                      <span className="hidden sm:inline">Sign In</span>
                    </Link>
                  )}
                </div>

                {/* Signature Midnight-Navy Cart Pill */}
                <button
                  type="button"
                  onClick={() => setIsCartOpen(true)}
                  aria-label={`Open shopping cart, ${itemCount} ${
                    itemCount === 1 ? 'item' : 'items'
                  }${subtotal > 0 ? `, subtotal ${formatCurrency(subtotal)}` : ''}`}
                  className="h-10 inline-flex items-center gap-2.5 px-4 rounded-full bg-[#081f4d] hover:bg-[#0d2a66] text-white text-xs font-bold transition-all duration-150 shadow-[0_6px_18px_-4px_rgba(8,31,77,0.45)] hover:shadow-[0_10px_24px_-4px_rgba(8,31,77,0.55)] active:scale-[0.97] group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d]"
                >
                  <span className="relative flex items-center">
                    <ShoppingBag
                      aria-hidden="true"
                      className="w-4 h-4 text-[#8be31a] group-hover:scale-110 transition-transform duration-150"
                    />
                    {itemCount > 0 && (
                      <span
                        aria-hidden="true"
                        className="absolute -top-2 -right-2.5 min-w-[16px] h-4 px-1 bg-[#6ec800] text-[#05142e] rounded-full flex items-center justify-center text-[9px] font-black tabular-nums ring-2 ring-[#081f4d]"
                      >
                        {itemCount}
                      </span>
                    )}
                  </span>
                  <span className="hidden sm:inline">Cart</span>
                  {subtotal > 0 && (
                    <span className="hidden lg:inline text-slate-200 font-mono text-[11px] font-semibold tabular-nums border-l border-white/20 pl-2.5">
                      {formatCurrency(subtotal)}
                    </span>
                  )}
                </button>

                {/* Mobile & Tablet Drawer Toggle */}
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((v) => !v)}
                  aria-expanded={mobileMenuOpen}
                  aria-controls="mobile-nav-drawer"
                  aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                  className="lg:hidden w-10 h-10 flex items-center justify-center text-slate-800 hover:bg-slate-100 rounded-full transition active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d]"
                >
                  {mobileMenuOpen ? (
                    <X className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Menu className="w-5 h-5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {/* 3. Primary Navigation Bar (iPad Landscape & Desktop) */}
            <nav
              ref={primaryNavRef}
              aria-label="Primary"
              onBlur={handlePrimaryNavBlur}
              className="relative z-10 hidden lg:flex items-center justify-between h-12 border-t border-slate-200/70"
            >
              <ul className="flex items-center gap-0.5 lg:gap-1.5">
                {/* 1. HOME */}
                <li>
                  <Link
                    href="/"
                    aria-current={pathname === '/' ? 'page' : undefined}
                    onMouseEnter={() => {
                      cancelCloseMenuTimer();
                      if (!pinnedMenu) setActiveMenu(null);
                    }}
                    className={triggerClass(false, pathname === '/')}
                  >
                    <span>Home</span>
                    {pathname === '/' && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 inset-x-3 h-[2.5px] rounded-full bg-[#081f4d]"
                      />
                    )}
                  </Link>
                </li>

                {/* 2. SHOP (Full-Width Multi-Column Mega Menu — anchored to <nav> container!) */}
                <li
                  className="static"
                  onPointerEnter={(e) => handleMenuPointerEnter('shop', e)}
                  onPointerLeave={(e) => handleMenuPointerLeave('shop', e)}
                >
                  <button
                    type="button"
                    onClick={() => handleMenuTriggerClick('shop')}
                    aria-expanded={activeMenu === 'shop'}
                    aria-controls="nav-panel-shop"
                    className={triggerClass(activeMenu === 'shop', isShopActive)}
                  >
                    <span>Shop</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        activeMenu === 'shop' ? 'rotate-180 text-[#081f4d]' : 'text-slate-400'
                      }`}
                    />
                    {(activeMenu === 'shop' || isShopActive) && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 inset-x-3 h-[2.5px] rounded-full bg-[#081f4d]"
                      />
                    )}
                  </button>

                  {activeMenu === 'shop' && (
                    <div
                      id="nav-panel-shop"
                      onPointerEnter={cancelCloseMenuTimer}
                      className="nav-popover-enter origin-top absolute top-full left-0 right-0 pt-2 z-50"
                    >
                      <div className="bg-white border border-slate-200/90 rounded-3xl shadow-[0_28px_70px_-14px_rgba(8,31,77,0.25),0_4px_16px_-2px_rgba(15,23,42,0.08)] overflow-hidden">
                      <div className="p-6 lg:p-7 grid grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-7 max-h-[75vh] overflow-y-auto">
                        {/* Column 1: Smart Phones & Accessories + Hobby & Toys */}
                        <div className="space-y-6">
                          {renderShopGroupColumn(shopGroupById('smart-phones-accessories'))}
                          {renderShopGroupColumn(shopGroupById('hobby-toys'))}
                        </div>

                        {/* Column 2: PC, Laptops Accessories */}
                        <div>{renderShopGroupColumn(shopGroupById('pc-laptops-accessories'))}</div>

                        {/* Column 3: Home Improvement + Outdoor & Camping */}
                        <div className="space-y-6">
                          {renderShopGroupColumn(shopGroupById('home-improvement'))}
                          {renderShopGroupColumn(shopGroupById('outdoor-camping'))}
                        </div>

                        {/* Column 4: Smart Home + Signature Dark Spotlight Card */}
                        <div className="flex flex-col justify-between gap-5">
                          {renderShopGroupColumn(shopGroupById('smart-home'))}

                          <div className="relative rounded-2xl bg-gradient-to-br from-[#06132e] via-[#0a1d44] to-[#081633] p-4 text-white overflow-hidden border border-white/10">
                            <div
                              aria-hidden="true"
                              className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-[#6ec800]/25 blur-2xl pointer-events-none"
                            />
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wider bg-[#6ec800]/15 text-[#98eb34] border border-[#6ec800]/30 relative z-10">
                              <Sparkles className="w-2.5 h-2.5" aria-hidden="true" />
                              CURATED DEALS
                            </span>
                            <p className="text-xs font-extrabold text-white mt-2 relative z-10 leading-snug">
                              Upgrade Your Connected Home
                            </p>
                            <p className="text-[11px] text-slate-300 mt-1 relative z-10 leading-relaxed">
                              Save on smart thermostats, locks &amp; flagship tech.
                            </p>
                            <Link
                              href="/products"
                              onClick={closeAllDropdowns}
                              className="mt-3 relative z-10 w-full py-2 px-3 bg-white hover:bg-slate-100 text-[#081f4d] rounded-xl text-[11px] font-extrabold flex items-center justify-center gap-1.5 transition"
                            >
                              <span>Shop Full Catalog</span>
                              <ArrowRight className="w-3 h-3" aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      </div>

                      {/* Mega Menu Bottom Bar */}
                      <div className="px-7 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px]">
                        <div className="flex items-center gap-5 text-slate-500 font-medium">
                          <span className="inline-flex items-center gap-1.5">
                            <Truck className="w-3.5 h-3.5 text-[#6ec800]" aria-hidden="true" />
                            Free Express Over $99
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <ShieldCheck
                              className="w-3.5 h-3.5 text-[#6ec800]"
                              aria-hidden="true"
                            />
                            2-Year Official Warranty
                          </span>
                        </div>
                        <Link
                          href="/products"
                          onClick={closeAllDropdowns}
                          className="font-bold text-[#081f4d] hover:text-brand-600 inline-flex items-center gap-1 transition-colors"
                        >
                          <span>Explore All Departments</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                      </div>
                    </div>
                  )}
                </li>

                {/* 3. BEST SELLING */}
                <li
                  className="relative"
                  onPointerEnter={(e) => handleMenuPointerEnter('best-selling', e)}
                  onPointerLeave={(e) => handleMenuPointerLeave('best-selling', e)}
                >
                  <button
                    type="button"
                    onClick={() => handleMenuTriggerClick('best-selling')}
                    aria-expanded={activeMenu === 'best-selling'}
                    aria-controls="nav-panel-best-selling"
                    className={triggerClass(activeMenu === 'best-selling')}
                  >
                    <span>Best Selling</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        activeMenu === 'best-selling'
                          ? 'rotate-180 text-[#081f4d]'
                          : 'text-slate-400'
                      }`}
                    />
                    {activeMenu === 'best-selling' && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 inset-x-3 h-[2.5px] rounded-full bg-[#081f4d]"
                      />
                    )}
                  </button>

                  {activeMenu === 'best-selling' && (
                    <div
                      id="nav-panel-best-selling"
                      onPointerEnter={cancelCloseMenuTimer}
                      className="nav-popover-enter origin-top-left absolute top-full left-0 pt-2 w-72 z-50"
                    >
                      <div className="bg-white border border-slate-200/90 rounded-2xl shadow-[0_24px_60px_-12px_rgba(8,31,77,0.24),0_4px_16px_-2px_rgba(15,23,42,0.08)] overflow-hidden">
                      <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-100 flex items-center gap-1.5">
                        <Star
                          className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                          aria-hidden="true"
                        />
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                          Customer Favorites
                        </span>
                      </div>

                      <ul className="p-2 space-y-0.5">
                        {BEST_SELLING_ITEMS.map((item, idx) => (
                          <li key={item.label}>
                            <Link
                              href={item.href}
                              onClick={closeAllDropdowns}
                              className="group/item flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                            >
                              <span className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center shrink-0 text-amber-600">
                                {idx === 0 ? (
                                  <Cpu className="w-4 h-4" aria-hidden="true" />
                                ) : idx === 1 ? (
                                  <Home className="w-4 h-4" aria-hidden="true" />
                                ) : (
                                  <Zap className="w-4 h-4" aria-hidden="true" />
                                )}
                              </span>
                              <div className="min-w-0 flex-1">
                                <span className="text-xs font-bold text-slate-900 group-hover/item:text-[#081f4d] block">
                                  {item.label}
                                </span>
                                {item.description && (
                                  <span className="text-[11px] text-slate-500 block mt-0.5">
                                    {item.description}
                                  </span>
                                )}
                              </div>
                            </Link>
                          </li>
                        ))}
                      </ul>

                      <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-100">
                        <Link
                          href="/products?sort=rating"
                          onClick={closeAllDropdowns}
                          className="text-[11px] font-bold text-[#081f4d] hover:text-brand-600 inline-flex items-center gap-1 transition-colors"
                        >
                          <span>View All Best Sellers</span>
                          <ArrowRight className="w-3 h-3" aria-hidden="true" />
                        </Link>
                      </div>
                      </div>
                    </div>
                  )}
                </li>

                {/* 4. TRENDING */}
                <li
                  className="relative"
                  onPointerEnter={(e) => handleMenuPointerEnter('trending', e)}
                  onPointerLeave={(e) => handleMenuPointerLeave('trending', e)}
                >
                  <button
                    type="button"
                    onClick={() => handleMenuTriggerClick('trending')}
                    aria-expanded={activeMenu === 'trending'}
                    aria-controls="nav-panel-trending"
                    className={triggerClass(activeMenu === 'trending')}
                  >
                    <span>Trending</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        activeMenu === 'trending' ? 'rotate-180 text-[#081f4d]' : 'text-slate-400'
                      }`}
                    />
                    {activeMenu === 'trending' && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 inset-x-3 h-[2.5px] rounded-full bg-[#081f4d]"
                      />
                    )}
                  </button>

                  {activeMenu === 'trending' && (
                    <div
                      id="nav-panel-trending"
                      onPointerEnter={cancelCloseMenuTimer}
                      className="nav-popover-enter origin-top-left absolute top-full left-0 pt-2 w-72 z-50"
                    >
                      <div className="bg-white border border-slate-200/90 rounded-2xl shadow-[0_24px_60px_-12px_rgba(8,31,77,0.24),0_4px_16px_-2px_rgba(15,23,42,0.08)] overflow-hidden">
                      <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-100 flex items-center gap-1.5">
                        <Flame className="w-3.5 h-3.5 text-orange-500" aria-hidden="true" />
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                          Trending Now
                        </span>
                      </div>

                      <ul className="p-2 space-y-0.5">
                        {TRENDING_ITEMS.map((item, idx) => (
                          <li key={item.label}>
                            <Link
                              href={item.href}
                              onClick={closeAllDropdowns}
                              className="group/item flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                            >
                              <span
                                className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${
                                  idx === 3
                                    ? 'bg-lime-50 border-lime-200 text-lime-700'
                                    : 'bg-blue-50 border-blue-100 text-brand-600'
                                }`}
                              >
                                {idx === 0 ? (
                                  <Headphones className="w-4 h-4" aria-hidden="true" />
                                ) : idx === 1 ? (
                                  <Lock className="w-4 h-4" aria-hidden="true" />
                                ) : idx === 2 ? (
                                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                                ) : (
                                  <Tag className="w-4 h-4" aria-hidden="true" />
                                )}
                              </span>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2">
                                  <span className="text-xs font-bold text-slate-900 group-hover/item:text-[#081f4d]">
                                    {item.label}
                                  </span>
                                  {item.badge && (
                                    <span
                                      className={`px-1.5 py-0.5 rounded text-[9px] font-extrabold tracking-wider ${
                                        item.badge === 'SAVE'
                                          ? 'bg-[#6ec800]/15 text-[#3d7300]'
                                          : 'bg-[#081f4d]/10 text-[#081f4d]'
                                      }`}
                                    >
                                      {item.badge}
                                    </span>
                                  )}
                                </div>
                                {item.description && (
                                  <span className="text-[11px] text-slate-500 block mt-0.5">
                                    {item.description}
                                  </span>
                                )}
                              </div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      </div>
                    </div>
                  )}
                </li>

                {/* 5. BLOG */}
                <li
                  className="relative"
                  onPointerEnter={(e) => handleMenuPointerEnter('blog', e)}
                  onPointerLeave={(e) => handleMenuPointerLeave('blog', e)}
                >
                  <button
                    type="button"
                    onClick={() => handleMenuTriggerClick('blog')}
                    aria-expanded={activeMenu === 'blog'}
                    aria-controls="nav-panel-blog"
                    className={triggerClass(activeMenu === 'blog', isBlogActive)}
                  >
                    <span>Blog</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        activeMenu === 'blog' ? 'rotate-180 text-[#081f4d]' : 'text-slate-400'
                      }`}
                    />
                    {(activeMenu === 'blog' || isBlogActive) && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 inset-x-3 h-[2.5px] rounded-full bg-[#081f4d]"
                      />
                    )}
                  </button>

                  {activeMenu === 'blog' && (
                    <div
                      id="nav-panel-blog"
                      onPointerEnter={cancelCloseMenuTimer}
                      className="nav-popover-enter origin-top-left absolute top-full left-0 pt-2 w-[430px] max-w-[calc(100dvw-2rem)] z-50"
                    >
                      <div className="bg-white border border-slate-200/90 rounded-2xl shadow-[0_24px_60px_-12px_rgba(8,31,77,0.24),0_4px_16px_-2px_rgba(15,23,42,0.08)] overflow-hidden">
                      <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                          <BookOpen className="w-3.5 h-3.5 text-brand-600" aria-hidden="true" />
                          Smart Home Guides &amp; Insights
                        </span>
                        <Link
                          href="/blog"
                          onClick={closeAllDropdowns}
                          className="text-[11px] font-bold text-[#081f4d] hover:text-brand-600 inline-flex items-center gap-1"
                        >
                          <span>All Posts</span>
                          <ArrowRight className="w-3 h-3" aria-hidden="true" />
                        </Link>
                      </div>

                      <ul className="p-2 divide-y divide-slate-100">
                        {BLOG_MENU_ITEMS.map((article, idx) => (
                          <li key={article.href}>
                            <Link
                              href={article.href}
                              onClick={closeAllDropdowns}
                              className="group/post flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                            >
                              <span className="w-6 h-6 rounded-md bg-[#081f4d]/5 text-[#081f4d] text-[10px] font-black tabular-nums flex items-center justify-center shrink-0 mt-0.5 group-hover/post:bg-[#081f4d] group-hover/post:text-white transition-colors">
                                0{idx + 1}
                              </span>
                              <div className="min-w-0 flex-1">
                                <span className="text-xs font-semibold text-slate-800 group-hover/post:text-[#081f4d] leading-snug block">
                                  {article.label}
                                </span>
                                <div className="flex items-center gap-2 mt-1 text-[10px] text-slate-400 font-medium">
                                  <span className="text-brand-600 font-semibold">
                                    {article.tag}
                                  </span>
                                  <span>&bull;</span>
                                  <span>{article.readTime}</span>
                                </div>
                              </div>
                              <ChevronRight
                                aria-hidden="true"
                                className="w-3.5 h-3.5 text-slate-300 group-hover/post:text-[#081f4d] group-hover/post:translate-x-0.5 transition-all shrink-0 mt-1"
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>
                      </div>
                    </div>
                  )}
                </li>

                {/* 6. ABOUT US */}
                <li
                  className="relative"
                  onPointerEnter={(e) => handleMenuPointerEnter('about', e)}
                  onPointerLeave={(e) => handleMenuPointerLeave('about', e)}
                >
                  <button
                    type="button"
                    onClick={() => handleMenuTriggerClick('about')}
                    aria-expanded={activeMenu === 'about'}
                    aria-controls="nav-panel-about"
                    className={triggerClass(activeMenu === 'about', isAboutActive)}
                  >
                    <span>About Us</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        activeMenu === 'about' ? 'rotate-180 text-[#081f4d]' : 'text-slate-400'
                      }`}
                    />
                    {(activeMenu === 'about' || isAboutActive) && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 inset-x-3 h-[2.5px] rounded-full bg-[#081f4d]"
                      />
                    )}
                  </button>

                  {activeMenu === 'about' && (
                    <div
                      id="nav-panel-about"
                      onPointerEnter={cancelCloseMenuTimer}
                      className="nav-popover-enter origin-top-left absolute top-full left-0 pt-2 w-64 z-50"
                    >
                      <div className="bg-white border border-slate-200/90 rounded-2xl shadow-[0_24px_60px_-12px_rgba(8,31,77,0.24),0_4px_16px_-2px_rgba(15,23,42,0.08)] overflow-hidden">
                      <ul className="p-2 space-y-0.5">
                        {ABOUT_MENU_ITEMS.map((item, idx) => (
                          <li key={item.label}>
                            <Link
                              href={item.href}
                              onClick={closeAllDropdowns}
                              className="group/item flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                            >
                              <span className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200/70 flex items-center justify-center shrink-0 text-[#081f4d]">
                                {idx === 0 ? (
                                  <Info className="w-4 h-4" aria-hidden="true" />
                                ) : (
                                  <Mail className="w-4 h-4" aria-hidden="true" />
                                )}
                              </span>
                              <div className="min-w-0">
                                <span className="text-xs font-bold text-slate-900 group-hover/item:text-[#081f4d] block">
                                  {item.label}
                                </span>
                                {item.description && (
                                  <span className="text-[11px] text-slate-500 block mt-0.5 leading-snug">
                                    {item.description}
                                  </span>
                                )}
                              </div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      </div>
                    </div>
                  )}
                </li>

                {/* 7. OUR POLICIES */}
                <li
                  className="relative"
                  onPointerEnter={(e) => handleMenuPointerEnter('policies', e)}
                  onPointerLeave={(e) => handleMenuPointerLeave('policies', e)}
                >
                  <button
                    type="button"
                    onClick={() => handleMenuTriggerClick('policies')}
                    aria-expanded={activeMenu === 'policies'}
                    aria-controls="nav-panel-policies"
                    className={triggerClass(activeMenu === 'policies', isPoliciesActive)}
                  >
                    <span>Our Policies</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        activeMenu === 'policies' ? 'rotate-180 text-[#081f4d]' : 'text-slate-400'
                      }`}
                    />
                    {(activeMenu === 'policies' || isPoliciesActive) && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 inset-x-3 h-[2.5px] rounded-full bg-[#081f4d]"
                      />
                    )}
                  </button>

                  {activeMenu === 'policies' && (
                    <div
                      id="nav-panel-policies"
                      onPointerEnter={cancelCloseMenuTimer}
                      className="nav-popover-enter origin-top-right absolute top-full right-0 pt-2 w-64 z-50"
                    >
                      <div className="bg-white border border-slate-200/90 rounded-2xl shadow-[0_24px_60px_-12px_rgba(8,31,77,0.24),0_4px_16px_-2px_rgba(15,23,42,0.08)] overflow-hidden">
                      <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-100 flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#6ec800]" aria-hidden="true" />
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                          Store Policies
                        </span>
                      </div>

                      <ul className="p-2 space-y-0.5">
                        {POLICY_MENU_ITEMS.map((item, idx) => (
                          <li key={item.label}>
                            <Link
                              href={item.href}
                              onClick={closeAllDropdowns}
                              className="group/item flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                            >
                              <span className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200/70 flex items-center justify-center shrink-0 text-[#081f4d]">
                                {idx === 0 ? (
                                  <Lock className="w-4 h-4" aria-hidden="true" />
                                ) : idx === 1 ? (
                                  <FileText className="w-4 h-4" aria-hidden="true" />
                                ) : idx === 2 ? (
                                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                                ) : (
                                  <Truck className="w-4 h-4" aria-hidden="true" />
                                )}
                              </span>
                              <div className="min-w-0">
                                <span className="text-xs font-bold text-slate-900 group-hover/item:text-[#081f4d] block">
                                  {item.label}
                                </span>
                                {item.description && (
                                  <span className="text-[11px] text-slate-500 block mt-0.5 leading-snug">
                                    {item.description}
                                  </span>
                                )}
                              </div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      </div>
                    </div>
                  )}
                </li>
              </ul>

              {/* Right Highlight Pill */}
              <div className="hidden lg:flex items-center gap-3 shrink-0">
                <Link
                  href="/products?sort=price-asc"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#6ec800]/15 text-[#2f5c00] hover:bg-[#6ec800]/25 border border-[#6ec800]/30 transition-colors"
                >
                  <Tag className="w-3.5 h-3.5 text-[#4d8f00]" aria-hidden="true" />
                  <span>On Sale</span>
                </Link>
              </div>
            </nav>
          </div>
        </div>

        {/* 4. Mobile & Tablet Navigation Drawer + Backdrop */}
        {mobileMenuOpen && (
          <>
            <div
              aria-hidden="true"
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden fixed inset-0 top-16 sm:top-[72px] bg-slate-950/35 backdrop-blur-[2px] z-30"
            />
            <nav
              id="mobile-nav-drawer"
              aria-label="Mobile"
              className="nav-popover-enter origin-top lg:hidden relative z-40 border-t border-slate-200/90 bg-white px-[2.5%] pt-4 pb-6 space-y-4 shadow-[0_24px_50px_-12px_rgba(8,31,77,0.24)] max-h-[calc(100dvh-5rem)] overflow-y-auto"
            >
              {/* Mobile Search */}
              <form onSubmit={handleSearchSubmit} role="search" className="relative">
                <label htmlFor="mobile-product-search" className="sr-only">
                  Search flagship devices
                </label>
                <Search
                  aria-hidden="true"
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                  id="mobile-product-search"
                  type="search"
                  placeholder="Search smart home, phones, laptops..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-11 pl-10 pr-4 bg-slate-100 border border-slate-200/80 rounded-full text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[#081f4d] focus:ring-4 focus:ring-[#081f4d]/10 [&::-webkit-search-cancel-button]:hidden"
                />
              </form>

              {/* Mobile Accordion Menu matching Desktop Hierarchy */}
              <div className="divide-y divide-slate-100">
                {/* Home */}
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={pathname === '/' ? 'page' : undefined}
                  className={`flex items-center justify-between py-3 px-2 text-sm font-bold ${
                    pathname === '/' ? 'text-[#081f4d]' : 'text-slate-800'
                  }`}
                >
                  <span>Home</span>
                  <ChevronRight className="w-4 h-4 text-slate-300" aria-hidden="true" />
                </Link>

                {/* Shop Accordion */}
                <div className="py-1">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpandedMenu(mobileExpandedMenu === 'shop' ? null : 'shop')
                    }
                    aria-expanded={mobileExpandedMenu === 'shop'}
                    className="w-full flex items-center justify-between py-2.5 px-2 text-sm font-bold text-slate-900"
                  >
                    <span>Shop</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                        mobileExpandedMenu === 'shop' ? 'rotate-180 text-[#081f4d]' : ''
                      }`}
                    />
                  </button>
                  {mobileExpandedMenu === 'shop' && (
                    <div className="px-2 pb-3 space-y-4">
                      {SHOP_CATEGORY_GROUPS.map((group) => {
                        const style = getShopGroupStyle(group.iconKey);
                        return (
                          <div key={group.id} className="space-y-1.5">
                            <Link
                              href={group.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="flex items-center gap-2 text-xs font-extrabold text-[#081f4d]"
                            >
                              <span
                                className={`w-6 h-6 rounded-md border flex items-center justify-center shrink-0 ${style.well}`}
                              >
                                {style.icon}
                              </span>
                              <span>{group.title}</span>
                            </Link>
                            <div className="grid grid-cols-2 gap-1 pl-8">
                              {group.items.map((item) => (
                                <Link
                                  key={item.label}
                                  href={item.href}
                                  onClick={() => setMobileMenuOpen(false)}
                                  className="py-1.5 text-xs font-medium text-slate-600 hover:text-[#081f4d] truncate"
                                >
                                  {item.label}
                                </Link>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Best Selling Accordion */}
                <div className="py-1">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpandedMenu(
                        mobileExpandedMenu === 'best-selling' ? null : 'best-selling'
                      )
                    }
                    aria-expanded={mobileExpandedMenu === 'best-selling'}
                    className="w-full flex items-center justify-between py-2.5 px-2 text-sm font-bold text-slate-900"
                  >
                    <span>Best Selling</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                        mobileExpandedMenu === 'best-selling' ? 'rotate-180 text-[#081f4d]' : ''
                      }`}
                    />
                  </button>
                  {mobileExpandedMenu === 'best-selling' && (
                    <ul className="px-2 pb-2.5 space-y-1">
                      {BEST_SELLING_ITEMS.map((item) => (
                        <li key={item.label}>
                          <Link
                            href={item.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block py-2 px-3 rounded-lg text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Trending Accordion */}
                <div className="py-1">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpandedMenu(mobileExpandedMenu === 'trending' ? null : 'trending')
                    }
                    aria-expanded={mobileExpandedMenu === 'trending'}
                    className="w-full flex items-center justify-between py-2.5 px-2 text-sm font-bold text-slate-900"
                  >
                    <span>Trending</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                        mobileExpandedMenu === 'trending' ? 'rotate-180 text-[#081f4d]' : ''
                      }`}
                    />
                  </button>
                  {mobileExpandedMenu === 'trending' && (
                    <ul className="px-2 pb-2.5 space-y-1">
                      {TRENDING_ITEMS.map((item) => (
                        <li key={item.label}>
                          <Link
                            href={item.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex items-center justify-between py-2 px-3 rounded-lg text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100"
                          >
                            <span>{item.label}</span>
                            {item.badge && (
                              <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-[#6ec800]/20 text-[#2f5c00]">
                                {item.badge}
                              </span>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Blog Accordion */}
                <div className="py-1">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpandedMenu(mobileExpandedMenu === 'blog' ? null : 'blog')
                    }
                    aria-expanded={mobileExpandedMenu === 'blog'}
                    className="w-full flex items-center justify-between py-2.5 px-2 text-sm font-bold text-slate-900"
                  >
                    <span>Blog</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                        mobileExpandedMenu === 'blog' ? 'rotate-180 text-[#081f4d]' : ''
                      }`}
                    />
                  </button>
                  {mobileExpandedMenu === 'blog' && (
                    <ul className="px-2 pb-2.5 space-y-1.5">
                      {BLOG_MENU_ITEMS.map((article) => (
                        <li key={article.href}>
                          <Link
                            href={article.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block py-2 px-3 rounded-lg text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 leading-snug"
                          >
                            {article.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* About Us Accordion */}
                <div className="py-1">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpandedMenu(mobileExpandedMenu === 'about' ? null : 'about')
                    }
                    aria-expanded={mobileExpandedMenu === 'about'}
                    className="w-full flex items-center justify-between py-2.5 px-2 text-sm font-bold text-slate-900"
                  >
                    <span>About Us</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                        mobileExpandedMenu === 'about' ? 'rotate-180 text-[#081f4d]' : ''
                      }`}
                    />
                  </button>
                  {mobileExpandedMenu === 'about' && (
                    <ul className="px-2 pb-2.5 space-y-1">
                      {ABOUT_MENU_ITEMS.map((item) => (
                        <li key={item.label}>
                          <Link
                            href={item.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block py-2 px-3 rounded-lg text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Our Policies Accordion */}
                <div className="py-1">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpandedMenu(mobileExpandedMenu === 'policies' ? null : 'policies')
                    }
                    aria-expanded={mobileExpandedMenu === 'policies'}
                    className="w-full flex items-center justify-between py-2.5 px-2 text-sm font-bold text-slate-900"
                  >
                    <span>Our Policies</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                        mobileExpandedMenu === 'policies' ? 'rotate-180 text-[#081f4d]' : ''
                      }`}
                    />
                  </button>
                  {mobileExpandedMenu === 'policies' && (
                    <ul className="px-2 pb-2.5 space-y-1">
                      {POLICY_MENU_ITEMS.map((item) => (
                        <li key={item.label}>
                          <Link
                            href={item.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block py-2 px-3 rounded-lg text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {isAdmin && (
                <Link
                  href="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold text-[#081f4d] bg-blue-50 border border-blue-100"
                >
                  <span className="inline-flex items-center gap-2">
                    <LayoutDashboard className="w-4 h-4 text-brand-600" aria-hidden="true" />
                    Admin Control Portal
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              )}

              {/* Mobile Utility Footer */}
              <div className="pt-3 border-t border-slate-100 flex flex-col gap-2 text-[11px] text-slate-500 px-1">
                <a
                  href="mailto:Smarttechshopping1@gmail.com"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-[#081f4d]"
                >
                  <Mail className="w-3.5 h-3.5 text-[#6ec800] shrink-0" aria-hidden="true" />
                  <span>
                    Available 24/7 at{' '}
                    <strong className="font-semibold text-[#081f4d]">
                      Smarttechshopping1@gmail.com
                    </strong>
                  </span>
                </a>
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#6ec800]" aria-hidden="true" />
                  2-Year Official Warranty
                </span>
              </div>
            </nav>
          </>
        )}
      </header>
    </>
  );
}
