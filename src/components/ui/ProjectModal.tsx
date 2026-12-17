import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import type { WorkProject } from '../../data/portfolio';
import { EDITORIAL_EASE } from '../../lib/motion';
import { MockupRenderer } from '../mockups/MockupRenderer';

interface ProjectModalProps {
  project: WorkProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const actionHref = project?.repoUrl ?? project?.fallbackUrl ?? '#';
  const actionLabel = project?.repoUrl ? 'View Repository' : 'View GitHub Profile';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.24 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-[#0A0D12]/80 backdrop-blur-md"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0E1525] border border-white/15 text-[#F3F4F6] p-6 sm:p-8 md:p-10"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
              <div>
                <span className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[#9BBDFD]">
                  {project.edition} · {project.year}
                </span>
                <h3
                  id="case-study-modal-title"
                  className="mt-2 font-serif-display text-3xl sm:text-4xl md:text-5xl leading-[1.05] text-[#F3F4F6]"
                >
                  {project.title}
                </h3>
                <p className="mt-2 font-serif-display italic text-lg sm:text-xl text-[#6C9EFF]">
                  {project.italicTagline}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study details"
                className="p-2 rounded-full border border-white/15 text-[#94A3B8] hover:text-[#F3F4F6] hover:border-white/35 transition-colors"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
              <div className="lg:col-span-6 space-y-5">
                <div>
                  <h4 className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[#94A3B8]">
                    What Was Built
                  </h4>
                  <p className="mt-2 text-sm sm:text-[15px] text-[#F3F4F6]/90 leading-relaxed">
                    {project.whatIBuilt}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[#94A3B8]">
                    Key Execution Notes
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#94A3B8] leading-relaxed"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#6C9EFF] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full border border-white/15 text-[11px] font-mono-meta tracking-[0.08em] text-[#E8DFC8]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-2">
                  <a
                    href={actionHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#6C9EFF] text-[#0A0D12] font-mono-meta text-xs uppercase tracking-[0.14em] font-medium hover:bg-[#9BBDFD] transition-colors"
                  >
                    {actionLabel}
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 h-[290px] sm:h-[320px]">
                <MockupRenderer mockupKey={project.mockupKey} />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
