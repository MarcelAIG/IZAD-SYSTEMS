import { Phone, FileText, Smartphone, MessageCircle } from 'lucide-react';
import { CTA } from '../components/CTA';
import { Process } from '../components/Process';
import { ProductPhoneFrame } from '../components/ProductPhoneFrame';
import { ScaledShowcase } from '../components/ScaledShowcase';

function WebsiteShowcaseGraphic() {
  return (
    <ScaledShowcase designWidth={740} designHeight={445}>
      <div className="w-[740px] flex flex-col items-center justify-center py-3 px-4 select-none">
        {/* Horizontal Desktop Layout Preserved Across All Screen Sizes */}
        <div className="w-full flex flex-row items-end justify-center gap-7">

          {/* Left: Unified Metallic Silver iPhone (Exact Same 184x374 Model) */}
          <div className="flex flex-col items-center relative shrink-0">
            <ProductPhoneFrame statusBarTheme="light" statusBarBg="bg-white">
              {/* Mobile Site Navbar */}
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

              {/* Mobile Site Hero */}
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
                    Fast Local Response • Licensed &amp; Insured
                    <br />
                    Upfront Pricing
                  </div>
                </div>
              </div>
            </ProductPhoneFrame>

            {/* Curved Sky-Blue Arrow pointing UP into Mobile Phone */}
            <div className="flex justify-center -mt-3 -mb-1 relative z-20 pointer-events-none">
              <svg className="w-8 h-9 text-brand-500 drop-shadow-xs" viewBox="0 0 32 36" fill="none">
                <path d="M18 34C14 24 14 14 16 4" stroke="white" strokeWidth="5.5" strokeLinecap="round" />
                <path d="M10 11L16 3L22 11" stroke="white" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M18 34C14 24 14 14 16 4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                <path d="M10 11L16 3L22 11" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            {/* Bottom-Left Callout Pill */}
            <div className="inline-flex items-center gap-2 bg-white border-2 border-brand-500 rounded-xl px-3 py-1.5 shadow-sm relative z-10">
              <div className="w-6 h-6 rounded-md bg-brand-500 text-white flex items-center justify-center shrink-0">
                <Smartphone className="w-3.5 h-3.5" />
              </div>
              <span className="text-[10.5px] font-bold text-slate-900 leading-tight whitespace-nowrap">
                Mobile-first design &amp; local SEO
              </span>
            </div>
          </div>

          {/* Right: Matching Silver MacBook Pro + Arrowed Callouts */}
          <div className="w-[490px] shrink-0 flex flex-col items-center relative">

            {/* Top-Right Callout Pill + Arrow pointing directly down to (650) 487-1907 */}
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

            {/* Laptop Lid */}
            <div className="w-full rounded-t-[1rem] p-[2.5px] bg-gradient-to-b from-[#d8dde4] via-[#f1f5f9] to-[#94a3b8] shadow-[0_18px_36px_-12px_rgba(15,23,42,0.25)] ring-1 ring-slate-400/60 relative z-10">
              <div className="w-full rounded-t-[0.85rem] bg-[#0b0d11] p-[7px] pb-[9px]">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-700 mx-auto mb-1.5" />
                <div className="w-full rounded-[0.35rem] overflow-hidden bg-white">
                  {/* Desktop Navbar */}
                  <div className="bg-white px-3 py-2 flex items-center justify-between border-b border-slate-100">
                    <div className="font-black text-[11px] tracking-tight text-brand-500">
                      LOGO
                    </div>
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

                  {/* Desktop Hero + Quote Form */}
                  <div className="bg-gradient-to-br from-[#0b192c] via-[#0e2440] to-[#081322] text-white p-4 grid grid-cols-12 gap-3 items-center relative">
                    <div className="col-span-6 space-y-2">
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

                    <div className="col-span-6 bg-[#0d1c31]/95 border border-white/15 rounded-lg p-2.5 space-y-1.5 relative">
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

            {/* Metallic MacBook Base */}
            <div className="w-[106%] h-[11px] bg-gradient-to-b from-[#e2e8f0] via-[#cbd5e1] to-[#94a3b8] rounded-b-xl shadow-md flex justify-center relative z-10">
              <div className="w-16 h-[3.5px] bg-slate-400/70 rounded-b-md" />
            </div>

            {/* Bottom-Right Callouts with Curved Arrows */}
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

export function WebsiteProductPage() {
  const stats = [
    {
      value: "75%",
      label: "of customers judge a business by its website."
    },
    {
      value: "78%",
      label: "of small businesses say their website helps them grow."
    },
    {
      value: "67%",
      label: "of customers are more likely to trust a business with a smooth online experience."
    }
  ];

  return (
    <div className="pt-14 md:pt-20 pb-12 min-h-screen flex flex-col bg-white">
      {/* Hero & Demo Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full mb-32 text-center">
        <div className="flex flex-col items-center mb-16">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-slate-900 font-display mb-6 leading-tight max-w-4xl mx-auto">
            Functional Website
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 text-left">
          {/* Left Column: Vertical Stats */}
          <div className="flex flex-col gap-4 lg:col-span-1 h-full">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="bg-white border border-slate-200 rounded-2xl p-5 lg:p-6 flex flex-col shadow-[0_8px_30px_rgba(15,23,42,0.06)] relative overflow-hidden group hover:border-brand-500/40 transition-colors flex-1 justify-center"
              >
                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-brand-500/10 blur-[50px] rounded-full pointer-events-none group-hover:bg-brand-500/20 transition-colors"></div>
                <div className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-2 font-display relative z-10">
                  {stat.value}
                </div>
                <p className="text-slate-600 text-base leading-snug font-medium relative z-10">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Right Column: Unified White Showcase (Horizontal on ALL screens) */}
          <div className="lg:col-span-2 flex flex-col h-full">
            <div className="w-full bg-white rounded-2xl overflow-hidden relative border border-slate-200 shadow-[0_8px_30px_rgba(15,23,42,0.06)] flex-1 flex items-center justify-center p-3 sm:p-4">
              <WebsiteShowcaseGraphic />
            </div>
          </div>
        </div>
      </div>

      {/* Process Section */}
      <Process />

      <CTA />
    </div>
  );
}
