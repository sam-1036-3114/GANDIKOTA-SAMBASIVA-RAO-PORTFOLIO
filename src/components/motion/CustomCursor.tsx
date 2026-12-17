import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

type CursorLabel = 'Explore' | 'Drag' | 'View' | 'Copy' | '';

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<CursorLabel>('');

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { stiffness: 420, damping: 32, mass: 0.45 });
  const springY = useSpring(cursorY, { stiffness: 420, damping: 32, mass: 0.45 });

  useEffect(() => {
    if (prefersReducedMotion) return;

    const pointerQuery = window.matchMedia('(pointer: fine)');
    const syncPointer = () => setEnabled(pointerQuery.matches && window.innerWidth >= 1024);
    syncPointer();

    pointerQuery.addEventListener('change', syncPointer);
    window.addEventListener('resize', syncPointer);

    return () => {
      pointerQuery.removeEventListener('change', syncPointer);
      window.removeEventListener('resize', syncPointer);
    };
  }, [prefersReducedMotion]);

  const active = enabled && !prefersReducedMotion;

  useEffect(() => {
    if (!active) return;

    const onPointerMove = (event: PointerEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      const tagged = target?.closest<HTMLElement>('[data-cursor]');
      const nextLabel = (tagged?.dataset.cursor as CursorLabel | undefined) ?? '';
      setLabel(nextLabel);
    };

    const onPointerLeave = () => {
      setVisible(false);
      setLabel('');
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [active, cursorX, cursorY]);

  if (!active || !visible) return null;

  const isPill = label !== '';

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[90] pointer-events-none select-none"
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
      }}
    >
      <motion.div
        animate={{
          scale: isPill ? 1 : 0.65,
          opacity: isPill ? 1 : 0.5,
        }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className={
          isPill
            ? 'px-3.5 py-1.5 rounded-full bg-[#6C9EFF] text-[#0A0D12] font-mono-meta text-[10px] tracking-[0.16em] uppercase font-medium shadow-sm'
            : 'w-3 h-3 rounded-full border border-[#6C9EFF]/70 bg-[#6C9EFF]/20'
        }
      >
        {isPill ? label : null}
      </motion.div>
    </motion.div>
  );
}
