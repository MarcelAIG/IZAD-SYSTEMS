import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-brand-500 text-white relative z-10 pt-16 pb-14">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">

        {/* Top Row: Actual IZAD SYSTEMS Brand Logo */}
        <div className="mb-10">
          <Link to="/" className="inline-block">
            <img
              src="/logo-footer.png"
              alt="Izad Systems Logo"
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </Link>
        </div>

        {/* 5 Equal Link Columns (Preserves Footer Design with Dedicated Legal Section) */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 lg:gap-8 mb-16">
          {/* Column 1 - Services */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-[0.06em] text-xs mb-5 font-display">
              Services
            </h4>
            <ul className="space-y-3.5">
              <li>
                <Link to="/products/website" className="text-white/90 hover:text-white text-sm font-normal hover:underline underline-offset-4">
                  Functional Website
                </Link>
              </li>
              <li>
                <Link to="/products/reviews" className="text-white/90 hover:text-white text-sm font-normal hover:underline underline-offset-4">
                  Reputation System
                </Link>
              </li>
              <li>
                <Link to="/products/ai-voice" className="text-white/90 hover:text-white text-sm font-normal hover:underline underline-offset-4">
                  AI Voice Agent
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2 - Company */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-[0.06em] text-xs mb-5 font-display">
              Company
            </h4>
            <ul className="space-y-3.5">
              <li>
                <Link to="/about" className="text-white/90 hover:text-white text-sm font-normal hover:underline underline-offset-4">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/work" className="text-white/90 hover:text-white text-sm font-normal hover:underline underline-offset-4">
                  Our Work
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-white/90 hover:text-white text-sm font-normal hover:underline underline-offset-4">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white/90 hover:text-white text-sm font-normal hover:underline underline-offset-4">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 - Get Started */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-[0.06em] text-xs mb-5 font-display">
              Get Started
            </h4>
            <ul className="space-y-3.5">
              <li>
                <a
                  href="https://cal.com/marcel-izadpanah-fa6ual/demo-call"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/90 hover:text-white text-sm font-normal hover:underline underline-offset-4"
                >
                  Book A Call
                </a>
              </li>
              <li>
                <Link to="/pricing" className="text-white/90 hover:text-white text-sm font-normal hover:underline underline-offset-4">
                  View Plans
                </Link>
              </li>
              <li>
                <Link to="/work" className="text-white/90 hover:text-white text-sm font-normal hover:underline underline-offset-4">
                  Client Showcases
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 - Direct Contact */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-[0.06em] text-xs mb-5 font-display">
              Contact
            </h4>
            <ul className="space-y-3.5">
              <li>
                <a href="tel:+33767478245" className="text-white/90 hover:text-white text-sm font-normal hover:underline underline-offset-4">
                  +33 7 67 47 82 45
                </a>
              </li>
              <li>
                <a href="mailto:izadsystems@gmail.com" className="text-white/90 hover:text-white text-sm font-normal hover:underline underline-offset-4 break-all">
                  izadsystems@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5 - Legal */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-[0.06em] text-xs mb-5 font-display">
              Legal
            </h4>
            <ul className="space-y-3.5">
              <li>
                <Link to="/privacy-policy" className="text-white/90 hover:text-white text-sm font-normal hover:underline underline-offset-4">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="text-white/90 hover:text-white text-sm font-normal hover:underline underline-offset-4">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Centered Legal Links Row */}
        <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 mb-5 text-sm font-bold text-white">
          <Link to="/privacy-policy" className="hover:underline underline-offset-4">Privacy Policy</Link>
          <Link to="/terms-and-conditions" className="hover:underline underline-offset-4">Terms &amp; Conditions</Link>
          <Link to="/contact" className="hover:underline underline-offset-4">Contact Us</Link>
        </div>

        {/* Centered Disclaimer & Copyright Block */}
        <p className="max-w-4xl mx-auto text-center text-xs sm:text-sm leading-relaxed text-white/90 font-normal">
          Results will vary depending on your industry, local market, offer, and implementation. IZAD SYSTEMS provides website design, AI voice agent setup, and 5-star reputation systems tailored for local service businesses. Any services, deliverables, pricing, and timelines are governed by separate written agreements prior to project start. All content, designs, and assets on this site are the property of IZAD SYSTEMS. Copyright &copy; 2026 IZAD SYSTEMS. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}
