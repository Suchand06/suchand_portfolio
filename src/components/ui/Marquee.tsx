import React from 'react';

interface MarqueeProps {
  items: React.ReactNode[];
  direction?: 'left' | 'right';
  /** Seconds for one full loop. */
  duration?: number;
  className?: string;
  separator?: React.ReactNode;
  /** How many times the item list repeats inside each half of the track. */
  repeat?: number;
}

/**
 * Infinite CSS ticker. The track holds two identical halves and is translated
 * by -50%, so the loop is seamless; `repeat` keeps each half wider than very
 * large screens. Pauses on hover; static for reduced-motion users.
 * Decorative only (aria-hidden): every item also appears in real content.
 */
export const Marquee: React.FC<MarqueeProps> = ({
  items,
  direction = 'left',
  duration = 32,
  className = '',
  separator,
  repeat = 2,
}) => {
  const half = (copy: number) =>
    Array.from({ length: repeat }).flatMap((_, r) =>
      items.map((item, i) => (
        <span key={`${copy}-${r}-${i}`} className="flex shrink-0 items-center">
          {item}
          {separator}
        </span>
      ))
    );

  return (
    <div className={`marquee overflow-hidden ${className}`} aria-hidden="true">
      <div
        className="marquee-track"
        data-direction={direction}
        style={{ '--duration': `${duration}s` } as React.CSSProperties}
      >
        {half(0)}
        {half(1)}
      </div>
    </div>
  );
};
