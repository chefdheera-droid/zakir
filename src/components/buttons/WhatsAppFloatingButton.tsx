import { MessageCircle } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export function WhatsAppFloatingButton() {
  const href = buildWhatsAppUrl(
    `Hello ${COMPANY.name}, I would like to enquire about your printing or corporate gift services.`
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Zakir Advertising Gifts LLC"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#1E7E48] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-black/20 transition hover:bg-[#176539] sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
