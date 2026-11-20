'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Search,
  ShoppingBag,
  Heart,
  User as UserIcon,
  Menu,
  X,
  ChevronDown,
  Sparkles,
  ShieldCheck,
  Truck,
  ArrowRight,
  LogOut,
  LayoutDashboard,
  Command,
  Smartphone,
  Laptop,
  Headphones,
  Gamepad2,
  Camera,
  Home,
  Watch,
  Zap,
  HelpCircle,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { INITIAL_CATEGORIES } from '@/data/seedData';
import logoImg from '@/app/assets/logo.png';
import { formatCurrency } from '@/lib/utils';

export default function Navbar() {
  const router = useRouter();
  const { itemCount, subtotal, setIsCartOpen, wishlist } = useCart();
  const { user, logout, isAdmin } = useAuth();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Department icon mapping
  const getCategoryIcon = (slug: string) => {
    switch (slug) {
      case 'smartphones':
        return <Smartphone className="w-4 h-4 text-brand-600" />;
      case 'laptops-computers':
        return <Laptop className="w-4 h-4 text-purple-600" />;
      case 'audio-entertainment':
        return <Headphones className="w-4 h-4 text-sky-600" />;
      case 'cameras-photography':
        return <Camera className="w-4 h-4 text-amber-600" />;
      case 'gaming-gear':
        return <Gamepad2 className="w-4 h-4 text-red-600" />;
      case 'smart-home':
        return <Home className="w-4 h-4 text-emerald-600" />;
      case 'wearables':
        return <Watch className="w-4 h-4 text-cyan-600" />;
      default:
        return <Zap className="w-4 h-4 text-orange-600" />;
    }
  };

  // Keyboard shortcut listener for ⌘K or /
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
        setShowSearchDropdown(true);
      }
      if (e.key === 'Escape') {
        setShowSearchDropdown(false);
        setCategoriesOpen(false);
        setUserDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Debounced search
  useEffect(() => {
    if (!searchQuery.trim() || searchQuery.length < 2) {
      setSearchResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await fetch(`/api/products?search=${encodeURIComponent(searchQuery)}&limit=5`);
        if (res.ok) {
          const data = await res.json();
          setSearchResults(data.products || []);
          setShowSearchDropdown(true);
        }
      } catch (err) {
        console.error('Search error', err);
      } finally {
        setIsSearching(false);
      }
    }, 220);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Click outside to close dropdowns
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowSearchDropdown(false);
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const quickSearches = [
    'iPhone 16 Pro',
    'MacBook Pro M3',
    'Sony WH-1000XM5',
    'PS5 Pro Console',
    'Canon EOS R6',
    'Sonos Era 300',
  ];

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-200">
      {/* 1. Micro Utility / Announcement Bar */}
      <div className="bg-slate-950 text-slate-300 text-[11px] font-medium tracking-wide py-2 px-4 border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2.5 mx-auto sm:mx-0">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-brand-500/15 text-brand-400 border border-brand-500/30">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              GLOBAL DISPATCH
            </span>
            <span className="text-slate-300 font-normal">
              Free Express Air Shipping on Orders Over $99 &bull; <strong className="text-white font-semibold">2-Year Full Hardware Warranty</strong>
            </span>
          </div>

          <div className="hidden sm:flex items-center space-x-5 text-slate-400">
            <Link
              href="/track-order"
              className="hover:text-white transition flex items-center gap-1.5"
            >
              <Truck className="w-3.5 h-3.5 text-brand-400" />
              <span>Track Shipment</span>
            </Link>
            <span className="text-slate-700">|</span>
            <Link
              href="/contact"
              className="hover:text-white transition flex items-center gap-1.5"
            >
              <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
              <span>1-800-555-TECH</span>
            </Link>
            <span className="text-slate-700">|</span>
            <span className="text-slate-400 font-mono text-[10px]">USD ($) &bull; US/CA</span>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Bar with Frosted Glass Backdrop */}
      <div className="bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_4px_20px_-4px_rgba(15,23,42,0.05)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-4 lg:gap-8">
            {/* Brand Logo with Pixel-Perfect Alignment */}
            <Link
              href="/"
              className="flex items-center shrink-0 py-1 transition-opacity hover:opacity-90 active:scale-[0.99]"
              aria-label="Smart Tech Shopping Home"
            >
              <Image
                src={logoImg}
                alt="Smart Tech Shopping"
                priority
                className="h-10 sm:h-11 w-auto object-contain"
              />
            </Link>

            {/* Desktop Command/Spotlight Search Input */}
            <div className="hidden md:flex flex-1 max-w-xl relative" ref={searchRef}>
              <form onSubmit={handleSearchSubmit} className="w-full relative">
                <div className="relative group">
                  <input
                    ref={searchInputRef}
                    type="text"
                    placeholder="Search flagship phones, M3 Max, Sony audio, mirrorless..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setShowSearchDropdown(true)}
                    className="w-full pl-11 pr-20 py-2.5 bg-slate-50 hover:bg-slate-100/80 focus:bg-white border border-slate-200/90 rounded-full text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all duration-200 shadow-inner"
                  />
                  <Search className="w-4 h-4 text-slate-400 group-focus-within:text-brand-600 absolute left-4 top-3 transition-colors" />

                  {searchQuery ? (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setShowSearchDropdown(false);
                      }}
                      className="absolute right-3.5 top-2.5 p-1 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-200/60 transition"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <div className="absolute right-3.5 top-2.5 hidden sm:flex items-center gap-1 pointer-events-none">
                      <kbd className="px-1.5 py-0.5 text-[10px] font-mono font-semibold text-slate-400 bg-white border border-slate-200 rounded shadow-xs">
                        ⌘K
                      </kbd>
                    </div>
                  )}
                </div>
              </form>

              {/* Spotlight-Grade Search Popover */}
              {showSearchDropdown && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white/98 backdrop-blur-xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-150">
                  {searchQuery.trim().length >= 2 ? (
                    <div>
                      <div className="p-3 bg-slate-50/80 border-b border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-500">
                        <span>Product Matches</span>
                        {isSearching && (
                          <span className="text-brand-600 animate-pulse text-[11px]">
                            Searching live inventory...
                          </span>
                        )}
                      </div>

                      {searchResults.length > 0 ? (
                        <div className="divide-y divide-slate-100 max-h-96 overflow-y-auto">
                          {searchResults.map((product) => (
                            <Link
                              key={product._id}
                              href={`/products/${product.slug}`}
                              onClick={() => setShowSearchDropdown(false)}
                              className="flex items-center gap-3.5 p-3.5 hover:bg-slate-50/80 transition group"
                            >
                              <div className="w-12 h-12 rounded-xl bg-slate-100 relative shrink-0 overflow-hidden border border-slate-200/80">
                                {product.images?.[0]?.url && (
                                  <Image
                                    src={product.images[0].url}
                                    alt={product.name}
                                    fill
                                    className="object-cover group-hover:scale-108 transition-transform duration-300"
                                    sizes="48px"
                                  />
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <span className="text-[10px] font-bold text-brand-600 uppercase tracking-widest block">
                                  {typeof product.brand === 'object' ? product.brand.name : product.brand}
                                </span>
                                <h4 className="text-xs sm:text-sm font-semibold text-slate-900 truncate group-hover:text-brand-600 transition-colors">
                                  {product.name}
                                </h4>
                                <div className="flex items-center gap-2 mt-0.5">
                                  <span className="text-xs font-black text-slate-900">
                                    {formatCurrency(product.salePrice || product.regularPrice)}
                                  </span>
                                  {product.salePrice && (
                                    <span className="text-[10px] text-slate-400 line-through">
                                      {formatCurrency(product.regularPrice)}
                                    </span>
                                  )}
                                  <span className="text-[10px] font-semibold text-emerald-600 ml-auto">
                                    In Stock
                                  </span>
                                </div>
                              </div>
                            </Link>
                          ))}

                          <div className="p-3 text-center bg-slate-50/80 border-t border-slate-100">
                            <button
                              onClick={handleSearchSubmit}
                              className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center justify-center gap-1.5 mx-auto"
                            >
                              View all results for &ldquo;{searchQuery}&rdquo; <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="p-8 text-center text-xs text-slate-500">
                          No matching flagship devices found for &ldquo;{searchQuery}&rdquo;.
                        </div>
                      )}
                    </div>
                  ) : (
                    /* Instant Suggestions when search query is empty */
                    <div className="p-5 space-y-4">
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
                          Popular Searches
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {quickSearches.map((term) => (
                            <button
                              key={term}
                              type="button"
                              onClick={() => {
                                setSearchQuery(term);
                                router.push(`/products?search=${encodeURIComponent(term)}`);
                                setShowSearchDropdown(false);
                              }}
                              className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-brand-50 hover:text-brand-700 text-slate-700 text-xs font-medium transition border border-transparent hover:border-brand-200"
                            >
                              {term}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="border-t border-slate-100 pt-3">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
                          Quick Departments
                        </span>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          {INITIAL_CATEGORIES.slice(0, 4).map((c) => (
                            <Link
                              key={c.slug}
                              href={`/categories/${c.slug}`}
                              onClick={() => setShowSearchDropdown(false)}
                              className="flex items-center gap-2 p-2 rounded-xl hover:bg-slate-50 text-slate-700 transition"
                            >
                              <div className="p-1 rounded-lg bg-slate-100">
                                {getCategoryIcon(c.slug)}
                              </div>
                              <span className="font-medium truncate">{c.name}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right Action Controls */}
            <div className="flex items-center space-x-2 sm:space-x-3.5">
              {/* Wishlist Button */}
              <Link
                href="/wishlist"
                className="relative p-2.5 rounded-full hover:bg-slate-100 text-slate-700 hover:text-slate-900 transition active:scale-95"
                title="Saved Wishlist"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5 stroke-[1.8]" />
                {wishlist.length > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-black rounded-full flex items-center justify-center ring-2 ring-white animate-pulse">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* User Account Pill / Dropdown */}
              <div className="relative">
                {user ? (
                  <div>
                    <button
                      onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                      className="flex items-center gap-2 p-1.5 pl-2.5 pr-3 rounded-full hover:bg-slate-100 text-slate-800 border border-slate-200 text-xs font-bold transition shadow-xs active:scale-95"
                    >
                      <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-brand-600 to-blue-500 text-white text-[11px] flex items-center justify-center font-black shadow-xs">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <span className="hidden sm:inline max-w-[90px] truncate">{user.name.split(' ')[0]}</span>
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                    </button>

                    {userDropdownOpen && (
                      <div className="absolute right-0 mt-2 w-60 bg-white rounded-3xl shadow-2xl border border-slate-200 py-2.5 z-50 animate-in fade-in zoom-in-95">
                        <div className="px-4 py-3 border-b border-slate-100">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Signed In As</p>
                          <p className="text-xs font-bold text-slate-900 truncate mt-0.5">{user.email}</p>
                          <span className="inline-block mt-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-brand-50 text-brand-700 border border-brand-100">
                            {user.role} Member
                          </span>
                        </div>

                        {isAdmin && (
                          <Link
                            href="/admin"
                            onClick={() => setUserDropdownOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-brand-700 hover:bg-brand-50 font-bold transition"
                          >
                            <LayoutDashboard className="w-4 h-4 text-brand-600" />
                            Admin Control Portal
                          </Link>
                        )}

                        <Link
                          href="/account"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-slate-700 hover:bg-slate-50 font-medium transition"
                        >
                          <UserIcon className="w-4 h-4 text-slate-400" />
                          Order History & Addresses
                        </Link>

                        <Link
                          href="/track-order"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-slate-700 hover:bg-slate-50 font-medium transition"
                        >
                          <Truck className="w-4 h-4 text-slate-400" />
                          Track Active Shipments
                        </Link>

                        <div className="border-t border-slate-100 my-1.5" />

                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            logout();
                          }}
                          className="w-full flex items-center gap-2.5 px-4 py-2 text-xs text-red-600 hover:bg-red-50 text-left font-bold transition"
                        >
                          <LogOut className="w-4 h-4" />
                          Sign Out
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href="/login"
                    className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-700 hover:text-brand-600 rounded-full hover:bg-slate-100 transition active:scale-95"
                  >
                    <UserIcon className="w-4 h-4 stroke-[2]" />
                    <span className="hidden sm:inline">Sign In</span>
                  </Link>
                )}
              </div>

              {/* Cart Action Button with Floating Pill Design */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold transition shadow-md hover:shadow-lg active:scale-95 group"
                aria-label={`Shopping Cart with ${itemCount} items`}
              >
                <div className="relative">
                  <ShoppingBag className="w-4 h-4 text-brand-400 group-hover:scale-110 transition-transform" />
                  {itemCount > 0 && (
                    <span className="absolute -top-1.5 -right-2 w-3.5 h-3.5 bg-brand-500 rounded-full flex items-center justify-center text-[9px] font-black text-white">
                      {itemCount}
                    </span>
                  )}
                </div>
                <span className="hidden sm:inline">Cart</span>
                {subtotal > 0 && (
                  <span className="hidden lg:inline text-slate-300 font-mono text-[11px] border-l border-slate-700 pl-2">
                    {formatCurrency(subtotal)}
                  </span>
                )}
              </button>

              {/* Mobile Drawer Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-xl transition"
                aria-label="Toggle mobile menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* 3. Secondary Category Bar & Mega Menu */}
          <div className="hidden md:flex items-center space-x-7 py-2.5 text-xs font-semibold text-slate-600 border-t border-slate-100">
            {/* Mega Menu Trigger */}
            <div className="relative group">
              <button
                onMouseEnter={() => setCategoriesOpen(true)}
                onClick={() => setCategoriesOpen(!categoriesOpen)}
                className="flex items-center gap-1.5 text-slate-900 font-bold hover:text-brand-600 transition py-1"
              >
                <Menu className="w-3.5 h-3.5 text-brand-600" />
                All Departments
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${categoriesOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Multi-Column Mega Menu Container */}
              {categoriesOpen && (
                <div
                  onMouseLeave={() => setCategoriesOpen(false)}
                  className="absolute top-full left-0 w-[720px] bg-white rounded-3xl shadow-2xl border border-slate-200/90 p-6 z-50 animate-in fade-in zoom-in-95 duration-150 grid grid-cols-12 gap-6"
                >
                  {/* Left Column: Department List */}
                  <div className="col-span-7 space-y-1">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2 mb-2">
                      Precision Electronics Catalog
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {INITIAL_CATEGORIES.map((cat) => (
                        <Link
                          key={cat.slug}
                          href={`/categories/${cat.slug}`}
                          onClick={() => setCategoriesOpen(false)}
                          className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-slate-50 group/item transition"
                        >
                          <div className="p-1.5 rounded-lg bg-slate-50 border border-slate-100 group-hover/item:border-brand-200 group-hover/item:bg-brand-50/50 transition">
                            {getCategoryIcon(cat.slug)}
                          </div>
                          <span className="text-xs font-semibold text-slate-700 group-hover/item:text-brand-600 truncate transition-colors">
                            {cat.name}
                          </span>
                        </Link>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-slate-100 mt-2 px-2">
                      <Link
                        href="/products"
                        onClick={() => setCategoriesOpen(false)}
                        className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1"
                      >
                        Explore Entire Product Catalog &rarr;
                      </Link>
                    </div>
                  </div>

                  {/* Right Column: Featured Spotlight Card */}
                  <div className="col-span-5 bg-gradient-to-br from-slate-950 to-slate-900 rounded-2xl p-5 text-white flex flex-col justify-between relative overflow-hidden">
                    <div className="space-y-2 relative z-10">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-brand-500/20 text-brand-400 border border-brand-500/30">
                        <Sparkles className="w-3 h-3" /> FEATURED
                      </span>
                      <h4 className="text-sm font-bold text-white leading-snug">
                        iPhone 16 Pro Max Natural Titanium
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        Grade 5 Titanium & A18 Pro chip. Ready for immediate worldwide air express.
                      </p>
                    </div>

                    <div className="pt-4 relative z-10">
                      <Link
                        href="/products/iphone-16-pro-max-natural-titanium"
                        onClick={() => setCategoriesOpen(false)}
                        className="w-full py-2 px-3 bg-brand-600 hover:bg-brand-500 text-white rounded-xl text-xs font-bold text-center block transition shadow-md"
                      >
                        Configure Device
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Department Quick Links */}
            <Link
              href="/categories/smartphones"
              className="text-slate-600 hover:text-slate-900 transition font-medium"
            >
              Smartphones
            </Link>
            <Link
              href="/categories/laptops-computers"
              className="text-slate-600 hover:text-slate-900 transition font-medium"
            >
              Laptops & Computers
            </Link>
            <Link
              href="/categories/audio-entertainment"
              className="text-slate-600 hover:text-slate-900 transition font-medium"
            >
              Audio & Hi-Fi
            </Link>
            <Link
              href="/categories/gaming-gear"
              className="text-slate-600 hover:text-slate-900 transition font-medium"
            >
              Gaming Gear
            </Link>
            <Link
              href="/categories/cameras-photography"
              className="text-slate-600 hover:text-slate-900 transition font-medium"
            >
              Cameras
            </Link>
            <Link
              href="/categories/smart-home"
              className="text-slate-600 hover:text-slate-900 transition font-medium"
            >
              Smart Home
            </Link>

            <span className="text-slate-200">|</span>

            {/* Tech Journal Highlight */}
            <Link
              href="/blog"
              className="hover:text-brand-600 transition flex items-center gap-1.5 text-brand-600 font-bold"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-500" />
              <span>Tech Journal</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 4. Mobile Drawer Experience */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white/98 backdrop-blur-xl px-5 pt-4 pb-8 space-y-4 shadow-2xl animate-in slide-in-from-top-2 duration-200">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search flagship devices..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-100 rounded-full text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          </form>

          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">
            Shop by Department
          </div>
          <div className="grid grid-cols-2 gap-2">
            {INITIAL_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/categories/${cat.slug}`}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-800 hover:bg-slate-100"
              >
                {getCategoryIcon(cat.slug)}
                <span className="truncate">{cat.name}</span>
              </Link>
            ))}
          </div>

          <div className="border-t border-slate-100 pt-3 space-y-1">
            <Link
              href="/products"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-xs font-bold text-slate-900"
            >
              Browse Complete Catalog &rarr;
            </Link>
            <Link
              href="/blog"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-xs font-bold text-brand-600"
            >
              Tech Journal & In-Depth Reviews
            </Link>
            <Link
              href="/track-order"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-xs font-medium text-slate-700"
            >
              Track Active Shipment
            </Link>
            {isAdmin && (
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 text-xs font-bold text-brand-700 bg-brand-50 rounded-xl"
              >
                Admin Control Portal
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
