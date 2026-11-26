# Zakir Advertising Gifts LLC — Corporate Website

Official B2B corporate website for **Zakir Advertising Gifts LLC** (Naif, Dubai, United Arab Emirates — Established 1987).

Built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, and **Lucide Icons**.

---

## 1. Project Folder Structure

```text
├── public/
│   └── images/
│       ├── hero/                 # Hero showcase photography
│       ├── logo/                 # Place official company logo file here when approved
│       ├── portfolio/            # Place approved real customer project photos here
│       ├── products/             # Representative product category photography
│       └── services/             # Division photography for the 3 core services
├── src/
│   ├── app/
│   │   ├── about-us/             # /about-us
│   │   ├── api/enquiry/          # POST /api/enquiry (optional server email delivery)
│   │   ├── contact/              # /contact (WhatsApp, phone, maps search, enquiry form)
│   │   ├── faq/                  # /faq (searchable topic-filtered FAQ accordion)
│   │   ├── portfolio/            # /portfolio (category filters + approved empty state)
│   │   ├── privacy-policy/       # /privacy-policy
│   │   ├── products/             # /products (filterable & searchable catalogue + modals)
│   │   ├── services/             # /services + /services/[slug] detail pages
│   │   ├── layout.tsx            # Global layout, Inter/Manrope fonts, LocalBusiness JSON-LD
│   │   ├── not-found.tsx         # Custom 404 page
│   │   ├── page.tsx              # Homepage (/)
│   │   ├── robots.ts             # /robots.txt
│   │   └── sitemap.ts            # /sitemap.xml
│   ├── components/
│   │   ├── buttons/              # WhatsApp floating CTA, Scroll-to-top button
│   │   ├── common/               # BrandLogo, Breadcrumbs, PageHero, FinalCtaSection, FAQ, Notice
│   │   ├── footer/               # Global Footer
│   │   ├── forms/                # QuotationFormClient (validation, honeypot, WhatsApp + API)
│   │   ├── navigation/           # Sticky Header + mobile drawer
│   │   ├── portfolio/            # PortfolioGalleryClient
│   │   └── products/             # ProductCatalogueClient + detail modal
│   ├── data/
│   │   ├── company.ts            # Central business config (phone, WhatsApp, location, sectors)
│   │   ├── faqs.ts               # Searchable FAQ entries
│   │   ├── navigation.ts         # Top navigation links
│   │   ├── portfolio.ts          # Portfolio projects array (empty until real photos supplied)
│   │   ├── products.ts           # Confirmed product catalogue & suggested future categories
│   │   └── services.ts           # 3 core service divisions
│   ├── lib/
│   │   ├── seo.ts                # Per-page metadata builder & LocalBusiness JSON-LD
│   │   ├── validation.ts         # Enquiry form validation
│   │   └── whatsapp.ts           # Encoded WhatsApp enquiry message generator
│   └── styles/
│       └── globals.css           # Brand color tokens & typography setup
├── .env.example
├── next.config.ts
└── package.json
```

---

## 2. Installation & Local Development

### Prerequisites
- **Node.js 20+** (verified on Node v24.16.0)
- **npm**

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

### Production Build & Verification
```bash
npm run build
npm run start
```

---

## 3. Central Business Configuration

All verified company details are stored in a single editable file: `src/data/company.ts`.
- Company Name: `Zakir Advertising Gifts LLC`
- Location: `Naif, Dubai, United Arab Emirates`
- Established: `1987`
- Sales Mobile & WhatsApp: `+971 50 645 7486` (`https://wa.me/971506457486`)
- Future Arabic RTL readiness: `localeConfig` (`defaultLocale: 'en'`, `futureLocales: ['en', 'ar']`, `defaultDir: 'ltr'`) in `src/data/company.ts` and `src/app/layout.tsx`.

---

## 4. Environment Variables (Optional Email Delivery)

By default, the Quotation Enquiry Form routes enquiries directly via **WhatsApp** (`https://wa.me/971506457486`) with full field validation and spam protection (honeypot field). No credentials are stored in source code.

To also enable direct website email delivery via Resend in `src/app/api/enquiry/route.ts`, copy `.env.example` to `.env.local` and set:

```env
RESEND_API_KEY=your_resend_api_key
ENQUIRY_RECIPIENT_EMAIL=verified_sales_inbox@zakirsadv.com
ENQUIRY_FROM_EMAIL=website@zakirsadv.com
```

If these variables are not set, the API returns HTTP `501` and directs the user to submit via WhatsApp without falsely reporting an email send.

---

## 5. Deployment Instructions (`https://zakirsadv.com/`)

1. Push the repository to your Git provider (GitHub, GitLab, or Bitbucket).
2. Deploy to **Vercel** (recommended for Next.js App Router) or a Node.js hosting environment supporting `next build` & `next start`.
3. Add any optional environment variables in your hosting dashboard.
4. Point the existing `https://zakirsadv.com/` DNS record only when approved to go live (no DNS or domain settings are modified by this codebase).

---

## 6. Image Asset Replacement & Portfolio Updates

- **Official Logo**: Place the official logo image inside `public/images/logo/` and update `src/components/common/BrandLogo.tsx` (and palette tokens in `src/styles/globals.css` if the official logo uses different brand colors).
- **Product & Service Images**: Replace files in `public/images/hero/`, `public/images/services/`, and `public/images/products/` keeping matching filenames or updating paths in `src/data/services.ts` and `src/data/products.ts`.
- **Real Portfolio Projects**: Add approved customer project photographs to `public/images/portfolio/` and register entries in `PORTFOLIO_PROJECTS` inside `src/data/portfolio.ts`. Until populated, `/portfolio` displays the approved placeholder message.
- **Additional Catalogue Items**: `SUGGESTED_FUTURE_CATEGORIES` (`Pens`, `Mugs`, `Notebooks`, `Bags`, `Trophies`, `Apparel`) is stored in `src/data/products.ts` and excluded from live display until management approval.

---

## 7. SEO Configuration

- **Domain & Canonical URLs**: Configured to `https://zakirsadv.com/` via `src/lib/seo.ts` and `src/app/layout.tsx`.
- **Per-Page Metadata**: Every page exports tailored `title`, `description`, `openGraph`, and canonical tags.
- **Sitemap & Robots**: Generated dynamically at `/sitemap.xml` (`src/app/sitemap.ts`) and `/robots.txt` (`src/app/robots.ts`).
- **Structured Data**: `LocalBusiness` JSON-LD injected in `src/app/layout.tsx` using only verified business information (`Zakir Advertising Gifts LLC`, `Naif, Dubai`, `+971 50 645 7486`, `foundingDate: 1987`).

---

## 8. Missing Company Information Requiring Management Approval

Before final production launch on `https://zakirsadv.com/`, confirm the following items with management:
1. **Official High-Resolution Company Logo** (SVG/PNG) and confirmation of final brand color palette.
2. **Official Sales Email Address** (for form email routing and optional display).
3. **Exact Street / Building Address & Verified Google Maps Pin** in Naif, Dubai (if more specific than `Naif, Dubai, United Arab Emirates`).
4. **Confirmed Business Operating Hours**.
5. **Approved Real Customer Project Photographs** for `/portfolio`.
6. **Approval of Suggested Future Catalogue Categories**: Pens, Mugs, Notebooks, Bags, Trophies, and Apparel (`src/data/products.ts`).
7. **Approved Product Specifications, Minimum Quantities, or Turnaround Policies** (if management wishes to publish them).
8. **Official Social Media URLs** (LinkedIn, Instagram, etc., if active).
