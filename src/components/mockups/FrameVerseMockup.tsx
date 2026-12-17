import { useState } from 'react';
import { Play, Pause, Film } from 'lucide-react';

interface MockupProps {
  compact?: boolean;
}

export function FrameVerseMockup({ compact = false }: MockupProps) {
  const [playing, setPlaying] = useState(false);
  const [playhead, setPlayhead] = useState(38);

  const togglePlay = () => {
    setPlaying((prev) => !prev);
    setPlayhead((prev) => (prev >= 84 ? 22 : prev + 16));
  };

  return (
    <div className="w-full h-full rounded-xl bg-[#0A0D12] border border-white/10 p-4 sm:p-5 flex flex-col justify-between text-[#F3F4F6] select-none">
      <div className="flex items-center justify-between pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <Film className="w-3.5 h-3.5 text-[#6C9EFF]" strokeWidth={1.5} />
          <span className="font-mono-meta text-[10px] tracking-[0.14em] uppercase text-[#94A3B8]">
            Editorial Timeline
          </span>
        </div>
        <span className="font-mono-meta text-[11px] tabular-nums text-[#E8DFC8]">
          00:14:{String(playhead).padStart(2, '0')}
        </span>
      </div>

      <div className="relative my-3 rounded-lg bg-white/[0.03] border border-white/10 p-3 space-y-2 overflow-hidden">
        <div
          className="absolute top-0 bottom-0 w-px bg-[#6C9EFF] transition-all duration-300"
          style={{ left: `${playhead}%` }}
        />
        <div className="flex items-center gap-2">
          <span className="w-6 font-mono-meta text-[9px] text-[#94A3B8]">V1</span>
          <div className="flex-1 h-5 rounded bg-[#6C9EFF]/20 border border-[#6C9EFF]/40 px-2 flex items-center text-[10px] font-mono-meta text-[#9BBDFD] truncate">
            Keynote Cut · 24fps
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-6 font-mono-meta text-[9px] text-[#94A3B8]">A1</span>
          <div className="w-3/4 h-4 rounded bg-white/[0.06] border border-white/15 px-2 flex items-center text-[9px] font-mono-meta text-[#94A3B8] truncate">
            Ambient Bed · -14 LUFS
          </div>
        </div>
        {!compact && (
          <div className="flex items-center gap-2">
            <span className="w-6 font-mono-meta text-[9px] text-[#94A3B8]">FX</span>
            <div className="w-2/3 ml-6 h-4 rounded bg-[#E8DFC8]/10 border border-[#E8DFC8]/25 px-2 flex items-center text-[9px] font-mono-meta text-[#E8DFC8] truncate">
              Title Card · Filmora LUT
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-2">
        <span className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-[#94A3B8]">
          Canva · CapCut · Filmora
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            togglePlay();
          }}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-white/20 text-[10px] font-mono-meta uppercase tracking-[0.12em] text-[#F3F4F6] hover:border-[#6C9EFF]"
        >
          {playing ? (
            <>
              <Pause className="w-3 h-3" strokeWidth={1.6} />
              Pause
            </>
          ) : (
            <>
              <Play className="w-3 h-3" strokeWidth={1.6} />
              Scrub
            </>
          )}
        </button>
      </div>
    </div>
  );
}
