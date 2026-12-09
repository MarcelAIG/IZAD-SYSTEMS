import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';

const homeFaqs = [
  {
    question: 'How long does setup take?',
    answer:
      'Timeline depends on whether you start with the Reputation System, a website, or both, and how quickly we receive your business details. We confirm your exact launch timeline during your quick demo call.',
  },
  {
    question: 'Do I need to manage complicated software?',
    answer:
      'No. We build, connect, and configure everything around your business so you can stay focused on serving customers instead of learning new software.',
  },
  {
    question: 'Do I need both services?',
    answer:
      'No. Both systems work great together, but neither is required to buy the other.',
  },
  {
    question: 'Can I start with one service only?',
    answer:
      'Yes. You can start with just the Reputation System or just a Functional Website, and add the other later whenever you are ready.',
  },
  {
    question: 'Can I cancel?',
    answer:
      'We keep our terms straightforward with no hidden surprises. Exact subscription and cancellation terms are clearly shared in writing before you activate your plan.',
  },
];

export function HomeFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="pt-14 pb-8 sm:pt-16 sm:pb-10 relative z-10 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 font-display mb-3 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Quick answers to the most common questions before getting started.
          </p>
        </div>

        <div className="border-t border-slate-200">
          {homeFaqs.map((faq, i) => {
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
                      transition={{ duration: 0.22, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="pb-5 sm:pb-6 pr-8 text-slate-600 text-base sm:text-lg leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/pricing"
            className="text-sm font-bold text-brand-600 hover:text-slate-900 underline underline-offset-4 transition-colors"
          >
            View all pricing &amp; product FAQs →
          </Link>
        </div>
      </div>
    </section>
  );
}
