import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { EDITORIAL_EASE } from '../../lib/motion';
import { Eyebrow } from '../ui/Eyebrow';
import { SignatureSVG } from '../motion/SignatureSVG';

function formatIstClock(date: Date, timezone: string) {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: timezone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(date);
}

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function ContactFooter() {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.identity.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const currentYear = now.getFullYear();
  const clockText = formatIstClock(now, portfolioData.identity.timezone);

  return (
    <footer
      id="contact"
      data-theme="dark"
      className="relative bg-gradient-to-b from-[#070A12] via-[#0B1226] to-[#070A12] text-[#F4F7FC] pt-24 sm:pt-32 pb-10 px-5 sm:px-8 border-t border-white/10 overflow-hidden"
    >
      {/* Subtle rising bottom radial crimson-rage & azure spotlight */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[440px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 100%, rgba(255,46,76,0.22), rgba(56,189,248,0.14) 40%, rgba(129,140,248,0.08) 62%, transparent 78%)',
        }}
      />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
        className="relative z-10 max-w-4xl mx-auto text-center"
      >
        <Eyebrow text={portfolioData.contact.eyebrow} tone="dark" accent="rage" />

        <h2 className="mt-6 font-serif-display text-5xl sm:text-6xl md:text-7xl leading-[1.0] tracking-tight text-[#F4F7FC]">
          <span className="block">{portfolioData.contact.headlineLine1}</span>
          <span className="block mt-1">
            {portfolioData.contact.headlineLine2Before}
            <span className="italic text-rage-dark">
              {portfolioData.contact.headlineLine2Accent}
            </span>
          </span>
        </h2>

        {/* Copy + mailto pill bar */}
        <motion.div
          whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
          className="mt-10 inline-flex flex-wrap items-center justify-center gap-2 p-2 rounded-full border border-[#38BDF8]/30 bg-[#0B1328]/85 backdrop-blur-md elegant-frame-shadow-dark"
        >
          <button
            type="button"
            onClick={handleCopyEmail}
            data-cursor="Copy"
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full hover:bg-white/[0.06] transition-colors font-mono-meta text-xs sm:text-sm text-[#F4F7FC]"
          >
            <span>{portfolioData.identity.email}</span>
            {copied ? (
              <span className="inline-flex items-center gap-1 text-[#38BDF8] text-[11px] uppercase tracking-[0.12em]">
                <Check className="w-3.5 h-3.5" strokeWidth={1.8} />
                Copied
              </span>
            ) : (
              <Copy className="w-3.5 h-3.5 text-[#94A3B8]" strokeWidth={1.5} />
            )}
          </button>

          <a
            href={`mailto:${portfolioData.identity.email}`}
            aria-label="Send email"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-[#38BDF8] via-[#6C9EFF] to-[#818CF8] text-[#070A12] hover:opacity-90 transition-opacity"
          >
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
          </a>
        </motion.div>

        <div aria-live="polite" className="sr-only">
          {copied ? 'Email address copied to clipboard' : ''}
        </div>

        <div className="mt-12 flex justify-center text-[#F4F7FC]/85">
          <SignatureSVG trigger="view" className="w-40 h-12" />
        </div>
      </motion.div>

      {/* Micro-Footer */}
      <div className="relative z-10 max-w-7xl mx-auto mt-20 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono-meta uppercase tracking-[0.14em] text-[#94A3B8]">
        <div className="tabular-nums">
          © {currentYear} {portfolioData.contact.copyrightName}
        </div>

        <div className="flex items-center gap-5">
          <a
            href={portfolioData.identity.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="inline-flex items-center gap-1.5 hover:text-[#F3F4F6] transition-colors"
          >
            <GitHubIcon />
            <span>GitHub</span>
          </a>
          <a
            href={portfolioData.identity.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex items-center gap-1.5 hover:text-[#F3F4F6] transition-colors"
          >
            <LinkedInIcon />
            <span>LinkedIn</span>
          </a>
        </div>

        <div className="tabular-nums text-[#E8DFC8]">
          IST · {clockText}
        </div>
      </div>
    </footer>
  );
}
