import type { Metadata } from 'next';
import '@/styles/globals.css';
import { Header } from '@/components/navigation/Header';
import { Footer } from '@/components/footer/Footer';
import { WhatsAppFloatingButton } from '@/components/buttons/WhatsAppFloatingButton';
import { ScrollToTopButton } from '@/components/buttons/ScrollToTopButton';
import { CookiePrivacyNotice } from '@/components/common/CookiePrivacyNotice';
import { COMPANY } from '@/data/company';
import { buildLocalBusinessJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: 'Zakir Advertising Gifts LLC | Advertising & Printing Dubai',
    description:
      'Zakir Advertising Gifts LLC provides office stationery, corporate gifts and large-format printing solutions in Dubai, UAE. Serving businesses since 1987.',
    path: '/',
  }),
  metadataBase: new URL(COMPANY.website),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = buildLocalBusinessJsonLd();

  return (
    <html
      lang={COMPANY.localeConfig.defaultLocale}
      dir={COMPANY.localeConfig.defaultDir}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-white text-[#343A40] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <ScrollToTopButton />
        <WhatsAppFloatingButton />
        <CookiePrivacyNotice />
      </body>
    </html>
  );
}
