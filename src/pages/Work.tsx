import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { CTA } from '../components/CTA';
import { PORTFOLIO_PROJECTS } from '../data/siteContent';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function Work() {
  useDocumentMeta(
    'Our Work | IZAD SYSTEMS',
    'Explore real Functional Websites built by IZAD SYSTEMS across local service industries, showcased across desktop and mobile.'
  );

  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIdx === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIdx(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIdx((prev) =>
          prev === null ? null : (prev + 1) % PORTFOLIO_PROJECTS.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + PORTFOLIO_PROJECTS.length) % PORTFOLIO_PROJECTS.length
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIdx]);

  const activeProject = selectedIdx !== null ? PORTFOLIO_PROJECTS[selectedIdx] : null;

  return (
    <div className="pt-8 md:pt-12 pb-12 min-h-screen flex flex-col bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-8 sm:mt-10 mb-12 sm:mb-14 relative z-10">
        <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-brand-600 mb-3">
          Client Portfolio
        </p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl sm:text-6xl font-extrabold tracking-tight text-slate-900 font-display mb-4 leading-tight"
        >
          Our{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-brand-600">
            Work
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed"
        >
          Real websites built to help local businesses make a strong first impression and turn visitors into paying customers.
        </motion.p>
      </div>

      {/* Uniform 3x3 Desktop / 2-Col Tablet / 1-Col Mobile Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-14 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {PORTFOLIO_PROJECTS.map((project, index) => (
            <motion.button
              key={project.title}
              type="button"
              onClick={() => setSelectedIdx(index)}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
              aria-label={`View ${project.title} up close`}
              className="group h-full flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_8px_28px_rgba(15,23,42,0.06)] hover:shadow-[0_14px_38px_rgba(15,23,42,0.12)] border border-slate-200/90 hover:border-brand-500/50 transition-all duration-300 cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-brand-500"
            >
              <div className="relative aspect-[16/10] w-full bg-white flex items-end justify-center overflow-hidden p-2 pb-0">
                <img
                  src={project.image}
                  alt={project.alt}
                  className="w-full h-full object-contain object-bottom block transition-transform duration-300 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900/80 text-white text-[11px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <ZoomIn className="w-3.5 h-3.5" />
                  Zoom
                </span>
              </div>

              <div className="mt-auto w-full px-5 py-4 border-t border-slate-100 bg-white flex flex-col gap-0.5">
                <h2 className="font-bold text-slate-900 text-base leading-snug truncate">
                  {project.title}
                </h2>
                <p className="text-xs font-medium text-slate-500 truncate">
                  {project.category}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Click-to-Zoom Lightbox Modal Portaled to document.body (Never Clipped by Sticky Navbar) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeProject && selectedIdx !== null && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelectedIdx(null)}
                role="dialog"
                aria-modal="true"
                aria-label={activeProject.title}
                className="fixed inset-0 z-[9999] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 md:p-8"
              >
                <motion.div
                  initial={{ scale: 0.94, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.94, opacity: 0 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-5xl max-h-[90vh] flex flex-col bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200"
                >
                  {/* Top Bar */}
                  <div className="px-5 sm:px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-4 bg-white shrink-0">
                    <div className="min-w-0 text-left">
                      <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display truncate">
                        {activeProject.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-slate-500 truncate">
                        {activeProject.category}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedIdx(
                            (selectedIdx - 1 + PORTFOLIO_PROJECTS.length) %
                              PORTFOLIO_PROJECTS.length
                          )
                        }
                        aria-label="Previous project"
                        className="w-9 h-9 rounded-full border border-slate-200 bg-white hover:border-brand-500 hover:text-brand-600 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedIdx((selectedIdx + 1) % PORTFOLIO_PROJECTS.length)
                        }
                        aria-label="Next project"
                        className="w-9 h-9 rounded-full border border-slate-200 bg-white hover:border-brand-500 hover:text-brand-600 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedIdx(null)}
                        aria-label="Close preview"
                        className="w-9 h-9 rounded-full bg-slate-900 hover:bg-brand-500 text-white flex items-center justify-center transition-colors cursor-pointer ml-1"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Large Clear Preview Image */}
                  <div className="bg-white p-3 sm:p-5 flex-1 min-h-0 flex items-center justify-center overflow-hidden">
                    <img
                      src={activeProject.image}
                      alt={activeProject.alt}
                      className="w-full h-full max-h-[74vh] object-contain block rounded-xl"
                    />
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}

      <CTA />
    </div>
  );
}
