import React from 'react';
import { getProducts } from '@/services/product.service';
import { getCategories, getBrands } from '@/services/category.service';
import ProductsCatalogClient from './ProductsCatalogClient';

interface ProductsPageProps {
  searchParams: {
    category?: string;
    brand?: string;
    search?: string;
    sort?: string;
    minPrice?: string;
    maxPrice?: string;
    featured?: string;
    page?: string;
  };
}

export const dynamic = 'force-dynamic';

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const currentCategory = searchParams.category;
  const currentBrand = searchParams.brand;
  const currentSearch = searchParams.search;
  const currentSort = searchParams.sort || 'newest';
  const currentMinPrice = searchParams.minPrice ? Number(searchParams.minPrice) : undefined;
  const currentMaxPrice = searchParams.maxPrice ? Number(searchParams.maxPrice) : undefined;
  const currentFeatured = searchParams.featured === 'true' ? true : undefined;
  const currentPage = Number(searchParams.page) || 1;

  const [{ products, pagination }, categories, brands, fallbackRes] = await Promise.all([
    getProducts({
      category: currentCategory,
      brand: currentBrand,
      search: currentSearch,
      sort: currentSort,
      minPrice: Number.isFinite(currentMinPrice) ? currentMinPrice : undefined,
      maxPrice: Number.isFinite(currentMaxPrice) ? currentMaxPrice : undefined,
      featured: currentFeatured,
      page: currentPage,
      limit: 12,
    }),
    getCategories(),
    getBrands(),
    getProducts({ limit: 4 }),
  ]);

  return (
    <ProductsCatalogClient
      products={products}
      fallbackProducts={fallbackRes.products}
      categories={categories}
      brands={brands}
      pagination={pagination}
      filters={{
        category: currentCategory,
        brand: currentBrand,
        search: currentSearch,
        sort: currentSort,
        minPrice: Number.isFinite(currentMinPrice) ? currentMinPrice : undefined,
        maxPrice: Number.isFinite(currentMaxPrice) ? currentMaxPrice : undefined,
        featured: currentFeatured,
      }}
    />
  );
}
