import type { Metadata } from 'next';
import { Phone, MessageCircle, MapPin, ExternalLink } from 'lucide-react';
import { PageHero } from '@/components/common/PageHero';
import { QuotationFormClient } from '@/components/forms/QuotationFormClient';
import { COMPANY } from '@/data/company';
import { buildPageMetadata } from '@/lib/seo';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact & Request a Quote | Zakir Advertising Gifts LLC Dubai',
  description:
    'Contact Zakir Advertising Gifts LLC in Naif, Dubai, UAE. Call +971 50 645 7486, chat on WhatsApp, or submit a B2B quotation enquiry.',
  path: '/contact',
});

interface ContactPageProps {
  searchParams: Promise<{ service?: string; product?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const resolved = await searchParams;

  const whatsappHref = buildWhatsAppUrl(
    `Hello ${COMPANY.name}, I would like to request a quotation.`
  );

  const mapEmbedUrl =
    'https://www.google.com/maps?q=Zakir+Advertising+Gifts+LLC,+Naif,+Dubai&output=embed';

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Contact' }]}
        eyebrow={COMPANY.establishedBanner}
        title="CONTACT OUR TEAM & REQUEST A QUOTE"
        description="Reach our sales desk directly by WhatsApp or telephone, or complete the quotation enquiry form with your product and quantity details."
      />

      <section className="bg-[#F4F5F6] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Column: Direct Contact Cards + Map Search */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-xl border border-[#17283D]/15 bg-white p-6 shadow-sm">
                <h2 className="font-display text-xl font-bold text-[#17283D]">
                  {COMPANY.name}
                </h2>
                <p className="mt-1 text-sm text-[#343A40]/80">{COMPANY.location}</p>

                <div className="mt-6 space-y-4">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg bg-[#1E7E48] p-4 text-white transition hover:bg-[#176539]"
                  >
                    <div className="flex items-center gap-3">
                      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-white/85">
                          WhatsApp Enquiries
                        </div>
                        <div className="text-base font-bold">{COMPANY.salesPhoneDisplay}</div>
                      </div>
                    </div>
                    <span className="text-xs font-bold uppercase">Chat →</span>
                  </a>

                  <a
                    href={COMPANY.salesPhoneHref}
                    className="flex items-center justify-between rounded-lg border border-[#17283D]/15 bg-[#F4F5F6] p-4 text-[#17283D] transition hover:border-[#C6A45F]"
                  >
                    <div className="flex items-center gap-3">
                      <Phone className="h-5 w-5 shrink-0 text-[#C6A45F]" aria-hidden="true" />
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-[#343A40]/70">
                          Click to Call Sales
                        </div>
                        <div className="text-base font-bold">{COMPANY.salesPhoneDisplay}</div>
                      </div>
                    </div>
                    <span className="text-xs font-bold uppercase text-[#C6A45F]">Call →</span>
                  </a>

                  <div className="flex items-start gap-3 rounded-lg border border-[#17283D]/10 p-4">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#C6A45F]"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-[#17283D]">
                        Location
                      </div>
                      <p className="mt-0.5 text-sm text-[#343A40]">{COMPANY.location}</p>
                      <a
                        href={COMPANY.mapsSearchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#17283D] underline hover:text-[#C6A45F]"
                      >
                        <span>Search on Google Maps</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Google Maps Search Embed */}
              <div className="overflow-hidden rounded-xl border border-[#17283D]/15 bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-[#17283D]/10 px-5 py-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#17283D]">
                    Location Area: Naif, Dubai
                  </h3>
                  <a
                    href={COMPANY.mapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#8F6D2A] hover:underline"
                  >
                    <span>Open Map</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
                <div className="relative h-64 bg-[#F4F5F6]">
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                    <MapPin className="h-6 w-6 text-[#8F6D2A]" aria-hidden="true" />
                    <p className="mt-2 text-sm font-semibold text-[#17283D]">
                      {COMPANY.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#343A40]/80">{COMPANY.location}</p>
                    <a
                      href={COMPANY.mapsSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-[#17283D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#101D2D]"
                    >
                      <span>View in Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                  <iframe
                    title="Google Maps location search for Zakir Advertising Gifts LLC, Naif, Dubai"
                    src={mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="relative z-10 h-64 w-full border-0"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Quotation Form */}
            <div className="lg:col-span-7">
              <QuotationFormClient
                initialService={resolved.service}
                initialProduct={resolved.product}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
