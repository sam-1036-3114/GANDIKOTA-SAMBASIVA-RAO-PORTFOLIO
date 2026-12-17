import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData, type WorkProject } from '../../data/portfolio';
import { EDITORIAL_EASE, SCROLL_SPRING } from '../../lib/motion';
import { Eyebrow } from '../ui/Eyebrow';
import { MockupRenderer } from '../mockups/MockupRenderer';
import { ArcWipe } from '../motion/ArcWipe';
import { HologramCard } from '../ui/HologramSurface';

interface FeaturedProjectsProps {
  onSelectProject: (project: WorkProject) => void;
}

function FeaturedCaseCard({
  project,
  indexLabel,
  onSelect,
}: {
  project: WorkProject;
  indexLabel: string;
  onSelect: (project: WorkProject) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'center center'],
  });

  const smooth = useSpring(scrollYProgress, SCROLL_SPRING);
  const scale = useTransform(smooth, [0, 1], [0.96, 1]);
  const opacity = useTransform(smooth, [0, 0.7], [0.72, 1]);

  const actionHref = project.repoUrl ?? project.fallbackUrl;
  const actionLabel = project.repoUrl ? 'View Repository' : 'View GitHub Profile';

  return (
    <motion.article
      ref={cardRef}
      style={prefersReducedMotion ? undefined : { scale, opacity }}
    >
      <HologramCard
        tone="dark"
        className="rounded-3xl border border-[#38BDF8]/25 bg-gradient-to-br from-[#101C3D]/90 via-[#0A1124]/95 to-[#070A12] p-6 sm:p-10 md:p-12 elegant-frame-shadow-dark"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center justify-between gap-4 border-b border-white/12 pb-4">
              <span className="font-mono-meta text-xs uppercase tracking-[0.16em] text-[#38BDF8] tabular-nums">
                {indexLabel}
              </span>
              <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]">
                {project.year}
              </span>
            </div>

            <h3 className="font-serif-display text-3xl sm:text-4xl md:text-5xl leading-[1.04] text-[#F4F7FC]">
              {project.title}
            </h3>

            <p className="font-serif-display italic text-xl sm:text-2xl text-shaded-dark leading-snug">
              {project.italicTagline}
            </p>

            <p className="text-sm sm:text-[15px] text-[#94A3B8] leading-relaxed">
              {project.whatIBuilt}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {project.tags.map((tag, idx) => (
                <motion.span
                  key={tag}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.35,
                    ease: EDITORIAL_EASE,
                    delay: idx * 0.04,
                  }}
                  className="px-3 py-1 rounded-full border border-[#38BDF8]/25 bg-[#38BDF8]/[0.06] text-[11px] font-mono-meta tracking-[0.06em] text-[#F0E4C8]"
                >
                  {tag}
                </motion.span>
              ))}
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                onClick={() => onSelect(project)}
                data-cursor="View"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#38BDF8] via-[#6C9EFF] to-[#818CF8] text-[#070A12] font-mono-meta text-xs uppercase tracking-[0.14em] font-medium shadow-[0_10px_28px_-8px_rgba(56,189,248,0.55)] transition-opacity hover:opacity-95"
              >
                <span>Open Case Study</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
              </motion.button>

              <a
                href={actionHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-white/18 font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[#F0E4C8] hover:border-[#38BDF8] transition-colors"
              >
                <span>{actionLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 h-[290px] sm:h-[320px]">
            <MockupRenderer mockupKey={project.mockupKey} />
          </div>
        </div>
      </HologramCard>
    </motion.article>
  );
}

export function FeaturedProjects({ onSelectProject }: FeaturedProjectsProps) {
  const prefersReducedMotion = useReducedMotion();
  const featured = portfolioData.featuredProjectIds
    .map((id) => portfolioData.projects.find((p) => p.id === id))
    .filter((p): p is WorkProject => Boolean(p));

  return (
    <>
      <section
        id="projects"
        data-theme="dark"
        className="relative bg-gradient-to-b from-[#0B1328] via-[#0E1835] to-[#0B1328] text-[#F4F7FC] py-24 sm:py-32 px-5 sm:px-8 border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
            className="max-w-2xl mb-14"
          >
            <Eyebrow text="FEATURED CASE STUDIES" tone="dark" />
            <h2 className="mt-4 font-serif-display text-4xl sm:text-5xl md:text-6xl leading-[1.03] tracking-tight">
              Three builds, <span className="italic text-shaded-dark">up close</span>
            </h2>
          </motion.div>

          <div className="space-y-8 sm:space-y-12">
            {featured.map((project, idx) => (
              <FeaturedCaseCard
                key={project.id}
                project={project}
                indexLabel={`0${idx + 1} / 0${featured.length}`}
                onSelect={onSelectProject}
              />
            ))}
          </div>
        </div>
      </section>

      <ArcWipe fromColor="#0B1328" toColor="#F5F3EE" />
    </>
  );
}
