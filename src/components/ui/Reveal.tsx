import React from 'react';
import { motion } from 'motion/react';

const ELEMENTS = {
  div: motion.div,
  li: motion.li,
  article: motion.article,
} as const;

interface RevealProps {
  children: React.ReactNode;
  as?: keyof typeof ELEMENTS;
  className?: string;
  delay?: number;
  y?: number;
  /** Final resting rotation in degrees (poster tilt). */
  rotate?: number;
  style?: React.CSSProperties;
}

/** Fade + rise entrance when the element scrolls into view (once). */
export const Reveal: React.FC<RevealProps> = ({
  children,
  as = 'div',
  className,
  delay = 0,
  y = 32,
  rotate,
  style,
}) => {
  const Element = ELEMENTS[as];
  return (
    <Element
      className={className}
      style={style}
      initial={{ opacity: 0, y, ...(rotate !== undefined ? { rotate: rotate * 2.5 } : {}) }}
      whileInView={{ opacity: 1, y: 0, ...(rotate !== undefined ? { rotate } : {}) }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Element>
  );
};
