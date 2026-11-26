import type { EnquiryServiceOption, ServiceSlug } from './services';

export const PRODUCT_CATEGORIES = [
  'All',
  'Business Stationery',
  'Marketing Materials',
  'Corporate Gifts',
  'Promotional Items',
  'Calendars',
  'Packaging',
  'Banners',
  'Exhibition Displays',
  'Vehicle Advertising',
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export interface ProductRecord {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  serviceSlug: ServiceSlug;
  enquiryService: EnquiryServiceOption;
  shortDescription: string;
  overview: string;
  useCases: string[];
  image: string;
  imageAlt: string;
  relatedIds: string[];
}

export const PRODUCTS: ProductRecord[] = [
  {
    id: 'visiting-cards',
    name: 'Visiting Cards',
    category: 'Business Stationery',
    serviceSlug: 'office-stationery-printing',
    enquiryService: 'Office Stationery',
    shortDescription:
      'Professional business cards designed for clear corporate identity and everyday client introductions.',
    overview:
      'Visiting cards tailored to represent your organisation professionally across meetings, trade events, and daily business correspondence. Contact our team to discuss formats, paper preferences, and quantities.',
    useCases: ['Executive & team introductions', 'Trade events and conferences', 'Client-facing offices'],
    image: '/images/products/visiting-cards-stationery.jpg',
    imageAlt: 'Representative product photography of printed corporate visiting cards',
    relatedIds: ['letterheads', 'presentation-folders', 'catalogues'],
  },
  {
    id: 'letterheads',
    name: 'Letterheads',
    category: 'Business Stationery',
    serviceSlug: 'office-stationery-printing',
    enquiryService: 'Office Stationery',
    shortDescription:
      'Branded corporate letterheads for official correspondence, proposals, and formal documentation.',
    overview:
      'Consistent, cleanly printed corporate letterheads that reinforce your visual identity across official letters, contracts, and administrative correspondence.',
    useCases: ['Official business correspondence', 'Proposals & formal quotes', 'Administrative records'],
    image: '/images/products/letterheads-folders.jpg',
    imageAlt: 'Representative product photography of corporate letterheads and stationery',
    relatedIds: ['visiting-cards', 'presentation-folders', 'catalogues'],
  },
  {
    id: 'presentation-folders',
    name: 'Presentation Folders',
    category: 'Marketing Materials',
    serviceSlug: 'office-stationery-printing',
    enquiryService: 'Office Stationery',
    shortDescription:
      'Structured branded folders to organise proposals, brochures, and corporate documents neatly.',
    overview:
      'Corporate presentation folders suited for sales kits, tender submissions, welcome packs, and client briefings. Reach out on WhatsApp or via our quotation form for custom sizing and quantity enquiries.',
    useCases: ['Client proposal packs', 'Event & seminar kits', 'Company profile distribution'],
    image: '/images/products/letterheads-folders.jpg',
    imageAlt: 'Representative product photography of corporate presentation folders',
    relatedIds: ['catalogues', 'letterheads', 'visiting-cards'],
  },
  {
    id: 'catalogues',
    name: 'Catalogues',
    category: 'Marketing Materials',
    serviceSlug: 'office-stationery-printing',
    enquiryService: 'Office Stationery',
    shortDescription:
      'Printed corporate catalogues and company booklets presenting products and services with clarity.',
    overview:
      'Multi-page printed catalogues crafted to showcase your product portfolio, technical lines, or corporate profile in meetings, showrooms, and exhibitions.',
    useCases: ['Product & service showcases', 'Exhibition handouts', 'B2B sales presentations'],
    image: '/images/products/corporate-catalogues.jpg',
    imageAlt: 'Representative product photography of printed corporate catalogues and brochures',
    relatedIds: ['presentation-folders', 'letterheads', 'visiting-cards'],
  },
  {
    id: 'corporate-gift-sets',
    name: 'Corporate Gift Sets',
    category: 'Corporate Gifts',
    serviceSlug: 'corporate-gifts',
    enquiryService: 'Corporate Gifts',
    shortDescription:
      'Curated corporate gift sets presented for client appreciation, executive events, and milestones.',
    overview:
      'Coordinated corporate gift sets packaged to leave a lasting professional impression at client meetings, corporate celebrations, and business delegations. Speak with our team to confirm available gift combinations.',
    useCases: ['Client appreciation', 'Corporate milestones & events', 'Partner & executive gifting'],
    image: '/images/products/corporate-gift-sets.jpg',
    imageAlt: 'Representative product photography of corporate gift sets in presentation boxes',
    relatedIds: ['packaging', 'lanyards', 'calendars'],
  },
  {
    id: 'lanyards',
    name: 'Lanyards',
    category: 'Promotional Items',
    serviceSlug: 'corporate-gifts',
    enquiryService: 'Corporate Gifts',
    shortDescription:
      'Custom-branded lanyards for employee IDs, trade exhibitions, conferences, and corporate access.',
    overview:
      'Promotional and staff lanyards branded with your company name or logo for everyday workplace identification, visitor passes, and conference delegations.',
    useCases: ['Staff & office ID badges', 'Conferences & trade shows', 'Visitor & event management'],
    image: '/images/products/lanyards-calendars.jpg',
    imageAlt: 'Representative product photography of branded corporate lanyards and ID holders',
    relatedIds: ['corporate-gift-sets', 'calendars', 'exhibition-stands'],
  },
  {
    id: 'calendars',
    name: 'Calendars',
    category: 'Calendars',
    serviceSlug: 'corporate-gifts',
    enquiryService: 'Corporate Gifts',
    shortDescription:
      'Branded corporate desk and wall calendars keeping your brand visible throughout the year.',
    overview:
      'Custom corporate calendars designed for year-round desk and office visibility, ideal for annual client gifting and internal team distribution across the UAE.',
    useCases: ['Annual client gifting', 'Office & reception desks', 'Year-round brand recall'],
    image: '/images/products/lanyards-calendars.jpg',
    imageAlt: 'Representative product photography of corporate desk and wall calendars',
    relatedIds: ['corporate-gift-sets', 'packaging', 'lanyards'],
  },
  {
    id: 'packaging',
    name: 'Packaging',
    category: 'Packaging',
    serviceSlug: 'corporate-gifts',
    enquiryService: 'Corporate Gifts',
    shortDescription:
      'Custom corporate and promotional packaging crafted to elevate gift sets and retail presentation.',
    overview:
      'Branded boxes and promotional packaging solutions designed to present corporate gifts, product launches, and event merchandise cleanly and securely.',
    useCases: ['Corporate gift presentation', 'Product & event kits', 'Retail & promotional carry'],
    image: '/images/products/promotional-packaging.jpg',
    imageAlt: 'Representative product photography of custom branded corporate packaging boxes and bags',
    relatedIds: ['corporate-gift-sets', 'calendars', 'catalogues'],
  },
  {
    id: 'banners',
    name: 'Banners',
    category: 'Banners',
    serviceSlug: 'large-format-printing',
    enquiryService: 'Large Format Printing',
    shortDescription:
      'Large-format advertising banners for events, storefronts, promotions, and directional messaging.',
    overview:
      'High-visibility promotional banners produced for corporate events, retail promotions, and indoor or outdoor commercial environments across Dubai and the UAE.',
    useCases: ['Storefront & site promotions', 'Corporate & community events', 'Directional signage'],
    image: '/images/products/banners-exhibition-displays.jpg',
    imageAlt: 'Representative product photography of large-format advertising banners',
    relatedIds: ['roll-up-displays', 'exhibition-stands', 'vehicle-wraps'],
  },
  {
    id: 'exhibition-stands',
    name: 'Exhibition Stands',
    category: 'Exhibition Displays',
    serviceSlug: 'large-format-printing',
    enquiryService: 'Large Format Printing',
    shortDescription:
      'Visual exhibition display graphics and stand branding for trade fairs, conferences, and activations.',
    overview:
      'Large-format exhibition stand branding and display backdrops designed to help organisations stand out clearly in busy trade-show and conference halls.',
    useCases: ['Trade shows & expos', 'Corporate conferences', 'Product launch booths'],
    image: '/images/products/banners-exhibition-displays.jpg',
    imageAlt: 'Representative product photography of trade exhibition stands and backlit displays',
    relatedIds: ['roll-up-displays', 'banners', 'lanyards'],
  },
  {
    id: 'roll-up-displays',
    name: 'Roll-up Displays',
    category: 'Exhibition Displays',
    serviceSlug: 'large-format-printing',
    enquiryService: 'Large Format Printing',
    shortDescription:
      'Portable roll-up display stands for receptions, seminars, retail promotions, and exhibitions.',
    overview:
      'Convenient, freestanding roll-up display stands suited for rapid setup at hotel conferences, office lobbies, retail floors, and corporate events.',
    useCases: ['Reception & lobby branding', 'Seminars & briefings', 'Portable event displays'],
    image: '/images/products/banners-exhibition-displays.jpg',
    imageAlt: 'Representative product photography of corporate roll-up display stands',
    relatedIds: ['exhibition-stands', 'banners', 'catalogues'],
  },
  {
    id: 'vehicle-wraps',
    name: 'Vehicle Wraps',
    category: 'Vehicle Advertising',
    serviceSlug: 'large-format-printing',
    enquiryService: 'Large Format Printing',
    shortDescription:
      'Commercial vehicle branding wraps transforming company fleets into mobile brand visibility.',
    overview:
      'Large-format vehicle wrap graphics designed for corporate fleets, service vans, and commercial vehicles operating across Dubai and the United Arab Emirates.',
    useCases: ['Commercial delivery vans', 'Corporate service fleets', 'Mobile outdoor advertising'],
    image: '/images/products/vehicle-wraps.jpg',
    imageAlt: 'Representative product photography of corporate commercial vehicle wrap branding',
    relatedIds: ['banners', 'exhibition-stands', 'roll-up-displays'],
  },
];

/**
 * Held separately for future management approval before adding to the active catalogue:
 * Pens, Mugs, Notebooks, Bags, Trophies, Apparel.
 */
export const SUGGESTED_FUTURE_CATEGORIES = [
  'Pens',
  'Mugs',
  'Notebooks',
  'Bags',
  'Trophies',
  'Apparel',
] as const;

export function getProductsByServiceSlug(slug: ServiceSlug): ProductRecord[] {
  return PRODUCTS.filter((product) => product.serviceSlug === slug);
}

export function getRelatedProducts(ids: string[]): ProductRecord[] {
  return ids
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is ProductRecord => Boolean(p));
}
