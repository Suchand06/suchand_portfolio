import React from 'react';
import { motion } from 'motion/react';
import { PaintColor, accentStyle } from '../../lib/paint';
import { Scribble } from '../street/Scribble';

interface SectionHeadingProps {
  index: string;
  label: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  color: PaintColor;
  tone?: 'light' | 'dark';
  titleId?: string;
  /** Optional element aligned to the bottom-right on desktop (e.g. filters). */
  aside?: React.ReactNode;
  className?: string;
}

/**
 * Section header: tilted index sticker + mono label, a condensed poster title,
 * and a marker underline that draws itself in.
 */
export const SectionHeading: React.FC<SectionHeadingProps> = ({
  index,
  label,
  title,
  description,
  color,
  tone = 'light',
  titleId,
  aside,
  className = '',
}) => {
  const muted = tone === 'dark' ? 'text-paper/75' : 'text-ink/70';

  return (
    <div
      className={`flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between ${className}`}
    >
      <div className="max-w-4xl">
        <motion.div
          className="mb-6 flex items-center gap-3"
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span
            className="font-poster grid h-11 min-w-11 place-items-center border-2 border-ink bg-(--accent) px-2 text-xl text-(--accent-on) shadow-hard-sm"
            style={accentStyle(color, { rotate: '-6deg' })}
          >
            {index}
          </span>
          <span className={`label-mono ${tone === 'dark' ? 'text-paper' : 'text-ink'}`}>{label}</span>
          <span
            aria-hidden="true"
            className={`h-0.5 w-10 sm:w-16 ${tone === 'dark' ? 'bg-paper/40' : 'bg-ink/30'}`}
          />
        </motion.div>

        <motion.h2
          id={titleId}
          className={`font-poster text-[clamp(2.9rem,8vw,6.75rem)] ${tone === 'dark' ? 'text-paper' : 'text-ink'}`}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}
        </motion.h2>

        <Scribble
          variant="underline"
          color={color}
          className="mt-3 h-5 w-44 sm:w-64"
          strokeWidth={4}
          delay={0.35}
          stretch
        />

        {description && (
          <motion.p
            className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${muted}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            {description}
          </motion.p>
        )}
      </div>

      {aside && <div className="shrink-0">{aside}</div>}
    </div>
  );
};

/** Inline graffiti block-letter word for use inside poster titles. */
export const GraffitiWord: React.FC<{
  children: React.ReactNode;
  fill: PaintColor | 'paper';
  shadow?: PaintColor;
  className?: string;
}> = ({ children, fill, shadow = 'pink', className = '' }) => (
  <span
    className={`graffiti-3d inline-block ${className}`}
    style={
      {
        '--fill': fill === 'paper' ? 'var(--color-paper)' : `var(--color-paint-${fill})`,
        '--shadow-c': `var(--color-paint-${shadow})`,
      } as React.CSSProperties
    }
  >
    {children}
  </span>
);
