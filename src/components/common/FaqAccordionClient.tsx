'use client';

import { useState, useMemo } from 'react';
import { ChevronDown, Search, MessageCircle } from 'lucide-react';
import { FAQS, FAQ_TOPICS, type FaqTopic } from '@/data/faqs';
import { COMPANY } from '@/data/company';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

interface FaqAccordionClientProps {
  previewOnly?: boolean;
}

export function FaqAccordionClient({ previewOnly = false }: FaqAccordionClientProps) {
  const [selectedTopic, setSelectedTopic] = useState<FaqTopic>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  const items = useMemo(() => {
    if (previewOnly) {
      return FAQS.filter((f) => f.featuredOnHome).slice(0, 5);
    }

    const q = searchQuery.trim().toLowerCase();
    return FAQS.filter((faq) => {
      const matchesTopic = selectedTopic === 'All' || faq.topic === selectedTopic;
      const matchesSearch =
        !q ||
        faq.question.toLowerCase().includes(q) ||
        faq.answer.toLowerCase().includes(q) ||
        faq.topic.toLowerCase().includes(q);
      return matchesTopic && matchesSearch;
    });
  }, [previewOnly, selectedTopic, searchQuery]);

  const whatsappHref = buildWhatsAppUrl(
    `Hello ${COMPANY.name}, I have a question about your printing or corporate gift services.`
  );

  return (
    <div>
      {!previewOnly && (
        <div className="mb-8 rounded-xl border border-[#17283D]/10 bg-[#F4F5F6] p-5 sm:p-6">
          <div className="relative max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#343A40]/55"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search frequently asked questions..."
              aria-label="Search frequently asked questions"
              className="w-full rounded-md border border-[#17283D]/15 bg-white py-2.5 pl-10 pr-4 text-sm text-[#343A40] placeholder:text-[#343A40]/50 focus:border-[#17283D] focus:outline-none"
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="FAQ topics">
            {FAQ_TOPICS.map((topic) => {
              const active = selectedTopic === topic;
              return (
                <button
                  key={topic}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTopic(topic)}
                  className={`cursor-pointer rounded-md px-3.5 py-2 text-xs font-semibold transition ${
                    active
                      ? 'bg-[#17283D] text-white'
                      : 'border border-[#17283D]/15 bg-white text-[#343A40] hover:border-[#17283D]/40'
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="divide-y divide-[#17283D]/10 rounded-xl border border-[#17283D]/10 bg-white">
        {items.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-sm font-semibold text-[#17283D]">
              No matching questions found.
            </p>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-md bg-[#1E7E48] px-4 py-2 text-xs font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Ask Our Team on WhatsApp</span>
            </a>
          </div>
        ) : (
          items.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-[#F4F5F6]/70"
                >
                  <div>
                    {!previewOnly && (
                      <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#C6A45F]">
                        {faq.topic}
                      </span>
                    )}
                    <span className="font-display text-base font-bold text-[#17283D] sm:text-lg">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#17283D] transition-transform ${
                      isOpen ? 'rotate-180 text-[#C6A45F]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${faq.id}`}
                    className="border-t border-[#17283D]/5 bg-[#F4F5F6]/40 px-6 py-4 text-sm leading-relaxed text-[#343A40]"
                  >
                    <p>{faq.answer}</p>
                    <div className="mt-3">
                      <a
                        href={buildWhatsAppUrl(
                          `Hello ${COMPANY.name}, regarding "${faq.question}", I would like to confirm details for our enquiry.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E7E48] hover:underline"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Confirm directly on WhatsApp →</span>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
