import { Link } from 'react-router-dom';
import { Mail, Phone, ArrowUpRight } from 'lucide-react';
import { BOOK_DEMO_URL } from '../data/siteContent';

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-brand-500 to-[#0284C7] text-white relative z-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-14 pb-10 sm:pt-16 sm:pb-12">
        {/* Main Footer Grid: Brand Anchor + Balanced 4-Column Navigation (2x2 on Mobile) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-10 sm:pb-12">
          {/* Left Brand & Direct Contact Column */}
          <div className="lg:col-span-4 flex flex-col items-start text-left">
            <Link to="/" className="inline-block mb-4">
              <img
                src="/logo-footer-white.png"
                alt="IZAD SYSTEMS"
                className="h-8 sm:h-9 w-auto object-contain"
              />
            </Link>

            <p className="text-sm sm:text-[15px] text-white/85 leading-relaxed max-w-xs mb-6">
              Reputation Systems and Functional Websites built to help local service businesses win more customers.
            </p>

            <div className="flex flex-col gap-2.5 text-sm font-semibold">
              <a
                href="tel:+33767478245"
                className="inline-flex items-center gap-2.5 text-white hover:text-white/80 transition-colors whitespace-nowrap"
              >
                <span className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                  <Phone className="w-3.5 h-3.5 text-white" />
                </span>
                <span>+33 7 67 47 82 45</span>
              </a>
              <a
                href="mailto:izadsystems@gmail.com"
                className="inline-flex items-center gap-2.5 text-white hover:text-white/80 transition-colors whitespace-nowrap"
              >
                <span className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                  <Mail className="w-3.5 h-3.5 text-white" />
                </span>
                <span>izadsystems@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Right 4 Equal Columns — Perfect 2x2 Symmetry on Mobile, 4 Columns on Tablet/Desktop */}
          <div className="lg:col-span-8 pt-8 border-t border-white/15 lg:pt-1 lg:border-t-0">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-9 text-left">
              {/* Column 1 — Products */}
              <div>
                <h4 className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-white/70 mb-4 font-display">
                  Products
                </h4>
                <ul className="space-y-3">
                  <li>
                    <Link
                      to="/products/reviews"
                      className="text-white/95 hover:text-white text-sm font-medium hover:underline underline-offset-4 transition-colors"
                    >
                      Reputation System
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/products/website"
                      className="text-white/95 hover:text-white text-sm font-medium hover:underline underline-offset-4 transition-colors"
                    >
                      Functional Website
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 2 — Company */}
              <div>
                <h4 className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-white/70 mb-4 font-display">
                  Company
                </h4>
                <ul className="space-y-3">
                  <li>
                    <Link
                      to="/pricing"
                      className="text-white/95 hover:text-white text-sm font-medium hover:underline underline-offset-4 transition-colors"
                    >
                      Pricing
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/work"
                      className="text-white/95 hover:text-white text-sm font-medium hover:underline underline-offset-4 transition-colors"
                    >
                      Our Work
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/about"
                      className="text-white/95 hover:text-white text-sm font-medium hover:underline underline-offset-4 transition-colors"
                    >
                      About
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/contact"
                      className="text-white/95 hover:text-white text-sm font-medium hover:underline underline-offset-4 transition-colors"
                    >
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 3 — Get Started */}
              <div>
                <h4 className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-white/70 mb-4 font-display">
                  Get Started
                </h4>
                <ul className="space-y-3">
                  <li>
                    <a
                      href={BOOK_DEMO_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-white/95 hover:text-white text-sm font-medium hover:underline underline-offset-4 transition-colors whitespace-nowrap"
                    >
                      <span>Book a Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
                    </a>
                  </li>
                  <li>
                    <Link
                      to="/pricing#reputation-pricing"
                      className="text-white/95 hover:text-white text-sm font-medium hover:underline underline-offset-4 transition-colors whitespace-nowrap"
                    >
                      14-Day Free Trial
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/pricing#website-pricing"
                      className="text-white/95 hover:text-white text-sm font-medium hover:underline underline-offset-4 transition-colors whitespace-nowrap"
                    >
                      Website Options
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 4 — Legal */}
              <div>
                <h4 className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-white/70 mb-4 font-display">
                  Legal
                </h4>
                <ul className="space-y-3">
                  <li>
                    <Link
                      to="/privacy-policy"
                      className="text-white/95 hover:text-white text-sm font-medium hover:underline underline-offset-4 transition-colors whitespace-nowrap"
                    >
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/terms-and-conditions"
                      className="text-white/95 hover:text-white text-sm font-medium hover:underline underline-offset-4 transition-colors whitespace-nowrap"
                    >
                      Terms &amp; Conditions
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Bottom Bar: Copyright + Legal Links */}
        <div className="pt-7 border-t border-white/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-left">
          <div className="text-xs sm:text-sm font-semibold text-white/90">
            &copy; 2026 IZAD SYSTEMS. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-white/90">
            <Link to="/privacy-policy" className="hover:text-white hover:underline underline-offset-4">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white hover:underline underline-offset-4">
              Terms &amp; Conditions
            </Link>
            <Link to="/contact" className="hover:text-white hover:underline underline-offset-4">
              Contact
            </Link>
          </div>
        </div>

        {/* Compact Disclaimer */}
        <p className="mt-5 text-[11px] sm:text-xs leading-relaxed text-white/70 text-left max-w-5xl">
          Results vary depending on your industry, local market, offer, and implementation. IZAD SYSTEMS provides fully managed Reputation Systems and Functional Websites tailored for local service businesses. Services, deliverables, pricing, and timelines are governed by separate written agreements prior to project start.
        </p>
      </div>
    </footer>
  );
}
