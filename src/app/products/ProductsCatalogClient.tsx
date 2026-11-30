'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Truck,
  X,
} from 'lucide-react';
import { IProduct } from '@/types';
import ProductCard from '@/components/products/ProductCard';

interface ProductsCatalogClientProps {
  products: IProduct[];
  fallbackProducts: IProduct[];
  categories: any[];
  brands: any[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
  filters: {
    category?: string;
    brand?: string;
    search?: string;
    sort: string;
    minPrice?: number;
    maxPrice?: number;
    featured?: boolean;
  };
}

const QUICK_SEARCH_CHIPS = ['Drones', 'Laptops', 'Smartphones', 'Audio', 'Gaming', 'Cameras'];

const PRICE_RANGES = [
  { id: 'under-150', label: 'Under $150', min: undefined, max: 150 },
  { id: '150-500', label: '$150 – $500', min: 150, max: 500 },
  { id: '500-1200', label: '$500 – $1,200', min: 500, max: 1200 },
  { id: '1200-plus', label: '$1,200 & Above', min: 1200, max: undefined },
];

export default function ProductsCatalogClient({
  products,
  fallbackProducts,
  categories,
  brands,
  pagination,
  filters,
}: ProductsCatalogClientProps) {
  const router = useRouter();
  const [searchInput, setSearchInput] = useState(filters.search || '');
  const [gridDensity, setGridDensity] = useState<'3' | '4'>('3');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const buildUrl = (overrides: Record<string, string | number | undefined | null>) => {
    const params = new URLSearchParams();
    const merged: Record<string, string | number | undefined | null> = {
      category: filters.category,
      brand: filters.brand,
      search: filters.search,
      sort: filters.sort && filters.sort !== 'newest' ? filters.sort : undefined,
      minPrice: filters.minPrice,
      maxPrice: filters.maxPrice,
      featured: filters.featured ? 'true' : undefined,
      ...overrides,
    };

    Object.entries(merged).forEach(([key, val]) => {
      if (val !== undefined && val !== null && val !== '') {
        params.set(key, String(val));
      }
    });

    const qs = params.toString();
    return qs ? `/products?${qs}` : '/products';
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchInput.trim();
    router.push(buildUrl({ search: trimmed || null, page: null }));
  };

  const handleSortChange = (nextSort: string) => {
    router.push(buildUrl({ sort: nextSort === 'newest' ? null : nextSort, page: null }));
  };

  const activeCategoryName = categories.find((c) => c.slug === filters.category)?.name;
  const activeBrandName = brands.find((b) => b.slug === filters.brand)?.name;

  const activePriceLabel = PRICE_RANGES.find(
    (r) => r.min === filters.minPrice && r.max === filters.maxPrice
  )?.label
    ? PRICE_RANGES.find((r) => r.min === filters.minPrice && r.max === filters.maxPrice)?.label
    : filters.minPrice !== undefined || filters.maxPrice !== undefined
    ? `${filters.minPrice ? `$${filters.minPrice}` : '$0'} – ${
        filters.maxPrice ? `$${filters.maxPrice}` : 'Max'
      }`
    : undefined;

  const hasActiveFilters = Boolean(
    filters.category ||
      filters.brand ||
      filters.search ||
      filters.minPrice !== undefined ||
      filters.maxPrice !== undefined ||
      filters.featured
  );

  const pageHeading = filters.search
    ? `Results for “${filters.search}”`
    : filters.featured
    ? 'Featured Flagship Products'
    : activeCategoryName || 'All Flagship Technology';

  const renderFilterSections = (onSelect?: () => void) => (
    <div className="space-y-5">
      {/* Departments */}
      <div className="bg-white rounded-[24px] p-5 border border-slate-200/80 shadow-[0_8px_28px_-18px_rgba(8,31,77,0.12)]">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
          <h3 className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#081f4d]">
            Departments
          </h3>
          {filters.category && (
            <Link
              href={buildUrl({ category: null, page: null })}
              onClick={onSelect}
              className="text-[11px] font-bold text-slate-400 hover:text-[#081f4d] transition-colors"
            >
              Clear
            </Link>
          )}
        </div>

        <ul className="space-y-1 text-xs">
          <li>
            <Link
              href={buildUrl({ category: null, page: null })}
              onClick={onSelect}
              className={`flex items-center justify-between py-2 px-3 rounded-xl transition-all ${
                !filters.category
                  ? 'bg-[#081f4d] text-white font-extrabold shadow-sm'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-[#081f4d] font-semibold'
              }`}
            >
              <span>All Departments</span>
              {!filters.category && (
                <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#8be31a]" />
              )}
            </Link>
          </li>
          {categories.map((c) => {
            const isActive = filters.category === c.slug;
            return (
              <li key={c.slug}>
                <Link
                  href={buildUrl({ category: c.slug, page: null })}
                  onClick={onSelect}
                  className={`flex items-center justify-between py-2 px-3 rounded-xl transition-all ${
                    isActive
                      ? 'bg-[#081f4d] text-white font-extrabold shadow-sm'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-[#081f4d] font-semibold'
                  }`}
                >
                  <span className="truncate">{c.name}</span>
                  {isActive && (
                    <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#8be31a]" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Price Range */}
      <div className="bg-white rounded-[24px] p-5 border border-slate-200/80 shadow-[0_8px_28px_-18px_rgba(8,31,77,0.12)]">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
          <h3 className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#081f4d]">
            Price Range
          </h3>
          {(filters.minPrice !== undefined || filters.maxPrice !== undefined) && (
            <Link
              href={buildUrl({ minPrice: null, maxPrice: null, page: null })}
              onClick={onSelect}
              className="text-[11px] font-bold text-slate-400 hover:text-[#081f4d] transition-colors"
            >
              Clear
            </Link>
          )}
        </div>

        <div className="space-y-1 text-xs">
          {PRICE_RANGES.map((range) => {
            const isSelected =
              filters.minPrice === range.min && filters.maxPrice === range.max;
            return (
              <Link
                key={range.id}
                href={buildUrl({
                  minPrice: isSelected ? null : range.min ?? null,
                  maxPrice: isSelected ? null : range.max ?? null,
                  page: null,
                })}
                onClick={onSelect}
                className={`flex items-center justify-between py-2 px-3 rounded-xl transition-all tabular-nums ${
                  isSelected
                    ? 'bg-[#081f4d]/10 text-[#081f4d] font-extrabold border border-[#081f4d]/20'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-[#081f4d] font-semibold'
                }`}
              >
                <span>{range.label}</span>
                {isSelected && <Check className="w-3.5 h-3.5 text-[#081f4d]" aria-hidden="true" />}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Flagship Brands */}
      <div className="bg-white rounded-[24px] p-5 border border-slate-200/80 shadow-[0_8px_28px_-18px_rgba(8,31,77,0.12)]">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
          <h3 className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#081f4d]">
            Flagship Brands
          </h3>
          {filters.brand && (
            <Link
              href={buildUrl({ brand: null, page: null })}
              onClick={onSelect}
              className="text-[11px] font-bold text-slate-400 hover:text-[#081f4d] transition-colors"
            >
              Clear
            </Link>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {brands.map((b) => {
            const isActive = filters.brand === b.slug;
            return (
              <Link
                key={b.slug}
                href={buildUrl({ brand: isActive ? null : b.slug, page: null })}
                onClick={onSelect}
                className={`px-3 py-1.5 rounded-full text-[11.5px] font-bold transition-all ${
                  isActive
                    ? 'bg-[#081f4d] text-white shadow-sm'
                    : 'bg-[#f4f6f9] hover:bg-slate-200/80 text-slate-700'
                }`}
              >
                {b.name}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Storefront Assurance Micro-Card */}
      <div className="rounded-[24px] bg-[#061128] text-white p-5 space-y-3 border border-white/10">
        <div className="flex items-center gap-2 text-[#98eb34] text-[10.5px] font-extrabold uppercase tracking-[0.14em]">
          <ShieldCheck className="w-4 h-4" aria-hidden="true" />
          <span>Smart Tech Guarantee</span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          Every order ships factory-sealed with free tracked air delivery over $99 and 2-year OEM
          coverage.
        </p>
        <div className="flex items-center gap-2 text-[11px] font-bold text-slate-200 pt-1">
          <Truck className="w-3.5 h-3.5 text-[#8be31a]" aria-hidden="true" />
          <span>Same-day dispatch before 2 PM EST</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-[#f4f6f9] min-h-screen py-8 sm:py-10 pb-20">
      <div className="w-[95%] mx-auto space-y-7">
        {/* Flagship Dark-Obsidian Catalog & Search Hero */}
        <div className="relative rounded-[28px] overflow-hidden bg-[#061128] text-white p-6 sm:p-8 lg:p-10 shadow-[0_24px_64px_-26px_rgba(6,17,40,0.48)]">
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

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-end">
            {/* Left Title & Breadcrumb */}
            <div className="lg:col-span-7 space-y-3">
              <nav
                aria-label="Breadcrumb"
                className="text-xs text-slate-400 flex items-center gap-2 flex-wrap"
              >
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <span aria-hidden="true">/</span>
                <Link href="/products" className="hover:text-white transition-colors">
                  Catalog
                </Link>
                {activeCategoryName && (
                  <>
                    <span aria-hidden="true">/</span>
                    <span className="text-[#98eb34] font-semibold">{activeCategoryName}</span>
                  </>
                )}
                {filters.search && (
                  <>
                    <span aria-hidden="true">/</span>
                    <span className="text-[#98eb34] font-semibold">Search: {filters.search}</span>
                  </>
                )}
              </nav>

              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-3xl sm:text-4xl font-black tracking-[-0.03em] text-white leading-tight">
                  {pageHeading}
                </h1>
                <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-extrabold text-[#98eb34] tabular-nums">
                  {pagination.total} {pagination.total === 1 ? 'Product' : 'Products'}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                Curated flagship hardware, smart-home ecosystems, aerial drones, and pro audio
                engineered for performance and backed by our 2-year warranty.
              </p>
            </div>

            {/* Right Integrated Catalog Search & Quick Topic Chips */}
            <div className="lg:col-span-5 space-y-3">
              <form onSubmit={handleSearchSubmit} role="search" className="flex items-center gap-2">
                <label htmlFor="catalog-inline-search" className="sr-only">
                  Search catalog products
                </label>
                <div className="relative flex-1">
                  <Search
                    className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="catalog-inline-search"
                    type="search"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Search drones, laptops, audio, gaming..."
                    className="w-full h-11 pl-11 pr-9 rounded-full bg-white/10 hover:bg-white/15 focus:bg-white text-white focus:text-slate-950 placeholder-slate-400 border border-white/15 focus:border-[#8be31a] text-xs font-semibold focus:outline-none transition-all [&::-webkit-search-cancel-button]:hidden"
                  />
                  {searchInput && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchInput('');
                        if (filters.search) router.push(buildUrl({ search: null, page: null }));
                      }}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
                <button
                  type="submit"
                  className="h-11 px-5 rounded-full bg-[#7be000] hover:bg-[#8be31a] text-[#040b18] text-xs font-black transition-all active:scale-95 shrink-0"
                >
                  Search
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400 mr-1">
                  Popular:
                </span>
                {QUICK_SEARCH_CHIPS.map((term) => {
                  const isCurrent = filters.search?.toLowerCase() === term.toLowerCase();
                  return (
                    <button
                      key={term}
                      type="button"
                      onClick={() => {
                        setSearchInput(term);
                        router.push(buildUrl({ search: term, category: null, page: null }));
                      }}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all ${
                        isCurrent
                          ? 'bg-[#7be000] text-[#040b18]'
                          : 'bg-white/10 hover:bg-white/15 text-slate-200 border border-white/10'
                      }`}
                    >
                      {term}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Active Filter Pills + Working Sort + Density Bar */}
        <div className="bg-white rounded-2xl px-4 sm:px-5 py-3.5 border border-slate-200/80 shadow-sm flex flex-wrap items-center justify-between gap-3">
          {/* Left: Mobile Filter Trigger + Active Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#081f4d] text-white text-xs font-extrabold"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#8be31a]" aria-hidden="true" />
              <span>Filters</span>
            </button>

            <span className="text-xs font-semibold text-slate-500 tabular-nums">
              Showing <strong className="text-slate-950">{products.length}</strong> of{' '}
              <strong className="text-slate-950">{pagination.total}</strong>
            </span>

            {filters.search && (
              <Link
                href={buildUrl({ search: null, page: null })}
                onClick={() => setSearchInput('')}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#081f4d]/10 border border-[#081f4d]/20 text-[#081f4d] text-[11px] font-extrabold hover:bg-[#081f4d] hover:text-white transition-colors"
              >
                <span>Search: &ldquo;{filters.search}&rdquo;</span>
                <X className="w-3 h-3" aria-hidden="true" />
              </Link>
            )}

            {activeCategoryName && (
              <Link
                href={buildUrl({ category: null, page: null })}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#081f4d]/10 border border-[#081f4d]/20 text-[#081f4d] text-[11px] font-extrabold hover:bg-[#081f4d] hover:text-white transition-colors"
              >
                <span>{activeCategoryName}</span>
                <X className="w-3 h-3" aria-hidden="true" />
              </Link>
            )}

            {activeBrandName && (
              <Link
                href={buildUrl({ brand: null, page: null })}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#081f4d]/10 border border-[#081f4d]/20 text-[#081f4d] text-[11px] font-extrabold hover:bg-[#081f4d] hover:text-white transition-colors"
              >
                <span>Brand: {activeBrandName}</span>
                <X className="w-3 h-3" aria-hidden="true" />
              </Link>
            )}

            {activePriceLabel && (
              <Link
                href={buildUrl({ minPrice: null, maxPrice: null, page: null })}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#081f4d]/10 border border-[#081f4d]/20 text-[#081f4d] text-[11px] font-extrabold hover:bg-[#081f4d] hover:text-white transition-colors"
              >
                <span>{activePriceLabel}</span>
                <X className="w-3 h-3" aria-hidden="true" />
              </Link>
            )}

            {hasActiveFilters && (
              <Link
                href="/products"
                onClick={() => setSearchInput('')}
                className="inline-flex items-center gap-1 text-[11px] font-extrabold text-rose-600 hover:text-rose-700 px-2 py-1"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>Reset All</span>
              </Link>
            )}
          </div>

          {/* Right: Live Instant Sort + Grid Density Toggle */}
          <div className="flex items-center gap-3 ml-auto">
            <div className="flex items-center gap-2">
              <label htmlFor="catalog-sort-select" className="text-xs font-semibold text-slate-500">
                Sort:
              </label>
              <select
                id="catalog-sort-select"
                value={filters.sort}
                onChange={(e) => handleSortChange(e.target.value)}
                className="h-9 px-3.5 rounded-full bg-[#f4f6f9] hover:bg-slate-200/70 border border-slate-200/90 text-xs font-bold text-slate-900 focus:outline-none focus:border-[#081f4d] cursor-pointer transition-colors"
              >
                <option value="newest">Featured &amp; Newest</option>
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            <div
              role="group"
              aria-label="Grid column density"
              className="hidden xl:flex items-center gap-1 p-1 rounded-full bg-[#f4f6f9] border border-slate-200/80"
            >
              <button
                type="button"
                onClick={() => setGridDensity('3')}
                aria-pressed={gridDensity === '3'}
                className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold transition-all ${
                  gridDensity === '3'
                    ? 'bg-[#081f4d] text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                3-Col
              </button>
              <button
                type="button"
                onClick={() => setGridDensity('4')}
                aria-pressed={gridDensity === '4'}
                className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold inline-flex items-center gap-1 transition-all ${
                  gridDensity === '4'
                    ? 'bg-[#081f4d] text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <LayoutGrid className="w-3 h-3" aria-hidden="true" />
                <span>4-Col</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main 12-Column Sidebar + Product Grid Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-start">
          {/* Desktop Sticky Filter Sidebar (3 cols) */}
          <aside className="hidden lg:block lg:col-span-3 lg:sticky lg:top-28">
            {renderFilterSections()}
          </aside>

          {/* Product Grid Area (9 cols) */}
          <div className="lg:col-span-9 space-y-10">
            {products.length === 0 ? (
              <div className="space-y-8">
                {/* Graceful Luxury Empty State */}
                <div className="bg-white rounded-[28px] p-10 sm:p-14 text-center border border-slate-200/80 shadow-[0_14px_40px_-24px_rgba(8,31,77,0.14)] space-y-5">
                  <div className="w-16 h-16 rounded-2xl bg-[#081f4d]/5 border border-[#081f4d]/10 text-[#081f4d] flex items-center justify-center mx-auto">
                    <Search className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5">
                    <h2 className="text-xl font-black text-slate-950 tracking-tight">
                      No exact matches for &ldquo;{filters.search || 'your filters'}&rdquo;
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
                      Try clearing an active filter, exploring a popular category below, or browsing
                      our recommended flagship hardware.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                    {QUICK_SEARCH_CHIPS.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => {
                          setSearchInput(term);
                          router.push(`/products?search=${encodeURIComponent(term)}`);
                        }}
                        className="px-3.5 py-1.5 rounded-full bg-[#f4f6f9] hover:bg-[#081f4d] text-slate-700 hover:text-white text-xs font-bold transition-colors"
                      >
                        {term}
                      </button>
                    ))}
                  </div>

                  <div className="pt-2">
                    <Link
                      href="/products"
                      onClick={() => setSearchInput('')}
                      className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#081f4d] hover:bg-[#061128] text-white text-xs font-extrabold shadow-md transition-all"
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-[#8be31a]" aria-hidden="true" />
                      <span>Reset All Filters &amp; View Full Catalog</span>
                    </Link>
                  </div>
                </div>

                {/* Curated Recovery Shelf so visitors never hit a dead end */}
                {fallbackProducts.length > 0 && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-black text-slate-950 tracking-tight flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-[#6ec800]" aria-hidden="true" />
                        Recommended Flagship Hardware
                      </h3>
                      <Link
                        href="/products"
                        className="text-xs font-extrabold text-[#081f4d] hover:text-brand-600 inline-flex items-center gap-1"
                      >
                        <span>View All</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                      {fallbackProducts.slice(0, 3).map((p) => (
                        <ProductCard key={p._id} product={p} />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                <div
                  key={`${filters.search}-${filters.category}-${filters.brand}-${filters.sort}-${pagination.page}-${gridDensity}`}
                  className={`hero-content-enter grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6 ${
                    gridDensity === '4' ? 'xl:grid-cols-4' : 'xl:grid-cols-3'
                  }`}
                >
                  {products.map((p) => (
                    <ProductCard key={p._id} product={p} />
                  ))}
                </div>

                {/* Refined Pagination Bar */}
                {pagination.totalPages > 1 && (
                  <nav
                    aria-label="Catalog pagination"
                    className="pt-4 flex items-center justify-center gap-2"
                  >
                    {pagination.page > 1 && (
                      <Link
                        href={buildUrl({ page: pagination.page - 1 })}
                        aria-label="Previous page"
                        className="w-10 h-10 rounded-full bg-white hover:bg-[#081f4d] text-slate-700 hover:text-white border border-slate-200 flex items-center justify-center transition-all"
                      >
                        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    )}

                    {Array.from({ length: pagination.totalPages }).map((_, idx) => {
                      const pageNum = idx + 1;
                      const isCurrent = pagination.page === pageNum;
                      return (
                        <Link
                          key={pageNum}
                          href={buildUrl({ page: pageNum })}
                          aria-current={isCurrent ? 'page' : undefined}
                          className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-extrabold tabular-nums transition-all border ${
                            isCurrent
                              ? 'bg-[#081f4d] text-white border-[#081f4d] shadow-md'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-[#081f4d]/30 hover:text-[#081f4d]'
                          }`}
                        >
                          {pageNum}
                        </Link>
                      );
                    })}

                    {pagination.page < pagination.totalPages && (
                      <Link
                        href={buildUrl({ page: pagination.page + 1 })}
                        aria-label="Next page"
                        className="w-10 h-10 rounded-full bg-white hover:bg-[#081f4d] text-slate-700 hover:text-white border border-slate-200 flex items-center justify-center transition-all"
                      >
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    )}
                  </nav>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Slide-Over Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Catalog filters"
          className="fixed inset-0 z-50 lg:hidden flex"
        >
          <div
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 bg-[#040b18]/65 backdrop-blur-sm"
          />
          <div className="relative z-10 w-[86%] max-w-sm bg-[#f4f6f9] h-full overflow-y-auto p-5 shadow-2xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <span className="text-sm font-black text-slate-950">Filter Catalog</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="w-9 h-9 rounded-full bg-white border border-slate-200 text-slate-600 flex items-center justify-center"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            {renderFilterSections(() => setMobileFiltersOpen(false))}
          </div>
        </div>
      )}
    </div>
  );
}
