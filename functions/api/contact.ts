export interface ContactEnv {
  GHL_WEBHOOK_URL?: string;
  GHL_API_KEY?: string;
  GHL_LOCATION_ID?: string;
  GHL_FIELD_SMS_MARKETING?: string;
  GHL_FIELD_SMS_NON_MARKETING?: string;
  GHL_FIELD_CONSENT_TIMESTAMP?: string;
  GHL_FIELD_CONSENT_SOURCE?: string;
  GHL_FIELD_CONSENT_TEXT_VERSION?: string;
}

interface PagesContext {
  request: Request;
  env: ContactEnv;
}

export interface NormalizedContactRecord {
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
  sms_automation_policy: {
    allow_marketing_sms: boolean;
    allow_non_marketing_sms: boolean;
  };
}

export interface ContactHandlerResult {
  status: number;
  body: {
    ok: boolean;
    configured: boolean;
    message?: string;
    error?: string;
    consent_recorded?: {
      sms_marketing_consent: boolean;
      sms_non_marketing_consent: boolean;
      consent_timestamp: string;
      consent_source: string;
      consent_text_version: string;
    };
  };
}

const DEFAULT_CONSENT_TEXT_VERSION = '2026-12-03-v1';

function asTrimmedString(value: unknown, maxLen = 2000): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function isValidIsoTimestamp(value: string): boolean {
  if (!value) return false;
  const parsed = Date.parse(value);
  return !Number.isNaN(parsed);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function handleContactPayload(
  rawBody: unknown,
  env: ContactEnv
): Promise<ContactHandlerResult> {
  if (!rawBody || typeof rawBody !== 'object') {
    return {
      status: 400,
      body: {
        ok: false,
        configured: Boolean(
          env.GHL_WEBHOOK_URL || (env.GHL_API_KEY && env.GHL_LOCATION_ID)
        ),
        error: 'Invalid JSON request payload.',
      },
    };
  }

  const input = rawBody as Record<string, unknown>;
  const name = asTrimmedString(input.name, 160);
  const email = asTrimmedString(input.email, 254);
  const phone = asTrimmedString(input.phone, 40);
  const businessName = asTrimmedString(input.business_name, 200);
  const message = asTrimmedString(input.message, 4000);

  // Strict boolean enforcement: never infer SMS consent from phone number or truthy strings.
  const smsMarketingConsent = input.sms_marketing_consent === true;
  const smsNonMarketingConsent = input.sms_non_marketing_consent === true;

  const rawTimestamp = asTrimmedString(input.consent_timestamp, 64);
  const consentTimestamp = isValidIsoTimestamp(rawTimestamp)
    ? new Date(rawTimestamp).toISOString()
    : new Date().toISOString();

  const consentSource =
    asTrimmedString(input.consent_source, 500) ||
    'https://izadsystems.dev/contact';
  const consentTextVersion =
    asTrimmedString(input.consent_text_version, 64) ||
    DEFAULT_CONSENT_TEXT_VERSION;

  const isConfigured = Boolean(
    env.GHL_WEBHOOK_URL || (env.GHL_API_KEY && env.GHL_LOCATION_ID)
  );

  if (!name || !email || !message) {
    return {
      status: 400,
      body: {
        ok: false,
        configured: isConfigured,
        error: 'Name, email address, and message are required.',
      },
    };
  }

  if (!isValidEmail(email)) {
    return {
      status: 400,
      body: {
        ok: false,
        configured: isConfigured,
        error: 'Please enter a valid email address.',
      },
    };
  }

  const record: NormalizedContactRecord = {
    name,
    email,
    phone,
    business_name: businessName,
    message,
    sms_marketing_consent: smsMarketingConsent,
    sms_non_marketing_consent: smsNonMarketingConsent,
    consent_timestamp: consentTimestamp,
    consent_source: consentSource,
    consent_text_version: consentTextVersion,
    sms_automation_policy: {
      allow_marketing_sms: smsMarketingConsent,
      allow_non_marketing_sms: smsNonMarketingConsent,
    },
  };

  const consentSnapshot = {
    sms_marketing_consent: record.sms_marketing_consent,
    sms_non_marketing_consent: record.sms_non_marketing_consent,
    consent_timestamp: record.consent_timestamp,
    consent_source: record.consent_source,
    consent_text_version: record.consent_text_version,
  };

  // Option A: GoHighLevel Inbound Webhook (server-side secret URL only)
  if (env.GHL_WEBHOOK_URL) {
    try {
      const ghlRes = await fetch(env.GHL_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record),
      });

      if (!ghlRes.ok) {
        return {
          status: 502,
          body: {
            ok: false,
            configured: true,
            error:
              'Unable to deliver inquiry to GoHighLevel CRM right now. Please email izadsystems@gmail.com directly.',
          },
        };
      }

      return {
        status: 200,
        body: {
          ok: true,
          configured: true,
          message: 'Thank you. Your inquiry has been received.',
          consent_recorded: consentSnapshot,
        },
      };
    } catch {
      return {
        status: 502,
        body: {
          ok: false,
          configured: true,
          error:
            'Unable to reach GoHighLevel CRM right now. Please email izadsystems@gmail.com directly.',
        },
      };
    }
  }

  // Option B: GoHighLevel v2 Contacts Upsert API (server-side API key + Location ID)
  if (env.GHL_API_KEY && env.GHL_LOCATION_ID) {
    const tags: string[] = ['website-contact-form'];
    // Never add opt-in tags unless the corresponding checkbox was explicitly checked.
    if (record.sms_non_marketing_consent) {
      tags.push('sms-non-marketing-opted-in');
    }
    if (record.sms_marketing_consent) {
      tags.push('sms-marketing-opted-in');
    }
    if (!record.sms_non_marketing_consent && !record.sms_marketing_consent) {
      tags.push('sms-not-opted-in');
    }

    const customFields: Array<{ id: string; field_value: string | boolean }> = [];
    if (env.GHL_FIELD_SMS_MARKETING) {
      customFields.push({
        id: env.GHL_FIELD_SMS_MARKETING,
        field_value: String(record.sms_marketing_consent),
      });
    }
    if (env.GHL_FIELD_SMS_NON_MARKETING) {
      customFields.push({
        id: env.GHL_FIELD_SMS_NON_MARKETING,
        field_value: String(record.sms_non_marketing_consent),
      });
    }
    if (env.GHL_FIELD_CONSENT_TIMESTAMP) {
      customFields.push({
        id: env.GHL_FIELD_CONSENT_TIMESTAMP,
        field_value: record.consent_timestamp,
      });
    }
    if (env.GHL_FIELD_CONSENT_SOURCE) {
      customFields.push({
        id: env.GHL_FIELD_CONSENT_SOURCE,
        field_value: record.consent_source,
      });
    }
    if (env.GHL_FIELD_CONSENT_TEXT_VERSION) {
      customFields.push({
        id: env.GHL_FIELD_CONSENT_TEXT_VERSION,
        field_value: record.consent_text_version,
      });
    }

    const upsertBody: Record<string, unknown> = {
      locationId: env.GHL_LOCATION_ID,
      name: record.name,
      email: record.email,
      source: record.consent_source,
      tags,
    };

    if (record.phone) upsertBody.phone = record.phone;
    if (record.business_name) upsertBody.companyName = record.business_name;
    if (customFields.length > 0) upsertBody.customFields = customFields;

    try {
      const ghlRes = await fetch(
        'https://services.leadconnectorhq.com/contacts/upsert',
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${env.GHL_API_KEY}`,
            Version: '2021-07-28',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(upsertBody),
        }
      );

      if (!ghlRes.ok) {
        return {
          status: 502,
          body: {
            ok: false,
            configured: true,
            error:
              'Unable to save contact record to GoHighLevel CRM right now. Please email izadsystems@gmail.com directly.',
          },
        };
      }

      return {
        status: 200,
        body: {
          ok: true,
          configured: true,
          message: 'Thank you. Your inquiry has been received.',
          consent_recorded: consentSnapshot,
        },
      };
    } catch {
      return {
        status: 502,
        body: {
          ok: false,
          configured: true,
          error:
            'Unable to reach GoHighLevel CRM right now. Please email izadsystems@gmail.com directly.',
        },
      };
    }
  }

  // Do NOT simulate a successful CRM integration when GoHighLevel is not configured.
  return {
    status: 503,
    body: {
      ok: false,
      configured: false,
      error:
        'GoHighLevel CRM integration is not configured yet on the server. Your submission was validated, but no contact record was stored. Please email izadsystems@gmail.com directly or book a call below.',
      consent_recorded: consentSnapshot,
    },
  };
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  let rawBody: unknown = null;
  try {
    rawBody = await context.request.json();
  } catch {
    return new Response(
      JSON.stringify({
        ok: false,
        configured: Boolean(
          context.env.GHL_WEBHOOK_URL ||
            (context.env.GHL_API_KEY && context.env.GHL_LOCATION_ID)
        ),
        error: 'Malformed JSON body.',
      }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }

  const result = await handleContactPayload(rawBody, context.env);
  return new Response(JSON.stringify(result.body), {
    status: result.status,
    headers: { 'Content-Type': 'application/json' },
  });
}
