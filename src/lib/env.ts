const matches = (query: string) =>
  typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia(query).matches
    : false;

export const prefersReducedMotion = () => matches('(prefers-reduced-motion: reduce)');

/** True for mouse / trackpad users (the custom cursor is enabled only here). */
export const hasFinePointer = () => matches('(hover: hover) and (pointer: fine)');
