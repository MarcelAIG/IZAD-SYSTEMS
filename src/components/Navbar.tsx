import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const productItems = [
    { title: "Functional Website", href: "/products/website" },
    { title: "Reputation System", href: "/products/reviews" },
    { title: "AI Voice Agent", href: "/products/ai-voice" },
  ];

  const NavLink = ({ to, children }: { to: string, children: React.ReactNode }) => (
    <Link 
      to={to} 
      className={`text-base font-semibold tracking-wide underline-offset-[6px] decoration-2 hover:underline ${
        isActive(to) ? 'text-brand-600 underline' : 'text-slate-700 hover:text-slate-900'
      }`}
      onClick={() => {
        setIsOpen(false);
        setIsProductsOpen(false);
      }}
    >
      {children}
    </Link>
  );

  return (
    <>
      {/* Top Brand Announcement Banner — Acquisition.com Style */}
      <div className="w-full bg-brand-500 text-white relative z-50">
        <Link
          to="/products/reviews"
          onClick={() => setIsOpen(false)}
          className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-center gap-2.5 text-center group"
        >
          <span className="bg-white text-brand-600 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full shrink-0">
            5★ REVIEWS
          </span>
          <span className="text-xs sm:text-sm font-medium leading-snug">
            <strong className="font-bold">Reputation System:</strong>{' '}
            <span className="group-hover:underline underline-offset-4">
              Get more 5&#8209;star Google reviews automatically
            </span>
          </span>
          <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1" />
        </Link>
      </div>

      {/* Main Sticky Navbar */}
      <nav className="sticky top-0 w-full z-50 bg-white/95 backdrop-blur-2xl border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-18 md:h-22">
            
            {/* Left side: Logo and Links */}
            <div className="flex items-center gap-10 lg:gap-14">
              <Link to="/" onClick={() => setIsOpen(false)} className="flex items-center shrink-0">
                <img src="/logo-visible.png" alt="Izad Systems Logo" className="h-9 md:h-11 w-auto object-contain" />
              </Link>
              
              <div className="hidden md:flex items-center space-x-8 lg:space-x-10">
                <div className="relative group py-2">
                  <button className={`flex items-center gap-1 text-base font-semibold tracking-wide cursor-pointer focus:outline-none ${
                    location.pathname.startsWith('/products') ? 'text-brand-600' : 'text-slate-700 group-hover:text-slate-900'
                  }`}>
                    <span className={`underline-offset-[6px] decoration-2 group-hover:underline ${
                      location.pathname.startsWith('/products') ? 'underline' : ''
                    }`}>Products</span>
                    <ChevronDown className="w-4 h-4 transition-transform duration-150 group-hover:rotate-180" />
                  </button>
                  
                  <div className="absolute top-full left-0 pt-3 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity duration-150">
                    <div className="bg-white rounded-2xl shadow-[0_18px_45px_-10px_rgba(15,23,42,0.18)] p-4 w-[280px] border border-slate-200/80">
                      <div className="flex flex-col space-y-1">
                        {productItems.map((item, idx) => (
                          <Link
                            key={idx}
                            to={item.href}
                            className="px-4 py-2.5 rounded-xl text-slate-700 hover:text-slate-950 font-medium text-[15px] hover:underline underline-offset-4 decoration-[1.5px] hover:bg-slate-50"
                          >
                            {item.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <NavLink to="/pricing">Pricing</NavLink>
                <NavLink to="/work">Our Work</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/contact">Contact</NavLink>
              </div>
            </div>

            {/* Right side: CTA Button (Desktop) & Mobile Toggle */}
            <div className="flex items-center">
              <div className="hidden md:block">
                <a
                  href="https://cal.com/marcel-izadpanah-fa6ual/demo-call"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-brand-500 text-white border-2 border-brand-500 hover:bg-white hover:text-brand-600 hover:border-brand-500 px-7 py-2.5 rounded-full text-sm font-bold tracking-wide transition-colors duration-150 flex items-center"
                >
                  Book A Call
                </a>
              </div>
              
              <div className="md:hidden">
                <button 
                  onClick={() => {
                    setIsOpen(!isOpen);
                    if (isOpen) setIsProductsOpen(false);
                  }} 
                  className="text-slate-700 hover:text-slate-950 p-2 focus:outline-none"
                  aria-label="Toggle Menu"
                >
                  {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
                </button>
              </div>
            </div>
            
          </div>
        </div>

        {/* Mobile menu — Clean Design Matching Desktop Navbar */}
        {isOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 absolute top-full left-0 w-full shadow-xl h-[calc(100svh-4.5rem)] overflow-y-auto pb-24">
            <div className="px-6 pt-4 pb-8 flex flex-col">
              
              {/* Products Accordion matching desktop dropdown typography */}
              <div className="border-b border-slate-100 py-3">
                <button 
                  onClick={() => setIsProductsOpen(!isProductsOpen)}
                  className={`w-full flex items-center justify-between py-2 text-base font-semibold tracking-wide focus:outline-none ${
                    location.pathname.startsWith('/products') ? 'text-brand-600' : 'text-slate-800'
                  }`}
                >
                  <span className={`underline-offset-[6px] decoration-2 hover:underline ${
                    location.pathname.startsWith('/products') ? 'underline' : ''
                  }`}>Products</span>
                  <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform duration-150 ${isProductsOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isProductsOpen && (
                  <div className="mt-2 ml-1 pl-3 border-l-2 border-brand-500/30 flex flex-col space-y-1 pb-2">
                    {productItems.map((item, idx) => (
                      <Link
                        key={idx}
                        to={item.href}
                        onClick={() => { setIsOpen(false); setIsProductsOpen(false); }}
                        className={`py-2 px-2 rounded-lg text-[15px] font-medium hover:underline underline-offset-4 decoration-[1.5px] ${
                          isActive(item.href) ? 'text-brand-600 underline' : 'text-slate-600 hover:text-slate-950'
                        }`}
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                to="/pricing"
                onClick={() => setIsOpen(false)}
                className={`border-b border-slate-100 py-4 text-base font-semibold tracking-wide hover:underline underline-offset-[6px] decoration-2 ${
                  isActive('/pricing') ? 'text-brand-600 underline' : 'text-slate-800 hover:text-slate-950'
                }`}
              >
                Pricing
              </Link>
              <Link
                to="/work"
                onClick={() => setIsOpen(false)}
                className={`border-b border-slate-100 py-4 text-base font-semibold tracking-wide hover:underline underline-offset-[6px] decoration-2 ${
                  isActive('/work') ? 'text-brand-600 underline' : 'text-slate-800 hover:text-slate-950'
                }`}
              >
                Our Work
              </Link>
              <Link
                to="/about"
                onClick={() => setIsOpen(false)}
                className={`border-b border-slate-100 py-4 text-base font-semibold tracking-wide hover:underline underline-offset-[6px] decoration-2 ${
                  isActive('/about') ? 'text-brand-600 underline' : 'text-slate-800 hover:text-slate-950'
                }`}
              >
                About
              </Link>
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className={`border-b border-slate-100 py-4 text-base font-semibold tracking-wide hover:underline underline-offset-[6px] decoration-2 ${
                  isActive('/contact') ? 'text-brand-600 underline' : 'text-slate-800 hover:text-slate-950'
                }`}
              >
                Contact
              </Link>
              
              <div className="pt-8 flex justify-center">
                <a
                  href="https://cal.com/marcel-izadpanah-fa6ual/demo-call"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="w-full max-w-[300px] bg-brand-500 text-white border-2 border-brand-500 hover:bg-white hover:text-brand-600 hover:border-brand-500 px-8 py-3.5 rounded-full text-sm font-bold uppercase tracking-[0.06em] transition-colors duration-150 text-center"
                >
                  Book A Call
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
