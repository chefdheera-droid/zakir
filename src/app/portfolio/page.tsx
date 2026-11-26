import type { Metadata } from 'next';
import { PageHero } from '@/components/common/PageHero';
import { PortfolioGalleryClient } from '@/components/portfolio/PortfolioGalleryClient';
import { FinalCtaSection } from '@/components/common/FinalCtaSection';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Our Work & Portfolio | Zakir Advertising Gifts LLC Dubai',
  description:
    'Explore project categories from Zakir Advertising Gifts LLC across corporate stationery, promotional gifts, packaging, large-format printing, exhibition displays, and vehicle branding.',
  path: '/portfolio',
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Our Work' }]}
        eyebrow="Portfolio"
        title="OUR WORK. YOUR BRAND."
        description="Browse our project categories across stationery, corporate gifting, packaging, large-format displays, and vehicle branding."
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PortfolioGalleryClient />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
