import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { SCROLL_SPRING } from '../../lib/motion';

interface ArcWipeProps {
  fromColor: string;
  toColor: string;
  className?: string;
}

export function ArcWipe({ fromColor, toColor, className = '' }: ArcWipeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, SCROLL_SPRING);
  const controlY = useTransform(smoothProgress, [0.08, 0.65], [120, -24]);

  const pathD = useTransform(controlY, (cy) => {
    const clamped = Math.max(-24, Math.min(120, cy));
    return `M 0 120 Q 720 ${clamped.toFixed(1)} 1440 120 L 1440 122 L 0 122 Z`;
  });

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`relative w-full h-20 sm:h-28 md:h-36 overflow-hidden ${className}`}
      style={{ backgroundColor: fromColor }}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full block"
      >
        {prefersReducedMotion ? (
          <path d="M 0 120 Q 720 12 1440 120 L 1440 122 L 0 122 Z" fill={toColor} />
        ) : (
          <motion.path d={pathD} fill={toColor} />
        )}
      </svg>
    </div>
  );
}
