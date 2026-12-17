import { useState } from 'react';
import { Terminal, Play } from 'lucide-react';

interface MockupProps {
  compact?: boolean;
}

export function AutomationGenAIMockup({ compact = false }: MockupProps) {
  const [mode, setMode] = useState<'python' | 'prompt'>('python');
  const [ran, setRan] = useState(false);

  return (
    <div className="w-full h-full rounded-xl bg-[#0A0D12] border border-white/10 p-4 sm:p-5 flex flex-col justify-between text-[#F3F4F6] select-none">
      <div>
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-[#6C9EFF]" strokeWidth={1.5} />
            <span className="font-mono-meta text-[10px] tracking-[0.14em] uppercase text-[#94A3B8]">
              Workflow Runner
            </span>
          </div>
          <div className="flex items-center gap-1">
            {(['python', 'prompt'] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setMode(key);
                }}
                className={`px-2 py-0.5 rounded font-mono-meta text-[9px] uppercase tracking-[0.1em] border transition-colors ${
                  mode === key
                    ? 'bg-[#6C9EFF] border-[#6C9EFF] text-[#0A0D12]'
                    : 'border-white/15 text-[#94A3B8] hover:text-[#F3F4F6]'
                }`}
              >
                {key}
              </button>
            ))}
          </div>
        </div>

        <pre className="mt-3 rounded-lg bg-white/[0.03] border border-white/10 p-3 font-mono-meta text-[10px] leading-relaxed text-[#E8DFC8] overflow-x-auto">
          {mode === 'python'
            ? `def normalize_records(rows):\n  return [r.strip().title() for r in rows if r]`
            : `SYSTEM: Return JSON {summary, steps[]}\n+ CONSTRAINT: cite verified fields only`}
        </pre>
      </div>

      {!compact && (
        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="font-mono-meta text-[10px] text-[#9BBDFD] tabular-nums">
            {ran ? 'Batch verified · 0 errors' : 'Ready · Deterministic pass'}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setRan((prev) => !prev);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-white/20 text-[10px] font-mono-meta uppercase tracking-[0.1em] hover:border-[#6C9EFF]"
          >
            <Play className="w-3 h-3" strokeWidth={1.6} />
            {ran ? 'Reset' : 'Run'}
          </button>
        </div>
      )}
    </div>
  );
}
