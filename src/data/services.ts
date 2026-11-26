export type ServiceSlug =
  | 'office-stationery-printing'
  | 'corporate-gifts'
  | 'large-format-printing';

export type EnquiryServiceOption =
  | 'Office Stationery'
  | 'Corporate Gifts'
  | 'Large Format Printing';

export interface ServiceItem {
  slug: ServiceSlug;
  enquiryValue: EnquiryServiceOption;
  title: string;
  shortTitle: string;
  heroTitle: string;
  cardDescription: string;
  pageDescription: string;
  image: string;
  imageAlt: string;
  productsList: string[];
  highlights: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'office-stationery-printing',
    enquiryValue: 'Office Stationery',
    title: 'Office Stationery & Marketing Materials',
    shortTitle: 'Office Stationery',
    heroTitle: 'OFFICE STATIONERY & MARKETING MATERIALS',
    cardDescription:
      'Professional printed materials that support your everyday business communication and brand identity.',
    pageDescription:
      'Present your business professionally through printed stationery and marketing materials that reflect your brand identity.',
    image: '/images/services/office-stationery.jpg',
    imageAlt:
      'Representative product photography of corporate business cards, letterheads, presentation folders, and catalogues',
    productsList: ['Visiting Cards', 'Letterheads', 'Presentation Folders', 'Catalogues'],
    highlights: [
      'Everyday corporate communication materials tailored to your brand guidelines',
      'Coordinated business stationery sets for offices, branches, and client meetings',
      'Marketing collateral suited for corporate presentations and sales teams',
    ],
  },
  {
    slug: 'corporate-gifts',
    enquiryValue: 'Corporate Gifts',
    title: 'Corporate Gifts & Promotional Merchandise',
    shortTitle: 'Corporate Gifts',
    heroTitle: 'CORPORATE GIFTS & PROMOTIONAL MERCHANDISE',
    cardDescription:
      'Promotional products and corporate gifting solutions that help businesses create memorable brand experiences.',
    pageDescription:
      'Explore corporate gifting and promotional products suitable for business communication, corporate events and brand promotion.',
    image: '/images/services/corporate-gifts.jpg',
    imageAlt:
      'Representative product photography of curated corporate gift sets and branded executive merchandise',
    productsList: ['Gift Sets', 'Lanyards', 'Calendars', 'Packaging'],
    highlights: [
      'Corporate gift sets suited for client appreciation and business events',
      'Branded lanyards and calendars for conferences, teams, and annual distribution',
      'Custom promotional packaging to present gifts and merchandise professionally',
    ],
  },
  {
    slug: 'large-format-printing',
    enquiryValue: 'Large Format Printing',
    title: 'Large-Format Printing & Display Solutions',
    shortTitle: 'Large Format Printing',
    heroTitle: 'LARGE FORMAT PRINTING & DISPLAY SOLUTIONS',
    cardDescription:
      'Advertising and display materials designed to help businesses communicate their message across different environments.',
    pageDescription:
      'Explore advertising and display materials designed for promotional, retail and exhibition environments.',
    image: '/images/services/large-format.jpg',
    imageAlt:
      'Representative product photography of large-format advertising banners, exhibition stands, and roll-up displays',
    productsList: ['Banners', 'Vehicle Wraps', 'Exhibition Stands', 'Roll-up Displays'],
    highlights: [
      'Display solutions for exhibitions, trade shows, retail spaces, and corporate events',
      'Commercial vehicle wraps to build brand visibility across Dubai and the UAE',
      'Portable roll-up stands and large banners for indoor and outdoor promotion',
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
