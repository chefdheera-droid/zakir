'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { MessageCircle, X, ArrowRight, ZoomIn } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '@/data/portfolio';
import { COMPANY } from '@/data/company';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export function PortfolioGalleryClient() {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All');
  const [enlargedProject, setEnlargedProject] = useState<PortfolioProject | null>(null);
  const [showcaseOpen, setShowcaseOpen] = useState(false);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const whatsappHref = buildWhatsAppUrl(
    `Hello ${COMPANY.name}, I would like to discuss our project requirements and review relevant samples.`
  );

  return (
    <div className="space-y-10">
      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Portfolio categories">
        {PORTFOLIO_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`cursor-pointer rounded-md px-4 py-2 text-xs font-semibold transition ${
                active
                  ? 'bg-[#17283D] text-white'
                  : 'border border-[#17283D]/15 bg-white text-[#343A40] hover:border-[#17283D]/40'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Representative Brand & Product Capabilities Showcase */}
      <div className="overflow-hidden rounded-xl border border-[#17283D]/15 bg-white shadow-sm">
        <button
          type="button"
          onClick={() => setShowcaseOpen(true)}
          aria-label="Enlarge Zakir Advertising Gifts LLC brand showcase"
          className="group relative block w-full cursor-pointer overflow-hidden bg-[#F4F5F6]"
        >
          <img
            src="/images/portfolio/Portfolio.png"
            alt="Representative brand and product showcase across signage, vehicle branding, exhibition stands, banners, and corporate gifts for Zakir Advertising Gifts LLC"
            className="w-full object-cover transition duration-500 group-hover:scale-[1.01]"
          />
          <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-md bg-[#17283D]/90 px-3 py-1.5 text-xs font-semibold text-white shadow">
            <ZoomIn className="h-3.5 w-3.5 text-[#C6A45F]" aria-hidden="true" />
            <span>Click to Enlarge</span>
          </span>
        </button>

        <div className="flex flex-col justify-between gap-4 border-t border-[#17283D]/10 bg-[#F4F5F6]/70 px-6 py-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-[#17283D]">
              Representative Brand &amp; Product Showcase
            </p>
            <p className="text-xs text-[#343A40]/80">
              For illustration across signage, vehicle branding, exhibition displays, large-format
              printing, and corporate gifts.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2.5">
            <Link
              href="/contact#quote-form"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#17283D] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#C6A45F] hover:text-[#17283D]"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#1E7E48] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#176539]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp Our Team</span>
            </a>
          </div>
        </div>
      </div>

      {/* Real Client Project Gallery or Approved Placeholder Note */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#17283D]/25 bg-[#F4F5F6] p-8 text-center sm:p-10">
          <h2 className="font-display text-xl font-bold text-[#17283D]">
            Client Project Gallery Update
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#343A40]">
            Our project gallery is being updated. Contact our team to discuss your requirements.
          </p>
          <p className="mx-auto mt-1.5 max-w-lg text-xs text-[#343A40]/70">
            Selected category: <strong className="text-[#17283D]">{selectedCategory}</strong>.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="overflow-hidden rounded-xl border border-[#17283D]/10 bg-white shadow-sm"
            >
              <button
                type="button"
                onClick={() => setEnlargedProject(project)}
                className="block aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#F4F5F6]"
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 hover:scale-[1.03]"
                />
              </button>
              <div className="p-5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C6A45F]">
                  {project.category}
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-[#17283D]">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-[#343A40]/85">{project.description}</p>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Showcase Lightbox */}
      {showcaseOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Zakir Advertising Gifts LLC Brand Showcase"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
        >
          <div className="relative w-full max-w-5xl overflow-hidden rounded-xl bg-white">
            <button
              type="button"
              onClick={() => setShowcaseOpen(false)}
              aria-label="Close showcase preview"
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-[#17283D] shadow"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src="/images/portfolio/Portfolio.png"
              alt="Representative brand and product showcase for Zakir Advertising Gifts LLC"
              className="max-h-[80vh] w-full bg-[#F4F5F6] object-contain"
            />
            <div className="border-t border-[#17283D]/10 px-6 py-4 text-xs text-[#343A40]">
              Representative brand &amp; product showcase – Contact our team to discuss your
              project requirements.
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Modal for Individual Real Projects */}
      {enlargedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={enlargedProject.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
        >
          <div className="relative w-full max-w-3xl overflow-hidden rounded-xl bg-white">
            <button
              type="button"
              onClick={() => setEnlargedProject(null)}
              aria-label="Close project view"
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-[#17283D] shadow"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={enlargedProject.image}
              alt={enlargedProject.imageAlt}
              className="max-h-[70vh] w-full bg-[#F4F5F6] object-contain"
            />
            <div className="p-6">
              <div className="text-xs font-bold uppercase tracking-wider text-[#C6A45F]">
                {enlargedProject.category}
              </div>
              <h3 className="mt-1 font-display text-xl font-bold text-[#17283D]">
                {enlargedProject.title}
              </h3>
              <p className="mt-2 text-sm text-[#343A40]">{enlargedProject.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
