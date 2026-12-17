import type { CSSProperties } from 'react';

/** The spray-paint palette used across the site (mirrors the CSS tokens in index.css). */
export type PaintColor = 'pink' | 'yellow' | 'blue' | 'lime' | 'orange' | 'violet';

export const PAINT_COLORS: PaintColor[] = ['pink', 'yellow', 'blue', 'lime', 'orange', 'violet'];

export const PAINT_HEX: Record<PaintColor, string> = {
  pink: '#ff3d8b',
  yellow: '#ffd60a',
  blue: '#2f5bff',
  lime: '#a3f04b',
  orange: '#ff6b1a',
  violet: '#7c3aed',
};

/** Paints that need dark text on top for WCAG AA contrast. */
const NEEDS_DARK_TEXT: Record<PaintColor, boolean> = {
  pink: true,
  yellow: true,
  lime: true,
  orange: true,
  blue: false,
  violet: false,
};

export const paintVar = (color: PaintColor) => `var(--color-paint-${color})`;

export const onPaint = (color: PaintColor) =>
  NEEDS_DARK_TEXT[color] ? 'var(--color-ink)' : '#ffffff';

/**
 * Exposes a paint colour as `--accent` / `--accent-on` CSS variables so that
 * Tailwind utilities like `bg-(--accent)` and the `.btn-accent` class can use it.
 */
export function accentStyle(color: PaintColor, extra?: CSSProperties): CSSProperties {
  return {
    '--accent': paintVar(color),
    '--accent-on': onPaint(color),
    ...extra,
  } as CSSProperties;
}

/* --------------------------------------------------------------------------
 * Shared "spray can" colour — used by the custom cursor and the hero spray
 * canvas. Clicking empty space cycles through the palette.
 * ------------------------------------------------------------------------ */

const SPRAY_CYCLE: PaintColor[] = ['pink', 'yellow', 'blue', 'lime', 'orange'];
let sprayColor: PaintColor = 'pink';
const listeners = new Set<(color: PaintColor) => void>();

export const getSprayColor = () => sprayColor;

export function cycleSprayColor() {
  const index = SPRAY_CYCLE.indexOf(sprayColor);
  sprayColor = SPRAY_CYCLE[(index + 1) % SPRAY_CYCLE.length];
  listeners.forEach((listener) => listener(sprayColor));
}

export function subscribeSprayColor(listener: (color: PaintColor) => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
