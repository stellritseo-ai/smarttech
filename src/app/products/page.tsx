import React from 'react';
import Link from 'next/link';
import { getProducts } from '@/services/product.service';
import { getCategories, getBrands } from '@/services/category.service';
import ProductCard from '@/components/products/ProductCard';
import { SlidersHorizontal, ArrowUpDown } from 'lucide-react';

interface ProductsPageProps {
  searchParams: {
    category?: string;
    brand?: string;
    search?: string;
    sort?: string;
    minPrice?: string;
    maxPrice?: string;
    page?: string;
  };
}

export const dynamic = 'force-dynamic';

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const currentCategory = searchParams.category;
  const currentBrand = searchParams.brand;
  const currentSearch = searchParams.search;
  const currentSort = searchParams.sort || 'newest';
  const currentPage = Number(searchParams.page) || 1;

  const [{ products, pagination }, categories, brands] = await Promise.all([
    getProducts({
      category: currentCategory,
      brand: currentBrand,
      search: currentSearch,
      sort: currentSort,
      page: currentPage,
      limit: 12,
    }),
    getCategories(),
    getBrands(),
  ]);

  return (
    <div className="bg-slate-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Breadcrumb & Title */}
        <div className="mb-8">
          <nav className="text-xs text-slate-500 mb-2 flex items-center gap-1.5">
            <Link href="/" className="hover:text-slate-900">Home</Link>
            <span>/</span>
            <span className="text-slate-900 font-semibold">Catalog</span>
            {currentCategory && (
              <>
                <span>/</span>
                <span className="text-brand-600 font-semibold capitalize">{currentCategory}</span>
              </>
            )}
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">
                {currentSearch
                  ? `Search Results for "${currentSearch}"`
                  : currentCategory
                  ? categories.find((c: any) => c.slug === currentCategory)?.name || 'Department'
                  : 'All Premium Technology'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Showing {products.length} of {pagination.total} precision electronic products
              </p>
            </div>

            {/* Sort Dropdown */}
            <form method="GET" className="flex items-center gap-2">
              {currentCategory && <input type="hidden" name="category" value={currentCategory} />}
              {currentBrand && <input type="hidden" name="brand" value={currentBrand} />}
              {currentSearch && <input type="hidden" name="search" value={currentSearch} />}
              <span className="text-xs text-slate-500 font-medium">Sort by:</span>
              <select
                name="sort"
                defaultValue={currentSort}
                className="bg-white border border-slate-200 text-xs font-semibold rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:border-brand-500"
              >
                <option value="newest">Featured & Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Customer Rating</option>
                <option value="popular">Most Popular</option>
              </select>
            </form>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Sidebar Filters */}
          <div className="space-y-6">
            {/* Category Filter */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-subtle">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center justify-between">
                <span>Categories</span>
                <span className="text-[11px] text-slate-400 font-normal">
                  <Link href="/products" className="hover:text-brand-600">Reset</Link>
                </span>
              </h3>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/products"
                    className={`block py-1.5 px-2.5 rounded-lg transition font-medium ${
                      !currentCategory ? 'bg-brand-50 text-brand-700 font-bold' : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    All Categories
                  </Link>
                </li>
                {categories.map((c: any) => (
                  <li key={c.slug}>
                    <Link
                      href={`/products?category=${c.slug}`}
                      className={`block py-1.5 px-2.5 rounded-lg transition font-medium ${
                        currentCategory === c.slug
                          ? 'bg-brand-50 text-brand-700 font-bold'
                          : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Brand Filter */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-subtle">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
                Flagship Brands
              </h3>
              <ul className="space-y-2 text-xs">
                {brands.map((b: any) => (
                  <li key={b.slug}>
                    <Link
                      href={`/products?brand=${b.slug}${currentCategory ? `&category=${currentCategory}` : ''}`}
                      className={`block py-1.5 px-2.5 rounded-lg transition font-medium ${
                        currentBrand === b.slug
                          ? 'bg-brand-50 text-brand-700 font-bold'
                          : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {b.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Price Filter Box */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-subtle text-xs">
              <h3 className="font-bold text-slate-900 uppercase tracking-wider mb-4">
                Price Range
              </h3>
              <div className="space-y-2">
                <Link
                  href={`/products?maxPrice=300${currentCategory ? `&category=${currentCategory}` : ''}`}
                  className="block py-1 text-slate-600 hover:text-brand-600"
                >
                  Under $300
                </Link>
                <Link
                  href={`/products?minPrice=300&maxPrice=800${currentCategory ? `&category=${currentCategory}` : ''}`}
                  className="block py-1 text-slate-600 hover:text-brand-600"
                >
                  $300 to $800
                </Link>
                <Link
                  href={`/products?minPrice=800&maxPrice=1500${currentCategory ? `&category=${currentCategory}` : ''}`}
                  className="block py-1 text-slate-600 hover:text-brand-600"
                >
                  $800 to $1,500
                </Link>
                <Link
                  href={`/products?minPrice=1500${currentCategory ? `&category=${currentCategory}` : ''}`}
                  className="block py-1 text-slate-600 hover:text-brand-600"
                >
                  $1,500 and Above
                </Link>
              </div>
            </div>
          </div>

          {/* Product Grid Area */}
          <div className="lg:col-span-3">
            {products.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
                <h3 className="text-base font-bold text-slate-900">No matching products found</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                  Try adjusting your filters, selecting a different department, or clearing your search term.
                </p>
                <Link
                  href="/products"
                  className="inline-block mt-4 px-6 py-2 bg-slate-900 text-white rounded-full text-xs font-semibold"
                >
                  Reset All Filters
                </Link>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {products.map((p: any) => (
                    <ProductCard key={p._id} product={p} />
                  ))}
                </div>

                {/* Pagination */}
                {pagination.totalPages > 1 && (
                  <div className="mt-12 flex justify-center gap-2">
                    {Array.from({ length: pagination.totalPages }).map((_, idx) => {
                      const pageNum = idx + 1;
                      return (
                        <Link
                          key={pageNum}
                          href={`/products?page=${pageNum}${currentCategory ? `&category=${currentCategory}` : ''}${
                            currentBrand ? `&brand=${currentBrand}` : ''
                          }${currentSort ? `&sort=${currentSort}` : ''}`}
                          className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold transition border ${
                            currentPage === pageNum
                              ? 'bg-slate-900 text-white border-slate-900'
                              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {pageNum}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

