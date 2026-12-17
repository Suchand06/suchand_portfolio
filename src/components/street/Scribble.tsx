import React from 'react';
import { motion } from 'motion/react';
import { PAINT_HEX, PaintColor } from '../../lib/paint';

type ScribbleVariant = 'underline' | 'circle' | 'arrow' | 'crown' | 'spark' | 'zigzag';

const SCRIBBLES: Record<ScribbleVariant, { viewBox: string; paths: string[] }> = {
  underline: {
    viewBox: '0 0 200 40',
    paths: ['M4 22 C 44 12, 86 30, 128 18 S 182 14, 196 20', 'M18 33 C 70 26, 128 36, 188 28'],
  },
  circle: {
    viewBox: '0 0 200 100',
    paths: [
      'M164 20 C 124 2, 44 6, 16 38 C -6 66, 54 98, 118 92 C 178 86, 204 52, 176 26 C 156 10, 112 8, 86 14',
    ],
  },
  arrow: {
    viewBox: '0 0 120 80',
    paths: ['M6 8 C 24 54, 62 70, 106 54', 'M88 40 L108 53 L88 66'],
  },
  crown: {
    viewBox: '0 0 100 64',
    paths: ['M10 56 L16 18 L34 40 L50 8 L66 40 L84 18 L90 56 Z', 'M14 50 H86'],
  },
  spark: {
    viewBox: '0 0 100 100',
    paths: ['M50 6 V36', 'M50 64 V94', 'M6 50 H36', 'M64 50 H94', 'M22 22 L38 38', 'M62 62 L78 78', 'M78 22 L62 38', 'M38 62 L22 78'],
  },
  zigzag: {
    viewBox: '0 0 160 24',
    paths: ['M2 18 L18 4 L34 18 L50 4 L66 18 L82 4 L98 18 L114 4 L130 18 L146 4 L158 14'],
  },
};

interface ScribbleProps {
  variant: ScribbleVariant;
  color?: PaintColor | 'ink' | 'paper';
  className?: string;
  strokeWidth?: number;
  delay?: number;
  /** Stretch to the container instead of keeping proportions (underlines). */
  stretch?: boolean;
}

/** Hand-drawn marker doodles that draw themselves in when scrolled into view. */
export const Scribble: React.FC<ScribbleProps> = ({
  variant,
  color = 'pink',
  className = '',
  strokeWidth = 5,
  delay = 0,
  stretch = false,
}) => {
  const { viewBox, paths } = SCRIBBLES[variant];
  const stroke =
    color === 'ink' ? 'var(--color-ink)' : color === 'paper' ? 'var(--color-paper)' : PAINT_HEX[color];

  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio={stretch ? 'none' : 'xMidYMid meet'}
      className={`pointer-events-none overflow-visible ${className}`}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect={stretch ? 'non-scaling-stroke' : undefined}
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{
            pathLength: { duration: 0.8, delay: delay + i * 0.18, ease: [0.65, 0, 0.35, 1] },
            opacity: { duration: 0.01, delay: delay + i * 0.18 },
          }}
        />
      ))}
    </svg>
  );
};
