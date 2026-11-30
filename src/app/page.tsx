import React from 'react';
import {
  HeroSection,
  ShopByCategorySection,
  CollectionsSection,
  BestSellersSection,
  PromoBannerSection,
  TopRatedSection,
  SmartHomeSection,
  EditorialSection,
  TrustSection,
  NewsletterSection,
} from '@/components/storefront';
import { getProducts } from '@/services/product.service';

// Force dynamic rendering to serve the freshest products
export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const { products } = await getProducts({ limit: 12 });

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
      itemListElement: products.map((p: any) => ({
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
    <div className="flex flex-col min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Full-Width Flagship Hero Section */}
      <HeroSection />

      {/* 2. Quick-Scroll Shop By Categories Strip */}
      <ShopByCategorySection />

      {/* 3. Shop by Technology Collections / Departments */}
      <CollectionsSection />

      {/* 3. Best Sellers & Customer Favorites */}
      <BestSellersSection products={products} />

      {/* 4. Creator Workstation Promotional Banner */}
      <PromoBannerSection />

      {/* 5. Top Rated 4.8+ Verified Hardware */}
      <TopRatedSection products={products} />

      {/* 6. Smart Home & Spatial Audio Spotlight */}
      <SmartHomeSection />

      {/* 7. Technology Editorial & Tech Journal */}
      <EditorialSection />

      {/* 8. 4-Pillar Customer Trust & Warranties */}
      <TrustSection />

      {/* 9. VIP Tech Insider Circle Newsletter */}
      <NewsletterSection />
    </div>
  );
}
