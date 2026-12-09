import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BrandCheck } from '../BrandCheck';
import { ReputationChannelShowcase } from '../ReputationDemos';
import { PORTFOLIO_PROJECTS } from '../../data/siteContent';

const reputationBullets = [
  'Collect Google reviews on autopilot',
  'Reconnect with past customers easily',
  'Automatic reminders that get replies',
  'Personalized images with customer names',
  'Display real reviews on your website',
];

const websiteBullets = [
  'Built to drive calls and quote requests',
  'Fast, sharp design on every phone',
  'Local SEO setup so locals find you',
  'Click-to-call and booking built in',
  'Google reviews and WhatsApp connected',
];

// Use identical 1672x941 (16:9) portfolio mockups so every auto-rotating slide stays locked in one exact size and baseline
const UNIFORM_SHOWCASE_SLIDES = PORTFOLIO_PROJECTS.filter(
  (p) => !p.image.endsWith('work-light-1.png') && !p.image.endsWith('work-light-2.png')
);

function AutoRotatingWebsiteShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % UNIFORM_SHOWCASE_SLIDES.length);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="w-full max-w-[580px] mx-auto lg:mx-0">
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-[0_14px_40px_-14px_rgba(15,23,42,0.12)] overflow-hidden">
        {/* Strict 16:9 Locked Canvas — All Slides Preloaded & Perfectly Aligned on One Baseline */}
        <div className="relative aspect-[16/9] w-full bg-white overflow-hidden">
          {UNIFORM_SHOWCASE_SLIDES.map((project, idx) => (
            <img
              key={project.image}
              src={project.image}
              alt={project.alt}
              className={`absolute inset-0 w-full h-full object-contain object-bottom transition-opacity duration-300 ${
                idx === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
              loading={idx === 0 ? 'eager' : 'lazy'}
            />
          ))}
        </div>

        {/* Single Clean Footer Line */}
        <div className="px-5 py-3.5 border-t border-slate-100 bg-[#F8FAFC] flex items-center justify-between gap-4">
          <div className="min-w-0 flex items-center gap-2 text-left">
            <span className="text-sm font-bold text-slate-900 truncate">
              {UNIFORM_SHOWCASE_SLIDES[activeIndex].title}
            </span>
            <span className="text-xs font-medium text-slate-500 hidden sm:inline truncate">
              {UNIFORM_SHOWCASE_SLIDES[activeIndex].category}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            {UNIFORM_SHOWCASE_SLIDES.map((project, idx) => (
              <span
                key={project.image}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex ? 'w-5 bg-brand-500' : 'w-1.5 bg-slate-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function HomeProducts() {
  return (
    <section className="py-12 sm:py-16 relative z-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-14">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-brand-600 mb-2.5">
            Two Systems That Work Together
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 font-display tracking-tight leading-[1.1]">
            <span className="block">Get Found Online, Earn Trust</span>
            <span className="block text-brand-600 mt-1">Win More Jobs</span>
          </h2>
        </div>

        <div className="space-y-8 sm:space-y-12 lg:space-y-20">
          {/* Core Offer 1: Reputation System */}
          <div className="flex flex-col-reverse lg:flex-row items-center gap-8 lg:gap-20">
            <div className="w-full lg:w-1/2 flex flex-col items-start justify-center text-left">
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 font-display mb-3 leading-tight">
                Reputation System
              </h3>
              <h4 className="text-xl md:text-2xl font-bold text-brand-600 mb-5 sm:mb-6 tracking-wide">
                Turn great work into more Google reviews
              </h4>
              <p className="text-lg md:text-xl text-slate-600 mb-6 sm:mb-8 leading-relaxed max-w-lg">
                Every customer gets a personal invite via SMS, email, or WhatsApp so your Google profile builds trust before people even call.
              </p>

              <ul className="space-y-3 sm:space-y-4 mb-7 sm:mb-10 w-full">
                {reputationBullets.map((item) => (
                  <li key={item} className="flex items-center">
                    <BrandCheck className="w-5 h-5 sm:w-6 sm:h-6 mr-2.5 sm:mr-3 shrink-0" />
                    <span className="text-slate-700 font-medium text-[14.5px] sm:text-lg tracking-[-0.01em] sm:tracking-normal whitespace-nowrap">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="w-full flex flex-col sm:flex-row items-center sm:items-start gap-3.5">
                <Link
                  to="/products/reviews"
                  className="w-full sm:w-auto inline-flex items-center justify-center bg-brand-500 text-white border-2 border-brand-500 hover:bg-white hover:text-brand-600 hover:border-brand-500 px-10 py-4 rounded-full text-base font-bold uppercase tracking-[0.04em] whitespace-nowrap transition-colors duration-150"
                >
                  See How It Works
                </Link>
              </div>
            </div>

            <div className="w-full lg:w-1/2 relative flex justify-center items-center">
              <ReputationChannelShowcase defaultChannel="sms" />
            </div>
          </div>

          <div className="border-t border-slate-100" />

          {/* Core Offer 2: Functional Website */}
          <div className="flex flex-col-reverse lg:flex-row-reverse items-center gap-8 lg:gap-20">
            <div className="w-full lg:w-1/2 flex flex-col items-start justify-center text-left">
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 font-display mb-3 leading-tight">
                Functional Website
              </h3>
              <h4 className="text-xl md:text-2xl font-bold text-brand-600 mb-5 sm:mb-6 tracking-wide">
                Not another online brochure
              </h4>
              <p className="text-lg md:text-xl text-slate-600 mb-6 sm:mb-8 leading-relaxed max-w-lg">
                We build clean, fast websites designed to turn local searches into phone calls, quote requests, and booked jobs.
              </p>

              <ul className="space-y-3 sm:space-y-4 mb-7 sm:mb-10 w-full">
                {websiteBullets.map((item) => (
                  <li key={item} className="flex items-center">
                    <BrandCheck className="w-5 h-5 sm:w-6 sm:h-6 mr-2.5 sm:mr-3 shrink-0" />
                    <span className="text-slate-700 font-medium text-[14.5px] sm:text-lg tracking-[-0.01em] sm:tracking-normal whitespace-nowrap">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="w-full flex flex-col sm:flex-row items-center sm:items-start gap-3.5">
                <Link
                  to="/products/website"
                  className="w-full sm:w-auto inline-flex items-center justify-center bg-brand-500 text-white border-2 border-brand-500 hover:bg-white hover:text-brand-600 hover:border-brand-500 px-10 py-4 rounded-full text-base font-bold uppercase tracking-[0.04em] whitespace-nowrap transition-colors duration-150"
                >
                  See How It Works
                </Link>
              </div>
            </div>

            <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-start items-center">
              <AutoRotatingWebsiteShowcase />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
