import React from 'react';
import { motion } from 'motion/react';

interface SectionHeadingProps {
  index: string;
  label: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  tone?: 'light' | 'dark';
  titleId?: string;
  /** Optional element aligned to the bottom-right on desktop (e.g. filters). */
  aside?: React.ReactNode;
  className?: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Section header: an inverted index block + mono label on a hairline, an
 * oversized grotesk title, and a short rule that draws itself in.
 */
export const SectionHeading: React.FC<SectionHeadingProps> = ({
  index,
  label,
  title,
  description,
  tone = 'light',
  titleId,
  aside,
  className = '',
}) => {
  const dark = tone === 'dark';

  return (
    <div className={`flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between ${className}`}>
      <div className="max-w-4xl">
        <motion.div
          className="mb-7 flex items-center gap-3"
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <span
            className={`label-mono grid h-8 min-w-8 place-items-center px-1.5 font-bold ${
              dark ? 'bg-paper text-ink' : 'bg-ink text-paper'
            }`}
          >
            {index}
          </span>
          <span className={`label-mono ${dark ? 'text-paper' : 'text-ink'}`}>{label}</span>
          <span aria-hidden="true" className={`h-px w-10 sm:w-20 ${dark ? 'bg-paper/30' : 'bg-ink/25'}`} />
        </motion.div>

        <motion.h2
          id={titleId}
          className={`font-display text-[clamp(2.9rem,8vw,6.75rem)] ${dark ? 'text-paper' : 'text-ink'}`}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          {title}
        </motion.h2>

        <motion.span
          aria-hidden="true"
          className={`mt-6 block h-[3px] w-20 origin-left ${dark ? 'bg-paper' : 'bg-ink'}`}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
        />

        {description && (
          <motion.p
            className={`mt-6 max-w-2xl text-base leading-relaxed sm:text-lg ${dark ? 'text-ash' : 'text-steel'}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
          >
            {description}
          </motion.p>
        )}
      </div>

      {aside && <div className="shrink-0">{aside}</div>}
    </div>
  );
};

/** Outlined word for use inside display titles; fills solid on hover. */
export const OutlineWord: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => (
  <span className={`text-outline-fill inline-block ${className}`} style={{ '--stroke-w': '2px' } as React.CSSProperties}>
    {children}
  </span>
);
