import { ReputationPricingSection, WebsitePricingSection } from '../components/PricingSections';
import { FAQSection } from '../components/FAQSection';
import { CTA } from '../components/CTA';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function PricingPage() {
  useDocumentMeta(
    'Pricing | IZAD SYSTEMS',
    'Clear plans for local service businesses. Reputation System and Functional Website.'
  );

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* 1. Pricing Hero */}
      <section className="bg-[#F4F6F9] border-b border-slate-100 pt-9 sm:pt-12 pb-9 sm:pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-brand-600 mb-2.5">
            Transparent Pricing
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-[3.75rem] font-extrabold tracking-tight text-slate-900 font-display mb-3.5 leading-[1.08]">
            <span className="block">Simple Pricing Built</span>
            <span className="block text-brand-600 mt-1">to Grow Your Business</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Clear plans for local service businesses
          </p>
        </div>
      </section>

      {/* 2. Reputation System Pricing */}
      <ReputationPricingSection />

      {/* 3. Website Pricing */}
      <WebsitePricingSection />

      {/* 4. Frequently Asked Questions */}
      <FAQSection filter="all" />

      {/* 5. Final Booking CTA */}
      <CTA />
    </div>
  );
}
