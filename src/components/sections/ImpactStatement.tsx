import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { portfolioData, type MetricItem } from '../../data/portfolio';
import { EDITORIAL_EASE, SCROLL_SPRING } from '../../lib/motion';
import { Eyebrow } from '../ui/Eyebrow';
import { HologramCard } from '../ui/HologramSurface';

function CountUpMetric({
  metric,
  active,
  index,
}: {
  metric: MetricItem;
  active: boolean;
  index: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(`0${metric.suffix}`);

  useEffect(() => {
    if (prefersReducedMotion || !active) return;

    let rafId = 0;
    const duration = 950;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const current = metric.numericValue * eased;
      const formatted =
        metric.decimals > 0
          ? current.toFixed(metric.decimals)
          : Math.round(current).toString();
      setDisplay(`${formatted}${metric.suffix}`);
      if (elapsed < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setDisplay(metric.value);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [active, metric, prefersReducedMotion]);

  const renderedValue = prefersReducedMotion ? metric.value : display;

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: EDITORIAL_EASE, delay: index * 0.1 }}
      className="py-5 sm:py-6 border-t border-white/15 group"
    >
      <div className="font-serif-display text-4xl sm:text-5xl text-shaded-dark tabular-nums leading-none transition-transform duration-300 group-hover:translate-x-1">
        {renderedValue}
      </div>
      <p className="mt-2 font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]">
        {metric.caption}
      </p>
    </motion.div>
  );
}

export function ImpactStatement() {
  const sectionRef = useRef<HTMLElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const metricsInView = useInView(metricsRef, { once: true, amount: 0.35 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, SCROLL_SPRING);
  const cardY = useTransform(smooth, [0.1, 0.5], [140, 0]);
  const cardScale = useTransform(smooth, [0.15, 0.55], [0.92, 1]);
  const panelRadius = useTransform(smooth, [0.12, 0.5], [40, 24]);

  const { eyebrow, headlineParts, supportingCopy, metrics } = portfolioData.impact;

  return (
    <section
      id="impact"
      ref={sectionRef}
      data-theme="dark"
      className="relative min-h-[165vh] bg-gradient-to-b from-[#07060A] via-[#130812] to-[#070A12] text-[#F4F7FC]"
    >
      <div className="sticky top-0 min-h-screen flex items-center py-20 px-5 sm:px-8">
        <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Center-left glowing holographic shaded statement card */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { y: cardY, scale: cardScale, borderRadius: panelRadius }
            }
            className="lg:col-span-7"
          >
            <HologramCard
              tone="dark"
              className="rounded-3xl border border-[#FF2E4C]/35 bg-gradient-to-br from-[#230B16] via-[#11152C] to-[#080B14] p-8 sm:p-12 md:p-14 elegant-frame-shadow-dark"
            >
              <div
                aria-hidden="true"
                className="absolute -top-24 -right-24 w-80 h-80 rounded-full pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,46,76,0.34) 0%, rgba(56,189,248,0.18) 45%, transparent 72%)',
                }}
              />

              <Eyebrow text={eyebrow} tone="dark" />
              <h2 className="mt-6 font-serif-display text-4xl sm:text-5xl md:text-6xl leading-[1.03] tracking-tight text-[#F4F7FC]">
                {headlineParts.before}
                <span className="italic text-rage-dark">{headlineParts.accent}</span>
                {headlineParts.after}
              </h2>
              <p className="mt-6 max-w-xl text-base sm:text-lg text-[#F0E4C8]/90 leading-relaxed">
                {supportingCopy}
              </p>
            </HologramCard>
          </motion.div>

          {/* Right flanking verifiable metrics */}
          <div ref={metricsRef} className="lg:col-span-5 flex flex-col justify-center">
            {metrics.map((metric, idx) => (
              <CountUpMetric
                key={metric.caption}
                metric={metric}
                active={metricsInView}
                index={idx}
              />
            ))}
            <div className="border-t border-white/15" />
          </div>
        </div>
      </div>
    </section>
  );
}
