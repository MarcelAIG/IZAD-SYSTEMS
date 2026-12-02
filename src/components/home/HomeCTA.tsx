export function HomeCTA() {
  return (
    <section className="py-32 relative overflow-hidden bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div
          className="bg-white border border-slate-200 rounded-2xl p-8 md:p-12 lg:py-16 lg:px-14 shadow-[0_20px_60px_-15px_rgba(15,23,42,0.08)] relative overflow-hidden group hover:border-brand-500/40 transition-all duration-500"
        >
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-brand-500/10 blur-[80px] rounded-full pointer-events-none transition-all duration-700 group-hover:bg-brand-500/20"></div>

          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] xl:text-5xl font-extrabold text-slate-900 font-display mb-8 tracking-tight leading-[1.18] relative z-10">
            <span className="block md:whitespace-nowrap">Your Next Customer Might Already Be</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-brand-600 mt-1">Looking for You</span>
          </h2>

          <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed relative z-10">
            Make it easier for them to find your website, get an instant answer when they call, and trust your 5-star reputation.
          </p>

          <div className="flex flex-col items-center relative z-10">
            <a href="https://cal.com/marcel-izadpanah-fa6ual/demo-call" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-brand-500 text-white border-2 border-brand-500 hover:bg-white hover:text-brand-600 hover:border-brand-500 px-12 py-4 rounded-full text-base sm:text-lg font-bold uppercase tracking-[0.06em] transition-colors duration-150 mb-6"
            >
              Book a Quick Demo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
