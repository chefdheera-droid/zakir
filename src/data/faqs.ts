export type FaqTopic =
  | 'All'
  | 'General Information'
  | 'Printing Services'
  | 'Corporate Gifts'
  | 'Customisation & Artwork'
  | 'Large Format Printing'
  | 'Quotations & Contact';

export interface FaqItem {
  id: string;
  topic: Exclude<FaqTopic, 'All'>;
  question: string;
  answer: string;
  featuredOnHome?: boolean;
}

export const FAQ_TOPICS: FaqTopic[] = [
  'All',
  'General Information',
  'Printing Services',
  'Corporate Gifts',
  'Customisation & Artwork',
  'Large Format Printing',
  'Quotations & Contact',
];

export const FAQS: FaqItem[] = [
  {
    id: 'services-offered',
    topic: 'Printing Services',
    question: 'What printing and advertising services do you offer?',
    answer:
      'Zakir Advertising Gifts LLC provides business solutions across three main categories: Office Stationery and Marketing Materials (visiting cards, letterheads, presentation folders, catalogues), Corporate Gift Items (gift sets, lanyards, calendars, packaging), and Large-Format Printing (banners, vehicle wraps, exhibition stands, roll-up displays).',
    featuredOnHome: true,
  },
  {
    id: 'bulk-corporate-gifts',
    topic: 'Corporate Gifts',
    question: 'Can I request a quotation for bulk corporate gifts?',
    answer:
      'Yes. We support B2B and corporate gift enquiries across the UAE for gift sets, lanyards, calendars, and promotional packaging. Share your required product, estimated quantity, and target date through our quotation form or directly on WhatsApp (+971 50 645 7486) for pricing and availability confirmation.',
    featuredOnHome: true,
  },
  {
    id: 'customised-promotional-products',
    topic: 'Customisation & Artwork',
    question: 'Do you provide customised promotional products?',
    answer:
      'Yes, our corporate gift and stationery offerings are tailored for business branding and promotional presentation. Please contact our team on WhatsApp or via the enquiry form to confirm available customisation options for your chosen item.',
    featuredOnHome: true,
  },
  {
    id: 'enquire-printing-project',
    topic: 'Quotations & Contact',
    question: 'How can I enquire about a printing project?',
    answer:
      'You can request a quotation directly on WhatsApp (+971 50 645 7486), call our sales mobile number (+971 50 645 7486), or complete the Quotation Enquiry Form on our Contact page with your required service, product, quantity, and target date.',
    featuredOnHome: true,
  },
  {
    id: 'share-artwork',
    topic: 'Customisation & Artwork',
    question: 'How can I share my artwork or design requirements?',
    answer:
      'Once you submit an enquiry or message our team on WhatsApp (+971 50 645 7486), our team will guide you on the preferred file format and next steps for sharing your logo, print files, or design brief.',
    featuredOnHome: true,
  },
  {
    id: 'location-history',
    topic: 'General Information',
    question: 'Where is Zakir Advertising Gifts LLC located and how long have you been operating?',
    answer:
      'Zakir Advertising Gifts LLC is located in Naif, Dubai, United Arab Emirates, and has been serving businesses in the UAE since 1987.',
  },
  {
    id: 'industries-supported',
    topic: 'General Information',
    question: 'Which industries do you work with?',
    answer:
      'We have worked with organisations across corporate and multinational businesses, travel and tourism agencies, pharmaceutical companies, branded electronics and household appliances, marine and oil industries, and hospitality and hotels.',
  },
  {
    id: 'large-format-options',
    topic: 'Large Format Printing',
    question: 'What large-format printing and display solutions can I order?',
    answer:
      'Our large-format printing category covers advertising banners, commercial vehicle wraps, exhibition stands, and portable roll-up displays. Contact our sales team to discuss dimensions, site context, and scheduling.',
  },
  {
    id: 'turnaround-delivery-confirmation',
    topic: 'Quotations & Contact',
    question: 'How do I confirm turnaround times and delivery across the UAE?',
    answer:
      'Production schedules depend on the selected product, customisation requirements, and order quantity. Please message our team on WhatsApp (+971 50 645 7486) with your required date so we can confirm feasibility for your project.',
  },
];
