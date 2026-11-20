import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProducts } from '@/services/product.service';
import { getCategories } from '@/services/category.service';
import ProductCard from '@/components/products/ProductCard';

export const dynamic = 'force-dynamic';

export default async function CategoryDetailPage({ params }: { params: { slug: string } }) {
  const categories = await getCategories();
  const category = categories.find((c: any) => c.slug === params.slug);

  if (!category) {
    notFound();
  }

  const { products } = await getProducts({ category: params.slug, limit: 24 });

  return (
    <div className="bg-slate-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Header */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-subtle mb-10">
          <nav className="text-xs text-slate-500 mb-3 flex items-center gap-1.5">
            <Link href="/" className="hover:text-slate-900">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-slate-900">Catalog</Link>
            <span>/</span>
            <span className="text-brand-600 font-semibold">{category.name}</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {category.name}
          </h1>
          {category.description && (
            <p className="text-slate-600 text-sm max-w-2xl mt-2 leading-relaxed">
              {category.description}
            </p>
          )}

          <div className="mt-4 flex items-center gap-4 text-xs font-semibold text-slate-500">
            <span>{products.length} Products Available</span>
            <span>&bull;</span>
            <span>Free Express Shipping Eligible</span>
            <span>&bull;</span>
            <span>2-Year Hardware Warranty</span>
          </div>
        </div>

        {/* Products Grid */}
        {products.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
            <p className="text-slate-600 text-sm">No products in this department yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((p: any) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

