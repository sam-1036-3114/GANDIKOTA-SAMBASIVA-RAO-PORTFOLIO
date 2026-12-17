import { motion, useReducedMotion } from 'framer-motion';
import { EDITORIAL_EASE } from '../../lib/motion';

interface OdometerCounterProps {
  value: string;
  className?: string;
}

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

export function OdometerCounter({ value, className = '' }: OdometerCounterProps) {
  const prefersReducedMotion = useReducedMotion();
  const characters = value.split('');

  return (
    <div
      className={`inline-flex items-baseline font-serif-display tabular-nums leading-none ${className}`}
      aria-label={value}
    >
      {characters.map((char, idx) => {
        const isDigit = /^[0-9]$/.test(char);

        if (!isDigit || prefersReducedMotion) {
          return (
            <span key={`${idx}-${char}`} className="inline-block">
              {char}
            </span>
          );
        }

        const digitIndex = parseInt(char, 10);

        return (
          <span
            key={idx}
            aria-hidden="true"
            className="relative inline-block h-[1em] overflow-hidden align-baseline"
          >
            <motion.span
              className="flex flex-col"
              initial={{ y: '0%' }}
              animate={{ y: `-${digitIndex * 10}%` }}
              transition={{
                duration: 0.75,
                ease: EDITORIAL_EASE,
                delay: idx * 0.05,
              }}
            >
              {DIGITS.map((d) => (
                <span key={d} className="h-[1em] leading-none block">
                  {d}
                </span>
              ))}
            </motion.span>
          </span>
        );
      })}
    </div>
  );
}
