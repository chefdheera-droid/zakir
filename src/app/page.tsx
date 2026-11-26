import Link from 'next/link';
import {
  ArrowRight,
  MessageCircle,
  Building2,
  Plane,
  Pill,
  Cpu,
  Anchor,
  Hotel,
  CheckCircle2,
  Layers,
  Briefcase,
  Award,
  Globe,
} from 'lucide-react';
import { COMPANY } from '@/data/company';
import { SERVICES } from '@/data/services';
import { PRODUCTS } from '@/data/products';
import { PORTFOLIO_CATEGORIES } from '@/data/portfolio';
import { FaqAccordionClient } from '@/components/common/FaqAccordionClient';
import { FinalCtaSection } from '@/components/common/FinalCtaSection';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

const SECTORS = [
  {
    name: 'Corporate and multinational organisations',
    summary:
      'Business stationery, presentation folders, and corporate gift sets supporting consistent brand identity.',
    icon: Building2,
  },
  {
    name: 'Travel and tourism',
    summary:
      'Printed catalogues, branded lanyards, promotional packaging, and display banners for travel promotions.',
    icon: Plane,
  },
  {
    name: 'Pharmaceutical businesses',
    summary:
      'Clean corporate stationery, product catalogues, calendars, and conference display materials.',
    icon: Pill,
  },
  {
    name: 'Electronics and household appliances',
    summary:
      'Retail banners, roll-up displays, promotional packaging, and printed product catalogues.',
    icon: Cpu,
  },
  {
    name: 'Marine and oil industries',
    summary:
      'Commercial vehicle wraps, corporate stationery, staff lanyards, and durable promotional materials.',
    icon: Anchor,
  },
  {
    name: 'Hospitality and hotels',
    summary:
      'Guest-facing printed materials, corporate gift sets, event roll-up displays, and signage banners.',
    icon: Hotel,
  },
];

const VALUE_PROPOSITIONS = [
  {
    icon: Award,
    title: 'Established Experience',
    description: 'Serving businesses in the UAE since 1987.',
  },
  {
    icon: Layers,
    title: 'Multiple Service Categories',
    description: 'Office stationery, corporate gifts and large-format printing.',
  },
  {
    icon: Briefcase,
    title: 'Business-Focused Solutions',
    description: 'Products for everyday communication, promotion and display.',
  },
  {
    icon: Globe,
    title: 'Industry Experience',
    description: 'Experience working with organisations across different business sectors.',
  },
];

export default function HomePage() {
  const whatsappHref = buildWhatsAppUrl(
    `Hello ${COMPANY.name}, I would like to discuss a printing, advertising, or corporate gifting quotation.`
  );

  return (
    <>
      {/* SECTION 2: HERO BANNER */}
      <section className="border-b border-[#17283D]/10 bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C6A45F]/45 bg-[#F4F5F6] px-3.5 py-1.5 text-xs font-semibold text-[#17283D]">
                <span className="h-2 w-2 rounded-full bg-[#C6A45F]" />
                <span>{COMPANY.establishedBanner}</span>
              </div>

              <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-[#17283D] sm:text-4xl lg:text-5xl">
                PRINT. PROMOTE. MAKE YOUR BRAND VISIBLE.
              </h1>

              <p className="mt-5 text-base leading-relaxed text-[#343A40] sm:text-lg">
                Zakir Advertising Gifts LLC brings together business printing, corporate
                promotional gifts and large-format advertising solutions to help businesses
                present their brands professionally.
              </p>

              <p className="mt-3 text-sm font-semibold uppercase tracking-wider text-[#8F6D2A]">
                Serving businesses in the UAE since {COMPANY.establishedYear}.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#17283D] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#101D2D]"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href="/contact#quote-form"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#C6A45F] px-6 py-3.5 text-sm font-bold text-[#17283D] transition hover:bg-[#B28E46]"
                >
                  <span>Request a Quote</span>
                </Link>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1E7E48] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#176539]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-[#17283D]/15 bg-[#F4F5F6] shadow-lg">
                <img
                  src="/images/hero/hero-collection.jpg"
                  alt="Representative corporate product photography showing business stationery, branded gift packaging, and promotional items"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <p className="mt-2.5 text-right text-[11px] italic text-[#343A40]/75">
                Representative product photography – Not actual, for illustration purpose only.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: COMPANY EXPERIENCE */}
      <section className="border-b border-[#17283D]/10 bg-[#17283D] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="rounded-xl border border-[#C6A45F]/35 bg-[#101D2D] p-7">
                <div className="font-display text-4xl font-extrabold text-[#C6A45F] sm:text-5xl">
                  1987
                </div>
                <p className="mt-2 text-sm font-semibold tracking-wide text-white">
                  {COMPANY.establishedBanner}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-white/75">
                  Based in {COMPANY.location}.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A45F]">
                Company Heritage
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                EXPERIENCE THAT BUILDS BRANDS.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/85">
                Since 1987, Zakir Advertising Gifts LLC has been serving businesses in the UAE
                through advertising and printing solutions.
              </p>
              <p className="mt-3 text-base leading-relaxed text-white/85">
                Our experience across different business sectors has helped us understand the
                importance of professional business communication and consistent brand presentation.
              </p>
              <div className="mt-6">
                <Link
                  href="/about-us"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#C6A45F] hover:underline"
                >
                  <span>Read more about our company</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: MAIN SERVICES */}
      <section className="border-b border-[#17283D]/10 bg-[#F4F5F6] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8F6D2A]">
                Core Services
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#17283D] sm:text-4xl">
                WHAT WE DO
              </h2>
            </div>
            <Link
              href="/services"
              className="text-sm font-semibold text-[#17283D] hover:text-[#8F6D2A]"
            >
              View all service divisions →
            </Link>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <article
                key={service.slug}
                className="flex flex-col overflow-hidden rounded-xl border border-[#17283D]/10 bg-white shadow-sm transition hover:border-[#C6A45F] hover:shadow-md"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#F4F5F6]">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#17283D]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#343A40]/85">
                      {service.cardDescription}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-[#17283D]/10 pt-4 text-sm text-[#343A40]">
                      {service.productsList.map((product) => (
                        <li key={product} className="flex items-center gap-2">
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-[#C6A45F]"
                            aria-hidden="true"
                          />
                          <span>{product}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#17283D] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#C6A45F] hover:text-[#17283D]"
                    >
                      <span>EXPLORE SERVICE</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: PRODUCT SHOWCASE */}
      <section className="border-b border-[#17283D]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8F6D2A]">
                Product Catalogue
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#17283D] sm:text-4xl">
                OUR PRODUCT CATEGORIES
              </h2>
              <p className="mt-2 text-xs text-[#343A40]/75">
                Representative product photography across stationery, corporate gifts, and
                large-format displays.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#17283D] hover:text-[#8F6D2A]"
            >
              <span>Filter &amp; search all products</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCTS.map((product) => (
              <article
                key={product.id}
                className="flex flex-col overflow-hidden rounded-xl border border-[#17283D]/10 bg-white shadow-sm transition hover:border-[#C6A45F]"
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
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8F6D2A]">
                      {product.category}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#17283D]">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#343A40]/85">
                      {product.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5">
                    <Link
                      href={`/contact?service=${encodeURIComponent(
                        product.enquiryService
                      )}&product=${encodeURIComponent(product.name)}#quote-form`}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-[#17283D]/20 bg-[#F4F5F6] px-3 py-2.5 text-xs font-bold text-[#17283D] transition hover:bg-[#17283D] hover:text-white"
                    >
                      <span>Request a Quote</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: INDUSTRIES SERVED */}
      <section className="border-b border-[#17283D]/10 bg-[#F4F5F6] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8F6D2A]">
              Sectors Supported
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#17283D] sm:text-4xl">
              SUPPORTING BUSINESSES ACROSS INDUSTRIES.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SECTORS.map((sector) => {
              const Icon = sector.icon;
              return (
                <div
                  key={sector.name}
                  className="flex items-start gap-4 rounded-xl border border-[#17283D]/10 bg-white p-6"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#17283D] text-[#C6A45F]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#17283D]">
                      {sector.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#343A40]/80">
                      {sector.summary}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: WHY CHOOSE ZAKIR? */}
      <section className="border-b border-[#17283D]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8F6D2A]">
              Why Choose Zakir
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#17283D] sm:text-4xl">
              A PROFESSIONAL APPROACH TO BRAND PRESENTATION.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUE_PROPOSITIONS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#17283D]/10 bg-[#F4F5F6] p-6"
                >
                  <Icon className="h-6 w-6 text-[#C6A45F]" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-lg font-bold text-[#17283D]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#343A40]/85">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8: PORTFOLIO PREVIEW */}
      <section className="border-b border-[#17283D]/10 bg-[#F4F5F6] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8F6D2A]">
                Portfolio
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#17283D] sm:text-4xl">
                OUR WORK. YOUR BRAND.
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#17283D] hover:text-[#8F6D2A]"
            >
              <span>Visit Portfolio Page</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {PORTFOLIO_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
              <Link
                key={cat}
                href="/portfolio"
                className="rounded-md border border-[#17283D]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#17283D] transition hover:border-[#C6A45F]"
              >
                {cat}
              </Link>
            ))}
          </div>

          <div className="mt-6 overflow-hidden rounded-xl border border-[#17283D]/15 bg-white shadow-sm">
            <Link href="/portfolio" className="block bg-[#F4F5F6]">
              <img
                src="/images/portfolio/Portfolio.png"
                alt="Representative brand showcase across signage, vehicle branding, exhibition stands, banners, and corporate gifts"
                loading="lazy"
                className="w-full object-cover transition duration-500 hover:scale-[1.01]"
              />
            </Link>
            <div className="flex flex-col justify-between gap-4 border-t border-[#17283D]/10 p-6 text-center sm:flex-row sm:items-center sm:text-left">
              <div>
                <p className="text-sm font-semibold text-[#17283D]">
                  Our project gallery is being updated. Contact our team to discuss your
                  requirements.
                </p>
                <p className="mt-1 text-xs text-[#343A40]/75">
                  Representative brand &amp; product showcase shown above for illustration.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-3 sm:shrink-0">
                <Link
                  href="/contact#quote-form"
                  className="rounded-md bg-[#17283D] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#C6A45F] hover:text-[#17283D]"
                >
                  Request a Quote
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md bg-[#1E7E48] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#176539]"
                >
                  WhatsApp Our Team
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: FAQ PREVIEW */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8F6D2A]">
                Questions &amp; Answers
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#17283D] sm:text-4xl">
                Frequently Asked Questions
              </h2>
            </div>
            <Link
              href="/faq"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#17283D] hover:text-[#8F6D2A]"
            >
              <span>View all FAQs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8">
            <FaqAccordionClient previewOnly />
          </div>
        </div>
      </section>

      {/* SECTION 10: FINAL CTA */}
      <FinalCtaSection />
    </>
  );
}
