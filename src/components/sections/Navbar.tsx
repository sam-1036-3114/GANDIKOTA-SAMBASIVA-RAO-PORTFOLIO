import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { EDITORIAL_EASE } from '../../lib/motion';

export function Navbar() {
  const prefersReducedMotion = useReducedMotion();
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [activeHref, setActiveHref] = useState<string>('#about');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('section[data-theme], footer[data-theme]'),
    );
    if (sections.length === 0) return;

    const handleScroll = () => {
      const probeY = 64;
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          const nextTheme = section.dataset.theme === 'light' ? 'light' : 'dark';
          setTheme(nextTheme);
          if (section.id) {
            setActiveHref(`#${section.id}`);
          }
          break;
        }
      }
    };

    const observer = new IntersectionObserver(handleScroll, {
      rootMargin: '-64px 0px -85% 0px',
      threshold: 0,
    });

    sections.forEach((section) => observer.observe(section));
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const isLight = theme === 'light';

  const handleNavClick = (href: string) => {
    setActiveHref(href);
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 backdrop-blur-md border-b ${
        isLight
          ? 'bg-[#EEF1F7]/80 border-[#111827]/10 text-[#111827]'
          : 'bg-[#0A0D12]/75 border-white/10 text-[#F3F4F6]'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between"
      >
        <a
          href="#top"
          className="font-serif-display uppercase text-base sm:text-lg md:text-xl tracking-[0.08em] leading-none truncate max-w-[75vw] sm:max-w-none"
        >
          {portfolioData.identity.fullName}
        </a>

        <ul className="hidden md:flex items-center gap-7">
          {portfolioData.navLinks.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <li key={item.href} className="relative">
                <a
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`font-mono-meta text-[11px] uppercase tracking-[0.14em] transition-colors py-1 block ${
                    isActive
                      ? isLight
                        ? 'text-[#111827]'
                        : 'text-[#F3F4F6]'
                      : isLight
                        ? 'text-[#526071] hover:text-[#111827]'
                        : 'text-[#94A3B8] hover:text-[#F3F4F6]'
                  }`}
                >
                  {item.label}
                </a>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-dot"
                    transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: EDITORIAL_EASE }}
                    className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#6C9EFF]"
                  />
                )}
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 rounded-full border border-current/20"
        >
          {menuOpen ? (
            <X className="w-4 h-4" strokeWidth={1.5} />
          ) : (
            <Menu className="w-4 h-4" strokeWidth={1.5} />
          )}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: EDITORIAL_EASE }}
            className={`md:hidden overflow-hidden border-t ${
              isLight
                ? 'bg-[#EEF1F7]/95 border-[#111827]/10 text-[#111827]'
                : 'bg-[#0A0D12]/95 border-white/10 text-[#F3F4F6]'
            }`}
          >
            <ul className="px-6 py-4 space-y-3">
              {portfolioData.navLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => handleNavClick(item.href)}
                    className="block py-1 font-mono-meta text-xs uppercase tracking-[0.16em]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
