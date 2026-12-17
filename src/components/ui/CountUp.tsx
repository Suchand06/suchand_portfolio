import React, { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'motion/react';
import { prefersReducedMotion } from '../../lib/env';

/**
 * Counts the leading number of a metric up from zero when it scrolls into
 * view ("400+" → 0…400 then "+"). Non-numeric metrics render unchanged.
 */
export const CountUp: React.FC<{ value: string; className?: string }> = ({ value, className }) => {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : '';

  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const [display, setDisplay] = useState(target === null || prefersReducedMotion() ? target : 0);

  useEffect(() => {
    if (!inView || target === null || prefersReducedMotion()) return;
    const controls = animate(0, target, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, target]);

  return (
    <span ref={ref} className={className}>
      {target === null ? (
        value
      ) : (
        <>
          <span aria-hidden="true">
            {display}
            {suffix}
          </span>
          <span className="sr-only">{value}</span>
        </>
      )}
    </span>
  );
};
