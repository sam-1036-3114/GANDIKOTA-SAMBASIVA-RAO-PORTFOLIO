import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Volume2, BookOpen, Sparkles } from 'lucide-react';
import { EDITORIAL_EASE } from '../../lib/motion';

type ModuleTab = 'grammar' | 'vocab' | 'speaking';

interface MockupProps {
  compact?: boolean;
}

const MODULE_CONTENT: Record<
  ModuleTab,
  {
    label: string;
    prompt: string;
    detail: string;
    exercise: string;
    baseProgress: number;
  }
> = {
  grammar: {
    label: 'Grammar',
    prompt: 'Conditional Clauses · Unit 04',
    detail: 'Distinguishing real-world conditionals from hypothetical outcomes.',
    exercise: 'Complete 3 sentence transformations',
    baseProgress: 74,
  },
  vocab: {
    label: 'Vocab',
    prompt: 'Precision Verbs · Set 09',
    detail: 'Replacing vague qualifiers with crisp technical verbs in summaries.',
    exercise: 'Review 8 contextual flashcards',
    baseProgress: 82,
  },
  speaking: {
    label: 'Speaking',
    prompt: 'Structured Standup · Prompt 02',
    detail: '60-second clarity drill: context, blocker, and concrete next step.',
    exercise: 'Record & self-rate pacing',
    baseProgress: 68,
  },
};

export function EnglishPlatformMockup({ compact = false }: MockupProps) {
  const [activeTab, setActiveTab] = useState<ModuleTab>('grammar');
  const [completedTabs, setCompletedTabs] = useState<Record<ModuleTab, boolean>>({
    grammar: false,
    vocab: true,
    speaking: false,
  });

  const current = MODULE_CONTENT[activeTab];
  const completedCount = Object.values(completedTabs).filter(Boolean).length;
  const livePercent = Math.min(100, current.baseProgress + completedCount * 6);

  const toggleComplete = () => {
    setCompletedTabs((prev) => ({ ...prev, [activeTab]: !prev[activeTab] }));
  };

  return (
    <div className="w-full h-full rounded-xl bg-[#0A0D12] border border-white/10 p-4 sm:p-5 flex flex-col justify-between text-[#F3F4F6] select-none">
      <div>
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#6C9EFF]" />
            <span className="font-mono-meta text-[10px] tracking-[0.14em] uppercase text-[#94A3B8]">
              Fluency Studio
            </span>
          </div>
          <span className="font-mono-meta text-[11px] text-[#6C9EFF] tabular-nums">
            {livePercent}% Mastery
          </span>
        </div>

        <div className="mt-3 flex items-center gap-1 p-1 rounded-lg bg-white/[0.04] border border-white/10">
          {(['grammar', 'vocab', 'speaking'] as const).map((tabKey) => {
            const isActive = activeTab === tabKey;
            return (
              <button
                key={tabKey}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveTab(tabKey);
                }}
                className={`relative flex-1 py-1.5 px-2 rounded-md text-[11px] font-mono-meta tracking-[0.08em] uppercase transition-colors ${
                  isActive ? 'text-[#0A0D12]' : 'text-[#94A3B8] hover:text-[#F3F4F6]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={compact ? undefined : 'english-tab-pill'}
                    transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                    className="absolute inset-0 rounded-md bg-[#6C9EFF]"
                  />
                )}
                <span className="relative z-10">{MODULE_CONTENT[tabKey].label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-3.5 rounded-lg bg-white/[0.03] border border-white/10 p-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-[#9BBDFD]">
              {current.prompt}
            </span>
            {activeTab === 'speaking' ? (
              <Volume2 className="w-3.5 h-3.5 text-[#6C9EFF]" strokeWidth={1.5} />
            ) : activeTab === 'vocab' ? (
              <Sparkles className="w-3.5 h-3.5 text-[#6C9EFF]" strokeWidth={1.5} />
            ) : (
              <BookOpen className="w-3.5 h-3.5 text-[#6C9EFF]" strokeWidth={1.5} />
            )}
          </div>
          <p className="mt-1.5 text-xs sm:text-[13px] text-[#E8DFC8] leading-relaxed">
            {current.detail}
          </p>
          {!compact && (
            <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between gap-2">
              <span className="text-[11px] text-[#94A3B8]">{current.exercise}</span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleComplete();
                }}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono-meta uppercase tracking-[0.1em] border transition-colors ${
                  completedTabs[activeTab]
                    ? 'bg-[#6C9EFF]/20 border-[#6C9EFF] text-[#9BBDFD]'
                    : 'bg-transparent border-white/20 text-[#F3F4F6] hover:border-[#6C9EFF]'
                }`}
              >
                <Check className="w-3 h-3" strokeWidth={1.8} />
                {completedTabs[activeTab] ? 'Logged' : 'Mark Done'}
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="mt-3.5">
        <div className="flex items-center justify-between text-[10px] font-mono-meta uppercase tracking-[0.12em] text-[#94A3B8] mb-1.5">
          <span>Weekly Track</span>
          <span className="tabular-nums">{completedCount}/3 Drills</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-[#6C9EFF]"
            initial={false}
            animate={{ width: `${livePercent}%` }}
            transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
          />
        </div>
      </div>
    </div>
  );
}
