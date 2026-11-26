import { COMPANY } from '@/data/company';

export interface WhatsAppEnquiryPayload {
  name?: string;
  company?: string;
  service?: string;
  product?: string;
  quantity?: string;
  requiredDate?: string;
  notes?: string;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildQuotationWhatsAppMessage(payload: WhatsAppEnquiryPayload): string {
  const lines = [
    `Hello ${COMPANY.name},`,
    '',
    'I would like to request a quotation.',
    '',
    `Name: ${payload.name?.trim() || 'Not specified'}`,
    `Company: ${payload.company?.trim() || 'Not specified'}`,
    `Service: ${payload.service?.trim() || 'Not specified'}`,
    `Product: ${payload.product?.trim() || 'Not specified'}`,
    `Quantity: ${payload.quantity?.trim() || 'Not specified'}`,
    `Required Date: ${payload.requiredDate?.trim() || 'Not specified'}`,
    '',
    'Additional Requirements:',
    payload.notes?.trim() || 'None specified',
    '',
    'Please contact me regarding this enquiry.',
  ];

  return lines.join('\n');
}

export function buildProductWhatsAppUrl(productName: string, serviceTitle?: string): string {
  const msg = buildQuotationWhatsAppMessage({
    service: serviceTitle,
    product: productName,
    notes: `Enquiring about ${productName}.`,
  });
  return buildWhatsAppUrl(msg);
}
