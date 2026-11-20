import React from 'react';
import HeroBanner from '@/components/storefront/HeroBanner';
import CategoryShowcase from '@/components/storefront/CategoryShowcase';
import FeaturedProductGrid from '@/components/storefront/FeaturedProductGrid';
import PromotionalMidBanner from '@/components/storefront/PromotionalMidBanner';
import BlogTeaser from '@/components/storefront/BlogTeaser';
import { getProducts } from '@/services/product.service';

// Force dynamic rendering to serve the freshest products
export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const { products } = await getProducts({ limit: 8 });

  // Organization structured data for SEO & AI Crawlers
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'OnlineStore',
    name: 'Smart Tech Shopping',
    url: 'https://smarttechshopping.com',
    description: 'Premium international electronics and tech retailer.',
    priceRange: '$$$',
    paymentAccepted: ['Credit Card', 'Stripe', 'PayPal'],
    currenciesAccepted: 'USD',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Flagship Technology Catalog',
      itemListElement: products.map((p: any, index: number) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Product',
          name: p.name,
          sku: p.sku,
          image: p.images?.[0]?.url,
          offers: {
            '@type': 'Offer',
            price: p.salePrice || p.regularPrice,
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
          },
        },
      })),
    },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroBanner />
      <CategoryShowcase />
      <FeaturedProductGrid products={products} />
      <PromotionalMidBanner />
      <BlogTeaser />
    </div>
  );
}
