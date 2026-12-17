import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { portfolioData, type WorkProject } from '../../data/portfolio';
import { EDITORIAL_EASE } from '../../lib/motion';
import { Eyebrow } from '../ui/Eyebrow';
import { MockupRenderer } from '../mockups/MockupRenderer';

interface SelectedWorkProps {
  onSelectProject: (project: WorkProject) => void;
}

export function SelectedWork({ onSelectProject }: SelectedWorkProps) {
  const prefersReducedMotion = useReducedMotion();
  const projects = portfolioData.projects;
  const [activeIndex, setActiveIndex] = useState(1);
  const dragStartX = useRef<number | null>(null);
  const dragDelta = useRef<number>(0);

  const goTo = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(projects.length - 1, next));
      setActiveIndex(clamped);
    },
    [projects.length],
  );

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, input, a')) return;
    dragStartX.current = e.clientX;
    dragDelta.current = 0;
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    dragDelta.current = e.clientX - dragStartX.current;
  };

  const handlePointerUp = () => {
    if (dragStartX.current === null) return;
    if (dragDelta.current > 56) {
      goTo(activeIndex - 1);
    } else if (dragDelta.current < -56) {
      goTo(activeIndex + 1);
    }
    dragStartX.current = null;
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(activeIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(activeIndex + 1);
    }
  };

  const activeProject = projects[activeIndex];

  return (
    <section
      id="work"
      data-theme="dark"
      className="relative bg-gradient-to-b from-[#070A12] via-[#0B1224] to-[#070A12] text-[#F4F7FC] py-24 sm:py-32 px-5 sm:px-8 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 w-[620px] h-[340px] rounded-full opacity-35"
        style={{
          background:
            'radial-gradient(ellipse, rgba(56,189,248,0.22) 0%, rgba(129,140,248,0.14) 45%, transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-white/12"
        >
          <div>
            <Eyebrow text="SELECTED WORK" tone="dark" />
            <h2 className="mt-4 font-serif-display text-4xl sm:text-5xl md:text-6xl leading-[1.03] tracking-tight">
              Crafted across <span className="italic text-shaded-dark">domains</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono-meta text-xs uppercase tracking-[0.16em] text-[#94A3B8] mr-2 tabular-nums">
              {activeProject.index} / 0{projects.length}
            </span>
            <motion.button
              type="button"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.07 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
              onClick={() => goTo(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous project"
              className="p-2.5 rounded-full border border-white/15 text-[#F4F7FC] hover:border-[#38BDF8] disabled:opacity-30 disabled:pointer-events-none transition-colors"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            </motion.button>
            <motion.button
              type="button"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.07 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
              onClick={() => goTo(activeIndex + 1)}
              disabled={activeIndex === projects.length - 1}
              aria-label="Next project"
              className="p-2.5 rounded-full border border-white/15 text-[#F4F7FC] hover:border-[#38BDF8] disabled:opacity-30 disabled:pointer-events-none transition-colors"
            >
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </motion.button>
          </div>
        </motion.div>

        {/* 3D Perspective Coverflow Stage */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
          role="region"
          aria-label="Selected work coverflow carousel"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative mt-12 h-[370px] sm:h-[420px] flex items-center justify-center focus:outline-none select-none cursor-grab active:cursor-grabbing"
          style={{ perspective: '1400px' }}
        >
          {projects.map((project, idx) => {
            const offset = idx - activeIndex;
            const absOffset = Math.abs(offset);
            const isActive = offset === 0;
            const translateX = offset * 240;
            const translateZ = -absOffset * 135;
            const rotateY = Math.max(-28, Math.min(28, offset * -18));
            const scale = isActive ? 1 : Math.max(0.76, 1 - absOffset * 0.11);
            const opacity = absOffset > 2 ? 0 : isActive ? 1 : Math.max(0.35, 0.78 - absOffset * 0.22);

            return (
              <div
                key={project.id}
                data-cursor={isActive ? 'View' : 'Explore'}
                onClick={() => {
                  if (Math.abs(dragDelta.current) > 10) return;
                  if (isActive) {
                    onSelectProject(project);
                  } else {
                    goTo(idx);
                  }
                }}
                style={{
                  transform: `translate3d(${translateX}px, 0px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex: projects.length - absOffset,
                  transition:
                    'transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease',
                  pointerEvents: absOffset > 2 ? 'none' : 'auto',
                }}
                className="absolute w-[290px] sm:w-[360px] md:w-[400px] cursor-pointer"
              >
                <div
                  className={`relative overflow-hidden rounded-2xl p-2 bg-gradient-to-br from-[#122044] via-[#0B1328] to-[#070A12] border transition-colors ${
                    isActive
                      ? 'border-[#38BDF8]/70 elegant-frame-shadow-dark'
                      : 'border-white/12'
                  }`}
                >
                  {isActive && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-1/2 holo-sheen-layer opacity-40"
                    />
                  )}
                  <div className="relative z-10 h-[235px] sm:h-[260px] rounded-xl overflow-hidden">
                    <MockupRenderer mockupKey={project.mockupKey} compact={!isActive} />
                  </div>
                </div>

                {/* Vertical mirror reflection */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block h-16 mt-2 rounded-2xl overflow-hidden opacity-35 coverflow-reflection"
                >
                  <div className="h-[235px] sm:h-[260px] rounded-xl overflow-hidden p-2 bg-[#0B1328] border border-white/10">
                    <MockupRenderer mockupKey={project.mockupKey} compact />
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Champagne editorial bottom caption dock */}
        <div className="mt-8 pt-6 border-t border-white/12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              className="flex items-start sm:items-center gap-5"
            >
              <span className="font-serif-display text-5xl sm:text-6xl leading-none text-rage-dark tabular-nums">
                {activeProject.index}
              </span>
              <div>
                <div className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[#94A3B8]">
                  {activeProject.edition} · {activeProject.year}
                </div>
                <h3 className="mt-1 font-serif-display text-2xl sm:text-3xl text-[#F0E4C8]">
                  {activeProject.title}
                </h3>
                <p className="mt-1 text-sm text-[#94A3B8] max-w-xl">
                  {activeProject.summary}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          <motion.button
            type="button"
            whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            onClick={() => onSelectProject(activeProject)}
            data-cursor="View"
            className="self-start md:self-center shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#FF2E4C]/45 bg-[#FF2E4C]/12 text-[#F0E4C8] font-mono-meta text-xs uppercase tracking-[0.14em] hover:border-[#FF2E4C] hover:bg-[#FF2E4C]/22 transition-colors"
          >
            <span>Inspect Project</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
