export const CONSENT_TEXT_VERSION = '2026-12-03-v1';

export const NON_MARKETING_SMS_CONSENT_TEXT =
  'I consent to receive non-marketing text messages from IZAD SYSTEMS regarding appointment confirmations, reminders, inquiry follow-ups, customer support, and service notifications. Message frequency may vary. Message and data rates may apply. Reply HELP for assistance or STOP to opt out.';

export const MARKETING_SMS_CONSENT_TEXT =
  'I consent to receive marketing text messages from IZAD SYSTEMS regarding special offers, discounts, promotions, and announcements at the phone number provided. Message frequency may vary. Message and data rates may apply. Reply HELP for assistance or STOP to opt out.';

export interface ContactFormInput {
  name: string;
  email: string;
  phone: string;
  businessName: string;
  message: string;
  smsNonMarketingConsent: boolean;
  smsMarketingConsent: boolean;
}

export interface ContactSubmissionPayload {
  name: string;
  email: string;
  phone: string;
  business_name: string;
  message: string;
  sms_marketing_consent: boolean;
  sms_non_marketing_consent: boolean;
  consent_timestamp: string;
  consent_source: string;
  consent_text_version: string;
}

export interface ConsentMetadataSnapshot {
  sms_marketing_consent: boolean;
  sms_non_marketing_consent: boolean;
  consent_timestamp: string;
  consent_source: string;
  consent_text_version: string;
}

export interface ContactApiResponse {
  ok: boolean;
  configured: boolean;
  message?: string;
  error?: string;
  consent_recorded?: ConsentMetadataSnapshot;
}

export function buildContactSubmissionPayload(
  input: ContactFormInput,
  consentSource?: string
): ContactSubmissionPayload {
  const source =
    consentSource ||
    (typeof window !== 'undefined' && window.location?.href
      ? window.location.href
      : 'https://izadsystems.dev/contact');

  return {
    name: input.name.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    business_name: input.businessName.trim(),
    message: input.message.trim(),
    // Strict boolean opt-in only: providing a phone number never grants SMS consent automatically.
    sms_marketing_consent: input.smsMarketingConsent === true,
    sms_non_marketing_consent: input.smsNonMarketingConsent === true,
    consent_timestamp: new Date().toISOString(),
    consent_source: source,
    consent_text_version: CONSENT_TEXT_VERSION,
  };
}

export async function submitContactForm(
  payload: ContactSubmissionPayload
): Promise<ContactApiResponse> {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    return {
      ok: false,
      configured: false,
      error:
        'CRM backend endpoint (/api/contact) is not configured or unavailable in this environment. Your inquiry was not saved automatically. Please email izadsystems@gmail.com directly.',
    };
  }

  const data = (await response.json()) as ContactApiResponse;
  return data;
}
