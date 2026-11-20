import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getProductBySlug, getRelatedProducts } from '@/services/product.service';
import ProductDetailClient from './ProductDetailClient';

interface ProductPageProps {
  params: { slug: string };
}

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = await getProductBySlug(params.slug);
  if (!product) {
    return { title: 'Product Not Found' };
  }

  const brandName = typeof product.brand === 'object' ? product.brand.name : product.brand;
  const price = product.salePrice || product.regularPrice;

  return {
    title: `${product.name} | Smart Tech Shopping`,
    description: product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: product.images?.[0]?.url ? [product.images[0].url] : [],
      type: 'website',
    },
    other: {
      'product:price:amount': price.toString(),
      'product:price:currency': 'USD',
      'product:brand': brandName,
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const product = await getProductBySlug(params.slug);
  if (!product) {
    notFound();
  }

  const categorySlug = typeof product.category === 'object' ? product.category.slug : 'smartphones';
  const relatedProducts = await getRelatedProducts(categorySlug, product.slug, 4);

  // Schema.org Product structured data for SEO and AI discovery (Google / ChatGPT / Gemini)
  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.images?.map((img: any) => img.url),
    description: product.shortDescription,
    sku: product.sku,
    mpn: product.sku,
    brand: {
      '@type': 'Brand',
      name: typeof product.brand === 'object' ? product.brand.name : product.brand,
    },
    offers: {
      '@type': 'Offer',
      url: `https://smarttechshopping.com/products/${product.slug}`,
      priceCurrency: 'USD',
      price: product.salePrice || product.regularPrice,
      priceValidUntil: '2027-12-31',
      itemCondition: 'https://schema.org/NewCondition',
      availability:
        product.stockQuantity > 0
          ? 'https://schema.org/InStock'
          : 'https://schema.org/BackOrder',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: product.reviewCount || 1,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <ProductDetailClient product={product} relatedProducts={relatedProducts} />
    </>
  );
}

