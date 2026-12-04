import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function PrivacyPage() {
  useDocumentMeta(
    'Privacy Policy | IZAD SYSTEMS',
    'Privacy Policy for IZAD SYSTEMS covering personal information collection, SMS communications and consent, third-party mobile data restrictions, cookies, and GDPR privacy rights.'
  );

  return (
    <div className="pt-14 md:pt-20 pb-24 min-h-screen flex flex-col bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-grow">
        <header className="mb-12 border-b border-slate-200 pb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-slate-900 font-display mb-4 leading-tight">
            Privacy{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-brand-600">
              Policy
            </span>
          </h1>
          <p className="text-slate-500 text-sm font-medium">
            Effective Date: December 3, 2026
          </p>
        </header>

        <article className="space-y-9 text-slate-600 text-base leading-relaxed font-normal">
          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display">
              Information We Collect
            </h2>
            <p>
              IZAD SYSTEMS may collect names, email addresses, phone numbers, business information, contact form submissions, appointment information, communication history, SMS consent records, billing information, IP addresses, and website usage information, as applicable.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display">
              How We Use Your Information
            </h2>
            <p>
              We use personal information to provide our services, respond to inquiries, manage appointments, provide customer support, process payments, improve our services, maintain security, and send communications for which appropriate consent has been obtained.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display">
              SMS Communications and Consent
            </h2>
            <p>
              By voluntarily opting into our SMS messaging program, you agree to receive text messages from IZAD SYSTEMS according to your selected communication preferences.
            </p>
            <p>
              Non-marketing messages may include appointment confirmations, reminders, inquiry follow-ups, customer support, and service notifications.
            </p>
            <p>
              Marketing messages may include special offers, discounts, promotions, and announcements.
            </p>
            <p>
              Marketing and non-marketing consent are collected separately. Providing a phone number alone does not constitute SMS consent. Consent is optional and is not a condition of purchase.
            </p>
            <p>
              Message frequency may vary. Message and data rates may apply. Reply STOP to unsubscribe or HELP for assistance.
            </p>
          </section>

          <section className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-6">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display">
              Mobile Information and Third-Party Sharing
            </h2>
            <p className="text-slate-700 font-medium">
              No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. Information sharing to subcontractors in support services, such as customer service, is permitted. All other use case categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.
            </p>
            <p>
              SMS consent is specific to the business and messaging program for which it was provided and is not transferable.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display">
              Service Providers
            </h2>
            <p>
              We may use third-party service providers for website hosting, CRM systems, messaging delivery, payment processing, technical support, and security. These providers may process information only as necessary to perform their designated services, subject to applicable privacy requirements and the SMS restrictions described above.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display">
              Client Customer Information
            </h2>
            <p>
              When providing business automation and reputation management services, IZAD SYSTEMS may process customer information on behalf of its clients according to their documented instructions and applicable data protection laws.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display">
              Cookies and Tracking
            </h2>
            <p>
              Our website may use cookies and similar technologies for essential functionality and website performance. Where legally required, consent will be obtained before using non-essential tracking technologies.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display">
              Data Security and Retention
            </h2>
            <p>
              We implement reasonable technical and organizational measures to protect personal information. Information is retained only as long as reasonably necessary for service delivery, legal obligations, and compliance purposes.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display">
              GDPR and Privacy Rights
            </h2>
            <p>
              Where applicable, personal information is processed based on consent, contractual necessity, legal obligations, or legitimate interests.
            </p>
            <p>
              Users may request access, correction, deletion, restriction, or portability of their personal information, withdraw consent, and object to direct marketing.
            </p>
            <p>
              Users may also lodge a complaint with their relevant data protection authority. In France, this is CNIL:{' '}
              <a
                href="https://www.cnil.fr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-600 hover:text-slate-900 font-semibold underline underline-offset-4 transition-colors"
              >
                https://www.cnil.fr
              </a>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display">
              International Data Transfers
            </h2>
            <p>
              Where personal information is transferred internationally, appropriate legal safeguards will be applied as required by applicable data protection laws.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display">
              Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy periodically. The latest version will be available on this website.
            </p>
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
