import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/common/PageHero';
import { COMPANY } from '@/data/company';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy | Zakir Advertising Gifts LLC',
  description:
    'Privacy policy and enquiry data handling guidelines for Zakir Advertising Gifts LLC, Naif, Dubai, UAE.',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Privacy Policy' }]}
        eyebrow="Legal & Data Handling"
        title="PRIVACY POLICY"
        description={`Information on how ${COMPANY.name} handles quotation enquiry information submitted through this website.`}
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-3xl space-y-6 px-4 text-sm leading-relaxed text-[#343A40] sm:px-6 lg:px-8">
          <div>
            <h2 className="font-display text-xl font-bold text-[#17283D]">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you complete our Quotation Enquiry Form, you provide contact and project
              information such as your name, company name, mobile number, email address, service
              category, product interest, quantity, required date, and project notes.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#17283D]">
              2. How Your Information Is Used
            </h2>
            <p className="mt-2">
              Information entered into the quotation form is formatted to help you send an
              enquiry directly to {COMPANY.name} via WhatsApp or, if configured on the deployment
              server, via email so our sales team can prepare a quotation and respond to your
              business request.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#17283D]">
              3. Essential Browser Storage
            </h2>
            <p className="mt-2">
              This website uses minimal local browser storage solely to remember whether you have
              dismissed the privacy notice banner. We do not use intrusive third-party tracking
              cookies.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#17283D]">
              4. Contact Regarding Your Enquiry
            </h2>
            <p className="mt-2">
              If you have questions regarding your enquiry information, please contact{' '}
              {COMPANY.name} ({COMPANY.location}) by phone or WhatsApp at{' '}
              <a href={COMPANY.salesPhoneHref} className="font-semibold text-[#17283D] underline">
                {COMPANY.salesPhoneDisplay}
              </a>{' '}
              or visit our{' '}
              <Link href="/contact" className="font-semibold text-[#17283D] underline">
                Contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
