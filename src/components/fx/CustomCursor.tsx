import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { hasFinePointer, prefersReducedMotion } from '../../lib/env';
import {
  PAINT_HEX,
  PaintColor,
  cycleSprayColor,
  getSprayColor,
  subscribeSprayColor,
} from '../../lib/paint';

type CursorMode = 'hidden' | 'default' | 'hover' | 'field';

const INTERACTIVE = 'a, button, [role="button"], [role="tab"], label, summary, [data-cursor-label]';
const FIELD = 'input, textarea, select, [contenteditable="true"]';

/**
 * Spray-can cursor for mouse users: a paint dot (current spray colour) plus a
 * trailing ring that swells over interactive elements and can show a label
 * (data-cursor-label). Clicking empty space swaps the paint colour.
 */
export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>('hidden');
  const [label, setLabel] = useState('');
  const [color, setColor] = useState<PaintColor>(getSprayColor());

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 420, damping: 34, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 420, damping: 34, mass: 0.6 });

  useEffect(() => {
    setEnabled(hasFinePointer() && !prefersReducedMotion());
  }, []);

  useEffect(() => subscribeSprayColor(setColor), []);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add('has-custom-cursor');

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target as Element | null;
      if (target?.closest(FIELD)) {
        setMode('field');
        setLabel('');
        return;
      }
      const interactive = target?.closest(INTERACTIVE);
      setMode(interactive ? 'hover' : 'default');
      setLabel(interactive?.getAttribute('data-cursor-label') ?? '');
    };
    const onLeave = () => setMode('hidden');
    const onDown = (e: PointerEvent) => {
      const target = e.target as Element | null;
      if (e.pointerType === 'mouse' && !target?.closest(`${INTERACTIVE}, ${FIELD}, [data-no-paint]`)) {
        cycleSprayColor();
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    root.addEventListener('mouseleave', onLeave);
    return () => {
      root.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      root.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const visible = mode !== 'hidden' && mode !== 'field';

  return (
    <div aria-hidden="true" className="no-print">
      {/* trailing ring */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[1100] mix-blend-difference"
        style={{ x: ringX, y: ringY }}
      >
        <motion.div
          className="-translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white"
          animate={{
            width: mode === 'hover' ? (label ? 84 : 58) : 34,
            height: mode === 'hover' ? (label ? 84 : 58) : 34,
            opacity: visible ? 1 : 0,
          }}
          transition={{ type: 'spring', stiffness: 380, damping: 28 }}
        />
      </motion.div>

      {/* paint dot */}
      <motion.div className="pointer-events-none fixed left-0 top-0 z-[1101]" style={{ x, y }}>
        <motion.div
          className="-translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink"
          style={{ backgroundColor: PAINT_HEX[color] }}
          animate={{ width: 12, height: 12, scale: visible ? (mode === 'hover' ? 0.6 : 1) : 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      </motion.div>

      {/* contextual label */}
      <motion.div className="pointer-events-none fixed left-0 top-0 z-[1102]" style={{ x: ringX, y: ringY }}>
        <AnimatePresence>
          {visible && label && (
            <motion.span
              key={label}
              className="label-mono absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap border-2 border-ink px-2 py-1 text-ink"
              style={{ backgroundColor: PAINT_HEX[color] }}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.18 }}
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
