import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { SCROLL_SPRING } from '../../lib/motion';
import { Eyebrow } from '../ui/Eyebrow';
import { HologramCard } from '../ui/HologramSurface';

export function PortalBridge() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, SCROLL_SPRING);
  const clipPath = useTransform(
    smooth,
    [0.15, 0.58],
    [
      'inset(28% 34% 10% 34% round 999px 999px 20px 20px)',
      'inset(0% 0% 0% 0% round 0px 0px 0px 0px)',
    ],
  );
  const cardOpacity = useTransform(smooth, [0.35, 0.62], [0.45, 1]);
  const cardY = useTransform(smooth, [0.32, 0.65], [24, 0]);

  return (
    <section
      id="portal"
      ref={sectionRef}
      data-theme="dark"
      className="relative min-h-[155vh] bg-[#EDF2FA] text-[#F4F7FC]"
    >
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Expanding dark holographic portal */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  clipPath,
                }
          }
          className="absolute inset-0 bg-gradient-to-b from-[#070A12] via-[#0B132B] to-[#070A12] bg-grid-dark flex items-center justify-center px-5 sm:px-8"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(56,189,248,0.22) 0%, rgba(129,140,248,0.14) 32%, transparent 64%)',
            }}
          />

          <motion.div
            style={prefersReducedMotion ? undefined : { opacity: cardOpacity, y: cardY }}
            className="relative z-10 w-full max-w-2xl"
          >
            <HologramCard
              tone="dark"
              className="rounded-2xl border border-[#38BDF8]/30 bg-gradient-to-br from-[#0F1B3D]/95 via-[#0B1328]/95 to-[#070A12]/95 p-6 sm:p-10 elegant-frame-shadow-dark"
            >
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#38BDF8]/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#818CF8]/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#34D399]/80" />
                </div>
                <span className="font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#94A3B8]">
                  archive://selected-work
                </span>
              </div>

              <div className="py-10 sm:py-12 text-center">
                <Eyebrow text={portfolioData.portal.eyebrow} tone="dark" />
                <h2 className="mt-4 font-serif-display text-4xl sm:text-6xl leading-[1.02] text-[#F4F7FC]">
                  Things I&apos;ve <span className="italic text-shaded-dark">built.</span>
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#94A3B8] max-w-md mx-auto">
                  {portfolioData.portal.sublabel}
                </p>
                <motion.a
                  href="#work"
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  className="mt-7 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/10 font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#F0E4C8] hover:border-[#38BDF8] transition-colors"
                >
                  <span>Enter Archive</span>
                  <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.5} />
                </motion.a>
              </div>
            </HologramCard>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
