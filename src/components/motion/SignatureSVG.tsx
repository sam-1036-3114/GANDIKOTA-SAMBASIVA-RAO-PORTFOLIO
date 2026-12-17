import { motion, useReducedMotion } from 'framer-motion';
import { EDITORIAL_EASE } from '../../lib/motion';

interface SignatureSVGProps {
  className?: string;
  trigger?: 'mount' | 'view';
  strokeColor?: string;
}

export function SignatureSVG({
  className = 'w-36 h-12',
  trigger = 'mount',
  strokeColor = 'currentColor',
}: SignatureSVGProps) {
  const prefersReducedMotion = useReducedMotion();

  const mainStrokeTransition = {
    pathLength: { duration: 1.4, ease: EDITORIAL_EASE, delay: 0.2 },
    opacity: { duration: 0.3, delay: 0.2 },
  };

  const accentStrokeTransition = {
    pathLength: { duration: 0.7, ease: EDITORIAL_EASE, delay: 1.15 },
    opacity: { duration: 0.25, delay: 1.15 },
  };

  if (prefersReducedMotion) {
    return (
      <svg
        viewBox="0 0 220 72"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <path
          d="M 18 46 C 14 24, 38 14, 48 26 C 56 36, 30 56, 44 54 C 58 52, 68 30, 82 34 C 92 37, 84 52, 96 48 C 108 44, 114 26, 126 28 C 134 30, 126 52, 138 48 C 150 44, 162 28, 174 36 C 182 42, 194 34, 204 32"
          stroke={strokeColor}
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 28 60 C 74 53, 136 50, 194 53"
          stroke="#6C9EFF"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  const animationProps =
    trigger === 'mount'
      ? {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
        }
      : {
          initial: { pathLength: 0, opacity: 0 },
          whileInView: { pathLength: 1, opacity: 1 },
          viewport: { once: true, amount: 0.5 },
        };

  return (
    <svg
      viewBox="0 0 220 72"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <motion.path
        d="M 18 46 C 14 24, 38 14, 48 26 C 56 36, 30 56, 44 54 C 58 52, 68 30, 82 34 C 92 37, 84 52, 96 48 C 108 44, 114 26, 126 28 C 134 30, 126 52, 138 48 C 150 44, 162 28, 174 36 C 182 42, 194 34, 204 32"
        stroke={strokeColor}
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        transition={mainStrokeTransition}
        {...animationProps}
      />
      <motion.path
        d="M 28 60 C 74 53, 136 50, 194 53"
        stroke="#6C9EFF"
        strokeWidth="1.35"
        strokeLinecap="round"
        transition={accentStrokeTransition}
        {...animationProps}
      />
    </svg>
  );
}
