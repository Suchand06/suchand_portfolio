import Lenis from 'lenis';
import { prefersReducedMotion } from './env';

let lenis: Lenis | null = null;
let lockCount = 0;

/**
 * Starts Lenis inertial scrolling (skipped for reduced-motion users, who keep
 * native scrolling). Returns a cleanup function.
 */
export function initSmoothScroll(): () => void {
  if (prefersReducedMotion()) return () => {};

  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  if (lockCount > 0) lenis.stop();

  let frame = 0;
  const loop = (time: number) => {
    lenis?.raf(time);
    frame = requestAnimationFrame(loop);
  };
  frame = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(frame);
    lenis?.destroy();
    lenis = null;
  };
}

/** Smoothly scrolls to a section and moves keyboard focus there. */
export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;

  // The navbar clearance comes from `scroll-margin-top` on sections (index.css),
  // which both Lenis and native scrollIntoView honour.
  const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';
  if (lenis) lenis.scrollTo(id === 'home' ? 0 : target);
  else if (id === 'home') window.scrollTo({ top: 0, behavior });
  else target.scrollIntoView({ behavior, block: 'start' });

  // Move focus for keyboard & screen-reader users without a second jump.
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
  if (window.history?.replaceState) window.history.replaceState(null, '', `#${id}`);
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0);
  else window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
}

/** Reference-counted scroll lock shared by the preloader, menus and modals. */
export function lockScroll() {
  lockCount += 1;
  if (lockCount === 1) {
    lenis?.stop();
    document.documentElement.classList.add('scroll-locked');
  }
}

export function unlockScroll() {
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0) {
    lenis?.start();
    document.documentElement.classList.remove('scroll-locked');
  }
}
