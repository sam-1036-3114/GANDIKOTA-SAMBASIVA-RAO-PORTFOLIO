import { ArrowRight, Sparkles, Play } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { EDITORIAL_EASE } from '../../lib/motion';
import { Eyebrow } from '../ui/Eyebrow';
import { PortraitFrame } from '../ui/PortraitFrame';
import { SignatureSVG } from '../motion/SignatureSVG';
import { MockupRenderer } from '../mockups/MockupRenderer';

interface HeroProps {
  onOpenHologram: () => void;
  onStartHologramTour: () => void;
}

export function Hero({ onOpenHologram, onStartHologramTour }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const filmFrames = [...portfolioData.projects, ...portfolioData.projects];

  return (
    <section
      id="top"
      data-theme="dark"
      className="relative min-h-[100svh] w-full bg-[#07060A] text-[#F4F7FC] flex flex-col justify-end overflow-hidden pt-20 pb-8 sm:pb-12"
    >
      {/* Hollywood 35mm Cinema Filmrange Background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex flex-col justify-center gap-6 opacity-[0.42] pointer-events-none select-none"
      >
        {/* Top 35mm Perforated Filmstrip */}
        <div className="border-y border-[#FF2E4C]/25 bg-[#0D080C]/85 py-2">
          <div className="h-2.5 w-full film-sprocket-rail mb-2 opacity-80" />
          <div className="flex gap-4 w-max animate-marquee-left px-4">
            {filmFrames.map((project, idx) => (
              <div
                key={`reel-a-${project.id}-${idx}`}
                className="relative w-[290px] sm:w-[340px] h-[186px] shrink-0 rounded-md overflow-hidden border border-[#FF2E4C]/35 bg-[#09070B]"
              >
                <div className="absolute top-1.5 left-2.5 right-2.5 z-20 flex items-center justify-between font-mono-meta text-[9px] uppercase tracking-[0.16em] text-[#FF2E4C]">
                  <span>35MM · {String((idx % 5) + 1).padStart(2, '0')}A</span>
                  <span className="text-[#F0E4C8]/75">24FPS</span>
                </div>
                <div className="w-full h-full pt-5 opacity-75 saturate-125">
                  <MockupRenderer mockupKey={project.mockupKey} compact />
                </div>
                <div className="absolute inset-0 bg-gradient-to-tr from-[#FF2E4C]/18 via-transparent to-[#38BDF8]/12 pointer-events-none" />
              </div>
            ))}
          </div>
          <div className="h-2.5 w-full film-sprocket-rail mt-2 opacity-80" />
        </div>

        {/* Bottom 35mm Perforated Filmstrip */}
        <div className="border-y border-white/15 bg-[#0A080D]/80 py-2">
          <div className="h-2.5 w-full film-sprocket-rail mb-2 opacity-60" />
          <div className="flex gap-4 w-max animate-marquee-right px-4">
            {[...filmFrames].reverse().map((project, idx) => (
              <div
                key={`reel-b-${project.id}-${idx}`}
                className="relative w-[290px] sm:w-[340px] h-[186px] shrink-0 rounded-md overflow-hidden border border-white/15 bg-[#09070B]"
              >
                <div className="absolute top-1.5 left-2.5 right-2.5 z-20 flex items-center justify-between font-mono-meta text-[9px] uppercase tracking-[0.16em] text-[#94A3B8]">
                  <span>ANAMORPHIC · {project.index}B</span>
                  <span className="text-[#FF2E4C]">2.39:1</span>
                </div>
                <div className="w-full h-full pt-5 opacity-70">
                  <MockupRenderer mockupKey={project.mockupKey} compact />
                </div>
                <div className="absolute inset-0 bg-gradient-to-bl from-[#FF2E4C]/14 via-transparent to-[#38BDF8]/10 pointer-events-none" />
              </div>
            ))}
          </div>
          <div className="h-2.5 w-full film-sprocket-rail mt-2 opacity-60" />
        </div>
      </div>

      {/* Crimson Rage Spotlight & Anamorphic Lens Flare Vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(255,46,76,0.28) 0%, rgba(185,28,28,0.18) 24%, rgba(56,189,248,0.11) 42%, rgba(7,6,10,0.88) 70%, rgba(7,6,10,0.98) 92%)',
        }}
      />
      {/* Horizontal Anamorphic Cinema Flare Streak */}
      <div
        aria-hidden="true"
        className="absolute top-[42%] inset-x-0 h-[2px] pointer-events-none opacity-65"
        style={{
          background:
            'linear-gradient(90deg, transparent 5%, rgba(255,46,76,0.65) 35%, rgba(255,228,230,0.85) 50%, rgba(56,189,248,0.65) 65%, transparent 95%)',
          boxShadow: '0 0 28px 2px rgba(255, 46, 76, 0.45)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 holo-scanlines opacity-20 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-56 pointer-events-none bg-gradient-to-t from-[#07060A] via-[#07060A]/88 to-transparent"
      />

      {/* Cinema Gate Metadata Strip */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 flex-1 flex flex-col justify-between">
        <div className="flex items-center justify-between pt-2 font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#94A3B8]">
          <span className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FF2E4C]" />
            <span>DIRECTOR&apos;S REEL · 35MM</span>
          </span>
          <span className="hidden sm:inline text-[#F0E4C8]/75">
            2.39:1 ANAMORPHIC · 24 FPS
          </span>
        </div>

        {/* Centered silhouette portrait cutout with walk-in hologram projection */}
        <div className="flex-1 flex flex-col items-center justify-center py-2">
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, x: -32, scale: 0.94, y: 12 }
            }
            animate={{ opacity: 1, x: 0, scale: 1, y: 0 }}
            transition={{ duration: 1.05, ease: EDITORIAL_EASE }}
            className="relative w-[265px] sm:w-[325px] md:w-[375px] aspect-[3/4]"
          >
            {/* Volumetric hologram beam behind Hero cutout */}
            <div
              aria-hidden="true"
              className="absolute inset-x-4 bottom-3 top-6 holo-projection-cone opacity-45 pointer-events-none"
            />

            <div className={prefersReducedMotion ? 'w-full h-full' : 'w-full h-full animate-holo-stride'}>
              <PortraitFrame
                src={portfolioData.identity.heroPortraitUrl}
                alt={`${portfolioData.identity.fullName} silhouette portrait`}
                initials={portfolioData.identity.initials}
                variant="hero"
                className="w-full h-full"
              />
            </div>

            {/* Eye-catching ALL-CAPS nameplate anchored at bottom of Hero portrait */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: EDITORIAL_EASE, delay: 0.35 }}
              className="absolute -bottom-3 inset-x-0 z-30 flex justify-center px-2"
            >
              <div className="px-4 sm:px-5 py-2 rounded-full bg-[#0A070D]/90 backdrop-blur-xl border border-[#FF2E4C]/55 shadow-[0_12px_32px_rgba(0,0,0,0.85),0_0_24px_-4px_rgba(255,46,76,0.55)] flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF2E4C] shrink-0" />
                <span className="font-mono-meta text-[10px] sm:text-xs font-medium uppercase tracking-[0.22em] text-rage-dark whitespace-nowrap">
                  {portfolioData.identity.fullName}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] shrink-0" />
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom editorial headline + dual cinema CTAs + signature */}
        <div className="relative z-20 flex flex-col md:flex-row md:items-end justify-between gap-8 pt-7">
          <motion.div
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
            style={{ originX: 0 }}
            className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-[#FF2E4C]/75 via-[#38BDF8]/45 to-transparent"
          />

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EDITORIAL_EASE, delay: 0.14 }}
            className="max-w-4xl"
          >
            <Eyebrow text={portfolioData.identity.displayHeadline} tone="dark" accent="rage" />
            <h1 className="mt-3.5 font-serif-display uppercase text-4xl sm:text-6xl lg:text-[72px] leading-[0.98] tracking-[0.03em] text-[#F4F7FC]">
              {portfolioData.identity.heroNameParts.lead}{' '}
              <span className="italic text-rage-dark">
                {portfolioData.identity.heroNameParts.accent}
              </span>
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <motion.a
                href="#work"
                data-cursor="Explore"
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                className="group inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#FF2E4C] via-[#E11D48] to-[#B91C1C] text-[#F4F7FC] font-mono-meta text-xs uppercase tracking-[0.14em] font-medium shadow-[0_12px_30px_-6px_rgba(255,46,76,0.6)] hover:shadow-[0_16px_36px_-4px_rgba(255,46,76,0.75)] transition-shadow"
              >
                <span>Explore Work</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.6}
                />
              </motion.a>

              <motion.button
                type="button"
                onClick={onOpenHologram}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-[#38BDF8]/50 bg-[#38BDF8]/12 text-[#F4F7FC] font-mono-meta text-xs uppercase tracking-[0.14em] hover:border-[#38BDF8] hover:bg-[#38BDF8]/20 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" strokeWidth={1.8} />
                <span>Ask My Hologram</span>
              </motion.button>

              <motion.button
                type="button"
                onClick={onStartHologramTour}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 bg-white/[0.04] text-[#F4F7FC] font-mono-meta text-xs uppercase tracking-[0.14em] hover:border-[#FF2E4C] transition-colors"
              >
                <Play className="w-3.5 h-3.5 text-[#FF2E4C]" strokeWidth={1.8} />
                <span>Hologram Tour</span>
              </motion.button>

              <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]">
                {portfolioData.identity.location}
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, ease: EDITORIAL_EASE, delay: 0.25 }}
            className="flex items-end justify-between md:justify-end gap-4 text-[#F4F7FC]/90"
          >
            <SignatureSVG trigger="mount" className="w-36 sm:w-44 h-12" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
