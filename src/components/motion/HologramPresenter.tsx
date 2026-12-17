import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'framer-motion';
import {
  ArrowUpRight,
  Minimize2,
  Pause,
  Play,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  portfolioData,
  type HologramPortraitVariant,
} from '../../data/portfolio';
import { EDITORIAL_EASE } from '../../lib/motion';
import { answerVisitorQuery, getChapterById } from '../../lib/hologramBrain';

interface HologramPresenterProps {
  open: boolean;
  onOpenChange: (nextOpen: boolean) => void;
  tourActive: boolean;
  onToggleTour: () => void;
}

function getPortraitSrc(variant: HologramPortraitVariant): string {
  switch (variant) {
    case 'hero':
      return portfolioData.identity.heroPortraitUrl;
    case 'about':
      return portfolioData.identity.aboutPortraitUrl;
    case 'stage':
      return portfolioData.identity.stagePortraitUrl;
  }
}

export function HologramPresenter({
  open,
  onOpenChange,
  tourActive,
  onToggleTour,
}: HologramPresenterProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const chapters = portfolioData.hologram.chapters;

  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [portraitVariant, setPortraitVariant] = useState<HologramPortraitVariant>('hero');
  const [speechText, setSpeechText] = useState<string>(portfolioData.hologram.greeting);
  const [targetSectionId, setTargetSectionId] = useState<string | undefined>(undefined);
  const [query, setQuery] = useState('');
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [walkPulseKey, setWalkPulseKey] = useState(0);
  const [scrollPercent, setScrollPercent] = useState(0);

  const tourTimerRef = useRef<number | null>(null);
  const activeChapterIdxRef = useRef(0);
  const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const speakOut = useCallback(
    (text: string) => {
      if (!canSpeak || !voiceEnabled) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.02;
      utterance.pitch = 1.0;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    },
    [canSpeak, voiceEnabled],
  );

  useEffect(() => {
    return () => {
      if (canSpeak) {
        window.speechSynthesis.cancel();
      }
    };
  }, [canSpeak]);

  const handleToggleVoice = () => {
    setVoiceEnabled((prev) => {
      const next = !prev;
      if (!next && canSpeak) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
      }
      return next;
    });
  };

  // Sync hologram chapter narration as visitor scrolls manually
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (val) => {
      setScrollPercent(Math.round(val * 100));
      const idx = Math.min(
        chapters.length - 1,
        Math.max(0, Math.floor(val * chapters.length)),
      );
      activeChapterIdxRef.current = idx;
      setActiveChapterIdx((prevIdx) => {
        if (prevIdx !== idx) {
          const nextChapter = chapters[idx];
          if (nextChapter) {
            setPortraitVariant(nextChapter.portraitVariant);
            setSpeechText(nextChapter.narration);
            setTargetSectionId(nextChapter.id);
            setWalkPulseKey((k) => k + 1);
          }
        }
        return idx;
      });
    });
    return unsubscribe;
  }, [scrollYProgress, chapters]);

  // Hollywood Guided Tour: step smoothly through every chapter while narrating
  useEffect(() => {
    if (!tourActive) {
      if (tourTimerRef.current !== null) {
        window.clearInterval(tourTimerRef.current);
        tourTimerRef.current = null;
      }
      return;
    }

    onOpenChange(true);
    let currentIdx = activeChapterIdxRef.current;

    const visitChapter = (idx: number) => {
      const ch = chapters[idx];
      if (!ch) return;
      const el = document.getElementById(ch.id);
      if (el) {
        el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
      activeChapterIdxRef.current = idx;
      setActiveChapterIdx(idx);
      setPortraitVariant(ch.portraitVariant);
      setSpeechText(ch.narration);
      setTargetSectionId(ch.id);
      setWalkPulseKey((k) => k + 1);
      speakOut(ch.narration);
    };

    visitChapter(currentIdx);

    tourTimerRef.current = window.setInterval(() => {
      currentIdx += 1;
      if (currentIdx >= chapters.length) {
        onToggleTour();
        return;
      }
      visitChapter(currentIdx);
    }, 5000);

    return () => {
      if (tourTimerRef.current !== null) {
        window.clearInterval(tourTimerRef.current);
        tourTimerRef.current = null;
      }
    };
  }, [tourActive, chapters, onOpenChange, onToggleTour, prefersReducedMotion, speakOut]);

  const handleAsk = (textToAsk: string) => {
    const trimmed = textToAsk.trim();
    if (!trimmed) return;
    const response = answerVisitorQuery(trimmed);
    setSpeechText(response.answer);
    setPortraitVariant(response.portraitVariant);
    setTargetSectionId(response.targetSectionId);
    setWalkPulseKey((k) => k + 1);
    speakOut(response.answer);
    setQuery('');
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    handleAsk(query);
  };

  const jumpToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      const chapter = getChapterById(sectionId);
      setPortraitVariant(chapter.portraitVariant);
      setWalkPulseKey((k) => k + 1);
    }
  };

  const currentChapter = chapters[activeChapterIdx] ?? chapters[0];
  const activePortraitSrc = getPortraitSrc(portraitVariant);
  const isFramedStagePhoto = portraitVariant === 'stage';

  if (!open) {
    return (
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: EDITORIAL_EASE, delay: 0.3 }}
        className="fixed bottom-4 right-4 z-[65] flex items-center gap-2"
      >
        <button
          type="button"
          onClick={() => {
            onOpenChange(true);
            setWalkPulseKey((k) => k + 1);
          }}
          aria-label="Open interactive hologram presenter"
          className="group relative flex items-center gap-3 pl-2 pr-4 py-1.5 rounded-full bg-[#09070F]/92 backdrop-blur-xl border border-[#38BDF8]/45 text-[#F4F7FC] shadow-[0_16px_40px_rgba(0,0,0,0.78),0_0_26px_-6px_rgba(56,189,248,0.5)] hover:border-[#FF2E4C] transition-colors"
        >
          {/* Miniature live hologram bust based on real portrait */}
          <span className="relative w-11 h-11 rounded-full overflow-hidden border border-[#38BDF8]/60 bg-[#080B18] shrink-0 flex items-end justify-center">
            <img
              src={portfolioData.identity.heroPortraitUrl}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-contain object-bottom opacity-90 drop-shadow-[0_0_8px_rgba(56,189,248,0.85)]"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 holo-scanlines opacity-65 pointer-events-none"
            />
          </span>

          <span className="text-left">
            <span className="block font-mono-meta text-[9px] uppercase tracking-[0.16em] text-[#38BDF8]">
              {portfolioData.hologram.badgeTitle}
            </span>
            <span className="block text-xs font-medium text-[#F4F7FC]">
              Ask My Hologram
            </span>
          </span>

          <Sparkles className="w-3.5 h-3.5 text-[#FF2E4C] shrink-0" strokeWidth={1.6} />
        </button>
      </motion.div>
    );
  }

  return (
    <motion.aside
      aria-label="Interactive AI Hologram Presenter"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
      className="fixed bottom-4 right-4 z-[65] w-[calc(100%-2rem)] sm:w-[440px] md:w-[480px] rounded-3xl bg-[#07060C]/95 backdrop-blur-2xl border border-[#38BDF8]/35 text-[#F4F7FC] overflow-hidden shadow-[0_28px_70px_rgba(0,0,0,0.88),0_0_42px_-10px_rgba(56,189,248,0.42),0_0_32px_-14px_rgba(255,46,76,0.42)]"
    >
      {/* Top Hologram Console Bar */}
      <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-white/10 bg-gradient-to-r from-[#FF2E4C]/12 via-transparent to-[#38BDF8]/12">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-[#38BDF8] shrink-0" />
          <span className="font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#F0E4C8] truncate">
            {portfolioData.hologram.badgeTitle} · {currentChapter.scene}/10
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {canSpeak && (
            <button
              type="button"
              onClick={handleToggleVoice}
              aria-label={voiceEnabled ? 'Mute hologram voice' : 'Enable hologram voice'}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-mono-meta text-[10px] uppercase tracking-[0.1em] border transition-colors ${
                voiceEnabled
                  ? 'bg-[#38BDF8] border-[#38BDF8] text-[#07060C] font-medium'
                  : 'border-white/15 text-[#94A3B8] hover:text-[#F4F7FC]'
              }`}
            >
              {voiceEnabled ? (
                <Volume2 className="w-3 h-3" strokeWidth={1.7} />
              ) : (
                <VolumeX className="w-3 h-3" strokeWidth={1.7} />
              )}
              <span>{voiceEnabled ? 'Voice' : 'Mute'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleTour}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-mono-meta text-[10px] uppercase tracking-[0.1em] border transition-colors ${
              tourActive
                ? 'bg-[#FF2E4C] border-[#FF2E4C] text-[#07060C] font-medium'
                : 'border-[#FF2E4C]/45 bg-[#FF2E4C]/12 text-[#F4F7FC] hover:border-[#FF2E4C]'
            }`}
          >
            {tourActive ? (
              <>
                <Pause className="w-3 h-3" strokeWidth={1.8} />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3" strokeWidth={1.8} />
                <span>Tour</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onOpenChange(false)}
            aria-label="Minimize hologram presenter"
            className="p-1.5 rounded-full border border-white/15 text-[#94A3B8] hover:text-[#F4F7FC]"
          >
            <Minimize2 className="w-3 h-3" strokeWidth={1.6} />
          </button>
        </div>
      </div>

      {/* Main Split: Volumetric Hologram Projection + Interactive Narration */}
      <div className="p-4 grid grid-cols-12 gap-3.5 items-stretch">
        {/* Volumetric Hologram Chamber using Real Portraits */}
        <div className="col-span-5 relative min-h-[225px] rounded-2xl border border-[#38BDF8]/25 bg-gradient-to-b from-[#0C152B] via-[#080B18] to-[#050408] overflow-hidden flex flex-col justify-end items-center">
          {/* Volumetric upward projection cone */}
          <div
            aria-hidden="true"
            className="absolute inset-x-1 bottom-4 top-2 holo-projection-cone opacity-75 pointer-events-none"
          />

          {/* Hologram Walking / Projecting Silhouette from Real Pics */}
          <div
            key={`${portraitVariant}-${walkPulseKey}`}
            className={`relative z-10 w-full h-[188px] flex items-end justify-center px-2 ${
              prefersReducedMotion ? '' : 'animate-holo-stride'
            }`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={portraitVariant}
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                className={`relative w-full h-full flex items-end justify-center ${
                  prefersReducedMotion ? '' : 'animate-holo-flicker'
                }`}
              >
                {/* Chromatic Cyan ghost silhouette */}
                {!isFramedStagePhoto && (
                  <img
                    src={activePortraitSrc}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-contain object-bottom opacity-35 translate-x-[-3px] mix-blend-screen pointer-events-none"
                    style={{
                      filter: 'hue-rotate(155deg) saturate(2) brightness(1.25)',
                    }}
                  />
                )}

                {/* Chromatic Crimson ghost silhouette */}
                {!isFramedStagePhoto && (
                  <img
                    src={activePortraitSrc}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-contain object-bottom opacity-30 translate-x-[3px] mix-blend-screen pointer-events-none"
                    style={{
                      filter: 'hue-rotate(-35deg) saturate(2.2) brightness(1.1)',
                    }}
                  />
                )}

                {/* Primary Hologram Portrait */}
                <img
                  src={activePortraitSrc}
                  alt={`${portfolioData.identity.fullName} hologram projection`}
                  className={
                    isFramedStagePhoto
                      ? 'relative z-10 w-[86%] h-[88%] mb-2 rounded-xl object-cover object-top border border-[#38BDF8]/50 opacity-90 drop-shadow-[0_0_16px_rgba(56,189,248,0.55)]'
                      : 'relative z-10 w-full h-full object-contain object-bottom opacity-90 drop-shadow-[0_0_14px_rgba(56,189,248,0.75)]'
                  }
                  style={{
                    maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
                    WebkitMaskImage:
                      'linear-gradient(to bottom, black 82%, transparent 100%)',
                  }}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Scanlines overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 holo-scanlines opacity-55 pointer-events-none"
          />

          {/* Spinning 3D Emitter Ring Pedestal */}
          <div
            aria-hidden="true"
            className="relative z-20 w-28 h-8 mb-1.5 flex items-center justify-center pointer-events-none"
          >
            <div className="holo-emitter-disc w-24 h-24 rounded-full p-[2px] holo-prism-ring opacity-90 shadow-[0_0_24px_rgba(56,189,248,0.75)]">
              <div className="w-full h-full rounded-full bg-[#070913]/90" />
            </div>
          </div>

          {/* Live Voice / Stride Telemetry Bar */}
          <div className="relative z-20 w-full px-2.5 pb-2 flex items-center justify-between text-[8px] font-mono-meta uppercase tracking-[0.14em] text-[#38BDF8]">
            <span>{isSpeaking ? 'SPEAKING' : tourActive ? 'WALKING TOUR' : 'PROJECTING'}</span>
            <span className="tabular-nums text-[#F0E4C8]">{scrollPercent}%</span>
          </div>
        </div>

        {/* Explainer Speech Bubble & Quick Controls */}
        <div className="col-span-7 flex flex-col justify-between gap-2.5">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-mono-meta text-[9px] uppercase tracking-[0.14em] text-[#FF2E4C]">
                  {currentChapter.label}
                </span>
                {targetSectionId && (
                  <button
                    type="button"
                    onClick={() => jumpToSection(targetSectionId)}
                    className="inline-flex items-center gap-0.5 font-mono-meta text-[9px] uppercase tracking-[0.12em] text-[#38BDF8] hover:underline"
                  >
                    <span>Jump</span>
                    <ArrowUpRight className="w-2.5 h-2.5" strokeWidth={1.6} />
                  </button>
                )}
              </div>

              <AnimatePresence mode="wait">
                <motion.p
                  key={speechText}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="text-xs text-[#F4F7FC]/92 leading-relaxed"
                >
                  {speechText}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Quick-ask visitor chips */}
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {portfolioData.hologram.quickPrompts.slice(0, 4).map((promptText) => (
                <button
                  key={promptText}
                  type="button"
                  onClick={() => handleAsk(promptText)}
                  className="px-2 py-0.5 rounded-full border border-white/12 bg-white/[0.04] font-mono-meta text-[9px] text-[#9BBDFD] hover:border-[#38BDF8] hover:text-[#F4F7FC] transition-colors"
                >
                  {promptText}
                </button>
              ))}
            </div>
          </div>

          {/* Visitor Question Input */}
          <form onSubmit={handleSubmit} className="flex items-center gap-1.5">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask about projects, SAP, AI..."
              aria-label="Ask the hologram a question"
              className="flex-1 min-w-0 px-3 py-2 rounded-full bg-white/[0.05] border border-white/15 text-xs text-[#F4F7FC] placeholder:text-[#94A3B8]/70 focus:outline-none focus:border-[#38BDF8]"
            />
            <button
              type="submit"
              aria-label="Send question to hologram"
              className="p-2 rounded-full bg-gradient-to-r from-[#FF2E4C] to-[#38BDF8] text-[#07060C] hover:opacity-90 transition-opacity shrink-0"
            >
              <Send className="w-3.5 h-3.5" strokeWidth={1.8} />
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Chapter Stride Strip */}
      <div className="px-4 pb-3 flex items-center gap-1">
        {chapters.map((ch, idx) => {
          const active = idx === activeChapterIdx;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => jumpToSection(ch.id)}
              title={`${ch.scene} · ${ch.label}`}
              aria-label={`Walk hologram to ${ch.label}`}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                active
                  ? 'bg-[#FF2E4C]'
                  : idx < activeChapterIdx
                    ? 'bg-[#38BDF8]/75'
                    : 'bg-white/15 hover:bg-white/35'
              }`}
            />
          );
        })}
      </div>
    </motion.aside>
  );
}
