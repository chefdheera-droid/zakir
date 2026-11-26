import { NextResponse } from 'next/server';
import { validateEnquiryForm, type EnquiryFormValues } from '@/lib/validation';

/**
 * Operational enquiry route.
 * Only reports email delivery as succeeded when an approved outbound email provider
 * (e.g., Resend via RESEND_API_KEY + ENQUIRY_RECIPIENT_EMAIL) is configured in env vars.
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as EnquiryFormValues;

    if (body.websiteHoneypot && body.websiteHoneypot.trim() !== '') {
      return NextResponse.json(
        { delivered: false, message: 'Submission rejected.' },
        { status: 400 }
      );
    }

    const errors = validateEnquiryForm(body);
    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { delivered: false, message: 'Validation failed.', errors },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const recipientEmail = process.env.ENQUIRY_RECIPIENT_EMAIL;
    const fromEmail = process.env.ENQUIRY_FROM_EMAIL;

    if (!resendApiKey || !recipientEmail || !fromEmail) {
      return NextResponse.json(
        {
          delivered: false,
          message:
            'Email delivery requires server environment configuration. Please send your quotation request directly via WhatsApp.',
        },
        { status: 501 }
      );
    }

    const textBody = [
      `New B2B Quotation Enquiry`,
      `Name: ${body.fullName}`,
      `Company: ${body.companyName}`,
      `Mobile: ${body.mobileNumber}`,
      `Email: ${body.emailAddress}`,
      `Service: ${body.serviceRequired}`,
      `Product: ${body.productRequired || 'Not specified'}`,
      `Quantity: ${body.quantity}`,
      `Required Date: ${body.requiredDate || 'Not specified'}`,
      `Additional Requirements: ${body.additionalRequirements || 'None'}`,
    ].join('\n');

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [recipientEmail],
        reply_to: body.emailAddress,
        subject: `Quotation Enquiry — ${body.companyName} (${body.serviceRequired})`,
        text: textBody,
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        {
          delivered: false,
          message:
            'Email service returned an error. Please use WhatsApp to reach our sales desk immediately.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      delivered: true,
      message: 'Thank you. Your quotation enquiry has been sent to our sales team.',
    });
  } catch {
    return NextResponse.json(
      {
        delivered: false,
        message: 'Unable to process form submission. Please send your enquiry via WhatsApp.',
      },
      { status: 500 }
    );
  }
}
