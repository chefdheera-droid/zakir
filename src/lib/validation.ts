export interface EnquiryFormValues {
  fullName: string;
  companyName: string;
  mobileNumber: string;
  emailAddress: string;
  serviceRequired: string;
  productRequired: string;
  quantity: string;
  requiredDate: string;
  additionalRequirements: string;
  websiteHoneypot: string;
}

export type EnquiryFormErrors = Partial<Record<keyof EnquiryFormValues, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d][\d\s\-()]{6,20}$/;

export function validateEnquiryForm(values: EnquiryFormValues): EnquiryFormErrors {
  const errors: EnquiryFormErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!values.companyName.trim() || values.companyName.trim().length < 2) {
    errors.companyName = 'Please enter your company or organisation name.';
  }

  if (!values.mobileNumber.trim() || !PHONE_REGEX.test(values.mobileNumber.trim())) {
    errors.mobileNumber = 'Please enter a valid mobile or telephone number.';
  }

  if (!values.emailAddress.trim() || !EMAIL_REGEX.test(values.emailAddress.trim())) {
    errors.emailAddress = 'Please enter a valid email address.';
  }

  if (!values.serviceRequired.trim()) {
    errors.serviceRequired = 'Please select a service category.';
  }

  if (!values.quantity.trim()) {
    errors.quantity = 'Please enter an estimated quantity.';
  }

  return errors;
}
