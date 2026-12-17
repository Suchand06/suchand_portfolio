import React, { useId, useMemo } from 'react';
import { PAINT_HEX, PaintColor } from '../../lib/paint';
import { seededRandom } from '../../lib/random';

interface SprayBlobProps {
  color: PaintColor;
  className?: string;
  /** Changes the overspray speckle pattern. */
  seed?: number;
  speckles?: number;
  style?: React.CSSProperties;
}

/**
 * A soft-edged spray-paint burst: layered radial gradients for the misted core
 * plus seeded overspray speckles. Pure SVG, no filters (cheap to render).
 */
export const SprayBlob: React.FC<SprayBlobProps> = ({
  color,
  className = '',
  seed = 1,
  speckles = 70,
  style,
}) => {
  const gradientId = `spray-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const fill = PAINT_HEX[color];

  const { dots, lobes } = useMemo(() => {
    const rnd = seededRandom(seed);
    const lobes = Array.from({ length: 3 }, () => ({
      cx: 100 + (rnd() - 0.5) * 34,
      cy: 100 + (rnd() - 0.5) * 34,
      r: 52 + rnd() * 22,
    }));
    const dots = Array.from({ length: speckles }, () => {
      const angle = rnd() * Math.PI * 2;
      const dist = 56 + Math.pow(rnd(), 0.8) * 42;
      return {
        x: 100 + Math.cos(angle) * dist,
        y: 100 + Math.sin(angle) * dist,
        r: 0.5 + rnd() * 2,
        o: 0.3 + rnd() * 0.6,
      };
    });
    return { dots, lobes };
  }, [seed, speckles]);

  return (
    <svg
      viewBox="0 0 200 200"
      className={`pointer-events-none select-none ${className}`}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={gradientId}>
          <stop offset="0%" stopColor={fill} stopOpacity="1" />
          <stop offset="48%" stopColor={fill} stopOpacity="0.95" />
          <stop offset="72%" stopColor={fill} stopOpacity="0.5" />
          <stop offset="100%" stopColor={fill} stopOpacity="0" />
        </radialGradient>
      </defs>
      {lobes.map((l, i) => (
        <circle key={i} cx={l.cx} cy={l.cy} r={l.r} fill={`url(#${gradientId})`} />
      ))}
      {dots.map((d, i) => (
        <circle key={`d${i}`} cx={d.x} cy={d.y} r={d.r} fill={fill} opacity={d.o} />
      ))}
    </svg>
  );
};
