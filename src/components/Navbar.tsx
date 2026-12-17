import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, FileText, Github, Linkedin, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';
import { PaintColor, accentStyle } from '../lib/paint';
import { lockScroll, scrollToSection, unlockScroll } from '../lib/smoothScroll';
import { SprayBlob } from './street/SprayBlob';

interface NavbarProps {
  activeSection: string;
  onOpenResume: () => void;
}

/** Each section owns a paint colour; the active nav pill takes it on. */
export const SECTION_COLORS: Record<string, PaintColor> = {
  home: 'yellow',
  about: 'blue',
  education: 'pink',
  skills: 'lime',
  projects: 'orange',
  achievements: 'violet',
  contact: 'pink',
};

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onOpenResume }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  // Section picked from the mobile menu, scrolled to once the menu's scroll lock is released.
  const pendingTarget = useRef<string | null>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });

  // "Beyond the code" lives under the Achievements tab.
  const highlighted = activeSection === 'beyond' ? 'achievements' : activeSection;

  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (menuOpen) {
      pendingTarget.current = id;
      setMenuOpen(false);
    } else {
      scrollToSection(id);
    }
  };

  // Mobile menu: lock scroll, close on Escape; on close either jump to the
  // chosen section (which takes focus) or return focus to the toggle.
  useEffect(() => {
    if (!menuOpen) return;
    lockScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    const toggle = menuButtonRef.current;
    return () => {
      window.removeEventListener('keydown', onKey);
      unlockScroll();
      const target = pendingTarget.current;
      pendingTarget.current = null;
      if (target) scrollToSection(target);
      else toggle?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  return (
    <header className="no-print fixed inset-x-0 top-3 z-[800] flex justify-center px-3 sm:top-4 sm:px-5">
      <div className="relative flex w-full max-w-[1180px] items-center justify-between gap-2 border-2 border-ink bg-paper/95 p-1.5 shadow-hard backdrop-blur-sm">
        {/* Brand tag */}
        <a
          href="#home"
          onClick={(e) => go(e, 'home')}
          aria-label={`${PERSONAL_INFO.fullName} — back to top`}
          className="group relative flex shrink-0 items-center gap-2 bg-ink px-3 py-1.5 text-paint-yellow transition-transform duration-200 hover:-rotate-3"
        >
          <span className="font-tag text-2xl leading-none">{PERSONAL_INFO.brand}</span>
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-paint-pink transition-transform duration-300 group-hover:scale-150"
          />
        </a>

        {/* Desktop links */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => {
              const isActive = highlighted === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => go(e, item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`label-mono relative block px-3 py-2.5 transition-colors xl:px-3.5 ${
                      isActive ? 'text-(--accent-on)' : 'text-ink hover:bg-ink/[0.06]'
                    }`}
                    style={accentStyle(SECTION_COLORS[item.id])}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 border-2 border-ink bg-(--accent)"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={PERSONAL_INFO.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (opens in a new tab)"
            className="icon-btn hidden h-10 w-10 sm:inline-flex"
            style={{ '--hover-bg': 'var(--color-paint-lime)' } as React.CSSProperties}
          >
            <Github className="h-4 w-4" />
          </a>
          <button type="button" onClick={onOpenResume} className="btn btn-ink btn-sm hidden sm:inline-flex">
            <FileText className="h-3.5 w-3.5" />
            Resume
          </button>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="btn btn-yellow btn-sm lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>

        {/* Paint-stripe scroll progress */}
        <motion.div
          aria-hidden="true"
          className="absolute -bottom-[6px] left-[-2px] right-[-2px] h-[4px] origin-left"
          style={{
            scaleX: progress,
            backgroundImage:
              'linear-gradient(90deg, var(--color-paint-pink), var(--color-paint-yellow), var(--color-paint-lime), var(--color-paint-blue), var(--color-paint-violet))',
          }}
        />
      </div>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 -z-10 overflow-y-auto bg-paint-pink lg:hidden"
            data-lenis-prevent
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="bg-grain absolute inset-0 opacity-20 mix-blend-multiply" />
              <SprayBlob color="yellow" seed={8} className="absolute -left-20 bottom-10 w-[90vw] max-w-[520px]" />
              <SprayBlob color="blue" seed={2} className="absolute -right-24 top-1/3 w-[60vw] max-w-[380px] opacity-80" />
            </div>

            <nav aria-label="Mobile" className="relative flex min-h-full flex-col justify-between px-6 pb-10 pt-28">
              <ul className="space-y-1">
                {NAV_ITEMS.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => go(e, item.id)}
                      aria-current={highlighted === item.id ? 'location' : undefined}
                      className="group flex items-baseline gap-4 py-1 text-ink"
                    >
                      <span className="label-mono w-6 opacity-60">{String(i + 1).padStart(2, '0')}</span>
                      <span
                        className={`font-poster text-[clamp(2.1rem,10.5vw,4.5rem)] transition-colors group-hover:text-paper ${
                          highlighted === item.id ? 'text-paper' : ''
                        }`}
                      >
                        {item.label}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenResume();
                  }}
                  className="btn btn-ink"
                >
                  <FileText className="h-4 w-4" />
                  Resume
                </button>
                <a
                  href={PERSONAL_INFO.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-yellow"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PERSONAL_INFO.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
