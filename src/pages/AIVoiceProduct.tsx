import { PhoneCall, Check } from 'lucide-react';
import { CTA } from '../components/CTA';
import { Process } from '../components/Process';
import { ProductPhoneFrame } from '../components/ProductPhoneFrame';
import { ScaledShowcase } from '../components/ScaledShowcase';

function LightAIVoiceFunnelGraphic() {
  return (
    <ScaledShowcase designWidth={740} designHeight={445}>
      <div className="w-[740px] flex flex-col items-center justify-center py-3 px-4 select-none">
        <div className="w-full flex flex-row items-center justify-center gap-2">

          {/* PHONE 1: Incoming Call */}
          <div className="flex flex-col items-center shrink-0">
            <ProductPhoneFrame statusBarTheme="light" statusBarBg="bg-white">
              <div className="flex-1 bg-white px-3 pt-6 pb-6 flex flex-col justify-between items-center text-center">
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-slate-200 flex items-center justify-center text-slate-400 mb-3">
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-3.33 0-10 1.67-10 5v2h20v-2c0-3.33-6.67-5-10-5z" />
                    </svg>
                  </div>
                  <div className="text-[12.5px] font-extrabold text-slate-900 leading-tight">
                    Potential Customer
                  </div>
                  <div className="text-[10px] font-medium text-slate-600 mt-0.5">
                    (503) 555-0199
                  </div>
                  <div className="text-[9.5px] text-slate-400 mt-1.5">
                    Incoming Call
                  </div>
                </div>

                <div className="w-full flex items-center justify-around px-1">
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-10 h-10 rounded-full bg-[#ef4444] flex items-center justify-center shadow-sm">
                      <svg className="w-4 h-4 text-white rotate-[135deg]" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                      </svg>
                    </div>
                    <span className="text-[8.5px] font-medium text-slate-600">Decline</span>
                  </div>

                  <div className="flex flex-col items-center gap-1">
                    <div className="w-10 h-10 rounded-full bg-[#22c55e] flex items-center justify-center shadow-sm">
                      <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                      </svg>
                    </div>
                    <span className="text-[8.5px] font-medium text-slate-600">Answer</span>
                  </div>
                </div>
              </div>
            </ProductPhoneFrame>
          </div>

          {/* Arrow 1 -> 2 */}
          <div className="flex flex-col items-center justify-center shrink-0 z-10 w-[64px]">
            <span className="bg-white border-2 border-brand-500 text-slate-900 text-[8.5px] font-extrabold px-1.5 py-0.5 rounded-md shadow-xs text-center leading-tight mb-1.5">
              INSTANT
              <br />
              PICKUP
            </span>
            <svg className="w-12 h-7 text-brand-500" viewBox="0 0 52 28" fill="none">
              <path d="M2 10C16 4 30 14 46 20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              <path d="M39 14L48 20L38 25" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* PHONE 2: AI Voice Active Conversation */}
          <div className="flex flex-col items-center shrink-0">
            <ProductPhoneFrame statusBarTheme="light" statusBarBg="bg-white">
              <div className="flex-1 bg-white px-2.5 pt-3 pb-4 flex flex-col justify-between">
                <div className="text-center text-[10px] font-bold text-slate-900">
                  AI Voice Agent <span className="text-slate-400 font-medium">• 00:18</span>
                </div>

                <div className="flex justify-center my-2">
                  <div className="w-24 h-24 rounded-full border-2 border-brand-500 bg-sky-50/70 shadow-[0_0_24px_rgba(14,165,233,0.25)] flex items-center justify-center gap-[3px] px-3">
                    {[20, 38, 62, 34, 82, 52, 92, 60, 74, 38, 48, 22].map((h, idx) => (
                      <div
                        key={idx}
                        className="w-[2.5px] bg-brand-500 rounded-full"
                        style={{ height: `${h * 0.58}%` }}
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="bg-slate-100 text-slate-800 text-[9px] leading-snug px-2.5 py-2 rounded-2xl rounded-bl-sm max-w-[85%] font-medium">
                    Need a repair quote this week.
                  </div>
                  <div className="bg-brand-500 text-white text-[9px] leading-snug px-2.5 py-2 rounded-2xl rounded-br-sm max-w-[90%] ml-auto font-medium shadow-2xs">
                    I have tomorrow at 10:00 AM open. Want me to book it?
                  </div>
                </div>
              </div>
            </ProductPhoneFrame>
          </div>

          {/* Arrow 2 -> 3 */}
          <div className="flex flex-col items-center justify-center shrink-0 z-10 w-[64px]">
            <span className="bg-white border-2 border-brand-500 text-slate-900 text-[8.5px] font-extrabold px-1.5 py-0.5 rounded-md shadow-xs text-center leading-tight mb-1.5">
              AUTO
              <br />
              BOOKING
            </span>
            <svg className="w-12 h-7 text-brand-500" viewBox="0 0 52 28" fill="none">
              <path d="M2 20C18 20 28 8 46 8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              <path d="M39 3L48 8L39 14" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* PHONE 3: Appointment Booked & Synced to CRM */}
          <div className="flex flex-col items-center shrink-0">
            <ProductPhoneFrame statusBarTheme="light" statusBarBg="bg-white">
              <div className="flex-1 bg-white px-3 pt-6 pb-5 flex flex-col justify-between text-center">
                <div>
                  <div className="text-[14px] font-extrabold text-slate-900 leading-tight font-display">
                    Appointment
                    <div className="inline-flex items-center justify-center gap-1 mt-0.5">
                      <span>Booked</span>
                      <span className="w-4 h-4 rounded-full bg-emerald-500 text-white inline-flex items-center justify-center">
                        <Check className="w-2.5 h-2.5" strokeWidth={3.5} />
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 bg-[#F8FAFC] border border-slate-200 rounded-xl p-3 space-y-1.5 text-[9.5px]">
                    <div className="font-bold text-slate-900">Tomorrow, 10:00 AM</div>
                    <div className="text-slate-600 font-medium">New Job — (503) 555-0199</div>
                    <div className="text-brand-600 font-bold">Qualified &amp; Confirmed</div>
                  </div>
                </div>

                <div className="bg-brand-500 text-white font-bold text-[9.5px] py-2.5 rounded-lg tracking-wide shadow-xs">
                  SYNCED TO CRM
                </div>
              </div>
            </ProductPhoneFrame>
          </div>

        </div>

        {/* Bottom Callout Pill */}
        <div className="mt-4 inline-flex items-center gap-2.5 bg-white border-2 border-brand-500 rounded-xl px-3.5 py-2 shadow-sm">
          <div className="w-6 h-6 rounded-md bg-brand-500 text-white flex items-center justify-center shrink-0">
            <PhoneCall className="w-3.5 h-3.5" />
          </div>
          <span className="text-[11px] font-bold text-slate-900 whitespace-nowrap">
            AI answers every call 24/7 &amp; books directly into your CRM
          </span>
        </div>
      </div>
    </ScaledShowcase>
  );
}

export function AIVoiceProductPage() {
  const stats = [
    {
      value: "62%",
      label: "of calls to local service businesses go unanswered while you're on the job."
    },
    {
      value: "85%",
      label: "of callers whose calls go unanswered won't call back—they call a competitor."
    },
    {
      value: "24/7",
      label: "automated call answering, lead qualification, and appointment booking."
    }
  ];

  return (
    <div className="pt-14 md:pt-20 pb-12 min-h-screen flex flex-col bg-white">
      {/* Hero & Demo Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full mb-32 text-center">
        <div className="flex flex-col items-center mb-16">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-slate-900 font-display mb-6 leading-tight max-w-4xl mx-auto">
            AI Voice Agent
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
              <LightAIVoiceFunnelGraphic />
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
