import { useRef, useState } from 'react';
import { Star, Sparkles } from 'lucide-react';
import { BrandCheck } from './BrandCheck';
import { BOOK_DEMO_URL } from '../data/siteContent';

const starterFeatures = [
  'Get 4x More Reviews',
  'Automated SMS & Emails',
  'Review Reactivation',
  'Review Request Follow-Ups',
  'Personalized Request Images',
  'Automated Review Replies',
  'Social Media Review Posting',
  'Custom CRM Integration',
  'Unlimited Users',
  '1-on-1 Setup Call',
];

const proFeatures = [
  { text: 'Everything in Starter', emphasize: true },
  { text: 'Get 4x More Reviews', emphasize: false },
  { text: 'WhatsApp Review Requests', emphasize: false },
  { text: 'WhatsApp Personalized Images', emphasize: false },
];

const ownWebsiteFeatures = [
  'Custom Website Design',
  'Mobile-First & Conversion-Ready',
  'Local SEO Foundation',
  'Contact & Booking Integration',
  'Social & Google Reviews Connected',
  'Full Website Ownership',
];

const managedWebsiteFeatures = [
  'Free Custom Website Build',
  'Mobile-First & Conversion-Ready',
  'Local SEO Foundation',
  'Contact & Booking Integration',
  'Social & Google Reviews Connected',
  'Website Hosting Included',
  'Ongoing Management & Support',
];

function useHorizontalCards() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    setActiveIndex(el.scrollLeft > maxScroll * 0.45 ? 1 : 0);
  };

  const scrollToCard = (idx: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const target = el.children[idx] as HTMLElement | undefined;
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
    setActiveIndex(idx);
  };

  return { scrollRef, activeIndex, handleScroll, scrollToCard };
}

export function ReputationPricingSection() {
  const { scrollRef, activeIndex, handleScroll, scrollToCard } = useHorizontalCards();

  return (
    <section
      id="reputation-pricing"
      className="py-10 sm:py-16 relative z-10 bg-white scroll-mt-16"
    >
      <div className="max-w-[1020px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-3 md:mb-8">
          <h2 className="text-[1.85rem] sm:text-5xl font-extrabold tracking-tight text-slate-900 font-display leading-tight sm:whitespace-nowrap">
            Reputation System Pricing
          </h2>
        </div>

        {/* Horizontal Snap Carousel on Mobile, Side-by-Side Grid on Tablet/Desktop */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex md:grid md:grid-cols-2 items-stretch gap-4 md:gap-6 lg:gap-7 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-pl-4 -mx-4 px-4 pt-5 pb-4 md:mx-0 md:px-0 md:pt-0 md:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {/* STARTER */}
          <div className="relative flex flex-col bg-white rounded-3xl border border-slate-200 p-5 sm:py-5 sm:px-7 shadow-[0_14px_38px_-12px_rgba(15,23,42,0.08)] hover:border-brand-500/40 transition-colors w-[84vw] max-w-[345px] shrink-0 snap-center md:w-auto md:max-w-none">
            <h3 className="text-xl sm:text-2xl font-extrabold uppercase tracking-wide text-slate-900 font-display leading-tight mb-1.5">
              Starter
            </h3>

            <div className="mb-2 flex items-baseline gap-1.5">
              <span className="text-[2.75rem] sm:text-5xl font-extrabold text-slate-900 tracking-tight font-display leading-none">
                €95
              </span>
              <span className="text-slate-600 font-bold text-base sm:text-lg">/month</span>
            </div>

            <div className="mb-3 pb-2.5 border-b border-slate-100">
              <div className="border-l-[3px] border-slate-900 pl-3.5 text-[15px] sm:text-[17px] leading-snug font-extrabold text-slate-900 tracking-tight whitespace-nowrap">
                Up to 50 requests per month
              </div>
            </div>

            <ul className="space-y-1.5 mb-5 flex-1">
              {starterFeatures.map((feature) => (
                <li key={feature} className="flex items-center gap-2.5 sm:gap-3">
                  <BrandCheck className="w-[18px] h-[18px] sm:w-[19px] sm:h-[19px] shrink-0" />
                  <span className="text-slate-700 text-[14px] sm:text-base leading-[1.32] font-medium whitespace-nowrap">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            <a
              href={BOOK_DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto w-full py-3 px-6 sm:px-7 rounded-full bg-white text-brand-600 border-2 border-brand-500 hover:bg-brand-500 hover:text-white font-extrabold text-sm sm:text-base uppercase tracking-[0.05em] text-center transition-colors duration-150 whitespace-nowrap"
            >
              Start 14-Day Free Trial
            </a>
          </div>

          {/* PRO */}
          <div className="relative flex flex-col bg-white rounded-3xl border-[1.5px] border-brand-500 p-5 sm:py-5 sm:px-7 shadow-[0_20px_50px_-14px_rgba(14,165,233,0.22)] w-[84vw] max-w-[345px] shrink-0 snap-center md:w-auto md:max-w-none">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand-500 text-white text-[11px] font-extrabold px-4 py-1 rounded-full uppercase tracking-[0.08em] shadow-sm whitespace-nowrap flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 fill-current" />
              Most Popular
            </div>

            <h3 className="text-xl sm:text-2xl font-extrabold uppercase tracking-wide text-slate-900 font-display leading-tight mb-1.5">
              Pro
            </h3>

            <div className="mb-2 flex items-baseline gap-1.5">
              <span className="text-[2.75rem] sm:text-5xl font-extrabold text-slate-900 tracking-tight font-display leading-none">
                €135
              </span>
              <span className="text-slate-600 font-bold text-base sm:text-lg">/month</span>
            </div>

            <div className="mb-3 pb-2.5 border-b border-slate-100">
              <div className="border-l-[3px] border-brand-500 pl-3.5 text-[15px] sm:text-[17px] leading-snug font-extrabold text-brand-600 tracking-tight whitespace-nowrap">
                50 to 100 requests per month
              </div>
            </div>

            <ul className="space-y-1.5 mb-5 flex-1">
              {proFeatures.map((feature) => (
                <li key={feature.text} className="flex items-center gap-2.5 sm:gap-3">
                  <BrandCheck className="w-[18px] h-[18px] sm:w-[19px] sm:h-[19px] shrink-0" />
                  <span
                    className={`text-[14px] sm:text-base leading-[1.32] whitespace-nowrap ${
                      feature.emphasize
                        ? 'font-bold text-slate-900'
                        : 'font-medium text-slate-700'
                    }`}
                  >
                    {feature.text}
                  </span>
                </li>
              ))}
            </ul>

            <a
              href={BOOK_DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto w-full py-3 px-6 sm:px-7 rounded-full bg-brand-500 text-white border-2 border-brand-500 hover:bg-white hover:text-brand-600 hover:border-brand-500 font-extrabold text-sm sm:text-base uppercase tracking-[0.05em] text-center transition-colors duration-150 shadow-xs whitespace-nowrap"
            >
              Start 14-Day Free Trial
            </a>
          </div>
        </div>

        {/* Minimal Mobile Carousel Indicators */}
        <div className="flex md:hidden items-center justify-center gap-2 mt-1">
          {['Starter', 'Pro'].map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => scrollToCard(idx)}
              aria-label={`View ${label} plan`}
              className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                activeIndex === idx ? 'w-6 bg-brand-500' : 'w-2 bg-slate-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function WebsitePricingSection() {
  const { scrollRef, activeIndex, handleScroll, scrollToCard } = useHorizontalCards();

  return (
    <section
      id="website-pricing"
      className="py-10 sm:py-16 relative z-10 bg-[#F8FAFC] border-t border-slate-200/80 scroll-mt-16"
    >
      <div className="max-w-[1020px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-3 md:mb-8">
          <h2 className="text-[1.85rem] sm:text-5xl font-extrabold tracking-tight text-slate-900 font-display leading-tight sm:whitespace-nowrap">
            Functional Website Pricing
          </h2>
        </div>

        {/* Horizontal Snap Carousel on Mobile, Side-by-Side Grid on Tablet/Desktop */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex md:grid md:grid-cols-2 items-stretch gap-4 md:gap-6 lg:gap-7 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-pl-4 -mx-4 px-4 pt-5 pb-4 md:mx-0 md:px-0 md:pt-0 md:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {/* Option 1 */}
          <div className="relative flex flex-col bg-white rounded-3xl border border-slate-200 p-5 sm:py-6 sm:px-7 shadow-[0_14px_38px_-12px_rgba(15,23,42,0.08)] hover:border-brand-500/40 transition-colors w-[84vw] max-w-[345px] shrink-0 snap-center md:w-auto md:max-w-none">
            <div className="mb-1.5">
              <div className="text-xs font-extrabold uppercase tracking-[0.12em] text-slate-500 mb-0.5">
                Option 1
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-display leading-tight">
                Own Your Website
              </h3>
            </div>

            <div className="mb-2.5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <span className="text-[2.75rem] sm:text-5xl font-extrabold text-slate-900 tracking-tight font-display leading-none">
                €500
              </span>
              <span className="text-slate-600 font-bold text-base sm:text-lg">one-time</span>
            </div>

            <div className="mb-3.5 pb-3 border-b border-slate-100">
              <div className="border-l-[3px] border-slate-900 pl-3.5 text-[14.5px] sm:text-[17px] leading-snug font-extrabold text-slate-900 tracking-tight whitespace-nowrap">
                One-time build with Full Ownership
              </div>
            </div>

            <ul className="space-y-2 mb-4 flex-1">
              {ownWebsiteFeatures.map((feature) => (
                <li key={feature} className="flex items-center gap-2.5 sm:gap-3">
                  <BrandCheck className="w-[18px] h-[18px] sm:w-[19px] sm:h-[19px] shrink-0" />
                  <span className="text-slate-700 text-[14px] sm:text-base leading-[1.35] font-medium whitespace-nowrap">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mb-4 rounded-xl bg-sky-50/80 border border-brand-500/25 px-3 sm:px-3.5 py-2.5 text-left">
              <div className="text-[10.5px] sm:text-[11px] font-bold uppercase tracking-wider text-brand-700 mb-0.5">
                Optional add-on
              </div>
              <div className="text-[11.5px] sm:text-[13.5px] font-extrabold text-slate-900 tracking-tight whitespace-nowrap">
                Management, Updates &amp; Changes (€59/month)
              </div>
            </div>

            <a
              href={BOOK_DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto w-full py-3 px-6 sm:px-7 rounded-full bg-white text-brand-600 border-2 border-brand-500 hover:bg-brand-500 hover:text-white font-extrabold text-sm sm:text-base uppercase tracking-[0.05em] text-center transition-colors duration-150 whitespace-nowrap"
            >
              Get My Website
            </a>
          </div>

          {/* Option 2 */}
          <div className="relative flex flex-col bg-white rounded-3xl border-[1.5px] border-brand-500 p-5 sm:py-6 sm:px-7 shadow-[0_20px_50px_-14px_rgba(14,165,233,0.22)] w-[84vw] max-w-[345px] shrink-0 snap-center md:w-auto md:max-w-none">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand-500 text-white text-[11px] font-extrabold px-4 py-1 rounded-full uppercase tracking-[0.08em] shadow-sm whitespace-nowrap flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Zero Upfront Cost
            </div>

            <div className="mb-1.5">
              <div className="text-xs font-extrabold uppercase tracking-[0.12em] text-brand-600 mb-0.5">
                Option 2
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-display leading-tight">
                Fully Managed Website
              </h3>
            </div>

            <div className="mb-2.5 flex items-baseline gap-1.5">
              <span className="text-[2.75rem] sm:text-5xl font-extrabold text-slate-900 tracking-tight font-display leading-none">
                €95
              </span>
              <span className="text-slate-600 font-bold text-base sm:text-lg">/month</span>
            </div>

            <div className="mb-3.5 pb-3 border-b border-slate-100">
              <div className="border-l-[3px] border-brand-500 pl-3.5 text-[14.5px] sm:text-[17px] leading-snug font-extrabold text-brand-600 tracking-tight whitespace-nowrap">
                FREE WEBSITE (€0 upfront cost)
              </div>
            </div>

            <ul className="space-y-2 mb-5 flex-1">
              {managedWebsiteFeatures.map((feature) => (
                <li key={feature} className="flex items-center gap-2.5 sm:gap-3">
                  <BrandCheck className="w-[18px] h-[18px] sm:w-[19px] sm:h-[19px] shrink-0" />
                  <span className="text-slate-700 text-[14px] sm:text-base leading-[1.35] font-medium whitespace-nowrap">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            <a
              href={BOOK_DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto w-full py-3 px-6 sm:px-7 rounded-full bg-brand-500 text-white border-2 border-brand-500 hover:bg-white hover:text-brand-600 hover:border-brand-500 font-extrabold text-sm sm:text-base uppercase tracking-[0.05em] text-center transition-colors duration-150 shadow-xs whitespace-nowrap"
            >
              Get My Website
            </a>
          </div>
        </div>

        {/* Minimal Mobile Carousel Indicators */}
        <div className="flex md:hidden items-center justify-center gap-2 mt-1">
          {['Own Your Website', 'Fully Managed Website'].map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => scrollToCard(idx)}
              aria-label={`View ${label} option`}
              className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                activeIndex === idx ? 'w-6 bg-brand-500' : 'w-2 bg-slate-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
