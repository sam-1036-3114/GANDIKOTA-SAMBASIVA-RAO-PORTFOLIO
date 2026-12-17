import { useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { EDITORIAL_EASE, SPRING_PRESET } from '../../lib/motion';
import { Eyebrow } from '../ui/Eyebrow';
import { HologramCard } from '../ui/HologramSurface';

const DIAL_RADIUS = 200;
const DIAL_CENTER = 260;
const NODE_ANGLES = [-130, -65, 0, 65, 130];
const ARC_SPAN_DEG = 260;
const CIRCUMFERENCE = 2 * Math.PI * DIAL_RADIUS;
const TRACK_LENGTH = (ARC_SPAN_DEG / 360) * CIRCUMFERENCE;

function polarToCartesian(angleFromTopDeg: number, radius: number) {
  const rad = ((angleFromTopDeg - 90) * Math.PI) / 180;
  return {
    x: DIAL_CENTER + radius * Math.cos(rad),
    y: DIAL_CENTER + radius * Math.sin(rad),
  };
}

export function JourneyDial() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(3);
  const nodes = portfolioData.journey.nodes;
  const activeNode = nodes[activeIndex];

  const activeFraction = activeIndex / (nodes.length - 1);
  const activeArcLength = Math.max(8, activeFraction * TRACK_LENGTH);
  const activeAngle = NODE_ANGLES[activeIndex];
  const markerPos = polarToCartesian(activeAngle, DIAL_RADIUS);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + nodes.length) % nodes.length);
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % nodes.length);
    }
  };

  const { eyebrow, headlineParts } = portfolioData.journey;

  return (
    <section
      id="journey"
      data-theme="light"
      className="relative bg-gradient-to-b from-[#EDF2FA] via-[#E5EEFD] to-[#EDF2FA] bg-grid-light text-[#0F172A] py-24 sm:py-32 px-5 sm:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-[#0F172A]/12"
        >
          <div>
            <Eyebrow text={eyebrow} tone="light" />
            <h2 className="mt-4 font-serif-display text-4xl sm:text-5xl md:text-6xl leading-[1.03] tracking-tight">
              {headlineParts.before}
              <span className="italic text-shaded-light">{headlineParts.accent}</span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.07 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
              onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
              disabled={activeIndex === 0}
              aria-label="Previous milestone"
              className="p-2.5 rounded-full border border-[#0F172A]/15 hover:border-[#2563EB] disabled:opacity-30 disabled:pointer-events-none transition-colors"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            </motion.button>
            <motion.button
              type="button"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.07 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
              onClick={() => setActiveIndex((prev) => Math.min(nodes.length - 1, prev + 1))}
              disabled={activeIndex === nodes.length - 1}
              aria-label="Next milestone"
              className="p-2.5 rounded-full border border-[#0F172A]/15 hover:border-[#2563EB] disabled:opacity-30 disabled:pointer-events-none transition-colors"
            >
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </motion.button>
          </div>
        </motion.div>

        <div
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-label="Interactive milestone dial"
          className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center focus:outline-none"
        >
          {/* Left Interactive Circular SVG Dial */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
            className="lg:col-span-6 flex items-center justify-center"
          >
            <div className="relative w-full max-w-[440px] aspect-square">
              <svg viewBox="0 0 520 520" className="w-full h-full overflow-visible">
                <defs>
                  <linearGradient id="journey-holo-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="50%" stopColor="#2563EB" />
                    <stop offset="100%" stopColor="#6366F1" />
                  </linearGradient>
                </defs>

                {/* Base hairline ring */}
                <circle
                  cx={DIAL_CENTER}
                  cy={DIAL_CENTER}
                  r={DIAL_RADIUS}
                  fill="none"
                  stroke="rgba(15, 23, 42, 0.14)"
                  strokeWidth="1.5"
                  strokeDasharray={`${TRACK_LENGTH} ${CIRCUMFERENCE}`}
                  strokeLinecap="round"
                  transform={`rotate(140 ${DIAL_CENTER} ${DIAL_CENTER})`}
                />

                {/* Active iridescent shaded sweep */}
                <motion.circle
                  cx={DIAL_CENTER}
                  cy={DIAL_CENTER}
                  r={DIAL_RADIUS}
                  fill="none"
                  stroke="url(#journey-holo-stroke)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={CIRCUMFERENCE}
                  initial={false}
                  animate={{ strokeDashoffset: CIRCUMFERENCE - activeArcLength }}
                  transition={prefersReducedMotion ? { duration: 0 } : SPRING_PRESET}
                  transform={`rotate(140 ${DIAL_CENTER} ${DIAL_CENTER})`}
                />

                {/* Glowing active marker on ring */}
                <motion.g
                  initial={false}
                  animate={{ x: markerPos.x, y: markerPos.y }}
                  transition={prefersReducedMotion ? { duration: 0 } : SPRING_PRESET}
                >
                  <circle cx={0} cy={0} r={16} fill="rgba(56,189,248,0.28)" />
                  <circle cx={0} cy={0} r={6} fill="#2563EB" stroke="#EDF2FA" strokeWidth="2" />
                </motion.g>

                {/* Clickable milestone nodes */}
                {nodes.map((node, idx) => {
                  const angle = NODE_ANGLES[idx];
                  const dotPos = polarToCartesian(angle, DIAL_RADIUS);
                  const labelPos = polarToCartesian(angle, DIAL_RADIUS + 40);
                  const isActive = idx === activeIndex;

                  return (
                    <g
                      key={node.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`Select milestone ${node.year}: ${node.title}`}
                      onClick={() => setActiveIndex(idx)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveIndex(idx);
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                    >
                      <circle cx={dotPos.x} cy={dotPos.y} r={18} fill="transparent" />
                      <circle
                        cx={dotPos.x}
                        cy={dotPos.y}
                        r={isActive ? 4.5 : 3.5}
                        fill={isActive ? '#38BDF8' : '#EDF2FA'}
                        stroke={isActive ? '#2563EB' : 'rgba(15,23,42,0.4)'}
                        strokeWidth="1.5"
                      />
                      <text
                        x={labelPos.x}
                        y={labelPos.y}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className={`font-mono-meta text-[12px] uppercase tracking-[0.14em] transition-colors ${
                          isActive ? 'fill-[#0F172A] font-medium' : 'fill-[#475569]'
                        }`}
                      >
                        {node.year}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Oversized serif year centered inside the dial */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#475569]">
                  Milestone 0{activeIndex + 1} / 0{nodes.length}
                </span>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeNode.year}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                    className="mt-1 font-serif-display italic text-7xl sm:text-8xl leading-none text-shaded-light tabular-nums"
                  >
                    {activeNode.year}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* Right Milestone Holographic Card */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
              >
                <HologramCard
                  tone="light"
                  className="rounded-3xl border border-[#2563EB]/20 bg-white/70 backdrop-blur-md p-7 sm:p-10 elegant-frame-shadow-light"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#0F172A]/10">
                    <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#2563EB]">
                      {activeNode.org}
                    </span>
                    <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#475569] tabular-nums">
                      {activeNode.period}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif-display text-3xl sm:text-4xl leading-[1.08] text-[#0F172A]">
                    {activeNode.title}
                  </h3>

                  <ul className="mt-6 space-y-3.5">
                    {activeNode.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm sm:text-[15px] text-[#475569] leading-relaxed"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#4F46E5] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 pt-5 border-t border-[#0F172A]/10 flex flex-wrap gap-2">
                    {nodes.map((node, idx) => (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`px-3 py-1 rounded-full font-mono-meta text-[11px] uppercase tracking-[0.12em] border transition-colors ${
                          idx === activeIndex
                            ? 'bg-gradient-to-r from-[#1D4ED8] to-[#4F46E5] border-transparent text-[#F4F7FC]'
                            : 'border-[#0F172A]/15 text-[#475569] hover:border-[#2563EB] hover:text-[#0F172A]'
                        }`}
                      >
                        {node.year}
                      </button>
                    ))}
                  </div>
                </HologramCard>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
