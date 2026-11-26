import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { PageHero } from '@/components/common/PageHero';
import { FinalCtaSection } from '@/components/common/FinalCtaSection';
import { SERVICES } from '@/data/services';
import { COMPANY } from '@/data/company';
import { buildPageMetadata } from '@/lib/seo';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export const metadata: Metadata = buildPageMetadata({
  title: 'Services | Office Stationery, Corporate Gifts & Large Format Printing Dubai',
  description:
    'Explore corporate printing services in Dubai by Zakir Advertising Gifts LLC: office stationery and marketing materials, corporate gifts, and large-format printing.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Services' }]}
        eyebrow="Our Core Divisions"
        title="ADVERTISING, PRINTING & CORPORATE GIFT SOLUTIONS."
        description="Explore our three primary service divisions designed to help UAE organisations present their brand consistently across stationery, gifting, and large-format display."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
          {SERVICES.map((service, index) => {
            const reversed = index % 2 === 1;
            const whatsappHref = buildWhatsAppUrl(
              `Hello ${COMPANY.name}, I would like to enquire about ${service.title}.`
            );

            return (
              <article
                key={service.slug}
                className="grid items-center gap-8 rounded-xl border border-[#17283D]/10 bg-[#F4F5F6] p-6 sm:p-8 lg:grid-cols-12 lg:gap-12"
              >
                <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                  <div className="overflow-hidden rounded-lg border border-[#17283D]/10 bg-white">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-6 ${reversed ? 'lg:order-1' : ''}`}>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A45F]">
                    Service Division 0{index + 1}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold text-[#17283D] sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#343A40]">
                    {service.pageDescription}
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-2.5 border-y border-[#17283D]/10 py-4">
                    {service.productsList.map((item) => (
                      <div key={item} className="flex items-center gap-2 text-sm font-medium text-[#17283D]">
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[#C6A45F]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 rounded-md bg-[#17283D] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#C6A45F] hover:text-[#17283D]"
                    >
                      <span>View {service.shortTitle}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    <Link
                      href={`/contact?service=${encodeURIComponent(service.enquiryValue)}#quote-form`}
                      className="inline-flex items-center gap-2 rounded-md border border-[#17283D]/25 bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#17283D] transition hover:border-[#17283D]"
                    >
                      <span>Request a Quote</span>
                    </Link>

                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md bg-[#1E7E48] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#176539]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
