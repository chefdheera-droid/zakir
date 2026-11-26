import type { Metadata } from 'next';
import { COMPANY } from '@/data/company';

interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

export const CORE_SEO_KEYWORDS = [
  'Advertising company in Dubai',
  'Printing company in Dubai',
  'Corporate gifts supplier Dubai',
  'Promotional gifts Dubai',
  'Printing services Deira',
  'Business card printing Dubai',
  'Office stationery printing Dubai',
  'Large format printing Dubai',
  'Exhibition stands Dubai',
  'Roll-up banners Dubai',
  'Vehicle branding Dubai',
];

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
}: PageSeoInput): Metadata {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = `${COMPANY.website}${normalizedPath === '/' ? '' : normalizedPath}`;

  return {
    title,
    description,
    keywords: [...CORE_SEO_KEYWORDS, ...keywords],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: COMPANY.name,
      locale: 'en_AE',
      type: 'website',
      images: [
        {
          url: `${COMPANY.website}/images/hero/hero-collection.jpg`,
          width: 1200,
          height: 900,
          alt: `${COMPANY.name} — Representative corporate printing and promotional products`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${COMPANY.website}/images/hero/hero-collection.jpg`],
    },
  };
}

export function buildLocalBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: COMPANY.name,
    url: COMPANY.website,
    telephone: COMPANY.salesPhoneDisplay,
    foundingDate: String(COMPANY.establishedYear),
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Naif',
      addressLocality: 'Dubai',
      addressCountry: 'AE',
    },
    areaServed: {
      '@type': 'Country',
      name: 'United Arab Emirates',
    },
    sameAs: [COMPANY.website],
  };
}
