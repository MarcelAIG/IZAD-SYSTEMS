import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Heart, Globe } from 'lucide-react';
import { GoogleGLogo } from '../components/ReputationDemos';
import { ScaledShowcase } from '../components/ScaledShowcase';
import {
  useSketchLoop,
  RequestReviewsSketch,
  RespondReviewsSketch,
  RepurposeReviewsSketch,
} from '../components/WhiteboardSketches';
import { BOOK_DEMO_URL } from '../data/siteContent';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const whatsInsideCards = [
  {
    key: 'request',
    title: 'Request Reviews',
    desc: "Automatically send review invites with a personalized image featuring each customer's name via SMS, email, and WhatsApp, plus polite follow-ups.",
    Sketch: RequestReviewsSketch,
  },
  {
    key: 'respond',
    title: 'Respond to Your Reviews',
    desc: 'Automatically reply to your Google reviews for you in a warm, personalized manner so your profile stays active and trustworthy.',
    Sketch: RespondReviewsSketch,
  },
  {
    key: 'repurpose',
    title: 'Repurpose Your 5-Star Reviews',
    desc: 'Automatically add your 5-star reviews to your website and turn them into social media posts published across your channels for you.',
    Sketch: RepurposeReviewsSketch,
  },
] as const;

export function FreeTrialPage() {
  useDocumentMeta(
    '14-Day Free Pro Trial | Google Reviews System | IZAD SYSTEMS',
    'Try our full Pro Google Reviews System free for 14 days. Automated SMS, WhatsApp, and email review requests with personalized images, auto replies, and social posting.'
  );

  const cycle = useSketchLoop();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeSketchIdx, setActiveSketchIdx] = useState(0);

  const handleSketchScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const progress = el.scrollLeft / maxScroll;
    if (progress < 0.28) setActiveSketchIdx(0);
    else if (progress < 0.72) setActiveSketchIdx(1);
    else setActiveSketchIdx(2);
  };

  const scrollToSketch = (idx: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const target = el.children[idx] as HTMLElement | undefined;
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
    setActiveSketchIdx(idx);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      {/* Clean Distraction-Free Dark Header Bar */}
      <header className="w-full bg-[#111827] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-center relative">
          <Link to="/" className="inline-flex items-center">
            <img
              src="/logo-visible.png"
              alt="IZAD SYSTEMS"
              className="h-8 sm:h-9 w-auto object-contain"
            />
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {/* 1. Focused Free Trial Hero */}
        <section className="pt-6 pb-9 sm:pt-11 sm:pb-14 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
            {/* Soft Sky-Blue Status Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 border border-brand-500/20 text-brand-700 text-xs font-extrabold uppercase tracking-[0.08em] mb-4">
              <span className="w-2 h-2 rounded-full bg-brand-500" />
              <span>14-Day Free Trial, Full Pro Access</span>
            </div>

            {/* Clean Compact Contrasting Headline */}
            <h1 className="text-[1.95rem] sm:text-4xl md:text-[2.95rem] font-extrabold tracking-tight text-[#111827] font-display leading-[1.1] mb-3.5">
              <span className="block">Get More 5-Star</span>
              <span className="block mt-0.5">
                <span className="text-brand-600">Google Reviews</span> on Autopilot
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto mb-5 sm:mb-6 text-balance">
              Try our full Pro Reputation System free for 14 days. We set everything up so 5-star reviews roll in automatically.
            </p>

            {/* Full Fanned 3-Card Product Spotlight — Scaled Proportionally So Mobile Shows All 3 Cards Clearly */}
            <div className="w-full max-w-[740px] mx-auto mb-6 sm:mb-7">
              <ScaledShowcase designWidth={740} designHeight={268}>
                <div className="w-[740px] px-4 pt-3 pb-7 select-none">
                  <div className="grid grid-cols-12 items-center">
                    {/* Left Peeking Card — Real WhatsApp Personalized Invite */}
                    <div className="col-span-4 -mr-6 relative z-0 transform -rotate-2">
                      <div className="bg-white rounded-2xl border border-slate-200 shadow-[0_14px_35px_-12px_rgba(15,23,42,0.12)] overflow-hidden text-left">
                        <div className="bg-[#075E54] text-white px-3 py-2 flex items-center justify-between text-[10px] font-bold">
                          <span>WhatsApp Business</span>
                          <span className="bg-[#25D366] text-white text-[8px] px-1.5 py-0.5 rounded-full">
                            PRO
                          </span>
                        </div>
                        <div className="bg-[#ECE5DD] p-3">
                          <div className="bg-white rounded-xl p-2 shadow-2xs space-y-1.5">
                            <div className="rounded-lg bg-gradient-to-br from-[#0b192c] via-[#0d2d52] to-[#0284c7] text-white p-2.5">
                              <div className="text-[11px] font-extrabold font-display">
                                Thank you, Sarah!
                              </div>
                              <div className="text-[#FBBC04] text-[10px] mt-0.5">★★★★★</div>
                            </div>
                            <p className="text-[9.5px] text-slate-700 leading-snug">
                              Hi Sarah! This is Mark, would you mind leaving us a review?
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Center Spotlight Card — Google Review + Personalized Auto Reply */}
                    <div className="col-span-4 relative z-20 -mx-4">
                      <div className="bg-white rounded-2xl border-2 border-brand-500 shadow-[0_24px_60px_-15px_rgba(14,165,233,0.28)] overflow-hidden text-left">
                        <div className="bg-[#111827] text-white px-4 py-2.5 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <GoogleGLogo className="w-4 h-4 bg-white rounded-full p-0.5" />
                            <span className="text-xs font-extrabold tracking-wide">Google Reviews</span>
                          </div>
                          <span className="bg-brand-500 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase">
                            All Pro Included
                          </span>
                        </div>

                        <div className="p-3.5 space-y-2.5 bg-white">
                          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2.5">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs font-extrabold text-slate-900">Sarah M.</span>
                              <span className="text-[#FBBC04] text-xs leading-none">★★★★★</span>
                            </div>
                            <p className="text-[11px] text-slate-600 leading-snug">
                              &ldquo;Fast, clean work and super easy to book. Easily the best local team in town!&rdquo;
                            </p>
                          </div>

                          <div className="rounded-xl bg-sky-50/90 border border-brand-500/25 p-2.5">
                            <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-brand-700 mb-1">
                              <CheckCircle2 className="w-3.5 h-3.5 text-brand-500 shrink-0" />
                              <span>Auto-Reply Sent</span>
                            </div>
                            <p className="text-[11px] text-slate-700 leading-snug">
                              Thank you so much, Sarah! Mark and the team loved working on your home.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Peeking Card — Real Instagram & Website Repurpose */}
                    <div className="col-span-4 -ml-6 relative z-0 transform rotate-2">
                      <div className="bg-white rounded-2xl border border-slate-200 shadow-[0_14px_35px_-12px_rgba(15,23,42,0.12)] overflow-hidden text-left">
                        <div className="px-3 py-2 border-b border-slate-100 flex items-center justify-between">
                          <span className="font-serif italic font-black text-xs text-slate-900">
                            Instagram
                          </span>
                          <span className="inline-flex items-center gap-1 text-[9px] font-bold text-brand-600">
                            <Globe className="w-3 h-3" />
                            Website + FB
                          </span>
                        </div>
                        <div className="bg-gradient-to-br from-[#0b192c] via-[#0d2d52] to-[#0284c7] text-white p-3.5 text-center">
                          <div className="text-[#FBBC04] text-xs mb-1">★★★★★</div>
                          <div className="text-[11px] font-extrabold leading-snug">
                            &ldquo;Easily the best local team in town!&rdquo;
                          </div>
                          <div className="text-[9px] text-sky-200 mt-1">Sarah M., Google Review</div>
                        </div>
                        <div className="px-3 py-2 flex items-center gap-1.5 text-[10px] font-bold text-slate-700">
                          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                          <span>Auto-posted for you</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </ScaledShowcase>
            </div>

            {/* Focused Single CTA */}
            <div className="w-full flex flex-col items-center">
              <div className="text-base sm:text-lg font-extrabold text-slate-900 font-display mb-3">
                Ready to try the full Pro system free?
              </div>
              <a
                href={BOOK_DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full max-w-md inline-flex items-center justify-center bg-brand-500 text-white border-2 border-brand-500 hover:bg-white hover:text-brand-600 px-8 py-4 rounded-full text-sm sm:text-base font-extrabold uppercase tracking-[0.06em] shadow-[0_14px_34px_-10px_rgba(14,165,233,0.45)] transition-colors duration-150 whitespace-nowrap"
              >
                Get My 14-Day Free Trial
              </a>
              <p className="mt-3 text-[clamp(0.6rem,2.65vw,0.875rem)] text-slate-500 font-medium whitespace-nowrap">
                Everything in Pro unlocked for 14 days. 1-on-1 setup call included.
              </p>
            </div>
          </div>
        </section>

        {/* 2. "What's inside" — 3 Animated Hand-Drawn Whiteboard Cadres (Horizontal Scroll on Mobile) */}
        <section className="py-10 sm:py-16 bg-white border-t border-slate-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-3xl sm:text-4xl md:text-[2.75rem] font-extrabold tracking-tight text-[#111827] font-display mb-6 sm:mb-12">
              What&apos;s inside
            </h2>

            <div
              ref={scrollRef}
              onScroll={handleSketchScroll}
              className="flex md:grid md:grid-cols-3 items-stretch gap-4 md:gap-6 lg:gap-7 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-pl-4 -mx-4 px-4 pt-1 pb-4 md:mx-0 md:px-0 md:pt-0 md:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {whatsInsideCards.map(({ key, title, desc, Sketch }) => (
                <div
                  key={key}
                  className="bg-[#F8FAFC] border border-slate-200/80 rounded-2xl p-5 sm:p-7 flex flex-col text-left w-[82vw] max-w-[340px] shrink-0 snap-center md:w-auto md:max-w-none"
                >
                  <div className="mb-4 flex items-center justify-center">
                    <Sketch cycle={cycle} />
                  </div>
                  <div className="text-xs font-extrabold uppercase tracking-[0.12em] text-brand-600 mb-2 font-display">
                    {title}
                  </div>
                  <p className="text-slate-700 text-[15px] leading-relaxed font-medium">
                    {desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Minimal Mobile Carousel Indicators */}
            <div className="flex md:hidden items-center justify-center gap-2 mt-1">
              {whatsInsideCards.map((card, idx) => (
                <button
                  key={card.key}
                  type="button"
                  onClick={() => scrollToSketch(idx)}
                  aria-label={`View ${card.title}`}
                  className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                    activeSketchIdx === idx ? 'w-6 bg-brand-500' : 'w-2 bg-slate-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Clean Minimal Funnel Footer */}
      <footer className="py-10 bg-white border-t border-slate-100 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <p className="text-sm font-bold text-slate-900 mb-4">
            Built by IZAD SYSTEMS for local service businesses ready to stand out on Google.
          </p>
          <p className="text-xs text-slate-500 leading-relaxed mb-5">
            During your 14-day free trial, full Pro features are unlocked after your 1-on-1 setup call. Any SMS or WhatsApp carrier messaging charges are disclosed transparently before activation. By booking or contacting us, you agree to our{' '}
            <Link to="/privacy-policy" className="text-brand-600 underline underline-offset-2">
              Privacy Policy
            </Link>{' '}
            and{' '}
            <Link to="/terms-and-conditions" className="text-brand-600 underline underline-offset-2">
              Terms &amp; Conditions
            </Link>
            .
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-slate-600 mb-3">
            <Link to="/" className="hover:text-slate-900 hover:underline underline-offset-4">
              Main Website
            </Link>
            <Link to="/privacy-policy" className="hover:text-slate-900 hover:underline underline-offset-4">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-slate-900 hover:underline underline-offset-4">
              Terms &amp; Conditions
            </Link>
            <Link to="/contact" className="hover:text-slate-900 hover:underline underline-offset-4">
              Contact
            </Link>
          </div>
          <div className="text-[11px] text-slate-400">
            &copy; 2026 IZAD SYSTEMS. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
