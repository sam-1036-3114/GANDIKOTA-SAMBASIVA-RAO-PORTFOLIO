import { useState } from 'react';
import { Calendar, Users, Check } from 'lucide-react';

interface MockupProps {
  compact?: boolean;
}

interface CampusEvent {
  id: string;
  title: string;
  date: string;
  seats: number;
}

const EVENTS: CampusEvent[] = [
  { id: 'ev-1', title: 'Mock Interview & Pitch Lab', date: 'Thu · 16:00', seats: 42 },
  { id: 'ev-2', title: 'Active Listening Workshop', date: 'Sat · 10:30', seats: 58 },
];

export function JeevanKaushalMockup({ compact = false }: MockupProps) {
  const [registered, setRegistered] = useState<Record<string, boolean>>({
    'ev-1': false,
    'ev-2': true,
  });

  const toggleEvent = (id: string) => {
    setRegistered((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="w-full h-full rounded-xl bg-[#0A0D12] border border-white/10 p-4 sm:p-5 flex flex-col justify-between text-[#F3F4F6] select-none">
      <div>
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#6C9EFF]" />
            <span className="font-mono-meta text-[10px] tracking-[0.14em] uppercase text-[#94A3B8]">
              Campus Club Hub
            </span>
          </div>
          <span className="font-mono-meta text-[10px] tracking-[0.12em] uppercase text-[#E8DFC8]">
            Fall Cohort
          </span>
        </div>

        <div className="mt-3 space-y-2.5">
          {EVENTS.map((ev) => {
            const isGoing = registered[ev.id];
            const count = ev.seats + (isGoing ? 1 : 0);
            return (
              <div
                key={ev.id}
                className="rounded-lg bg-white/[0.03] border border-white/10 p-3 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-xs sm:text-[13px] font-medium text-[#F3F4F6] truncate">
                    {ev.title}
                  </p>
                  <div className="mt-1 flex items-center gap-3 text-[10px] font-mono-meta text-[#94A3B8]">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#6C9EFF]" strokeWidth={1.5} />
                      {ev.date}
                    </span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Users className="w-3 h-3 text-[#6C9EFF]" strokeWidth={1.5} />
                      {count}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleEvent(ev.id);
                  }}
                  className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono-meta uppercase tracking-[0.1em] border transition-colors ${
                    isGoing
                      ? 'bg-[#6C9EFF] border-[#6C9EFF] text-[#0A0D12] font-medium'
                      : 'border-white/20 text-[#F3F4F6] hover:border-[#6C9EFF]'
                  }`}
                >
                  {isGoing && <Check className="w-3 h-3" strokeWidth={2} />}
                  {isGoing ? 'Registered' : 'Register'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {!compact && (
        <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-[10px] font-mono-meta uppercase tracking-[0.12em] text-[#94A3B8]">
          <span>Notice Feed · Live</span>
          <span className="text-[#9BBDFD] tabular-nums">2 Active Sessions</span>
        </div>
      )}
    </div>
  );
}
