interface EyebrowProps {
  text: string;
  tone?: 'dark' | 'light';
  accent?: 'blue' | 'rage';
  className?: string;
}

export function Eyebrow({
  text,
  tone = 'dark',
  accent = 'blue',
  className = '',
}: EyebrowProps) {
  const textColor = tone === 'dark' ? 'text-[#94A3B8]' : 'text-[#475569]';
  const dotColor = accent === 'rage' ? 'bg-[#FF2E4C]' : 'bg-[#6C9EFF]';

  return (
    <div
      className={`inline-flex items-center gap-2.5 font-mono-meta text-[11px] sm:text-xs uppercase tracking-[0.16em] ${textColor} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`w-[5px] h-[5px] rounded-full ${dotColor} shrink-0`}
      />
      <span>{text}</span>
    </div>
  );
}
