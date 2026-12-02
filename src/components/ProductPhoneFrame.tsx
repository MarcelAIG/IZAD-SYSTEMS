import React from 'react';

interface ProductPhoneFrameProps {
  children: React.ReactNode;
  statusBarTheme?: 'light' | 'dark';
  statusBarBg?: string;
}

/**
 * Unified metallic silver iPhone hardware frame modeled after the Functional Website phone.
 * Fixed identical model, bezel, side buttons, notch, and dimensions (184x374) across all 3 product pages.
 */
export function ProductPhoneFrame({
  children,
  statusBarTheme = 'light',
  statusBarBg = 'bg-white',
}: ProductPhoneFrameProps) {
  const isDark = statusBarTheme === 'dark';

  return (
    <div className="relative shrink-0 w-[184px] h-[374px] select-none">
      {/* Left hardware buttons (mute + volume up/down) */}
      <div className="absolute -left-[2.5px] top-[58px] w-[2.5px] h-[16px] bg-gradient-to-b from-slate-300 via-slate-500 to-slate-400 rounded-l-sm" />
      <div className="absolute -left-[2.5px] top-[86px] w-[2.5px] h-[28px] bg-gradient-to-b from-slate-300 via-slate-500 to-slate-400 rounded-l-sm" />
      <div className="absolute -left-[2.5px] top-[122px] w-[2.5px] h-[28px] bg-gradient-to-b from-slate-300 via-slate-500 to-slate-400 rounded-l-sm" />
      {/* Right hardware power button */}
      <div className="absolute -right-[2.5px] top-[98px] w-[2.5px] h-[40px] bg-gradient-to-b from-slate-300 via-slate-500 to-slate-400 rounded-r-sm" />

      {/* Outer Metallic Stainless Steel Rim */}
      <div className="w-full h-full rounded-[2.15rem] p-[2.5px] bg-gradient-to-b from-[#d8dde4] via-[#f1f5f9] to-[#94a3b8] shadow-[0_20px_38px_-12px_rgba(15,23,42,0.28)] ring-1 ring-slate-400/70">
        {/* Inner Gloss Black Glass Bezel */}
        <div className="w-full h-full rounded-[1.98rem] p-[6.5px] bg-[#0b0d11] relative overflow-hidden">
          {/* Screen Viewport */}
          <div className="w-full h-full rounded-[1.58rem] overflow-hidden bg-white flex flex-col relative">
            {/* Classic Top iPhone Notch integrated cleanly with bezel */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[78px] h-[16px] bg-[#0b0d11] rounded-b-[11px] z-30 flex items-center justify-center gap-2">
              <div className="w-6 h-[2.5px] rounded-full bg-slate-700/80" />
              <div className="w-[4.5px] h-[4.5px] rounded-full bg-slate-700/90" />
            </div>

            {/* Unified iOS 9:41 Status Bar */}
            <div
              className={`px-3.5 pt-[4px] pb-[4px] flex items-center justify-between text-[8.5px] font-bold shrink-0 relative z-20 ${statusBarBg} ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
            >
              <span className="tracking-tight leading-none pl-0.5">9:41</span>
              <div className="flex items-center gap-[3px] pr-0.5">
                {/* Cellular Signal Bars */}
                <svg className="w-[10px] h-[7px]" viewBox="0 0 14 10" fill="currentColor">
                  <rect x="0" y="6.5" width="2.2" height="3.5" rx="0.6" />
                  <rect x="3.5" y="4.5" width="2.2" height="5.5" rx="0.6" />
                  <rect x="7" y="2.2" width="2.2" height="7.8" rx="0.6" />
                  <rect x="10.5" y="0" width="2.2" height="10" rx="0.6" />
                </svg>
                {/* Wi-Fi */}
                <svg className="w-[9px] h-[7px]" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M1.5 4.2C5.2 1.1 10.8 1.1 14.5 4.2" />
                  <path d="M4.2 7.2C6.4 5.3 9.6 5.3 11.8 7.2" />
                  <circle cx="8" cy="10.2" r="1.2" fill="currentColor" stroke="none" />
                </svg>
                {/* Battery */}
                <div className="flex items-center">
                  <div className={`w-[14px] h-[7px] rounded-[2px] border p-[1px] flex items-center ${isDark ? 'border-white/70' : 'border-slate-900/70'}`}>
                    <div className={`w-full h-full rounded-[0.8px] ${isDark ? 'bg-white' : 'bg-slate-900'}`} />
                  </div>
                  <div className={`w-[1.5px] h-[3px] rounded-r-[1px] ml-[0.5px] ${isDark ? 'bg-white/70' : 'bg-slate-900/70'}`} />
                </div>
              </div>
            </div>

            {/* Screen Body */}
            <div className="flex-1 flex flex-col overflow-hidden relative">
              {children}
            </div>

            {/* Bottom iOS Home Indicator */}
            <div className="absolute bottom-[4px] left-1/2 -translate-x-1/2 w-[58px] h-[3px] rounded-full bg-slate-900/25 z-30 pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
}
