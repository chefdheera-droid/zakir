import Link from 'next/link';
import { COMPANY } from '@/data/company';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
}

export function BrandLogo({ variant = 'dark' }: BrandLogoProps) {
  const isLight = variant === 'light';
  const src = isLight
    ? '/images/logo/zakir_primary_logo_transparent.png'
    : '/images/logo/zakir_primary_logo_light_bg.png';

  return (
    <Link
      href="/"
      aria-label={`${COMPANY.name} — Home`}
      className="group inline-flex shrink-0 items-center"
    >
      <img
        src={src}
        alt={COMPANY.name}
        className="h-9 w-auto object-contain sm:h-11"
      />
    </Link>
  );
}
