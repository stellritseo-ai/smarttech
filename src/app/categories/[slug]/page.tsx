import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ShieldCheck, Truck } from 'lucide-react';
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
    <div className="bg-[#f4f6f9] min-h-screen py-8 sm:py-10 pb-20">
      <div className="w-[95%] mx-auto space-y-8">
        {/* Dark Obsidian Department Hero Header */}
        <div className="relative rounded-[28px] overflow-hidden bg-[#061128] text-white p-6 sm:p-9 lg:p-11 shadow-[0_24px_64px_-26px_rgba(6,17,40,0.46)]">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#081f4d] via-[#7be000] to-[#2563eb]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-1/4 w-80 h-80 rounded-full bg-[#2563eb]/20 blur-[110px]"
          />

          <div className="relative z-10 space-y-3">
            <nav aria-label="Breadcrumb" className="text-xs text-slate-400 flex items-center gap-2 flex-wrap">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/products" className="hover:text-white transition-colors">
                Catalog
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#98eb34] font-semibold">{category.name}</span>
            </nav>

            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-[-0.03em]">
              {category.name}
            </h1>

            {category.description && (
              <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
                {category.description}
              </p>
            )}

            <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-bold text-slate-300">
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#98eb34] tabular-nums">
                {products.length} {products.length === 1 ? 'Product' : 'Products'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-[#7be000]" aria-hidden="true" />
                Free Express Air Over $99
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-400" aria-hidden="true" />
                2-Year OEM Hardware Warranty
              </span>
            </div>
          </div>
        </div>

        {/* Responsive 1 / 2 / 3 / 4-Column Product Grid */}
        {products.length === 0 ? (
          <div className="bg-white rounded-[26px] p-12 text-center border border-slate-200/80 shadow-sm space-y-4">
            <p className="text-slate-900 font-black text-base">
              New hardware drops arriving soon in {category.name}
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#081f4d] text-white text-xs font-extrabold"
            >
              <span>Browse Full Catalog</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#8be31a]" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 lg:gap-6">
            {products.map((p: any) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
