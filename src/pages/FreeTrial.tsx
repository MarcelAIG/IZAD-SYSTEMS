import { Link } from 'react-router-dom';
import { CheckCircle2, Heart, Globe } from 'lucide-react';
import { GoogleGLogo } from '../components/ReputationDemos';
import {
  useSketchLoop,
  RequestReviewsSketch,
  RespondReviewsSketch,
  RepurposeReviewsSketch,
} from '../components/WhiteboardSketches';
import { BOOK_DEMO_URL } from '../data/siteContent';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function FreeTrialPage() {
  useDocumentMeta(
    '14-Day Free Pro Trial | Google Reviews System | IZAD SYSTEMS',
    'Try our full Pro Google Reviews System free for 14 days. Automated SMS, WhatsApp, and email review requests with personalized images, auto replies, and social posting.'
  );

  const cycle = useSketchLoop();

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
        <section className="pt-8 pb-10 sm:pt-11 sm:pb-14 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
            {/* Soft Sky-Blue Status Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 border border-brand-500/20 text-brand-700 text-xs font-extrabold uppercase tracking-[0.08em] mb-4">
              <span className="w-2 h-2 rounded-full bg-brand-500" />
              <span>14-Day Free Trial, Full Pro Access</span>
            </div>

            {/* Clean Compact Contrasting Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-[2.95rem] font-extrabold tracking-tight text-[#111827] font-display leading-[1.1] mb-3.5">
              <span className="block">Get More 5-Star</span>
              <span className="block mt-0.5">
                <span className="text-brand-600">Google Reviews</span> on Autopilot
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto mb-7 text-balance">
              Try our full Pro Reputation System free for 14 days. We set everything up so 5-star reviews roll in automatically.
            </p>

            {/* Fanned 3-Card Product Spotlight */}
            <div className="relative w-full max-w-[720px] mx-auto mb-8 pt-1 pb-1">
              <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-4 md:gap-0">
                {/* Left Peeking Card — Real WhatsApp Personalized Invite */}
                <div className="hidden md:block md:col-span-4 -mr-6 relative z-0 transform -rotate-2">
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-[0_14px_35px_-12px_rgba(15,23,42,0.12)] overflow-hidden text-left">
                    <div className="bg-[#075E54] text-white px-3 py-2 flex items-center justify-between text-[10px] font-bold">
                      <span>WhatsApp Business</span>
                      <span className="bg-[#25D366] text-white text-[8px] px-1.5 py-0.5 rounded-full">PRO</span>
                    </div>
                    <div className="bg-[#ECE5DD] p-3">
                      <div className="bg-white rounded-xl p-2 shadow-2xs space-y-1.5">
                        <div className="rounded-lg bg-gradient-to-br from-[#0b192c] via-[#0d2d52] to-[#0284c7] text-white p-2.5">
                          <div className="text-[11px] font-extrabold font-display">Thank you, Sarah!</div>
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
                <div className="md:col-span-4 relative z-20 md:-mx-4">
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
                <div className="hidden md:block md:col-span-4 -ml-6 relative z-0 transform rotate-2">
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-[0_14px_35px_-12px_rgba(15,23,42,0.12)] overflow-hidden text-left">
                    <div className="px-3 py-2 border-b border-slate-100 flex items-center justify-between">
                      <span className="font-serif italic font-black text-xs text-slate-900">Instagram</span>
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
              <p className="mt-3 text-xs sm:text-sm text-slate-500 font-medium sm:whitespace-nowrap">
                Everything in Pro unlocked for 14 days. 1-on-1 setup call included.
              </p>
            </div>
          </div>
        </section>

        {/* 2. "What's inside" — 3 Animated Hand-Drawn Whiteboard Cadres */}
        <section className="py-12 sm:py-16 bg-white border-t border-slate-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-3xl sm:text-4xl md:text-[2.75rem] font-extrabold tracking-tight text-[#111827] font-display mb-10 sm:mb-12">
              What&apos;s inside
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 items-stretch">
              {/* Cadre 1: Request Reviews */}
              <div className="bg-[#F8FAFC] border border-slate-200/80 rounded-2xl p-6 sm:p-7 flex flex-col text-left">
                <div className="mb-4 flex items-center justify-center">
                  <RequestReviewsSketch cycle={cycle} />
                </div>
                <div className="text-xs font-extrabold uppercase tracking-[0.12em] text-brand-600 mb-2 font-display">
                  Request Reviews
                </div>
                <p className="text-slate-700 text-[15px] leading-relaxed font-medium">
                  Automatically send review invites with a personalized image featuring each customer&apos;s name via SMS, email, and WhatsApp, plus polite follow-ups.
                </p>
              </div>

              {/* Cadre 2: Respond to Your Reviews */}
              <div className="bg-[#F8FAFC] border border-slate-200/80 rounded-2xl p-6 sm:p-7 flex flex-col text-left">
                <div className="mb-4 flex items-center justify-center">
                  <RespondReviewsSketch cycle={cycle} />
                </div>
                <div className="text-xs font-extrabold uppercase tracking-[0.12em] text-brand-600 mb-2 font-display">
                  Respond to Your Reviews
                </div>
                <p className="text-slate-700 text-[15px] leading-relaxed font-medium">
                  Automatically reply to your Google reviews for you in a warm, personalized manner so your profile stays active and trustworthy.
                </p>
              </div>

              {/* Cadre 3: Repurpose Your 5-Star Reviews */}
              <div className="bg-[#F8FAFC] border border-slate-200/80 rounded-2xl p-6 sm:p-7 flex flex-col text-left">
                <div className="mb-4 flex items-center justify-center">
                  <RepurposeReviewsSketch cycle={cycle} />
                </div>
                <div className="text-xs font-extrabold uppercase tracking-[0.12em] text-brand-600 mb-2 font-display">
                  Repurpose Your 5-Star Reviews
                </div>
                <p className="text-slate-700 text-[15px] leading-relaxed font-medium">
                  Automatically add your 5-star reviews to your website and turn them into social media posts published across your channels for you.
                </p>
              </div>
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
