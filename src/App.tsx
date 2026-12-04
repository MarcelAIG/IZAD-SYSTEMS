import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { WebsiteProductPage } from './pages/WebsiteProduct';
import { AIVoiceProductPage } from './pages/AIVoiceProduct';
import { ReviewsProductPage } from './pages/ReviewsProduct';
import { AboutPage } from './pages/About';
import { PricingPage } from './pages/Pricing';
import { ContactPage } from './pages/Contact';
import { Work } from './pages/Work';
import { PrivacyPage } from './pages/Privacy';
import { TermsPage } from './pages/Terms';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash.replace('#', ''));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-brand-500/20 selection:text-brand-900 flex flex-col relative overflow-x-clip">
      <ScrollToTop />

      <Navbar />
      
      <main className="relative z-10 flex-grow bg-white">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products/website" element={<WebsiteProductPage />} />
          <Route path="/products/ai-voice" element={<AIVoiceProductPage />} />
          <Route path="/products/reviews" element={<ReviewsProductPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/work" element={<Work />} />
          <Route path="/privacy-policy" element={<PrivacyPage />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />
          <Route path="/terms" element={<Navigate to="/terms-and-conditions" replace />} />
        </Routes>
      </main>

      <div className="relative z-20 mt-auto">
        <Footer />
      </div>
    </div>
  );
}
