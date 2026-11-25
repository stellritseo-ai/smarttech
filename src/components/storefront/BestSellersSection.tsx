'use client';

import React, { useState, useMemo, useRef } from 'react';
import Link from 'next/link';
import { IProduct } from '@/types';
import ProductCard from '@/components/products/ProductCard';
import { ArrowRight, Flame, ShieldCheck, Truck, RotateCcw, Sparkles } from 'lucide-react';

interface BestSellersSectionProps {
  products: IProduct[];
}

type FilterTabId = 'all' | 'smartphones' | 'laptops-computers' | 'audio-entertainment' | 'gaming-gear' | 'cameras-photography';

interface FilterTab {
  id: FilterTabId;
  label: string;
}

const FILTER_TABS: FilterTab[] = [
  { id: 'all', label: 'All Tech' },
  { id: 'smartphones', label: 'Smartphones' },
  { id: 'laptops-computers', label: 'Computing' },
  { id: 'audio-entertainment', label: 'Audio & Hi-Fi' },
  { id: 'gaming-gear', label: 'Gaming' },
  { id: 'cameras-photography', label: 'Cameras' },
];

function getProductCategorySlug(product: IProduct): string {
  if (typeof product.category === 'object' && product.category?.slug) {
    return product.category.slug;
  }
  return (product as any).categorySlug || '';
}

export default function BestSellersSection({ products }: BestSellersSectionProps) {
  const [activeTab, setActiveTab] = useState<FilterTabId>('all');
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Compute counts per tab and keep only populated category tabs (plus All Tech)
  const visibleTabs = useMemo(() => {
    return FILTER_TABS.map((tab) => {
      const count =
        tab.id === 'all'
          ? products.length
          : products.filter((p) => getProductCategorySlug(p) === tab.id).length;
      return { ...tab, count };
    }).filter((tab) => tab.id === 'all' || tab.count > 0);
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (activeTab === 'all') return products;
    return products.filter((p) => getProductCategorySlug(p) === activeTab);
  }, [products, activeTab]);

  const displayedProducts = filteredProducts.slice(0, 8);

  const selectTab = (id: FilterTabId, focusTab = false) => {
    setActiveTab(id);
    const el = tabRefs.current[id];
    if (el) {
      el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      if (focusTab) el.focus();
    }
  };

  // WAI-ARIA tablist keyboard navigation (selection follows focus)
  const handleTabKeyDown = (e: React.KeyboardEvent, currentIndex: number) => {
    const lastIndex = visibleTabs.length - 1;
    let nextIndex: number | null = null;

    if (e.key === 'ArrowRight') {
      nextIndex = currentIndex === lastIndex ? 0 : currentIndex + 1;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = currentIndex === 0 ? lastIndex : currentIndex - 1;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = lastIndex;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      selectTab(visibleTabs[nextIndex].id, true);
    }
  };

  return (
    <section
      aria-labelledby="best-sellers-heading"
      className="relative py-20 sm:py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header + Single-Row Scrollable Filter Tablist */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="space-y-2.5 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/80">
              <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" aria-hidden="true" />
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#081f4d]">
                Customer Favorites
              </span>
            </div>

            <h2
              id="best-sellers-heading"
              className="text-3xl sm:text-4xl font-black text-slate-950 tracking-[-0.025em] leading-[1.1] text-balance"
            >
              Best Sellers &amp; Trending Gear
            </h2>

            <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
              Most-requested flagship hardware this week — verified authentic, backed by our
              2-year official warranty and same-day dispatch.
            </p>
          </div>

          {/* Single-Row Accessible Filter Tablist (scrolls cleanly on small screens, never wraps) */}
          <div
            role="tablist"
            aria-label="Filter best sellers by department"
            className="no-scrollbar flex flex-nowrap items-center gap-1 p-1.5 bg-slate-100/90 border border-slate-200/75 rounded-2xl overflow-x-auto max-w-full self-start lg:self-end snap-x snap-proximity"
          >
            {visibleTabs.map((tab, idx) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`bestseller-tab-${tab.id}`}
                  ref={(el) => {
                    tabRefs.current[tab.id] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => selectTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`bs-tab snap-start flex-none inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
                    isSelected
                      ? 'bg-[#081f4d] text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-950 hover:bg-white/70'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] font-extrabold tabular-nums leading-none ${
                      isSelected
                        ? 'bg-white/15 text-[#98eb34]'
                        : 'bg-slate-200/80 text-slate-500'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Merchandising Context Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 py-3 px-4 mb-7 rounded-2xl bg-slate-50/90 border border-slate-200/70 text-xs">
          <p className="font-semibold text-slate-600 tabular-nums">
            Showing <strong className="text-slate-950">{displayedProducts.length}</strong>{' '}
            {displayedProducts.length === 1 ? 'curated item' : 'curated items'}
            {activeTab !== 'all' && (
              <span className="text-slate-400">
                {' '}
                in {visibleTabs.find((t) => t.id === activeTab)?.label}
              </span>
            )}
          </p>

          <div className="hidden sm:flex items-center gap-5 text-[11px] font-medium text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-[#6ec800]" aria-hidden="true" />
              Free Express Over $99
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#6ec800]" aria-hidden="true" />
              2-Year Official Warranty
            </span>
            <span className="inline-flex items-center gap-1.5">
              <RotateCcw className="w-3.5 h-3.5 text-[#6ec800]" aria-hidden="true" />
              30-Day Hassle-Free Returns
            </span>
          </div>
        </div>

        {/* Active Tabpanel Products Grid */}
        <div
          role="tabpanel"
          aria-labelledby={`bestseller-tab-${activeTab}`}
          key={activeTab}
          className="hero-content-enter"
        >
          {displayedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
              {displayedProducts.map((product, index) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  rank={activeTab === 'all' && index < 3 ? index + 1 : undefined}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50/70 p-12 text-center space-y-3">
              <p className="text-sm font-bold text-slate-800">
                No products available in this department right now.
              </p>
              <button
                type="button"
                onClick={() => selectTab('all')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#081f4d] text-white text-xs font-bold hover:bg-[#0d2a66] transition"
              >
                View All Best Sellers
              </button>
            </div>
          )}
        </div>

        {/* Elevated Bottom Action Bar */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Link
            href="/products"
            className="group inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#081f4d] hover:bg-[#0d2a66] text-white text-xs font-extrabold tracking-wide shadow-[0_14px_30px_-10px_rgba(8,31,77,0.5)] transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d]"
          >
            <span>Explore Complete Catalog</span>
            <ArrowRight
              aria-hidden="true"
              className="w-4 h-4 text-[#8be31a] transition-transform duration-150 group-hover:translate-x-0.5"
            />
          </Link>

          <Link
            href="/products?sort=rating"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200/80 text-[#081f4d] border border-slate-200/80 text-xs font-bold transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d]"
          >
            <Sparkles className="w-3.5 h-3.5 text-brand-600" aria-hidden="true" />
            <span>View Top Rated 4.8+</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
