import { GETTING_STARTED_STEPS } from '../data/siteContent';

export function Process() {
  return (
    <section className="py-16 sm:py-20 relative z-10 w-full bg-[#F8FAFC] border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-14">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-brand-600 mb-3">
            Simple Onboarding
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 font-display tracking-tight">
            Getting Started Is Simple
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 relative max-w-6xl mx-auto">
          <div className="hidden md:block absolute top-[40px] left-[16%] right-[16%] h-[1px] bg-slate-200 z-0" />

          {GETTING_STARTED_STEPS.map((step) => (
            <div
              key={step.num}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 rounded-full bg-white border-[3px] border-brand-500 flex items-center justify-center text-3xl font-extrabold text-slate-900 mb-5 shadow-[0_8px_20px_rgba(14,165,233,0.18)] z-10 relative">
                {step.num}
              </div>

              <div className="px-2">
                <span className="text-xs font-bold uppercase tracking-[0.12em] text-brand-600 block mb-1">
                  {step.label}
                </span>
                <h3 className="text-2xl font-bold text-slate-900 font-display mb-2.5">
                  {step.title}
                </h3>
                <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-sm mx-auto">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
