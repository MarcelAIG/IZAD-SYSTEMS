import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function TermsPage() {
  useDocumentMeta(
    'Terms & Conditions | IZAD SYSTEMS',
    'Terms & Conditions governing use of the IZAD SYSTEMS website, services, and the IZAD SYSTEMS SMS Communications program, including STOP opt-out and HELP support.'
  );

  return (
    <div className="pt-14 md:pt-20 pb-24 min-h-screen flex flex-col bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-grow">
        <header className="mb-12 border-b border-slate-200 pb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-slate-900 font-display mb-4 leading-tight">
            Terms &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-brand-600">
              Conditions
            </span>
          </h1>
          <p className="text-slate-500 text-sm font-medium">
            Effective Date: December 3, 2026
          </p>
        </header>

        <article className="space-y-9 text-slate-600 text-base leading-relaxed font-normal">
          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display">
              Acceptance of Terms
            </h2>
            <p>
              These Terms and Conditions govern the use of the IZAD SYSTEMS website, services, and communication programs.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display">
              Services
            </h2>
            <p>
              IZAD SYSTEMS provides website development, reputation management, Google review automation, missed-call text-back, customer communication, CRM solutions, and business automation services.
            </p>
            <p>
              Specific pricing, deliverables, and service obligations may be established in separate service agreements.
            </p>
          </section>

          <section className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-6">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display">
              SMS Messaging Program
            </h2>
            <p className="font-semibold text-slate-900">
              Program name: IZAD SYSTEMS SMS Communications.
            </p>
            <p>
              By voluntarily opting into our SMS messaging program, you agree to receive text messages from IZAD SYSTEMS.
            </p>
            <p>
              Messages may include appointment confirmations, reminders, inquiry follow-ups, customer support, service notifications, and promotional communications where separate marketing consent has been provided.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display">
              SMS Consent
            </h2>
            <p>
              SMS consent is voluntary and is not a condition of purchasing or using our services. Marketing and non-marketing consent are collected separately.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display">
              Opt-Out Instructions
            </h2>
            <p>
              You may cancel the SMS service at any time by replying STOP to the number from which you received our messages.
            </p>
            <p>
              After you send STOP, you will receive a confirmation of your unsubscribe status. Following this confirmation, you will no longer receive messages under that subscription unless you opt in again.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display">
              Help and Support
            </h2>
            <p>
              If you experience issues with the messaging program, reply HELP for assistance or contact us directly at{' '}
              <a
                href="mailto:izadsystems@gmail.com"
                className="text-brand-600 hover:text-slate-900 font-semibold underline underline-offset-4 transition-colors"
              >
                izadsystems@gmail.com
              </a>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display">
              Message Frequency
            </h2>
            <p>Message frequency may vary.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display">
              Message and Data Rates
            </h2>
            <p>
              Message and data rates may apply to messages sent to or received from IZAD SYSTEMS. Contact your wireless provider for questions regarding your messaging or data plan.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display">
              Carrier Liability
            </h2>
            <p>Carriers are not liable for delayed or undelivered messages.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display">
              Privacy Policy
            </h2>
            <p>
              For information regarding how we collect, use, and protect personal information, please review our Privacy Policy:{' '}
              <Link
                to="/privacy-policy"
                className="text-brand-600 hover:text-slate-900 font-semibold underline underline-offset-4 break-all transition-colors"
              >
                https://izadsystems.dev/privacy-policy
              </Link>
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display">
              Payments and Subscriptions
            </h2>
            <p>
              Service fees, subscription terms, payment schedules, cancellation conditions, and refund policies will be communicated before purchase or established in separate service agreements.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display">
              Acceptable Use
            </h2>
            <p>
              Clients and users must not use our services for unlawful activities, unsolicited messaging, unauthorized data collection, fraud, harassment, or violations of applicable telecommunications and privacy laws.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display">
              Intellectual Property
            </h2>
            <p>
              Intellectual property ownership and usage rights relating to client deliverables may be defined in separate service agreements.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display">
              Third-Party Services
            </h2>
            <p>
              Certain services rely on third-party platforms and telecommunications providers. IZAD SYSTEMS cannot guarantee their uninterrupted availability.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display">
              Limitation of Liability
            </h2>
            <p>
              To the extent permitted by applicable law, IZAD SYSTEMS is not responsible for indirect losses resulting from circumstances outside its reasonable control. Nothing in these terms limits mandatory statutory rights.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display">
              Changes to Terms
            </h2>
            <p>These Terms and Conditions may be updated periodically.</p>
          </section>

          <section className="space-y-2 border-t border-slate-200 pt-8">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display mb-3">
              Contact Information
            </h2>
            <p className="font-semibold text-slate-900">IZAD SYSTEMS</p>
            <p>
              Email:{' '}
              <a
                href="mailto:izadsystems@gmail.com"
                className="text-brand-600 hover:text-slate-900 font-semibold underline underline-offset-4 transition-colors"
              >
                izadsystems@gmail.com
              </a>
            </p>
            <p>
              Website:{' '}
              <a
                href="https://izadsystems.dev"
                className="text-brand-600 hover:text-slate-900 font-semibold underline underline-offset-4 transition-colors"
              >
                https://izadsystems.dev
              </a>
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
