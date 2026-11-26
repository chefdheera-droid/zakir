'use client';

import { useState, useEffect } from 'react';
import { MessageCircle, Mail, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import {
  validateEnquiryForm,
  type EnquiryFormValues,
  type EnquiryFormErrors,
} from '@/lib/validation';
import { buildQuotationWhatsAppMessage, buildWhatsAppUrl } from '@/lib/whatsapp';
import { PRODUCTS } from '@/data/products';

interface QuotationFormClientProps {
  initialService?: string;
  initialProduct?: string;
}

const SERVICE_OPTIONS = [
  'Office Stationery',
  'Corporate Gifts',
  'Large Format Printing',
  'Other Enquiry',
];

export function QuotationFormClient({
  initialService,
  initialProduct,
}: QuotationFormClientProps) {
  const validService = SERVICE_OPTIONS.includes(initialService ?? '')
    ? (initialService as string)
    : 'Office Stationery';

  const [values, setValues] = useState<EnquiryFormValues>({
    fullName: '',
    companyName: '',
    mobileNumber: '',
    emailAddress: '',
    serviceRequired: validService,
    productRequired: initialProduct ?? '',
    quantity: '',
    requiredDate: '',
    additionalRequirements: '',
    websiteHoneypot: '',
  });

  const [errors, setErrors] = useState<EnquiryFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'whatsapp-ready' | 'email-sent' | 'error';
    text: string;
    whatsappUrl?: string;
  } | null>(null);

  useEffect(() => {
    if (initialService && SERVICE_OPTIONS.includes(initialService)) {
      setValues((prev) => ({ ...prev, serviceRequired: initialService }));
    }
    if (initialProduct) {
      setValues((prev) => ({ ...prev, productRequired: initialProduct }));
    }
  }, [initialService, initialProduct]);

  const updateField = <K extends keyof EnquiryFormValues>(
    field: K,
    value: EnquiryFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const getInputClassName = (hasError: boolean) =>
    `w-full rounded-md border px-3.5 py-2.5 text-sm text-[#343A40] focus:bg-white focus:outline-none ${
      hasError
        ? 'border-red-500 bg-red-50/40 ring-1 ring-red-500/30 focus:border-red-600'
        : 'border-[#17283D]/20 bg-[#F4F5F6]/50 focus:border-[#17283D]'
    }`;

  const buildCurrentWhatsAppUrl = () => {
    const message = buildQuotationWhatsAppMessage({
      name: values.fullName,
      company: values.companyName,
      service: values.serviceRequired,
      product: values.productRequired,
      quantity: values.quantity,
      requiredDate: values.requiredDate,
      notes: `${values.additionalRequirements}${
        values.mobileNumber ? `\nMobile: ${values.mobileNumber}` : ''
      }${values.emailAddress ? `\nEmail: ${values.emailAddress}` : ''}`,
    });
    return buildWhatsAppUrl(message);
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (values.websiteHoneypot.trim() !== '') {
      return;
    }

    const validationErrors = validateEnquiryForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatusMessage({
        type: 'error',
        text: 'Please review the highlighted fields before sending your quotation request.',
      });
      return;
    }

    const url = buildCurrentWhatsAppUrl();
    setStatusMessage({
      type: 'whatsapp-ready',
      text: 'Your quotation enquiry has been formatted for WhatsApp. If WhatsApp did not open automatically, click the button below.',
      whatsappUrl: url,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleEmailSubmit = async () => {
    if (values.websiteHoneypot.trim() !== '') {
      return;
    }

    const validationErrors = validateEnquiryForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatusMessage({
        type: 'error',
        text: 'Please review the highlighted fields before submitting.',
      });
      return;
    }

    setSubmitting(true);
    setStatusMessage(null);

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as {
        delivered?: boolean;
        message?: string;
      };

      if (response.ok && data.delivered) {
        setStatusMessage({
          type: 'email-sent',
          text:
            data.message ||
            'Your enquiry has been sent via email. Our sales team will review it shortly.',
        });
      } else {
        const url = buildCurrentWhatsAppUrl();
        setStatusMessage({
          type: 'whatsapp-ready',
          text:
            data.message ||
            'Direct email delivery is not configured on this server. Please send your formatted enquiry via WhatsApp below.',
          whatsappUrl: url,
        });
      }
    } catch {
      const url = buildCurrentWhatsAppUrl();
      setStatusMessage({
        type: 'whatsapp-ready',
        text: 'Unable to reach the email endpoint. Please use WhatsApp below to send your enquiry immediately.',
        whatsappUrl: url,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      id="quote-form"
      onSubmit={handleWhatsAppSubmit}
      noValidate
      className="rounded-xl border border-[#17283D]/15 bg-white p-6 shadow-sm sm:p-8"
    >
      <h2 className="font-display text-2xl font-bold text-[#17283D]">
        Quotation Enquiry Form
      </h2>
      <p className="mt-1.5 text-sm text-[#343A40]/80">
        Complete your project details below to send an instant quotation request via WhatsApp or
        submit through the website form.
      </p>

      {/* Honeypot Spam Protection */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website-honeypot">Leave this field empty</label>
        <input
          id="website-honeypot"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.websiteHoneypot}
          onChange={(e) => updateField('websiteHoneypot', e.target.value)}
        />
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {/* 1. Full Name */}
        <div>
          <label
            htmlFor="fullName"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#17283D]"
          >
            1. Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            value={values.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
            placeholder="Your full name"
            className={getInputClassName(Boolean(errors.fullName))}
          />
          {errors.fullName && (
            <p id="fullName-error" className="mt-1 text-xs font-medium text-red-600">
              {errors.fullName}
            </p>
          )}
        </div>

        {/* 2. Company Name */}
        <div>
          <label
            htmlFor="companyName"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#17283D]"
          >
            2. Company Name *
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            required
            aria-invalid={Boolean(errors.companyName)}
            aria-describedby={errors.companyName ? 'companyName-error' : undefined}
            value={values.companyName}
            onChange={(e) => updateField('companyName', e.target.value)}
            placeholder="Your company or organisation"
            className={getInputClassName(Boolean(errors.companyName))}
          />
          {errors.companyName && (
            <p id="companyName-error" className="mt-1 text-xs font-medium text-red-600">
              {errors.companyName}
            </p>
          )}
        </div>

        {/* 3. Mobile Number */}
        <div>
          <label
            htmlFor="mobileNumber"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#17283D]"
          >
            3. Mobile Number *
          </label>
          <input
            id="mobileNumber"
            name="mobileNumber"
            type="tel"
            required
            aria-invalid={Boolean(errors.mobileNumber)}
            aria-describedby={errors.mobileNumber ? 'mobileNumber-error' : undefined}
            value={values.mobileNumber}
            onChange={(e) => updateField('mobileNumber', e.target.value)}
            placeholder="+971 50 000 0000"
            className={getInputClassName(Boolean(errors.mobileNumber))}
          />
          {errors.mobileNumber && (
            <p id="mobileNumber-error" className="mt-1 text-xs font-medium text-red-600">
              {errors.mobileNumber}
            </p>
          )}
        </div>

        {/* 4. Email Address */}
        <div>
          <label
            htmlFor="emailAddress"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#17283D]"
          >
            4. Email Address *
          </label>
          <input
            id="emailAddress"
            name="emailAddress"
            type="email"
            required
            aria-invalid={Boolean(errors.emailAddress)}
            aria-describedby={errors.emailAddress ? 'emailAddress-error' : undefined}
            value={values.emailAddress}
            onChange={(e) => updateField('emailAddress', e.target.value)}
            placeholder="name@company.ae"
            className={getInputClassName(Boolean(errors.emailAddress))}
          />
          {errors.emailAddress && (
            <p id="emailAddress-error" className="mt-1 text-xs font-medium text-red-600">
              {errors.emailAddress}
            </p>
          )}
        </div>

        {/* 5. Service Required */}
        <div>
          <label
            htmlFor="serviceRequired"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#17283D]"
          >
            5. Service Required *
          </label>
          <select
            id="serviceRequired"
            name="serviceRequired"
            aria-invalid={Boolean(errors.serviceRequired)}
            value={values.serviceRequired}
            onChange={(e) => updateField('serviceRequired', e.target.value)}
            className={getInputClassName(Boolean(errors.serviceRequired))}
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.serviceRequired && (
            <p className="mt-1 text-xs font-medium text-red-600">{errors.serviceRequired}</p>
          )}
        </div>

        {/* 6. Product Required */}
        <div>
          <label
            htmlFor="productRequired"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#17283D]"
          >
            6. Product Required
          </label>
          <input
            id="productRequired"
            name="productRequired"
            list="zakir-product-suggestions"
            value={values.productRequired}
            onChange={(e) => updateField('productRequired', e.target.value)}
            placeholder="e.g. Visiting Cards, Gift Sets, Banners"
            className={getInputClassName(false)}
          />
          <datalist id="zakir-product-suggestions">
            {PRODUCTS.map((p) => (
              <option key={p.id} value={p.name} />
            ))}
          </datalist>
        </div>

        {/* 7. Quantity */}
        <div>
          <label
            htmlFor="quantity"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#17283D]"
          >
            7. Quantity *
          </label>
          <input
            id="quantity"
            name="quantity"
            type="text"
            required
            aria-invalid={Boolean(errors.quantity)}
            aria-describedby={errors.quantity ? 'quantity-error' : undefined}
            value={values.quantity}
            onChange={(e) => updateField('quantity', e.target.value)}
            placeholder="e.g. 500 units or 10 sets"
            className={getInputClassName(Boolean(errors.quantity))}
          />
          {errors.quantity && (
            <p id="quantity-error" className="mt-1 text-xs font-medium text-red-600">
              {errors.quantity}
            </p>
          )}
        </div>

        {/* 8. Required Date */}
        <div>
          <label
            htmlFor="requiredDate"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#17283D]"
          >
            8. Required Date
          </label>
          <input
            id="requiredDate"
            name="requiredDate"
            type="date"
            value={values.requiredDate}
            onChange={(e) => updateField('requiredDate', e.target.value)}
            className={getInputClassName(false)}
          />
        </div>
      </div>

      {/* 9. Additional Requirements */}
      <div className="mt-5">
        <label
          htmlFor="additionalRequirements"
          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#17283D]"
        >
          9. Additional Requirements
        </label>
        <textarea
          id="additionalRequirements"
          name="additionalRequirements"
          rows={4}
          value={values.additionalRequirements}
          onChange={(e) => updateField('additionalRequirements', e.target.value)}
          placeholder="Share sizes, branding preferences, artwork availability, or delivery location in the UAE..."
          className={getInputClassName(false)}
        />
      </div>

      {/* Status Alert */}
      {statusMessage && (
        <div
          role="status"
          className={`mt-5 rounded-md border p-4 text-sm ${
            statusMessage.type === 'error'
              ? 'border-red-200 bg-red-50 text-red-800'
              : 'border-emerald-200 bg-emerald-50 text-emerald-900'
          }`}
        >
          <div className="flex items-start gap-2.5">
            {statusMessage.type === 'error' ? (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <div>
              <p>{statusMessage.text}</p>
              {statusMessage.whatsappUrl && (
                <a
                  href={statusMessage.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex items-center gap-2 rounded-md bg-[#1E7E48] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#176539]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Open Formatted WhatsApp Enquiry</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Primary WhatsApp Action + Optional Email Server Delivery */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-md bg-[#1E7E48] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#176539]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Send Enquiry via WhatsApp</span>
        </button>

        <button
          type="button"
          disabled={submitting}
          onClick={handleEmailSubmit}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-md border border-[#17283D]/25 bg-[#F4F5F6] px-5 py-3.5 text-sm font-semibold text-[#17283D] transition hover:bg-[#17283D] hover:text-white disabled:opacity-60"
        >
          {submitting ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Mail className="h-4 w-4" aria-hidden="true" />
          )}
          <span>Submit Website Form</span>
        </button>
      </div>
    </form>
  );
}
