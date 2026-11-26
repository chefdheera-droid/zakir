import type { Metadata } from 'next';
import { PageHero } from '@/components/common/PageHero';
import { ProductCatalogueClient } from '@/components/products/ProductCatalogueClient';
import { FinalCtaSection } from '@/components/common/FinalCtaSection';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Products Catalogue | Zakir Advertising Gifts LLC Dubai',
  description:
    'Browse business stationery, marketing materials, corporate gifts, calendars, lanyards, packaging, banners, exhibition displays, and vehicle wraps in Dubai.',
  path: '/products',
});

interface ProductsPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const resolved = await searchParams;

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Products' }]}
        eyebrow="Product Discovery"
        title="PRODUCTS CATALOGUE"
        description="Explore our confirmed corporate stationery, promotional gift, and large-format printing lines. Select any product to inspect details or request a quotation."
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProductCatalogueClient initialCategory={resolved.category} />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
