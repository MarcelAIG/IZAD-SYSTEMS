import { GETTING_STARTED_STEPS } from '../../data/siteContent';

export function HomeHowItWorks() {
  return (
    <section className="py-16 sm:py-20 relative z-10 bg-[#F8FAFC] border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-brand-600 mb-2.5">
            How It Works
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 font-display tracking-tight">
            Getting Started Is Simple
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 relative max-w-6xl mx-auto">
          <div className="hidden md:block absolute top-10 left-[16%] right-[16%] h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent z-0" />

          {GETTING_STARTED_STEPS.map((step) => (
            <div
              key={step.num}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 rounded-full bg-white border-[3px] border-brand-500 flex items-center justify-center text-3xl font-extrabold text-slate-900 mb-5 shadow-[0_8px_24px_rgba(14,165,233,0.16)]">
                {step.num}
              </div>
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-brand-600 mb-1">
                {step.label}
              </span>
              <h3 className="text-2xl font-bold text-slate-900 font-display mb-2.5">
                {step.title}
              </h3>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-sm">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
