export const PORTFOLIO_CATEGORIES = [
  'All',
  'Corporate Stationery',
  'Promotional Gifts',
  'Packaging',
  'Large Format Printing',
  'Exhibition Displays',
  'Vehicle Branding',
] as const;

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  description: string;
  image: string;
  imageAlt: string;
  clientSector?: string;
}

/**
 * Approved real company project photographs can be added to this array.
 * Keeping this array empty ensures no representative imagery is ever presented
 * as completed Zakir customer work, displaying the approved empty state instead.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [];
