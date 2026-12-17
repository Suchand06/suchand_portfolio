import React from 'react';
import { PaintColor, accentStyle } from '../../lib/paint';

type StickerShape = 'pill' | 'circle' | 'rect' | 'burst';

interface StickerProps {
  color: PaintColor;
  shape?: StickerShape;
  rotate?: number;
  className?: string;
  children: React.ReactNode;
}

const BURST_POINTS = (() => {
  const spikes = 14;
  const pts: string[] = [];
  for (let i = 0; i < spikes * 2; i++) {
    const radius = i % 2 === 0 ? 48 : 40;
    const angle = (Math.PI * i) / spikes - Math.PI / 2;
    pts.push(`${(50 + radius * Math.cos(angle)).toFixed(2)},${(50 + radius * Math.sin(angle)).toFixed(2)}`);
  }
  return pts.join(' ');
})();

/** Die-cut vinyl sticker: thick ink outline, hard shadow, slight rotation. */
export const Sticker: React.FC<StickerProps> = ({
  color,
  shape = 'pill',
  rotate = 0,
  className = '',
  children,
}) => {
  const style = accentStyle(color, { rotate: `${rotate}deg` });

  if (shape === 'burst') {
    return (
      <div
        className={`relative inline-grid place-items-center text-(--accent-on) ${className}`}
        style={style}
      >
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
          <polygon points={BURST_POINTS} fill="var(--color-ink)" transform="translate(3 3)" />
          <polygon
            points={BURST_POINTS}
            fill="var(--accent)"
            stroke="var(--color-ink)"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
        <div className="relative z-10 text-center">{children}</div>
      </div>
    );
  }

  const shapeClass =
    shape === 'circle'
      ? 'rounded-full aspect-square grid place-items-center text-center'
      : shape === 'rect'
        ? 'rounded-md'
        : 'rounded-full';

  return (
    <div
      className={`border-2 border-ink bg-(--accent) text-(--accent-on) shadow-hard-sm ${shapeClass} ${className}`}
      style={style}
    >
      {children}
    </div>
  );
};
