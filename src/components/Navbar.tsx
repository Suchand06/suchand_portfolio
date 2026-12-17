import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, FileText, Github, Linkedin, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';
import { lockScroll, scrollToSection, unlockScroll } from '../lib/smoothScroll';

interface NavbarProps {
  activeSection: string;
  onOpenResume: () => void;
}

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
      <div className="relative flex w-full max-w-[1180px] items-center justify-between gap-2 border-2 border-ink bg-chalk/95 p-1.5 shadow-hard backdrop-blur-sm">
        {/* Brand tag */}
        <a
          href="#home"
          onClick={(e) => go(e, 'home')}
          aria-label={`${PERSONAL_INFO.fullName} — back to top`}
          className="group relative flex h-10 shrink-0 items-center gap-1.5 bg-ink px-3 text-paper"
        >
          <span className="font-display text-xl leading-none tracking-tight">{PERSONAL_INFO.brand}</span>
          <span
            aria-hidden="true"
            className="mb-0.5 h-3.5 w-1.5 self-end bg-paper [animation:blink_1.1s_steps(1)_infinite] group-hover:w-2.5"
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
                      isActive ? 'text-paper' : 'text-ink hover:bg-ink/[0.06]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 bg-ink"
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
          >
            <Github className="h-4 w-4" />
          </a>
          <button type="button" onClick={onOpenResume} className="btn btn-solid btn-sm hidden sm:inline-flex">
            <FileText className="h-3.5 w-3.5" />
            Resume
          </button>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="btn btn-sm lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>

        {/* Scroll progress */}
        <motion.div
          aria-hidden="true"
          className="absolute -bottom-[2px] left-[-2px] right-[-2px] h-[3px] origin-left bg-ink"
          style={{ scaleX: progress }}
        />
      </div>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="theme-dark fixed inset-0 -z-10 overflow-y-auto lg:hidden"
            data-lenis-prevent
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <div aria-hidden="true" className="bg-grid-dark pointer-events-none absolute inset-0" />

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
                      className="group flex items-baseline gap-4 border-b border-(--line) py-2"
                    >
                      <span className="label-mono w-6 shrink-0 text-ash">{String(i + 1).padStart(2, '0')}</span>
                      <span
                        className={`font-display min-w-0 text-[clamp(1.9rem,9.4vw,4.5rem)] transition-colors group-hover:text-paper ${
                          highlighted === item.id ? 'text-paper' : 'text-ash'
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
                  className="btn btn-light"
                >
                  <FileText className="h-4 w-4" />
                  Resume
                </button>
                <a
                  href={PERSONAL_INFO.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost-dark"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PERSONAL_INFO.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost-dark"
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
