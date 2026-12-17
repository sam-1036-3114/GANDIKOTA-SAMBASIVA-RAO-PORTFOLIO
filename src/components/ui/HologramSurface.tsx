import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EDITORIAL_EASE } from '../../lib/motion';

interface HologramCardProps {
  children: ReactNode;
  className?: string;
  tone?: 'dark' | 'light';
}

export function HologramCard({
  children,
  className = '',
  tone = 'dark',
}: HologramCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCoords({ x, y, active: true });
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
  };

  const spotlight =
    tone === 'dark'
      ? `radial-gradient(460px circle at ${coords.x}% ${coords.y}%, rgba(56,189,248,0.18), rgba(129,140,248,0.1) 40%, transparent 72%)`
      : `radial-gradient(460px circle at ${coords.x}% ${coords.y}%, rgba(59,130,246,0.16), rgba(52,211,153,0.08) 42%, transparent 72%)`;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Interactive holographic prism spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: spotlight,
        }}
      />

      {/* Subtle ambient holo sweep */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1/2 holo-sheen-layer opacity-40"
      />

      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
