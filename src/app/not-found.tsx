import Link from 'next/link';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export default function NotFound() {
  const whatsappHref = buildWhatsAppUrl(
    `Hello ${COMPANY.name}, I was looking for a page on your website and would like assistance.`
  );

  return (
    <section className="bg-[#F4F5F6] py-24">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A45F]">
          Error 404
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold text-[#17283D] sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-4 text-base text-[#343A40]">
          The page you are looking for could not be found. Explore our services, browse our
          product catalogue, or contact our team in Naif, Dubai.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md bg-[#17283D] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#101D2D]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-[#1E7E48] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#176539]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </div>
    </section>
  );
}
