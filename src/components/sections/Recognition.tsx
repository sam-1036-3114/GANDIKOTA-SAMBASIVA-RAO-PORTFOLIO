import { useEffect, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { EDITORIAL_EASE } from '../../lib/motion';
import { Eyebrow } from '../ui/Eyebrow';
import { OdometerCounter } from '../ui/OdometerCounter';
import { HologramCard } from '../ui/HologramSurface';

export function Recognition() {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState(0);
  const [paused, setPaused] = useState(false);

  const tabs = portfolioData.recognition.odometerTabs;
  const currentTab = tabs[activeTab];

  useEffect(() => {
    if (prefersReducedMotion || paused) return;

    const timer = window.setInterval(() => {
      setActiveTab((prev) => (prev + 1) % tabs.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, paused, tabs.length]);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveTab((prev) => (prev - 1 + tabs.length) % tabs.length);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveTab((prev) => (prev + 1) % tabs.length);
    }
  };

  const { eyebrow, headlineParts, ledger, leadership } = portfolioData.recognition;

  return (
    <section
      data-theme="dark"
      className="relative bg-gradient-to-b from-[#070A12] via-[#0B1225] to-[#070A12] text-[#F4F7FC] py-24 sm:py-32 px-5 sm:px-8 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/12"
        >
          <Eyebrow text={eyebrow} tone="dark" />
          <h2 className="font-serif-display text-4xl sm:text-5xl md:text-6xl leading-[1.03] tracking-tight md:text-right">
            {headlineParts.before}
            <span className="italic text-shaded-dark">{headlineParts.accent}</span>
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Holographic Odometer Counter Tabs */}
          <div
            tabIndex={0}
            role="region"
            aria-label="Key recognition metrics"
            onKeyDown={handleKeyDown}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            className="lg:col-span-5 focus:outline-none"
          >
            <HologramCard
              tone="dark"
              className="rounded-3xl border border-[#38BDF8]/30 bg-gradient-to-br from-[#101C3D]/85 via-[#0B1328]/90 to-[#070A12] p-7 sm:p-10 elegant-frame-shadow-dark"
            >
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/12">
                <span className="font-mono-meta text-xs uppercase tracking-[0.16em] text-[#38BDF8] tabular-nums">
                  {currentTab.indexLabel}
                </span>
                <div className="flex items-center gap-2">
                  {tabs.map((tab, idx) => (
                    <button
                      key={tab.id}
                      type="button"
                      aria-label={`Show metric ${tab.indexLabel}`}
                      onClick={() => setActiveTab(idx)}
                      className={`h-2 rounded-full transition-all ${
                        idx === activeTab
                          ? 'w-6 bg-gradient-to-r from-[#38BDF8] to-[#818CF8]'
                          : 'w-2 bg-white/25 hover:bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="py-10 sm:py-12">
                <OdometerCounter
                  value={currentTab.value}
                  className="text-7xl sm:text-8xl md:text-[104px] text-shaded-dark"
                />
                <AnimatePresence mode="wait">
                  <motion.p
                    key={currentTab.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                    className="mt-5 text-base sm:text-lg text-[#F0E4C8] max-w-xs leading-relaxed"
                  >
                    {currentTab.label}
                  </motion.p>
                </AnimatePresence>
              </div>

              <div className="pt-5 border-t border-white/12 flex flex-wrap gap-2">
                {tabs.map((tab, idx) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(idx)}
                    className={`px-3 py-1 rounded-full font-mono-meta text-[10px] uppercase tracking-[0.14em] border transition-colors ${
                      idx === activeTab
                        ? 'bg-gradient-to-r from-[#38BDF8] to-[#6C9EFF] border-transparent text-[#070A12] font-medium'
                        : 'border-white/15 text-[#94A3B8] hover:text-[#F4F7FC]'
                    }`}
                  >
                    {tab.indexLabel}
                  </button>
                ))}
              </div>
            </HologramCard>
          </div>

          {/* Right Animated Numbered Hairline Credential Ledger */}
          <div className="lg:col-span-7 border-t border-white/12">
            {ledger.map((entry, idx) => (
              <motion.div
                key={entry.index}
                initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  ease: EDITORIAL_EASE,
                  delay: idx * 0.06,
                }}
                whileHover={prefersReducedMotion ? undefined : { x: 4 }}
                className="py-5 border-b border-white/12 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6 transition-colors hover:bg-white/[0.02] px-2 rounded-lg"
              >
                <div className="flex items-baseline gap-4 min-w-0">
                  <span className="font-mono-meta text-xs text-[#38BDF8] tabular-nums shrink-0">
                    {entry.index}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-serif-display text-2xl sm:text-[26px] leading-snug text-[#F4F7FC]">
                      {entry.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-[13px] text-[#94A3B8]">
                      {entry.note}
                    </p>
                  </div>
                </div>
                <span className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[#F0E4C8] sm:text-right shrink-0 tabular-nums pl-8 sm:pl-0">
                  {entry.issuerAndPeriod}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Compact 3-Column Leadership & Social Impact Strip */}
        <div className="mt-16 pt-10 border-t border-white/12">
          <div className="flex items-center justify-between gap-4 mb-6">
            <Eyebrow text="LEADERSHIP & SOCIAL IMPACT" tone="dark" />
            <span className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#94A3B8]">
              Campus &amp; Community
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {leadership.map((item, idx) => (
              <motion.div
                key={item.org}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.6,
                  ease: EDITORIAL_EASE,
                  delay: idx * 0.08,
                }}
                className="md:col-span-4"
              >
                <HologramCard
                  tone="dark"
                  className="h-full rounded-2xl border border-white/12 bg-gradient-to-br from-[#0F1936]/75 to-[#070A12] p-6 elegant-frame-shadow-dark"
                >
                  <div className="flex items-start gap-4">
                    {idx === 0 && (
                      <motion.div
                        whileHover={prefersReducedMotion ? undefined : { scale: 1.06 }}
                        transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                        className="relative w-20 h-24 rounded-xl overflow-hidden border border-[#FF2E4C]/45 shrink-0 bg-[#0B1328] shadow-[0_12px_26px_-6px_rgba(255,46,76,0.38)]"
                      >
                        <img
                          src={portfolioData.identity.stagePortraitUrl}
                          alt={`${portfolioData.identity.fullName} speaking on stage`}
                          className="w-full h-full object-cover object-top"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07060A] via-[#07060A]/85 to-transparent px-1 py-1 text-center">
                          <span className="block font-mono-meta text-[7px] leading-tight uppercase tracking-[0.12em] text-[#F4F7FC] truncate">
                            {portfolioData.identity.fullName}
                          </span>
                        </div>
                      </motion.div>
                    )}
                    <div>
                      <div className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#38BDF8]">
                        {item.role}
                      </div>
                      <h3 className="mt-1.5 font-serif-display text-2xl text-[#F4F7FC]">
                        {item.org}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-[13px] text-[#94A3B8] leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </HologramCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
