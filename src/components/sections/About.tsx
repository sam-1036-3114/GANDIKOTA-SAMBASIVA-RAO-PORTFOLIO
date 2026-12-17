import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { EDITORIAL_EASE, SCROLL_SPRING } from '../../lib/motion';
import { Eyebrow } from '../ui/Eyebrow';
import { PortraitFrame } from '../ui/PortraitFrame';
import { HologramCard } from '../ui/HologramSurface';

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, SCROLL_SPRING);
  const portraitY = useTransform(smooth, [0, 1], [-18, 18]);

  const { eyebrow, headlineParts, bio, metadataStrip } = portfolioData.about;

  return (
    <section
      id="about"
      ref={sectionRef}
      data-theme="light"
      className="relative bg-gradient-to-b from-[#EDF2FA] via-[#E8EFFB] to-[#EDF2FA] bg-grid-light text-[#0F172A] py-24 sm:py-32 px-5 sm:px-8 border-t border-[#0F172A]/10 overflow-hidden"
    >
      {/* Subtle shaded iridescent ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full opacity-45"
        style={{
          background:
            'radial-gradient(circle, rgba(56,189,248,0.28) 0%, rgba(129,140,248,0.14) 48%, transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Left floating cutout portrait with holographic halo & elegant shadow */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: portraitY }}
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
          className="lg:col-span-5"
        >
          <HologramCard
            tone="light"
            className="rounded-3xl border border-[#2563EB]/20 bg-gradient-to-b from-[#DCEBFF] via-[#EEF5FF] to-[#E5EEFD] aspect-[4/5] max-w-md mx-auto pt-6 px-4 elegant-frame-shadow-light"
          >
            <div className="relative w-full h-full flex flex-col justify-between pb-4">
              <div className="flex items-center justify-between px-2">
                <span className="font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#475569]">
                  {portfolioData.identity.location}
                </span>
                <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#FF2E4C] to-[#2563EB]" />
              </div>

              <div className="flex-1 min-h-0 flex items-end justify-center pt-2">
                <PortraitFrame
                  src={portfolioData.identity.aboutPortraitUrl}
                  alt={`${portfolioData.identity.fullName} silhouette cutout`}
                  initials={portfolioData.identity.initials}
                  variant="about"
                  className="w-full h-full"
                />
              </div>

              {/* ALL-CAPS nameplate anchored at bottom of About portrait */}
              <div className="relative z-20 flex justify-center -mt-3 px-2">
                <div className="px-4 py-2 rounded-full bg-white/85 backdrop-blur-md border border-[#2563EB]/25 shadow-[0_12px_28px_-6px_rgba(37,99,235,0.28)] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF2E4C] shrink-0" />
                  <span className="font-mono-meta text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-shaded-light whitespace-nowrap">
                    {portfolioData.identity.fullName}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0" />
                </div>
              </div>
            </div>
          </HologramCard>
        </motion.div>

        {/* Right editorial hook, bio, and animated 4-column hairline metadata strip */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
          className="lg:col-span-7"
        >
          <Eyebrow text={eyebrow} tone="light" />

          <h2 className="mt-5 font-serif-display text-4xl sm:text-5xl md:text-[56px] leading-[1.04] tracking-tight text-[#0F172A]">
            {headlineParts.before}
            <span className="italic text-shaded-light">{headlineParts.accent}</span>
            {headlineParts.after}
          </h2>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease: EDITORIAL_EASE, delay: 0.1 }}
            className="mt-7 text-base sm:text-[17px] text-[#475569] leading-[1.7] max-w-2xl"
          >
            {bio}
          </motion.p>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 border-t border-b border-[#0F172A]/12">
            {metadataStrip.map((cell, index) => (
              <motion.div
                key={cell.label}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.55,
                  ease: EDITORIAL_EASE,
                  delay: 0.12 + index * 0.08,
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                className={`py-5 px-3 sm:px-4 transition-colors hover:bg-white/40 ${
                  index % 2 === 1 ? 'border-l border-[#0F172A]/12' : ''
                } ${index >= 2 ? 'border-t sm:border-t-0 sm:border-l border-[#0F172A]/12' : ''}`}
              >
                <div className="font-serif-display text-2xl sm:text-[28px] leading-none text-[#0F172A] tabular-nums">
                  {cell.value}
                </div>
                <div className="mt-2 font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#475569]">
                  {cell.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
