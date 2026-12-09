import { Link } from 'react-router-dom';
import {
  Phone,
  FileText,
  Smartphone,
  MessageCircle,
  Search,
  CalendarCheck,
  Star,
  Globe,
  Clock,
  Sparkles,
} from 'lucide-react';
import { CTA } from '../components/CTA';
import { Process } from '../components/Process';
import { FAQSection } from '../components/FAQSection';
import { ProductPhoneFrame } from '../components/ProductPhoneFrame';
import { ScaledShowcase } from '../components/ScaledShowcase';
import { PORTFOLIO_PROJECTS } from '../data/siteContent';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

function WebsiteShowcaseGraphic() {
  return (
    <ScaledShowcase designWidth={740} designHeight={445}>
      <div className="w-[740px] flex flex-col items-center justify-center py-3 px-4 select-none">
        <div className="w-full flex flex-row items-end justify-center gap-7">
          {/* Left: Metallic Silver iPhone */}
          <div className="flex flex-col items-center relative shrink-0">
            <ProductPhoneFrame statusBarTheme="light" statusBarBg="bg-white">
              <div className="bg-white px-3 py-2 flex items-center justify-between border-b border-slate-100 shrink-0">
                <div className="font-black text-[12px] tracking-tight text-slate-900">
                  <span className="text-brand-500">LOGO</span>
                </div>
                <div className="space-y-[2.5px]">
                  <div className="w-3.5 h-[1.5px] bg-slate-800 rounded-full" />
                  <div className="w-3.5 h-[1.5px] bg-slate-800 rounded-full" />
                  <div className="w-3.5 h-[1.5px] bg-slate-800 rounded-full" />
                </div>
              </div>

              <div className="flex-1 bg-gradient-to-b from-[#0b192c] via-[#0d223c] to-[#081322] text-white px-3 py-3.5 flex flex-col justify-between">
                <div>
                  <div className="text-[6.5px] font-bold uppercase tracking-wider text-brand-400 mb-1.5">
                    Fast Local Service Provider
                  </div>
                  <div className="text-[14.5px] font-black uppercase leading-[1.08] tracking-tight mb-2">
                    WATER&apos;S RISING.
                    <br />
                    WE&apos;RE ALREADY
                    <br />
                    ON THE WAY.
                  </div>
                  <p className="text-[7.5px] text-slate-300 leading-relaxed mb-3">
                    Fast, reliable service for homes and businesses in your area. Call now to check availability or request a quote online.
                  </p>
                </div>

                <div className="space-y-2 mb-2">
                  <div className="bg-brand-500 text-white text-[9px] font-extrabold py-2 rounded-md flex items-center justify-center gap-1.5 shadow-sm">
                    <Phone className="w-3 h-3" />
                    <span>CALL NOW</span>
                  </div>
                  <div className="border border-white/60 text-white text-[8.5px] font-bold py-1.5 rounded-md text-center tracking-wide">
                    REQUEST SERVICE
                  </div>
                  <div className="text-[6px] font-bold uppercase tracking-wider text-brand-400 text-center pt-1 leading-tight">
                    Fast Local Response, Licensed &amp; Insured
                    <br />
                    Upfront Pricing
                  </div>
                </div>
              </div>
            </ProductPhoneFrame>

            <div className="flex justify-center -mt-3 -mb-1 relative z-20 pointer-events-none">
              <svg className="w-8 h-9 text-brand-500 drop-shadow-xs" viewBox="0 0 32 36" fill="none">
                <path d="M18 34C14 24 14 14 16 4" stroke="white" strokeWidth="5.5" strokeLinecap="round" />
                <path d="M10 11L16 3L22 11" stroke="white" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M18 34C14 24 14 14 16 4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                <path d="M10 11L16 3L22 11" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            <div className="inline-flex items-center gap-2 bg-white border-2 border-brand-500 rounded-xl px-3 py-1.5 shadow-sm relative z-10">
              <div className="w-6 h-6 rounded-md bg-brand-500 text-white flex items-center justify-center shrink-0">
                <Smartphone className="w-3.5 h-3.5" />
              </div>
              <span className="text-[10.5px] font-bold text-slate-900 leading-tight whitespace-nowrap">
                Mobile-first design &amp; local SEO
              </span>
            </div>
          </div>

          {/* Right: Desktop Conversion Mockup */}
          <div className="w-[490px] shrink-0 flex flex-col items-center relative">
            <div className="w-full flex justify-end mb-2.5 relative z-20">
              <div className="relative inline-flex items-center gap-2.5 bg-white border-2 border-brand-500 rounded-xl px-3 py-1.5 shadow-sm mr-2">
                <div className="w-6 h-6 rounded-md bg-brand-500 text-white flex items-center justify-center shrink-0">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <span className="text-[11px] font-bold text-slate-900 leading-tight whitespace-nowrap">
                  Click-to-call phone numbers
                </span>

                <svg
                  className="absolute left-14 -bottom-[42px] w-10 h-[44px] text-brand-500 pointer-events-none"
                  viewBox="0 0 40 44"
                  fill="none"
                >
                  <path d="M22 2C14 14 14 26 20 39" stroke="white" strokeWidth="5.5" strokeLinecap="round" />
                  <path d="M12 33L20 41L26 31" stroke="white" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M22 2C14 14 14 26 20 39" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  <path d="M12 33L20 41L26 31" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>

            <div className="w-full rounded-t-[1rem] p-[2.5px] bg-gradient-to-b from-[#d8dde4] via-[#f1f5f9] to-[#94a3b8] shadow-[0_18px_36px_-12px_rgba(15,23,42,0.25)] ring-1 ring-slate-400/60 relative z-10">
              <div className="w-full rounded-t-[0.85rem] bg-[#0b0d11] p-[7px] pb-[9px]">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-700 mx-auto mb-1.5" />
                <div className="w-full rounded-[0.35rem] overflow-hidden bg-white">
                  <div className="bg-white px-3 py-2 flex items-center justify-between border-b border-slate-100">
                    <div className="font-black text-[11px] tracking-tight text-brand-500">LOGO</div>
                    <div className="flex items-center gap-2.5 text-[7px] font-semibold text-slate-600">
                      <span className="text-slate-900 underline underline-offset-2">Home</span>
                      <span>Services</span>
                      <span>Areas</span>
                      <span>About</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="bg-brand-500 text-white text-[7px] font-bold px-2 py-1 rounded flex items-center gap-1">
                        <Phone className="w-2.5 h-2.5" /> (650) 487-1907
                      </span>
                      <span className="border border-slate-800 text-slate-900 text-[6.5px] font-bold px-1.5 py-1 rounded">
                        REQUEST SERVICE
                      </span>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-[#0b192c] via-[#0e2440] to-[#081322] text-white p-4 grid grid-cols-12 gap-3 items-center relative">
                    <div className="col-span-6 space-y-2 text-left">
                      <div className="text-[6px] font-bold uppercase tracking-wider text-brand-400">
                        Fast Local Service Provider
                      </div>
                      <div className="text-[16px] font-black uppercase leading-[1.06] tracking-tight">
                        WATER&apos;S RISING.
                        <br />
                        WE&apos;RE ALREADY
                        <br />
                        ON THE WAY.
                      </div>
                      <p className="text-[7px] text-slate-300 leading-relaxed">
                        Fast, reliable service for homes and businesses in your area. Call now or request a quote online.
                      </p>
                      <div className="flex items-center gap-1.5 pt-1">
                        <span className="bg-brand-500 text-white text-[7.5px] font-bold px-2.5 py-1.5 rounded flex items-center gap-1">
                          <Phone className="w-2.5 h-2.5" /> CALL NOW
                        </span>
                        <span className="border border-white/60 text-white text-[7px] font-bold px-2 py-1.5 rounded">
                          REQUEST SERVICE
                        </span>
                      </div>
                    </div>

                    <div className="col-span-6 bg-[#0d1c31]/95 border border-white/15 rounded-lg p-2.5 space-y-1.5 relative text-left">
                      <div className="text-[7.5px] font-extrabold uppercase tracking-wide text-white">
                        Request a Quote
                      </div>
                      <div className="bg-white/10 border border-white/10 rounded px-2 py-1 text-[7px] text-slate-200">
                        John Doe
                      </div>
                      <div className="bg-white/10 border border-white/10 rounded px-2 py-1 text-[7px] text-slate-200">
                        (650) 123-4567
                      </div>
                      <div className="bg-white/10 border border-white/10 rounded px-2 py-1 text-[7px] text-slate-300 flex justify-between">
                        <span>Select a service</span>
                        <span>▾</span>
                      </div>
                      <div className="bg-brand-500 text-white text-[7.5px] font-bold py-1.5 rounded text-center">
                        REQUEST SERVICE
                      </div>

                      <div className="absolute -bottom-2 -right-2 w-7 h-7 rounded-full bg-brand-500 border-2 border-white text-white flex items-center justify-center shadow-md">
                        <MessageCircle className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-[106%] h-[11px] bg-gradient-to-b from-[#e2e8f0] via-[#cbd5e1] to-[#94a3b8] rounded-b-xl shadow-md flex justify-center relative z-10">
              <div className="w-16 h-[3.5px] bg-slate-400/70 rounded-b-md" />
            </div>

            <div className="mt-4 w-full grid grid-cols-2 gap-3 relative z-20">
              <div className="relative flex flex-col items-stretch">
                <svg
                  className="absolute -top-[70px] -right-8 w-[76px] h-[74px] text-brand-500 pointer-events-none"
                  viewBox="0 0 76 74"
                  fill="none"
                >
                  <path d="M10 70C18 42 38 22 68 8" stroke="white" strokeWidth="5.5" strokeLinecap="round" />
                  <path d="M56 5L70 7L64 20" stroke="white" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M10 70C18 42 38 22 68 8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  <path d="M56 5L70 7L64 20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="inline-flex items-center gap-2 bg-white border-2 border-brand-500 rounded-xl px-3 py-1.5 shadow-sm h-full">
                  <div className="w-6 h-6 rounded-md bg-brand-500 text-white flex items-center justify-center shrink-0">
                    <FileText className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[10.5px] font-bold text-slate-900 leading-tight">
                    Lead-capturing quote forms
                  </span>
                </div>
              </div>

              <div className="relative flex flex-col items-stretch">
                <svg
                  className="absolute -top-[58px] right-4 w-10 h-[60px] text-brand-500 pointer-events-none"
                  viewBox="0 0 40 60"
                  fill="none"
                >
                  <path d="M16 56C25 40 27 24 22 6" stroke="white" strokeWidth="5.5" strokeLinecap="round" />
                  <path d="M14 14L22 5L30 13" stroke="white" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M16 56C25 40 27 24 22 6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  <path d="M14 14L22 5L30 13" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="inline-flex items-center gap-2 bg-white border-2 border-brand-500 rounded-xl px-3 py-1.5 shadow-sm h-full">
                  <div className="w-6 h-6 rounded-md bg-brand-500 text-white flex items-center justify-center shrink-0">
                    <MessageCircle className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[10.5px] font-bold text-slate-900 leading-tight">
                    WhatsApp, social &amp; Google integrated
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ScaledShowcase>
  );
}

const websiteOutcomes = [
  {
    icon: Sparkles,
    title: 'Strong First Impression',
    desc: 'Look like the clear local pro the second someone opens your site on phone or desktop.',
  },
  {
    icon: Search,
    title: 'Local SEO Foundation',
    desc: 'Structured around your services and service areas so nearby customers find you first.',
  },
  {
    icon: CalendarCheck,
    title: 'Contact & Booking Built In',
    desc: 'Click-to-call buttons, quote forms, and direct booking links make reaching out effortless.',
  },
  {
    icon: Star,
    title: 'Real Google Reviews',
    desc: 'Showcase authentic customer reviews right on your site so visitors trust you immediately.',
  },
  {
    icon: Globe,
    title: 'Social & WhatsApp Ready',
    desc: 'Connect WhatsApp, Instagram, Facebook, and your Google Business Profile seamlessly.',
  },
  {
    icon: Clock,
    title: 'Works for You 24/7',
    desc: 'Capture quote requests and bookings day and night while you focus on running jobs.',
  },
];

export function WebsiteProductPage() {
  useDocumentMeta(
    'Functional Website | IZAD SYSTEMS',
    'Conversion-focused Functional Website built for local service businesses to generate more calls, quote requests, and booked jobs.'
  );

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Hero Section — Clean Single Headline Matching Live Site */}
      <section className="bg-[#F4F6F9] border-b border-slate-100 py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-12">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter text-slate-900 font-display leading-tight">
              Functional Website
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 text-left items-stretch">
            <div className="flex flex-col gap-4 lg:col-span-1">
              {[
                {
                  title: 'Built to Bring In Calls',
                  desc: 'Every section guides local visitors straight to calling you, requesting a quote, or booking online.',
                },
                {
                  title: 'Sharp on Every Phone',
                  desc: 'Designed mobile-first so customers searching on the go can reach you in one tap.',
                },
                {
                  title: 'Two Simple Ways to Start',
                  desc: 'Own your website outright for a one-time payment or launch with zero upfront development cost.',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="bg-white border border-slate-200 rounded-2xl p-6 shadow-[0_8px_30px_rgba(15,23,42,0.05)] flex-1 flex flex-col justify-center"
                >
                  <h2 className="text-lg font-extrabold text-slate-900 font-display mb-1.5">
                    {card.title}
                  </h2>
                  <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-2 flex flex-col">
              <div className="w-full bg-white rounded-2xl overflow-hidden relative border border-slate-200 shadow-[0_8px_30px_rgba(15,23,42,0.06)] flex-1 flex items-center justify-center p-3 sm:p-5">
                <WebsiteShowcaseGraphic />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Real Client Website Portfolio Showcase */}
      <section className="py-18 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-600 mb-2.5">
                Real Client Projects
              </p>
              <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 font-display tracking-tight">
                Websites Built for Real Businesses
              </h2>
            </div>
            <Link
              to="/work"
              className="inline-flex items-center justify-center bg-white text-slate-900 border-2 border-slate-900 hover:bg-slate-900 hover:text-white px-7 py-3 rounded-full text-sm font-bold uppercase tracking-[0.05em] transition-colors duration-150 self-start md:self-auto"
            >
              View All Projects
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
            {PORTFOLIO_PROJECTS.slice(0, 6).map((project) => (
              <div
                key={project.title}
                className="group h-full bg-white rounded-2xl border border-slate-200/90 hover:border-brand-500/40 overflow-hidden shadow-[0_8px_28px_rgba(15,23,42,0.06)] hover:shadow-[0_14px_38px_rgba(15,23,42,0.10)] transition-all duration-300 flex flex-col"
              >
                <div className="aspect-[16/10] w-full bg-white flex items-end justify-center overflow-hidden p-2 pb-0">
                  <img
                    src={project.image}
                    alt={project.alt}
                    className="w-full h-full object-contain object-bottom block group-hover:scale-[1.02] transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                <div className="mt-auto px-5 py-4 border-t border-slate-100 bg-white text-left">
                  <div className="text-base font-bold text-slate-900 truncate">{project.title}</div>
                  <div className="text-xs font-medium text-slate-500 mt-0.5 truncate">{project.category}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Business Outcomes Grid */}
      <section className="py-18 sm:py-22 bg-[#F8FAFC] border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-brand-600 mb-2.5">
              Built for Results
            </p>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 font-display tracking-tight leading-[1.1] mb-3">
              <span className="block">Everything Your Website Needs</span>
              <span className="block text-brand-600 mt-1">to Win Local Customers</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {websiteOutcomes.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white border border-slate-200/90 rounded-2xl p-7 shadow-[0_6px_24px_rgba(15,23,42,0.04)] hover:border-brand-500/40 transition-colors text-left"
                >
                  <div className="w-11 h-11 rounded-xl bg-sky-50 border border-brand-500/15 text-brand-600 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900 font-display mb-2">
                    {item.title}
                  </h3>
                  <p className="text-base text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/pricing#website-pricing"
              className="inline-flex items-center justify-center bg-brand-500 text-white border-2 border-brand-500 hover:bg-white hover:text-brand-600 hover:border-brand-500 px-9 py-3.5 rounded-full text-sm sm:text-base font-extrabold uppercase tracking-[0.05em] transition-colors duration-150"
            >
              See Website Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Simple Development Process */}
      <Process />

      {/* Website FAQs */}
      <FAQSection
        filter="website"
        title="Functional Website FAQs"
        subtitle="Clear answers about website options, domains, hosting, and ongoing management."
      />

      {/* Final CTA */}
      <CTA />
    </div>
  );
}
