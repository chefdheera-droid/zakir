import { Breadcrumbs, type BreadcrumbItem } from '@/components/common/Breadcrumbs';

interface PageHeroProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow?: string;
  title: string;
  description: string;
}

export function PageHero({ breadcrumbs, eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="border-b border-[#17283D]/10 bg-[#17283D] py-14 text-white sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} />
        {eyebrow && (
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A45F]">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
          {description}
        </p>
      </div>
    </section>
  );
}
