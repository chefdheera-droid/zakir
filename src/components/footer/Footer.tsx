import Link from 'next/link';
import { Phone, MessageCircle, MapPin } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { COMPANY } from '@/data/company';
import { SERVICES } from '@/data/services';
import { PRODUCT_CATEGORIES } from '@/data/products';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export function Footer() {
  const whatsappHref = buildWhatsAppUrl(
    `Hello ${COMPANY.name}, I would like to discuss a printing or corporate gifting enquiry.`
  );

  const displayedCategories = PRODUCT_CATEGORIES.filter((c) => c !== 'All').slice(0, 6);

  return (
    <footer className="border-t border-[#17283D]/15 bg-[#101D2D] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Intro */}
          <div className="lg:col-span-4">
            <BrandLogo variant="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              {COMPANY.introParagraph}
            </p>
            <div className="mt-5 space-y-2.5 text-sm">
              <div className="flex items-start gap-2.5 text-white/85">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A45F]" aria-hidden="true" />
                <span>{COMPANY.shortLocation}</span>
              </div>
              <a
                href={COMPANY.salesPhoneHref}
                className="flex items-center gap-2.5 text-white/85 transition hover:text-[#C6A45F]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#C6A45F]" aria-hidden="true" />
                <span>{COMPANY.salesPhoneDisplay}</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#1E7E48] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#176539]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Sales Desk</span>
              </a>
            </div>
          </div>

          {/* Main Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#C6A45F]">
              Main Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="font-medium text-[#C6A45F] hover:underline">
                  All Services Overview →
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#C6A45F]">
              Product Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {displayedCategories.map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/products?category=${encodeURIComponent(cat)}`}
                    className="transition hover:text-white"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/products" className="font-medium text-[#C6A45F] hover:underline">
                  Browse Full Catalogue →
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#C6A45F]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/about-us" className="transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="transition hover:text-white">
                  Our Work
                </Link>
              </li>
              <li>
                <Link href="/faq" className="transition hover:text-white">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Contact &amp; Quote
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="transition hover:text-white">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {COMPANY.name}. {COMPANY.location}. Established{' '}
            {COMPANY.establishedYear}.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <a
              href={COMPANY.mapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Find Us in Naif, Dubai
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
