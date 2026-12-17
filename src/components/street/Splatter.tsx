import React, { useMemo } from 'react';
import { PAINT_HEX, PaintColor } from '../../lib/paint';
import { seededRandom } from '../../lib/random';

interface SplatterProps {
  color: PaintColor;
  seed?: number;
  className?: string;
}

/** A thrown-paint splat: an irregular blob with satellite droplets and streaks. */
export const Splatter: React.FC<SplatterProps> = ({ color, seed = 3, className = '' }) => {
  const fill = PAINT_HEX[color];

  const { body, drops } = useMemo(() => {
    const rnd = seededRandom(seed);
    const points = 18;
    const coords = Array.from({ length: points }, (_, i) => {
      const angle = (i / points) * Math.PI * 2;
      const radius = 26 + rnd() * 16;
      return [50 + Math.cos(angle) * radius, 50 + Math.sin(angle) * radius];
    });
    // Smooth closed curve through the points (midpoint quadratic smoothing).
    const mid = (a: number[], b: number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const start = mid(coords[points - 1], coords[0]);
    let d = `M${start[0].toFixed(1)} ${start[1].toFixed(1)}`;
    coords.forEach((p, i) => {
      const m = mid(p, coords[(i + 1) % points]);
      d += ` Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`;
    });
    const drops = Array.from({ length: 12 }, () => {
      const angle = rnd() * Math.PI * 2;
      const dist = 46 + rnd() * 32;
      return {
        x: 50 + Math.cos(angle) * dist,
        y: 50 + Math.sin(angle) * dist,
        r: 1.2 + rnd() * 4.5,
        stretch: 1 + rnd() * 1.6,
        angle: (angle * 180) / Math.PI,
      };
    });
    return { body: `${d} Z`, drops };
  }, [seed]);

  return (
    <svg
      viewBox="-30 -30 160 160"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <path d={body} fill={fill} />
      {drops.map((drop, i) => (
        <ellipse
          key={i}
          cx={drop.x}
          cy={drop.y}
          rx={drop.r * drop.stretch}
          ry={drop.r}
          fill={fill}
          transform={`rotate(${drop.angle} ${drop.x} ${drop.y})`}
        />
      ))}
    </svg>
  );
};
