'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { MAIN_NAV } from '@/data/navigation';
import { COMPANY } from '@/data/company';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const whatsappHref = buildWhatsAppUrl(
    `Hello ${COMPANY.name}, I would like to enquire about a printing or corporate gifting quotation.`
  );

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#17283D]/10 bg-white/95 backdrop-blur-md">
      {/* Top Corporate Bar */}
      <div className="bg-[#17283D] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 text-[11px] sm:px-6 sm:text-xs lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <span className="truncate font-semibold tracking-wide text-[#C6A45F]">
              {COMPANY.establishedBanner}
            </span>
            <span className="hidden h-3 w-px shrink-0 bg-white/20 md:inline-block" />
            <span className="hidden truncate text-white/80 md:inline">{COMPANY.location}</span>
          </div>
          <div className="flex shrink-0 items-center gap-4">
            <a
              href={COMPANY.salesPhoneHref}
              className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-white transition hover:text-[#C6A45F]"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-[#C6A45F]" aria-hidden="true" />
              <span>{COMPANY.salesPhoneDisplay}</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 whitespace-nowrap font-medium text-[#C6A45F] transition hover:text-white sm:inline-flex"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-3.5 lg:px-8">
        <BrandLogo variant="dark" />

        <nav className="hidden items-center gap-5 xl:gap-6 lg:flex" aria-label="Main navigation">
          {MAIN_NAV.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap text-sm font-medium transition ${
                  active
                    ? 'text-[#17283D] underline decoration-[#C6A45F] decoration-2 underline-offset-8'
                    : 'text-[#343A40] hover:text-[#17283D]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-md border border-[#17283D]/20 bg-[#F4F5F6] px-3 py-2 text-xs font-semibold text-[#17283D] transition hover:border-[#1E7E48] hover:bg-[#1E7E48] hover:text-white md:inline-flex"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <Link
            href="/contact#quote-form"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md bg-[#C6A45F] px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-[#17283D] shadow-sm transition hover:bg-[#B28E46] sm:px-4 sm:py-2.5 sm:text-xs"
          >
            <span className="sm:hidden">Quote</span>
            <span className="hidden sm:inline">REQUEST A QUOTE</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[#17283D]/20 text-[#17283D] lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#17283D]/10 bg-white px-4 pb-5 pt-3 lg:hidden"
        >
          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            {MAIN_NAV.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-md px-3 py-2.5 text-sm font-medium ${
                    active ? 'bg-[#17283D] text-white' : 'text-[#343A40] hover:bg-[#F4F5F6]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#17283D]/10 pt-4">
            <a
              href={COMPANY.salesPhoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-[#17283D] px-3 py-2.5 text-xs font-semibold text-[#17283D]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call Sales</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1E7E48] px-3 py-2.5 text-xs font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
