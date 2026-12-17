import { useState } from 'react';
import { motion } from 'framer-motion';
import { Radio, Volume2 } from 'lucide-react';

interface MockupProps {
  compact?: boolean;
}

export function AuraStickMockup({ compact = false }: MockupProps) {
  const [distance, setDistance] = useState<number>(1.2);

  const alertLevel =
    distance <= 0.8 ? 'ALERT' : distance <= 1.6 ? 'CAUTION' : 'CLEAR';

  const buzzerRate =
    distance <= 0.8 ? '8 Hz Rapid' : distance <= 1.6 ? '2 Hz Cadence' : 'Standby';

  const toneClass =
    alertLevel === 'ALERT'
      ? 'text-[#E8DFC8] border-[#6C9EFF] bg-[#6C9EFF]/20'
      : alertLevel === 'CAUTION'
        ? 'text-[#9BBDFD] border-[#6C9EFF]/50 bg-[#6C9EFF]/10'
        : 'text-[#94A3B8] border-white/15 bg-white/[0.03]';

  const normalizedRadius = Math.max(0.25, Math.min(1, 1 - (distance - 0.3) / 2.7));

  return (
    <div className="w-full h-full rounded-xl bg-[#0A0D12] border border-white/10 p-4 sm:p-5 flex flex-col justify-between text-[#F3F4F6] select-none">
      <div className="flex items-center justify-between pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <Radio className="w-3.5 h-3.5 text-[#6C9EFF]" strokeWidth={1.5} />
          <span className="font-mono-meta text-[10px] tracking-[0.14em] uppercase text-[#94A3B8]">
            Ultrasonic Telemetry
          </span>
        </div>
        <span
          className={`px-2 py-0.5 rounded-full border font-mono-meta text-[10px] tracking-[0.14em] uppercase ${toneClass}`}
        >
          {alertLevel}
        </span>
      </div>

      <div className="my-3 flex items-center justify-between gap-4">
        <div className="relative w-28 h-24 shrink-0 flex items-end justify-center overflow-hidden">
          <svg viewBox="0 0 120 88" className="w-full h-full">
            <path
              d="M 16 80 A 44 44 0 0 1 104 80"
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1"
            />
            <path
              d="M 30 80 A 30 30 0 0 1 90 80"
              fill="none"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1"
            />
            <motion.path
              d="M 44 80 A 16 16 0 0 1 76 80"
              fill="none"
              stroke="#6C9EFF"
              strokeWidth={alertLevel === 'ALERT' ? '2' : '1.4'}
              animate={{
                opacity: alertLevel === 'CLEAR' ? 0.45 : [0.45, 1, 0.45],
              }}
              transition={{
                duration: alertLevel === 'ALERT' ? 0.65 : 1.4,
                repeat: alertLevel === 'CLEAR' ? 0 : Infinity,
              }}
            />
            <circle
              cx="60"
              cy={80 - normalizedRadius * 44}
              r="4"
              fill={alertLevel === 'ALERT' ? '#E8DFC8' : '#6C9EFF'}
            />
            <circle cx="60" cy="80" r="3" fill="#F3F4F6" />
          </svg>
        </div>

        <div className="flex-1 text-right">
          <div className="font-serif-display text-3xl sm:text-4xl leading-none tabular-nums text-[#F3F4F6]">
            {distance.toFixed(1)}
            <span className="text-lg text-[#94A3B8] ml-1">m</span>
          </div>
          <div className="mt-2 inline-flex items-center gap-1.5 font-mono-meta text-[10px] tracking-[0.12em] uppercase text-[#9BBDFD]">
            <Volume2 className="w-3 h-3" strokeWidth={1.5} />
            {buzzerRate}
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between text-[10px] font-mono-meta uppercase tracking-[0.12em] text-[#94A3B8] mb-1.5">
          <span>0.3m Close</span>
          {!compact && <span>Simulate Obstacle</span>}
          <span>3.0m Far</span>
        </div>
        <input
          type="range"
          min={0.3}
          max={3.0}
          step={0.1}
          value={distance}
          aria-label="Simulated obstacle distance in meters"
          onClick={(e) => e.stopPropagation()}
          onChange={(e) => setDistance(parseFloat(e.target.value))}
          className="editorial-range w-full"
        />
      </div>
    </div>
  );
}
