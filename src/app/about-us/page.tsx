import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Building2, CheckCircle2, MessageCircle } from 'lucide-react';
import { PageHero } from '@/components/common/PageHero';
import { FinalCtaSection } from '@/components/common/FinalCtaSection';
import { COMPANY } from '@/data/company';
import { SERVICES } from '@/data/services';
import { buildPageMetadata } from '@/lib/seo';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export const metadata: Metadata = buildPageMetadata({
  title: 'About Us | Zakir Advertising Gifts LLC — Dubai Since 1987',
  description:
    'Learn about Zakir Advertising Gifts LLC in Naif, Dubai, UAE. Serving businesses across corporate printing, promotional gifts, and large-format printing since 1987.',
  path: '/about-us',
});

export default function AboutUsPage() {
  const whatsappHref = buildWhatsAppUrl(
    `Hello ${COMPANY.name}, I would like to learn more about your services for our business.`
  );

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'About Us' }]}
        eyebrow={`Established ${COMPANY.establishedYear} · ${COMPANY.location}`}
        title="OUR EXPERIENCE. YOUR BRAND."
        description="Zakir Advertising Gifts LLC has been serving businesses in the UAE since 1987 with advertising, printing, and corporate gifting solutions."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Company Introduction */}
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl font-bold text-[#17283D] sm:text-3xl">
                Serving UAE Businesses Since 1987
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#343A40]">
                <p>
                  Zakir Advertising Gifts LLC has been serving businesses in the UAE since 1987.
                </p>
                <p>
                  Over the years, the company has established experience in the advertising and
                  printing industry, supporting organisations across various sectors.
                </p>
                <p>
                  Our service categories include office stationery and marketing materials,
                  corporate promotional gifts and large-format printing.
                </p>
                <p>
                  We recognise the importance of professional presentation and consistent branding
                  in business communication.
                </p>
                <p>
                  Our aim is to support customers with advertising and printing products that help
                  communicate their business identity.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact#quote-form"
                  className="inline-flex items-center gap-2 rounded-md bg-[#17283D] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#C6A45F] hover:text-[#17283D]"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#1E7E48] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#176539]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            {/* Established 1987 & Verified Facts Card */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[#17283D]/15 bg-[#F4F5F6] p-7">
                <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#C6A45F]">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                  <span>Established in 1987</span>
                </div>
                <div className="mt-3 font-display text-3xl font-extrabold text-[#17283D]">
                  {COMPANY.establishedBanner}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#343A40]">
                  Located in {COMPANY.location}, supporting B2B organisations, hospitality brands,
                  retailers, and corporate offices across the United Arab Emirates.
                </p>

                <div className="mt-6 border-t border-[#17283D]/10 pt-5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#17283D]">
                    Business Sectors Served
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#343A40]">
                    {COMPANY.industriesServed.map((sector) => (
                      <li key={sector} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A45F]"
                          aria-hidden="true"
                        />
                        <span>{sector}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Main Service Categories */}
          <div className="mt-16 border-t border-[#17283D]/10 pt-14">
            <h2 className="font-display text-2xl font-bold text-[#17283D] sm:text-3xl">
              Main Service Categories
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {SERVICES.map((service) => (
                <div
                  key={service.slug}
                  className="rounded-xl border border-[#17283D]/10 bg-[#F4F5F6] p-6"
                >
                  <h3 className="font-display text-lg font-bold text-[#17283D]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#343A40]/85">{service.cardDescription}</p>
                  <Link
                    href={`/services/${service.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#17283D] hover:text-[#C6A45F]"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
