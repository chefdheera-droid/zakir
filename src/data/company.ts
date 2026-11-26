export interface CompanyConfig {
  name: string;
  establishedYear: number;
  establishedBanner: string;
  location: string;
  shortLocation: string;
  website: string;
  salesPhoneDisplay: string;
  salesPhoneHref: string;
  whatsappNumber: string;
  whatsappUrl: string;
  mapsSearchUrl: string;
  introParagraph: string;
  industriesServed: readonly string[];
  localeConfig: {
    defaultLocale: 'en';
    futureLocales: readonly ['en', 'ar'];
    defaultDir: 'ltr';
  };
}

/**
 * Central verified business configuration for Zakir Advertising Gifts LLC.
 * Edit values here to update contact numbers, location wording, and links site-wide.
 */
export const COMPANY: CompanyConfig = {
  name: 'Zakir Advertising Gifts LLC',
  establishedYear: 1987,
  establishedBanner: '1987 – Serving Businesses in the UAE.',
  location: 'Naif, Dubai, United Arab Emirates',
  shortLocation: 'Naif, Dubai, UAE',
  website: 'https://zakirsadv.com',
  salesPhoneDisplay: '+971 50 645 7486',
  salesPhoneHref: 'tel:+971506457486',
  whatsappNumber: '971506457486',
  whatsappUrl: 'https://wa.me/971506457486',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Zakir+Advertising+Gifts+LLC,+Naif,+Dubai',
  introParagraph:
    'Zakir Advertising Gifts LLC has been serving businesses in the UAE since 1987 across office stationery and marketing materials, corporate gift items, and large-format printing.',
  industriesServed: [
    'Corporate and multinational organisations',
    'Travel and tourism',
    'Pharmaceutical businesses',
    'Electronics and household appliances',
    'Marine and oil industries',
    'Hospitality and hotels',
  ],
  localeConfig: {
    defaultLocale: 'en',
    futureLocales: ['en', 'ar'],
    defaultDir: 'ltr',
  },
};
