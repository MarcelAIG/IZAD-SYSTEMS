import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus } from 'lucide-react';
import { SITE_FAQS, type FAQItem } from '../data/siteContent';

interface FAQSectionProps {
  filter?: 'all' | 'reputation' | 'website';
  title?: string;
  subtitle?: string;
}

export function FAQSection({
  filter = 'all',
  title = 'Frequently Asked Questions',
  subtitle = 'Clear answers about our Reputation System, Functional Website, and pricing.',
}: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeTab, setActiveTab] = useState<'reputation' | 'website'>(
    filter === 'website' ? 'website' : 'reputation'
  );

  const selectedCategory = filter === 'all' ? activeTab : filter;
  const items: FAQItem[] = SITE_FAQS.filter(
    (item) => item.category === selectedCategory || item.category === 'general'
  );

  return (
    <section className="pt-14 pb-8 sm:pt-18 sm:pb-10 relative z-10 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 font-display mb-3 tracking-tight">
            {title}
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-slate-600 mx-auto md:whitespace-nowrap">{subtitle}</p>

          {filter === 'all' && (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              {[
                { key: 'reputation' as const, label: 'Reputation System' },
                { key: 'website' as const, label: 'Functional Website' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.key);
                    setOpenIndex(0);
                  }}
                  className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer border ${
                    activeTab === tab.key
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-brand-500 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-slate-200">
          {items.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={faq.question} className="border-b border-slate-200">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full py-5 sm:py-6 flex items-center justify-between text-left focus:outline-none group cursor-pointer"
                >
                  <span className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-brand-600 transition-colors pr-4">
                    {faq.question}
                  </span>
                  <div
                    className={`shrink-0 ml-4 transition-transform duration-300 ${
                      isOpen
                        ? 'rotate-45 text-brand-500'
                        : 'text-slate-400 group-hover:text-slate-900'
                    }`}
                  >
                    <Plus className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={1.75} />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="pb-5 sm:pb-6 pr-8 sm:pr-12 text-slate-600 text-base sm:text-lg leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
