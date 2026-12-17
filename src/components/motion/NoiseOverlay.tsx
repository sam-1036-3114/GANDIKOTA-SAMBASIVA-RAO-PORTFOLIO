export function NoiseOverlay() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[70] pointer-events-none opacity-[0.025]"
    >
      <svg className="w-full h-full">
        <filter id="editorial-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#editorial-grain)" />
      </svg>
    </div>
  );
}
