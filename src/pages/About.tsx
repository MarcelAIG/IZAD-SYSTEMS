import { Globe, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BOOK_DEMO_URL } from '../data/siteContent';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function AboutPage() {
  useDocumentMeta(
    'About Us | IZAD SYSTEMS',
    'IZAD SYSTEMS builds fully managed Reputation Systems and Functional Websites that help local service businesses earn trust, stand out on Google, and attract more customers.'
  );

  return (
    <div className="pt-16 md:pt-20 pb-12 min-h-screen flex flex-col bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-grow">
        {/* Intro Section */}
        <div className="max-w-3xl mb-16">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tighter text-slate-900 font-display mb-8 leading-tight">
            About{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-brand-600">
              Us
            </span>
          </h1>

          <div className="space-y-6">
            <p className="text-2xl text-slate-900 font-semibold leading-snug">
              We build fully managed Reputation Systems and Functional Websites for local service businesses.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed font-medium">
              Most local business owners do great work for their customers, yet lose enquiries to competitors simply because their online reputation and website do not reflect the quality of their service.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed font-medium">
              We handle the setup, configuration, and design around your business so you can collect more real Google reviews, make a stronger first impression, and turn more visitors into paying customers without dealing with complicated software.
            </p>
          </div>
        </div>

        {/* Two Core Services Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Card 1: Reputation System */}
          <div className="bg-white border border-slate-200 p-8 sm:p-9 rounded-3xl flex flex-col items-start hover:border-brand-500/40 transition-colors shadow-[0_8px_30px_rgba(15,23,42,0.06)]">
            <div className="w-12 h-12 rounded-xl bg-brand-500/10 flex items-center justify-center mb-6">
              <Star className="w-6 h-6 text-brand-600" />
            </div>
            <h2 className="text-slate-900 text-2xl sm:text-3xl font-extrabold font-display mb-3">
              Reputation System
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6 flex-1">
              Automatically request Google reviews via SMS, email, and WhatsApp (Pro), follow up with customers, reply to reviews, and turn authentic feedback into social proof across your website and social channels.
            </p>
            <Link
              to="/products/reviews"
              className="text-brand-600 font-bold text-sm uppercase tracking-wider hover:underline underline-offset-4"
            >
              Explore Reputation System →
            </Link>
          </div>

          {/* Card 2: Functional Website */}
          <div className="bg-white border border-slate-200 p-8 sm:p-9 rounded-3xl flex flex-col items-start hover:border-brand-500/40 transition-colors shadow-[0_8px_30px_rgba(15,23,42,0.06)]">
            <div className="w-12 h-12 rounded-xl bg-brand-500/10 flex items-center justify-center mb-6">
              <Globe className="w-6 h-6 text-brand-600" />
            </div>
            <h2 className="text-slate-900 text-2xl sm:text-3xl font-extrabold font-display mb-3">
              Functional Website
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6 flex-1">
              Professionally designed, mobile-responsive websites built to turn visitors into calls, enquiries, and bookings, available as a one-time ownership build or a fully managed monthly plan with €0 upfront development cost.
            </p>
            <Link
              to="/products/website"
              className="text-brand-600 font-bold text-sm uppercase tracking-wider hover:underline underline-offset-4"
            >
              Explore Functional Website →
            </Link>
          </div>
        </div>

        {/* Wide CTA Section */}
        <div className="bg-white border border-brand-500/30 rounded-3xl p-8 sm:p-10 md:p-14 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-[0_15px_40px_rgba(14,165,233,0.1)] mb-12">
          <div className="text-left max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 font-display mb-4 leading-tight">
              Your Next Customer Might Already Be Looking for You
            </h2>
            <p className="text-lg text-slate-600 font-medium leading-relaxed">
              Give them more reasons to choose your business. Build a stronger reputation, make a better first impression, and turn more opportunities into paying customers.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 flex-shrink-0 w-full lg:w-auto">
            <a
              href={BOOK_DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full lg:w-auto bg-brand-500 text-white border-2 border-brand-500 hover:bg-white hover:text-brand-600 hover:border-brand-500 px-9 py-3.5 rounded-full text-sm sm:text-base font-extrabold uppercase tracking-[0.05em] transition-colors duration-150 flex items-center justify-center whitespace-nowrap"
            >
              Book a Free Demo
            </a>
            <Link
              to="/pricing#reputation-pricing"
              className="w-full lg:w-auto bg-white text-slate-900 border-2 border-slate-900 hover:bg-slate-900 hover:text-white px-9 py-3.5 rounded-full text-sm sm:text-base font-extrabold uppercase tracking-[0.05em] transition-colors duration-150 flex items-center justify-center whitespace-nowrap"
            >
              Start 14-Day Free Trial
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
