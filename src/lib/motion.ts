export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export const SPRING_PRESET = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 28,
  mass: 0.8,
};

export const SCROLL_SPRING = {
  stiffness: 110,
  damping: 26,
  restDelta: 0.001,
};
