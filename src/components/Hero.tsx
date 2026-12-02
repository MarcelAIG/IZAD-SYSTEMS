import { motion } from 'motion/react';

const metrics = [
  {
    value: "5.0 ★",
    label: "GOOGLE & TRUSTPILOT RATING"
  },
  {
    value: "24/7",
    label: "AI VOICE CALL HANDLING"
  },
  {
    value: "7–14 Days",
    label: "AVERAGE LAUNCH TIME"
  },
  {
    value: "100%",
    label: "DONE-FOR-YOU SETUP"
  }
];

export function Hero() {
  return (
    <section className="relative bg-white pt-20 md:pt-24 min-h-[100svh] lg:min-h-0 flex flex-col">
      {/* Upper Hero Band — Clean Acquisition.com Editorial Structure */}
      <div className="bg-[#F8FAFC] border-b border-slate-100 flex-1 flex items-center">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-14 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28 text-center flex flex-col items-center w-full">

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="text-[2.65rem] sm:text-[3.35rem] md:text-[3.85rem] lg:text-[4.5rem] xl:text-[5rem] font-extrabold uppercase tracking-[-0.02em] text-[#111827] leading-[1.08] font-display mb-6 sm:mb-7 max-w-5xl"
          >
            Websites &amp; Reputation System for{' '}
            <span className="text-brand-600 block sm:inline">
              Local Service Businesses
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            className="text-[1.2rem] sm:text-xl md:text-2xl text-slate-600 font-normal leading-relaxed max-w-3xl mx-auto mb-10 sm:mb-12"
          >
            High-converting websites and 5-star review systems built to help local service businesses win more jobs.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16, ease: "easeOut" }}
            className="w-full flex justify-center"
          >
            <a
              href="https://cal.com/marcel-izadpanah-fa6ual/demo-call"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-brand-500 text-white border-2 border-brand-500 hover:bg-white hover:text-brand-600 hover:border-brand-500 w-full max-w-[330px] sm:w-auto sm:min-w-[380px] px-12 sm:px-24 py-4.5 sm:py-5 rounded-full text-base sm:text-lg font-bold uppercase tracking-[0.08em] transition-colors duration-150"
            >
              Book A Call
            </a>
          </motion.div>

        </div>
      </div>

      {/* Lower Metrics Strip — 2 metrics on mobile, all 4 on desktop */}
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
            {metrics.map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.06, ease: "easeOut" }}
                className={`border-l-[3px] border-brand-500 pl-4 sm:pl-5 py-0.5 text-left ${
                  index >= 2 ? 'hidden lg:block' : ''
                }`}
              >
                <div className="text-2xl sm:text-3xl md:text-[2.15rem] font-extrabold text-[#111827] tracking-tight leading-none font-display mb-2">
                  {metric.value}
                </div>
                <div className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500 leading-snug">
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
