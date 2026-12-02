import { Bell } from 'lucide-react';
import { CTA } from '../components/CTA';
import { Process } from '../components/Process';
import { ProductPhoneFrame } from '../components/ProductPhoneFrame';
import { ScaledShowcase } from '../components/ScaledShowcase';

function LightReviewsFunnelGraphic() {
  return (
    <ScaledShowcase designWidth={740} designHeight={405}>
      <div className="w-[740px] flex flex-row items-center justify-center gap-2 px-4 py-3 select-none">

        {/* PHONE 1: Automated Review Request */}
        <div className="flex flex-col items-center shrink-0">
          <ProductPhoneFrame statusBarTheme="light" statusBarBg="bg-white">
            <div className="flex flex-col items-center pt-2 pb-2 border-b border-slate-100 bg-white shrink-0">
              <div className="w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 mb-1">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-3.33 0-10 1.67-10 5v2h20v-2c0-3.33-6.67-5-10-5z" />
                </svg>
              </div>
              <span className="text-[9px] font-semibold text-slate-500">(503) 555-0199</span>
            </div>

            <div className="flex-1 bg-[#F8FAFC] p-2.5 pb-4 flex flex-col justify-between">
              <div className="space-y-2 mt-1">
                <div className="bg-white border border-slate-200/80 text-slate-800 text-[9.5px] leading-snug p-2.5 rounded-2xl rounded-tl-sm shadow-2xs font-medium">
                  Thanks for choosing us! How was your service?
                </div>

                <div className="bg-brand-500 text-white text-[10px] font-bold px-3 py-2 rounded-xl flex items-center justify-between shadow-sm">
                  <span>Rate Service</span>
                  <span>→</span>
                </div>
                <div className="text-center text-[8px] text-slate-400 font-medium">9:41 AM</div>

                <div className="bg-white border border-brand-500/30 text-slate-700 text-[8.5px] font-semibold px-2 py-1.5 rounded-full flex items-center justify-center gap-1 mt-2 shadow-2xs">
                  <Bell className="w-3 h-3 text-brand-500 shrink-0" />
                  <span>Up to 4 reminders</span>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-full px-2.5 py-1 text-[8px] text-slate-400">
                Text Message
              </div>
            </div>
          </ProductPhoneFrame>
        </div>

        {/* Arrow 1 -> 2 */}
        <div className="flex flex-col items-center justify-center shrink-0 z-10 w-[56px]">
          <span className="bg-white border-2 border-brand-500 text-slate-900 text-[8.5px] font-extrabold px-1.5 py-0.5 rounded-md shadow-xs text-center leading-tight mb-1.5">
            AUTO
            <br />
            SMS
          </span>
          <svg className="w-11 h-7 text-brand-500" viewBox="0 0 48 28" fill="none">
            <path d="M2 16C14 8 28 8 42 15" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <path d="M35 8L44 16L34 21" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* PHONE 2: 5-Star Rating Funnel */}
        <div className="flex flex-col items-center shrink-0">
          <ProductPhoneFrame statusBarTheme="light" statusBarBg="bg-white">
            <div className="flex-1 px-2.5 pt-3.5 pb-4 flex flex-col bg-white">
              <div className="text-center text-[12.5px] font-extrabold text-slate-900 mb-3 font-display">
                Please Rate Us
              </div>

              <div className="space-y-1.5 flex-1">
                {[5, 4, 3, 2, 1].map((stars) => (
                  <div
                    key={stars}
                    className={`flex items-center justify-between px-2 py-1.5 rounded-lg border text-[9px] ${
                      stars >= 4
                        ? 'bg-sky-50/70 border-brand-500/30'
                        : 'bg-slate-50/80 border-slate-200/80'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <div
                        className={`w-2.5 h-2.5 rounded-full border flex items-center justify-center ${
                          stars === 5 ? 'border-brand-500 bg-brand-500' : 'border-slate-300 bg-white'
                        }`}
                      >
                        {stars === 5 && <div className="w-1 h-1 rounded-full bg-white" />}
                      </div>
                      <div className="flex text-[10px] leading-none tracking-tight">
                        <span className="text-[#FFB900]">{"★".repeat(stars)}</span>
                        <span className="text-slate-300">{"★".repeat(5 - stars)}</span>
                      </div>
                    </div>
                    <span className="font-semibold text-slate-700 text-[8.5px]">
                      {stars} star{stars > 1 ? 's' : ''}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-2 bg-brand-500 text-white font-bold text-[10px] py-2 rounded-lg text-center tracking-wide shadow-xs">
                NEXT →
              </div>
            </div>
          </ProductPhoneFrame>
        </div>

        {/* Arrow 2 -> 3 (Dual Branch Badges) */}
        <div className="flex flex-col items-center justify-between h-[230px] shrink-0 z-10 w-[64px] py-3">
          <div className="flex flex-col items-center">
            <span className="bg-white border-2 border-brand-500 text-slate-900 text-[8.5px] font-extrabold px-1.5 py-0.5 rounded-md shadow-xs whitespace-nowrap mb-1">
              4–5 ★
            </span>
            <svg className="w-12 h-7 text-brand-500" viewBox="0 0 52 28" fill="none">
              <path d="M2 22C16 22 26 8 46 8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              <path d="M39 3L48 8L40 14" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <div className="flex flex-col items-center">
            <span className="bg-white border-2 border-slate-400 text-slate-700 text-[8.5px] font-extrabold px-1.5 py-0.5 rounded-md shadow-xs whitespace-nowrap mb-1">
              1–3 ★
            </span>
            <svg className="w-12 h-7 text-slate-400" viewBox="0 0 52 28" fill="none">
              <path d="M2 6C16 6 26 20 46 20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              <path d="M40 14L48 20L39 25" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        {/* PHONE 3: Smart Routing Outcomes */}
        <div className="flex flex-col items-center shrink-0">
          <ProductPhoneFrame statusBarTheme="light" statusBarBg="bg-white">
            <div className="flex-1 bg-[#F8FAFC] p-2.5 pb-4 flex flex-col justify-between gap-2">
              <div className="bg-white border border-brand-500/35 rounded-xl p-2.5 shadow-2xs flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                    </svg>
                    <span className="text-[10px] font-extrabold text-slate-900">Google Review</span>
                  </div>
                  <div className="flex justify-center text-[#FFB900] text-[12px] tracking-widest mb-1.5 leading-none">
                    ★★★★★
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-md px-2 py-1.5 text-[8px] text-slate-400 h-8">
                    Share your experience...
                  </div>
                </div>
                <div className="bg-brand-500 text-white text-[9px] font-bold py-1.5 rounded-md text-center mt-1.5">
                  Post to Google
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-2.5 shadow-2xs flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[10px] font-extrabold text-slate-900 text-center mb-0.5">
                    Private Feedback
                  </div>
                  <p className="text-[7.5px] text-slate-500 text-center leading-snug mb-1.5">
                    Sorry you weren&apos;t satisfied. Tell us how to improve.
                  </p>
                  <div className="bg-slate-50 border border-slate-200 rounded-md px-2 py-1.5 text-[8px] text-slate-400 h-8">
                    Private message...
                  </div>
                </div>
                <div className="bg-slate-900 text-white text-[9px] font-bold py-1.5 rounded-md text-center mt-1.5 tracking-wide">
                  SUBMIT PRIVATELY
                </div>
              </div>
            </div>
          </ProductPhoneFrame>
        </div>

      </div>
    </ScaledShowcase>
  );
}

export function ReviewsProductPage() {
  const stats = [
    {
      value: "97%",
      label: "of people read a review before they choose a business"
    },
    {
      value: "72%",
      label: "of people use Google reviews to find a local business"
    },
    {
      value: "2.7x",
      label: "more people choose a service business with strong 5-star reviews"
    }
  ];

  return (
    <div className="pt-14 md:pt-20 pb-12 min-h-screen flex flex-col bg-white">
      {/* Hero & Demo Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full mb-32 text-center">
        <div className="flex flex-col items-center mb-16">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-slate-900 font-display mb-6 leading-tight max-w-4xl mx-auto">
            Reputation System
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
              <LightReviewsFunnelGraphic />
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
