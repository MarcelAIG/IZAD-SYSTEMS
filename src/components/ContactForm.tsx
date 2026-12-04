import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import {
  MARKETING_SMS_CONSENT_TEXT,
  NON_MARKETING_SMS_CONSENT_TEXT,
  buildContactSubmissionPayload,
  submitContactForm,
  type ContactApiResponse,
} from '../lib/contactForm';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [message, setMessage] = useState('');

  // Mandatory A2P 10DLC compliance: both consent checkboxes are unchecked by default and strictly optional.
  const [smsNonMarketingConsent, setSmsNonMarketingConsent] = useState(false);
  const [smsMarketingConsent, setSmsMarketingConsent] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<ContactApiResponse | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setResult(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setResult({
        ok: false,
        configured: true,
        error: 'Please complete your name, email address, and message.',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = buildContactSubmissionPayload({
        name,
        email,
        phone,
        businessName,
        message,
        smsNonMarketingConsent,
        smsMarketingConsent,
      });

      const response = await submitContactForm(payload);
      setResult(response);

      if (response.ok) {
        setName('');
        setEmail('');
        setPhone('');
        setBusinessName('');
        setMessage('');
        setSmsNonMarketingConsent(false);
        setSmsMarketingConsent(false);
      }
    } catch {
      setResult({
        ok: false,
        configured: false,
        error:
          'Unable to submit the form right now. Please email izadsystems@gmail.com directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-12 sm:mt-14">
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-[0_12px_40px_rgba(15,23,42,0.06)] p-6 sm:p-10">
        <div className="mb-7 text-left">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 font-display mb-2">
            Send Us a Message
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Tell us about your business and what you want to build. We will follow up directly.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 text-left" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-sm font-semibold text-slate-800 mb-1.5"
              >
                Full Name <span className="text-brand-600">*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-sm font-semibold text-slate-800 mb-1.5"
              >
                Email Address <span className="text-brand-600">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="contact-phone"
                className="block text-sm font-semibold text-slate-800 mb-1.5"
              >
                Phone Number <span className="text-slate-400 font-normal">(Optional)</span>
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 123-4567"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition"
              />
            </div>

            <div>
              <label
                htmlFor="contact-business"
                className="block text-sm font-semibold text-slate-800 mb-1.5"
              >
                Business Name <span className="text-slate-400 font-normal">(Optional)</span>
              </label>
              <input
                id="contact-business"
                name="business_name"
                type="text"
                autoComplete="organization"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="Your business name"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-sm font-semibold text-slate-800 mb-1.5"
            >
              Message <span className="text-brand-600">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us about your website, Google reviews, or automation goals..."
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition resize-y"
            />
          </div>

          {/* Separate Optional A2P 10DLC SMS Consent Checkboxes (Unchecked by default) */}
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <input
                id="sms-non-marketing-consent"
                name="sms_non_marketing_consent"
                type="checkbox"
                checked={smsNonMarketingConsent}
                onChange={(e) => setSmsNonMarketingConsent(e.target.checked)}
                className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 text-brand-500 focus:ring-brand-500 cursor-pointer accent-brand-500"
              />
              <label
                htmlFor="sms-non-marketing-consent"
                className="text-xs sm:text-sm text-slate-700 leading-relaxed cursor-pointer select-none"
              >
                {NON_MARKETING_SMS_CONSENT_TEXT}
              </label>
            </div>

            <div className="flex items-start gap-3">
              <input
                id="sms-marketing-consent"
                name="sms_marketing_consent"
                type="checkbox"
                checked={smsMarketingConsent}
                onChange={(e) => setSmsMarketingConsent(e.target.checked)}
                className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 text-brand-500 focus:ring-brand-500 cursor-pointer accent-brand-500"
              />
              <label
                htmlFor="sms-marketing-consent"
                className="text-xs sm:text-sm text-slate-700 leading-relaxed cursor-pointer select-none"
              >
                {MARKETING_SMS_CONSENT_TEXT}
              </label>
            </div>

            <p className="text-xs text-slate-500 font-medium pt-1">
              SMS consent is optional and is not a condition of purchase.
            </p>
          </div>

          {result && (
            <div
              role={result.ok ? 'status' : 'alert'}
              className={`rounded-xl border p-4 text-sm leading-relaxed flex items-start gap-3 ${
                result.ok
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : result.configured === false
                  ? 'border-amber-200 bg-amber-50 text-amber-950'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {result.ok ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle
                  className={`w-5 h-5 shrink-0 mt-0.5 ${
                    result.configured === false ? 'text-amber-600' : 'text-red-600'
                  }`}
                />
              )}
              <div>
                <p className="font-medium">{result.ok ? result.message : result.error}</p>
                {!result.ok && result.configured === false && (
                  <p className="mt-1.5 text-xs text-amber-900">
                    Direct email:{' '}
                    <a
                      href="mailto:izadsystems@gmail.com"
                      className="font-semibold underline underline-offset-2"
                    >
                      izadsystems@gmail.com
                    </a>
                  </p>
                )}
              </div>
            </div>
          )}

          <div className="pt-1 flex flex-col items-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-500 text-white border-2 border-brand-500 hover:bg-white hover:text-brand-600 hover:border-brand-500 disabled:opacity-60 disabled:cursor-not-allowed px-12 py-3.5 rounded-full text-sm sm:text-base font-bold uppercase tracking-[0.06em] transition-colors duration-150 cursor-pointer"
            >
              {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs sm:text-sm text-slate-500">
              <Link
                to="/privacy-policy"
                className="text-slate-600 hover:text-brand-600 font-medium hover:underline underline-offset-4 transition-colors"
              >
                Privacy Policy
              </Link>
              <span aria-hidden="true" className="text-slate-300">
                |
              </span>
              <Link
                to="/terms-and-conditions"
                className="text-slate-600 hover:text-brand-600 font-medium hover:underline underline-offset-4 transition-colors"
              >
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
