export function CTA() {
  return (
    <section className="py-32 relative z-10 overflow-hidden bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div 
          className="text-center bg-white border border-slate-200 p-12 md:p-16 lg:p-24 rounded-[3rem] shadow-[0_20px_60px_-15px_rgba(15,23,42,0.08)] relative overflow-hidden"
        >
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-extrabold tracking-tighter text-slate-900 mb-8 font-display sm:whitespace-nowrap">
              Want more calls and booked jobs?
            </h2>
            <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto">
              Let’s look at your business and show you how a high-converting website, a 24/7 AI voice agent, and stronger 5-star reviews can help you win more customers.
            </p>
            <a href="https://cal.com/marcel-izadpanah-fa6ual/demo-call" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto inline-flex items-center justify-center bg-brand-500 text-white border-2 border-brand-500 hover:bg-white hover:text-brand-600 hover:border-brand-500 px-14 py-4 rounded-full text-base sm:text-lg font-bold uppercase tracking-[0.06em] transition-colors duration-150 mx-auto">
              Book a Call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
