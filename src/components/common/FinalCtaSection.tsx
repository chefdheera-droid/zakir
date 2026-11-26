import Link from 'next/link';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export function FinalCtaSection() {
  const whatsappHref = buildWhatsAppUrl(
    `Hello ${COMPANY.name}, we have a printing, advertising, or corporate gifting project in mind and would like to discuss a quotation.`
  );

  return (
    <section className="border-t border-[#17283D]/10 bg-[#17283D] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A45F]">
              {COMPANY.establishedBanner}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              HAVE A PROJECT IN MIND?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/80">
              Tell us about your printing, advertising or corporate gifting requirements. Get in
              touch with our team to discuss your project.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/contact#quote-form"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#C6A45F] px-6 py-3.5 text-sm font-bold text-[#17283D] transition hover:bg-[#B28E46]"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1E7E48] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#176539]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>

            <a
              href={COMPANY.salesPhoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              <Phone className="h-4 w-4 text-[#C6A45F]" aria-hidden="true" />
              <span>Call Our Team</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
