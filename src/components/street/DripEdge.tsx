import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { PAINT_HEX, PaintColor } from '../../lib/paint';
import { seededRandom } from '../../lib/random';

interface DripEdgeProps {
  /** A paint colour or any CSS colour (e.g. the asphalt hex). */
  color: PaintColor | string;
  seed?: number;
  count?: number;
  minLength?: number;
  maxLength?: number;
  className?: string;
}

/** One drip: a stem that fillets out of the paint edge and ends in a round bead. */
function dripPath(w: number, len: number) {
  const r = w * 0.42;
  const left = w * 0.22;
  const right = w * 0.78;
  const neck = Math.min(9, len * 0.2);
  const beadY = Math.max(neck + 1, len - r * 1.75);
  return [
    `M0 0 H${w}`,
    `Q${right} 0 ${right} ${neck}`,
    `V${beadY}`,
    `A${r} ${r} 0 1 1 ${left} ${beadY}`,
    `V${neck}`,
    `Q${left} 0 0 0 Z`,
  ].join(' ');
}

/**
 * Paint drips hanging off the bottom edge of a coloured section into the next
 * one. Place inside a `relative` section; the drips grow when scrolled into view.
 */
export const DripEdge: React.FC<DripEdgeProps> = ({
  color,
  seed = 7,
  count = 16,
  minLength = 22,
  maxLength = 120,
  className = '',
}) => {
  const fill = color in PAINT_HEX ? PAINT_HEX[color as PaintColor] : color;

  const drips = useMemo(() => {
    const rnd = seededRandom(seed);
    return Array.from({ length: count }, (_, i) => {
      const w = 10 + rnd() * 16;
      return {
        left: ((i + 0.1 + rnd() * 0.8) / count) * 100,
        w,
        len: minLength + Math.pow(rnd(), 1.7) * (maxLength - minLength),
        delay: rnd() * 0.5,
        // hide every third drip on small screens to keep the edge airy
        mobileHidden: i % 3 === 1,
      };
    });
  }, [seed, count, minLength, maxLength]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-full z-20 h-0 ${className}`}
    >
      {drips.map((d, i) => (
        <motion.svg
          key={i}
          width={d.w}
          height={d.len}
          viewBox={`0 0 ${d.w} ${d.len}`}
          className={`absolute top-0 -mt-px ${d.mobileHidden ? 'hidden sm:block' : ''}`}
          style={{ left: `calc(${d.left}% - ${d.w / 2}px)`, originY: 0 }}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: '0px 0px -5% 0px' }}
          transition={{ duration: 1.2 + d.delay, delay: 0.15 + d.delay, ease: [0.3, 0.9, 0.35, 1] }}
        >
          <path d={dripPath(d.w, d.len)} fill={fill} />
        </motion.svg>
      ))}
    </div>
  );
};
