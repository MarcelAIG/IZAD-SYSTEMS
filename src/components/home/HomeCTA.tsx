import { Link } from 'react-router-dom';
import { BOOK_DEMO_URL } from '../../data/siteContent';

export function HomeCTA() {
  return (
    <section className="pt-6 pb-18 sm:pt-8 sm:pb-22 relative overflow-hidden bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="bg-white border border-slate-200 rounded-3xl px-5 py-8 sm:p-12 lg:py-16 lg:px-14 shadow-[0_18px_50px_-15px_rgba(15,23,42,0.08)] relative overflow-hidden group hover:border-brand-500/40 transition-all duration-300">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-60 h-60 bg-brand-500/10 blur-[80px] rounded-full pointer-events-none" />

          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 font-display mb-5 tracking-tight leading-[1.12] relative z-10">
            <span className="block">Your Next Customer Might Already Be</span>
            <span className="block text-brand-600 mt-1">Looking for You</span>
          </h2>

          <p className="text-base sm:text-xl text-slate-600 mb-8 sm:mb-9 max-w-5xl mx-auto leading-relaxed relative z-10">
            <span className="lg:block">
              Give them more reasons to choose your business. Build a stronger reputation,
            </span>{' '}
            <span className="lg:block">
              make a better first impression, and turn more opportunities into paying customers.
            </span>
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 relative z-10">
            <a
              href={BOOK_DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center bg-brand-500 text-white border-2 border-brand-500 hover:bg-white hover:text-brand-600 hover:border-brand-500 px-5 sm:px-10 py-3.5 sm:py-4 rounded-full text-[13px] sm:text-base font-extrabold uppercase tracking-[0.03em] sm:tracking-[0.05em] whitespace-nowrap transition-colors duration-150"
            >
              Book a Free Demo
            </a>

            <Link
              to="/pricing#reputation-pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center bg-white text-slate-900 border-2 border-slate-900 hover:bg-slate-900 hover:text-white px-5 sm:px-10 py-3.5 sm:py-4 rounded-full text-[13px] sm:text-base font-extrabold uppercase tracking-[0.03em] sm:tracking-[0.05em] whitespace-nowrap transition-colors duration-150"
            >
              Start Your 14-Day Free Trial
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
