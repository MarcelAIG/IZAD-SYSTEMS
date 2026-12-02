const steps = [
  {
    num: "1",
    title: "Quick Demo",
    desc: "We learn about your business and show you how a website, AI voice agent, and review system would work for you."
  },
  {
    num: "2",
    title: "We Build It",
    desc: "Send us your business details and we handle your website, AI voice training, and reputation setup."
  },
  {
    num: "3",
    title: "Go Live",
    desc: "We connect everything, walk you through how it works, and launch."
  }
];

export function HomeHowItWorks() {
  return (
    <section className="py-24 relative z-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 font-display tracking-tight">
            Getting Started Is Simple
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent z-0"></div>

          {steps.map((step, i) => (
            <div
              key={i}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 rounded-full bg-white border-4 border-brand-500 flex items-center justify-center text-4xl font-extrabold text-slate-900 mb-6 shadow-[0_10px_30px_rgba(14,165,233,0.2)]">
                {step.num}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">{step.title}</h3>
              <p className="text-slate-600 text-lg leading-relaxed max-w-sm">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
