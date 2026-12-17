import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface PortraitFrameProps {
  src?: string;
  alt: string;
  initials: string;
  variant: 'hero' | 'about';
  className?: string;
}

export function PortraitFrame({
  src,
  alt,
  initials,
  variant,
  className = '',
}: PortraitFrameProps) {
  const [failed, setFailed] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const isDark = variant === 'hero';

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex items-center justify-center overflow-hidden rounded-full ${
          isDark
            ? 'bg-gradient-to-b from-[#1A0912] to-[#07060A] border border-[#FF2E4C]/30'
            : 'bg-gradient-to-b from-[#DCE7FF] to-[#EDF2FA] border border-[#0F172A]/12'
        } ${className}`}
      >
        <svg
          viewBox="0 0 240 300"
          className="w-3/4 h-3/4 opacity-35"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="120"
            cy="92"
            r="44"
            stroke={isDark ? '#FF2E4C' : '#2563EB'}
            strokeWidth="1.2"
          />
          <path
            d="M 42 264 C 42 198, 80 166, 120 166 C 160 166, 198 198, 198 264"
            stroke={isDark ? '#38BDF8' : '#4F46E5'}
            strokeWidth="1.2"
          />
        </svg>
        <span
          className={`absolute font-serif-display italic text-4xl tracking-tight ${
            isDark ? 'text-rage-dark' : 'text-shaded-light'
          }`}
        >
          {initials}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative flex items-end justify-center ${className}`}>
      {/* Animated holographic + crimson rage orbital aura behind silhouette */}
      <div
        aria-hidden="true"
        className="absolute inset-4 sm:inset-6 flex items-center justify-center pointer-events-none"
      >
        <div
          className={`w-[88%] aspect-square rounded-full p-[1.5px] opacity-80 ${
            prefersReducedMotion ? '' : 'animate-holo-orbit'
          }`}
        >
          <div
            className={`w-full h-full rounded-full opacity-70 blur-[20px] ${
              isDark ? 'holo-rage-ring' : 'holo-prism-ring'
            }`}
          />
        </div>
        <div
          className={`absolute w-[82%] aspect-square rounded-full border ${
            isDark ? 'border-[#FF2E4C]/35' : 'border-[#2563EB]/25'
          }`}
        />
        <div
          className={`absolute w-[95%] aspect-square rounded-full border border-dashed ${
            isDark ? 'border-[#38BDF8]/30' : 'border-[#FF2E4C]/20'
          } ${prefersReducedMotion ? '' : 'animate-holo-orbit'}`}
          style={{ animationDirection: 'reverse', animationDuration: '28s' }}
        />
      </div>

      {/* True transparent silhouette cutout with outline shadow & gentle float */}
      <motion.div
        whileHover={prefersReducedMotion ? undefined : { scale: 1.025, y: -4 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={`relative z-10 w-full h-full flex items-end justify-center ${
          prefersReducedMotion ? '' : 'animate-holo-float'
        }`}
      >
        <img
          src={src}
          alt={alt}
          onError={() => setFailed(true)}
          className={`w-full h-full object-contain object-bottom select-none ${
            isDark ? 'portrait-outline-dark' : 'portrait-outline-light'
          }`}
          style={{
            maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
          }}
        />
      </motion.div>
    </div>
  );
}
