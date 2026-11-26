import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { PageHero } from '@/components/common/PageHero';
import { FinalCtaSection } from '@/components/common/FinalCtaSection';
import { SERVICES, getServiceBySlug } from '@/data/services';
import { getProductsByServiceSlug } from '@/data/products';
import { COMPANY } from '@/data/company';
import { buildPageMetadata } from '@/lib/seo';
import { buildProductWhatsAppUrl, buildWhatsAppUrl } from '@/lib/whatsapp';

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return buildPageMetadata({
      title: 'Service Not Found | Zakir Advertising Gifts LLC',
      description: 'Service details.',
      path: '/services',
    });
  }

  return buildPageMetadata({
    title: `${service.title} | Zakir Advertising Gifts LLC Dubai`,
    description: service.pageDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const serviceProducts = getProductsByServiceSlug(service.slug);
  const serviceWhatsApp = buildWhatsAppUrl(
    `Hello ${COMPANY.name}, I would like to request a quotation for ${service.title}.`
  );

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: 'Services', href: '/services' },
          { label: service.title },
        ]}
        eyebrow={`Service Division · ${COMPANY.shortLocation}`}
        title={service.heroTitle}
        description={service.pageDescription}
      />

      {/* Overview & Highlights */}
      <section className="border-b border-[#17283D]/10 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-[#17283D]/15 bg-[#F4F5F6]">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <p className="mt-2 text-xs text-[#343A40]/70">
                Representative product photography.
              </p>
            </div>

            <div className="lg:col-span-6">
              <h2 className="font-display text-2xl font-bold text-[#17283D] sm:text-3xl">
                {service.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#343A40]">
                {service.cardDescription}
              </p>

              <ul className="mt-6 space-y-3 border-y border-[#17283D]/10 py-5">
                {service.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5 text-sm text-[#343A40]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A45F]"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={`/contact?service=${encodeURIComponent(service.enquiryValue)}#quote-form`}
                  className="inline-flex items-center gap-2 rounded-md bg-[#C6A45F] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#17283D] transition hover:bg-[#B28E46]"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href={serviceWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#1E7E48] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#176539]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Sales Team</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Under This Service */}
      <section className="bg-[#F4F5F6] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#17283D] sm:text-3xl">
            Products in {service.shortTitle}
          </h2>
          <p className="mt-2 text-sm text-[#343A40]/80">
            Select a product to request a quotation with preselected service details.
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {serviceProducts.map((product) => (
              <article
                key={product.id}
                className="flex flex-col overflow-hidden rounded-xl border border-[#17283D]/10 bg-white shadow-sm"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F4F5F6]">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#17283D]">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#343A40]/85">
                      {product.overview}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-col gap-2">
                    <Link
                      href={`/contact?service=${encodeURIComponent(
                        product.enquiryService
                      )}&product=${encodeURIComponent(product.name)}#quote-form`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#17283D] px-3 py-2.5 text-xs font-bold text-white transition hover:bg-[#C6A45F] hover:text-[#17283D]"
                    >
                      <span>Request a Quote</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    <a
                      href={buildProductWhatsAppUrl(product.name, service.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#1E7E48]/35 bg-[#F4F5F6] px-3 py-2 text-xs font-semibold text-[#1E7E48] transition hover:bg-[#1E7E48] hover:text-white"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
