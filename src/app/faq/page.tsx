import type { Metadata } from 'next';
import { PageHero } from '@/components/common/PageHero';
import { FaqAccordionClient } from '@/components/common/FaqAccordionClient';
import { FinalCtaSection } from '@/components/common/FinalCtaSection';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Frequently Asked Questions | Zakir Advertising Gifts LLC Dubai',
  description:
    'Answers to common questions about printing services, corporate gifts, artwork submission, large-format displays, and requesting quotations from Zakir Advertising Gifts LLC.',
  path: '/faq',
});

export default function FaqPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'FAQ' }]}
        eyebrow="Help & Enquiries"
        title="FREQUENTLY ASKED QUESTIONS"
        description="Find answers about our printing services, corporate gifts, artwork requirements, and quotation process. Contact us on WhatsApp whenever you need project-specific confirmation."
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordionClient />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
