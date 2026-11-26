import type { MetadataRoute } from 'next';
import { COMPANY } from '@/data/company';
import { SERVICES } from '@/data/services';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = COMPANY.website;
  const lastModified = new Date();

  const staticRoutes = [
    '',
    '/about-us',
    '/services',
    '/products',
    '/portfolio',
    '/faq',
    '/contact',
    '/privacy-policy',
  ];

  const serviceRoutes = SERVICES.map((s) => `/services/${s.slug}`);

  return [...staticRoutes, ...serviceRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route.startsWith('/services') ? 0.9 : 0.8,
  }));
}
