import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { BOOK_DEMO_URL } from '../data/siteContent';

const trustMetrics = [
  {
    value: '14 Days',
    label: 'FREE TRIAL',
  },
  {
    value: '3 Channels',
    label: 'SMS, EMAIL & WHATSAPP',
  },
  {
    value: '100%',
    label: 'FULLY MANAGED',
  },
  {
    value: '€0 Upfront',
    label: 'WEBSITE OPTION',
  },
];

export function Hero() {
  return (
    <section className="relative bg-white flex flex-col">
      {/* Upper Hero Band — Fits Cleanly on One Laptop Screen with Trust Bar */}
      <div className="bg-[#F4F6F9] border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-9 pb-9 sm:pt-10 sm:pb-10 lg:pt-11 lg:pb-11 text-center flex flex-col items-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="inline-flex items-center px-3 sm:px-4 py-1.5 rounded-full bg-white border border-brand-500/25 text-brand-700 text-[11px] sm:text-sm font-bold tracking-normal sm:tracking-wide whitespace-nowrap mb-5 sm:mb-4 shadow-2xs"
          >
            Websites &amp; Reputation Systems for Local Businesses
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.04, ease: 'easeOut' }}
            className="text-[clamp(2.1rem,9.1vw,2.55rem)] sm:text-[2.65rem] md:text-[3.25rem] lg:text-[4.25rem] xl:text-[5.25rem] font-black sm:font-extrabold uppercase tracking-[-0.03em] text-[#111827] leading-[1.05] sm:leading-[1.03] font-display mb-5 sm:mb-4"
          >
            <span className="block whitespace-nowrap">
              <span className="block sm:inline">More Reviews, </span>
              <span className="block sm:inline">More Trust</span>
            </span>
            <span className="block text-brand-600 sm:mt-1 whitespace-nowrap">More Customers</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08, ease: 'easeOut' }}
            className="text-[17px] sm:text-xl md:text-[1.4rem] text-slate-600 font-normal leading-[1.45] max-w-2xl mx-auto mb-7 sm:mb-6 text-balance"
          >
            No fluff, no BS. We build the systems that win your market. You just commit to using them.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.14, ease: 'easeOut' }}
            className="w-full flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4"
          >
            <a
              href={BOOK_DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-brand-500 text-white border-2 border-brand-500 hover:bg-white hover:text-brand-600 hover:border-brand-500 w-full sm:w-auto sm:min-w-[235px] px-6 sm:px-9 py-3.5 rounded-full text-[15px] sm:text-base font-extrabold uppercase tracking-[0.05em] whitespace-nowrap transition-colors duration-150"
            >
              Book a Demo
            </a>

            <Link
              to="/pricing#reputation-pricing"
              className="inline-flex items-center justify-center bg-white text-slate-900 border-2 border-slate-900 hover:bg-slate-900 hover:text-white w-full sm:w-auto sm:min-w-[235px] px-6 sm:px-9 py-3.5 rounded-full text-[15px] sm:text-base font-extrabold uppercase tracking-[0.05em] whitespace-nowrap transition-colors duration-150"
            >
              Start Your Free Trial
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Lower Metrics Strip — Vertical Sky-Blue Bar Style */}
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 py-6 sm:py-5 lg:py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6 sm:gap-8 lg:gap-10">
            {trustMetrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.16 + index * 0.05, ease: 'easeOut' }}
                className="border-l-[3px] border-brand-500 pl-4 sm:pl-5 py-0.5 text-left"
              >
                <div className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight leading-none font-display mb-1.5 whitespace-nowrap">
                  {metric.value}
                </div>
                <div className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500 leading-snug whitespace-nowrap">
                  {metric.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
