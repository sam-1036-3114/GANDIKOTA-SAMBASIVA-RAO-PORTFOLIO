import { useCallback, useEffect, useRef, useState } from 'react';
import Matter from 'matter-js';
import { useReducedMotion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { portfolioData, type SkillBubbleTone } from '../../data/portfolio';
import { Eyebrow } from '../ui/Eyebrow';
import { ArcWipe } from '../motion/ArcWipe';

interface BubbleSpec {
  id: string;
  label: string;
  tone: SkillBubbleTone;
  width: number;
  height: number;
}

const MAX_VELOCITY = 16;

const TONE_CLASSES: Record<SkillBubbleTone, string> = {
  blue: 'bg-gradient-to-br from-[#38BDF8] via-[#6C9EFF] to-[#818CF8] text-[#070A12] border border-[#9BBDFD]/60 shadow-[0_10px_24px_-8px_rgba(56,189,248,0.55)] font-medium',
  navy: 'bg-gradient-to-br from-[#132347] via-[#0B1328] to-[#070A12] text-[#F4F7FC] border border-[#38BDF8]/35 shadow-[0_12px_26px_-10px_rgba(15,23,42,0.55)]',
  outline:
    'bg-white/75 backdrop-blur-sm text-[#0F172A] border border-[#2563EB]/30 shadow-[0_8px_20px_-10px_rgba(37,99,235,0.28)]',
};

const BUBBLE_SPECS: BubbleSpec[] = portfolioData.skills.bubbles.map((item) => {
  const estimatedWidth = Math.max(104, Math.min(206, item.label.length * 10 + 44));
  return {
    id: item.id,
    label: item.label,
    tone: item.tone,
    width: estimatedWidth,
    height: 46,
  };
});

export function SkillsPlayground() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const pitRef = useRef<HTMLDivElement>(null);
  const bubbleElementsRef = useRef<Record<string, HTMLDivElement | null>>({});

  const [isCompactViewport, setIsCompactViewport] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [tossToken, setTossToken] = useState(0);

  useEffect(() => {
    const syncViewport = () => setIsCompactViewport(window.innerWidth < 640);
    syncViewport();
    window.addEventListener('resize', syncViewport);
    return () => window.removeEventListener('resize', syncViewport);
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || hasEntered) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasEntered]);

  const useStaticFallback = Boolean(prefersReducedMotion) || isCompactViewport;

  useEffect(() => {
    if (useStaticFallback || !hasEntered) return;
    const container = pitRef.current;
    if (!container) return;

    const { Engine, World, Bodies, Body, Events, Mouse, MouseConstraint, Runner } = Matter;

    const engine = Engine.create({
      gravity: { x: 0, y: 0.92, scale: 0.001 },
    });

    let width = container.clientWidth;
    let height = container.clientHeight;
    const wallThickness = 80;

    const createBoundaries = (w: number, h: number) => [
      Bodies.rectangle(w / 2, h + wallThickness / 2, w + wallThickness * 2, wallThickness, {
        isStatic: true,
        restitution: 0.5,
      }),
      Bodies.rectangle(w / 2, -wallThickness * 2, w + wallThickness * 2, wallThickness, {
        isStatic: true,
      }),
      Bodies.rectangle(-wallThickness / 2, h / 2, wallThickness, h * 2, {
        isStatic: true,
        restitution: 0.5,
      }),
      Bodies.rectangle(w + wallThickness / 2, h / 2, wallThickness, h * 2, {
        isStatic: true,
        restitution: 0.5,
      }),
    ];

    let boundaries = createBoundaries(width, height);
    World.add(engine.world, boundaries);

    const cols = Math.max(3, Math.floor(width / 170));
    const bodies = BUBBLE_SPECS.map((spec, index) => {
      const col = index % cols;
      const row = Math.floor(index / cols);
      const jitterX = ((index * 37) % 44) - 22;
      const x = Math.max(
        spec.width / 2 + 12,
        Math.min(width - spec.width / 2 - 12, ((col + 0.5) / cols) * width + jitterX),
      );
      const y = 32 + row * 58;

      const body = Bodies.rectangle(x, y, spec.width, spec.height, {
        chamfer: { radius: spec.height / 2 },
        restitution: 0.52,
        friction: 0.16,
        frictionAir: 0.015,
        density: 0.0018,
      });

      Body.setAngularVelocity(body, (((index % 5) - 2) * 0.012));
      return { spec, body };
    });

    World.add(
      engine.world,
      bodies.map((item) => item.body),
    );

    const mouse = Mouse.create(container);
    // Allow page scroll wheel to pass through cleanly instead of being hijacked
    const mouseAny = mouse as unknown as {
      mousewheel?: EventListener;
      element: HTMLElement;
    };
    if (mouseAny.mousewheel) {
      mouseAny.element.removeEventListener('wheel', mouseAny.mousewheel);
      mouseAny.element.removeEventListener('DOMMouseScroll', mouseAny.mousewheel);
    }

    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.22,
        render: { visible: false },
      },
    });
    World.add(engine.world, mouseConstraint);

    const clampVelocities = () => {
      for (const { body } of bodies) {
        const vx = body.velocity.x;
        const vy = body.velocity.y;
        const speed = Math.hypot(vx, vy);
        if (speed > MAX_VELOCITY) {
          const factor = MAX_VELOCITY / speed;
          Body.setVelocity(body, { x: vx * factor, y: vy * factor });
        }
      }
    };
    Events.on(engine, 'beforeUpdate', clampVelocities);

    const resizeObserver = new ResizeObserver(() => {
      const nextWidth = container.clientWidth;
      const nextHeight = container.clientHeight;
      if (nextWidth === width && nextHeight === height) return;
      width = nextWidth;
      height = nextHeight;

      World.remove(engine.world, boundaries);
      boundaries = createBoundaries(width, height);
      World.add(engine.world, boundaries);

      for (const { spec, body } of bodies) {
        const clampedX = Math.max(
          spec.width / 2 + 8,
          Math.min(width - spec.width / 2 - 8, body.position.x),
        );
        const clampedY = Math.max(
          spec.height / 2 + 8,
          Math.min(height - spec.height / 2 - 8, body.position.y),
        );
        if (clampedX !== body.position.x || clampedY !== body.position.y) {
          Body.setPosition(body, { x: clampedX, y: clampedY });
        }
      }
    });
    resizeObserver.observe(container);

    const runner = Runner.create();
    Runner.run(runner, engine);

    let rafId = 0;
    const syncDomTransforms = () => {
      for (const { spec, body } of bodies) {
        const el = bubbleElementsRef.current[spec.id];
        if (!el) continue;
        const x = body.position.x - spec.width / 2;
        const y = body.position.y - spec.height / 2;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${body.angle.toFixed(4)}rad)`;
      }
      rafId = window.requestAnimationFrame(syncDomTransforms);
    };
    rafId = window.requestAnimationFrame(syncDomTransforms);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      Events.off(engine, 'beforeUpdate', clampVelocities);
      Runner.stop(runner);
      World.clear(engine.world, false);
      Engine.clear(engine);
    };
  }, [hasEntered, tossToken, useStaticFallback]);

  const handleReset = useCallback(() => {
    setTossToken((prev) => prev + 1);
  }, []);

  const { eyebrow, headlineParts, hint } = portfolioData.skills;

  return (
    <>
      <section
        id="skills"
        ref={sectionRef}
        data-theme="light"
        className="relative bg-gradient-to-b from-[#F5F3EE] via-[#F2F4F9] to-[#F5F3EE] text-[#0F172A] py-20 sm:py-28 px-5 sm:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-[#0F172A]/12">
            <div>
              <Eyebrow text={eyebrow} tone="light" />
              <h2 className="mt-4 font-serif-display text-4xl sm:text-5xl md:text-6xl leading-[1.03] tracking-tight">
                {headlineParts.before}
                <span className="italic text-shaded-light">{headlineParts.accent}</span>
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#526071]">
                {hint}
              </span>
              {!useStaticFallback && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#111827]/20 font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#111827] hover:border-[#6C9EFF] hover:bg-[#6C9EFF]/15 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Reset / Toss</span>
                </button>
              )}
            </div>
          </div>

          {useStaticFallback ? (
            <div className="mt-8 rounded-3xl border border-[#111827]/12 bg-[#EEF1F7]/50 p-6 flex flex-wrap gap-3">
              {BUBBLE_SPECS.map((spec) => (
                <span
                  key={spec.id}
                  className={`inline-flex items-center justify-center px-4 py-2.5 rounded-full font-mono-meta text-xs uppercase tracking-[0.1em] ${TONE_CLASSES[spec.tone]}`}
                >
                  {spec.label}
                </span>
              ))}
            </div>
          ) : (
            <div
              ref={pitRef}
              data-cursor="Drag"
              style={{ touchAction: 'pan-y' }}
              className="relative mt-8 h-[420px] md:h-[460px] w-full rounded-3xl border border-[#111827]/12 bg-[#EEF1F7]/55 overflow-hidden select-none cursor-grab active:cursor-grabbing"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-4 text-center font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#526071]/60 pointer-events-none"
              >
                20 Core Capabilities · Rigid-Body Arena
              </div>

              {BUBBLE_SPECS.map((spec) => (
                <div
                  key={spec.id}
                  ref={(el) => {
                    bubbleElementsRef.current[spec.id] = el;
                  }}
                  style={{
                    width: `${spec.width}px`,
                    height: `${spec.height}px`,
                    transform: 'translate3d(-999px, -999px, 0)',
                  }}
                  className={`absolute top-0 left-0 rounded-full flex items-center justify-center font-mono-meta text-xs uppercase tracking-[0.08em] will-change-transform ${TONE_CLASSES[spec.tone]}`}
                >
                  {spec.label}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <ArcWipe fromColor="#F5F3EE" toColor="#EDF2FA" />
    </>
  );
}
