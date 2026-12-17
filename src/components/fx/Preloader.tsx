import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { lockScroll, unlockScroll } from '../../lib/smoothScroll';
import { prefersReducedMotion } from '../../lib/env';
import { SprayBlob } from '../street/SprayBlob';
import { DripEdge } from '../street/DripEdge';

const SESSION_KEY = 'sca-preloader-seen';

/** Show the intro once per browser session, and never for reduced-motion users. */
export function shouldShowPreloader() {
  if (typeof window === 'undefined' || prefersReducedMotion()) return false;
  try {
    return window.sessionStorage.getItem(SESSION_KEY) !== '1';
  } catch {
    return true;
  }
}

const STATUS = ['Shaking the can', 'Priming the wall', 'Laying down colour', 'Ready'];

interface PreloaderProps {
  /** Fired when the curtain starts lifting (hero intro can begin). */
  onReveal: () => void;
  /** Fired once the curtain has fully left the screen. */
  onDone: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onReveal, onDone }) => {
  const [count, setCount] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    lockScroll();
    let frame = 0;
    let timeout = 0;
    const start = performance.now();
    const DURATION = 1600;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / DURATION);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        timeout = window.setTimeout(() => setExiting(true), 220);
      }
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
      unlockScroll();
    };
  }, []);

  useEffect(() => {
    if (!exiting) return;
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      /* storage unavailable — ignore */
    }
    onReveal();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exiting]);

  const status = STATUS[Math.min(STATUS.length - 1, Math.floor(count / 34))];

  return (
    <motion.div
      className="fixed inset-0 z-[1000] bg-paint-yellow text-ink"
      initial={{ y: 0 }}
      animate={{ y: exiting ? '-100%' : 0 }}
      transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => {
        if (exiting) onDone();
      }}
    >
      <div role="status" aria-live="polite" className="sr-only">
        {exiting ? 'Portfolio loaded' : 'Loading portfolio'}
      </div>

      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        <div className="bg-grain absolute inset-0 opacity-[0.18] mix-blend-multiply" />
        <SprayBlob color="pink" seed={11} className="absolute -right-24 -top-24 w-[46vmax] opacity-90" />
        <SprayBlob color="blue" seed={4} className="absolute -bottom-32 -left-20 w-[38vmax] opacity-80" />
      </div>

      <div aria-hidden="true" className="relative flex h-full flex-col justify-between p-5 sm:p-10">
        <div className="flex items-start justify-between gap-6">
          <span className="font-tag text-5xl leading-none sm:text-7xl" style={{ rotate: '-6deg' }}>
            {PERSONAL_INFO.brand}
          </span>
          <div className="label-mono text-right">
            <div>{PERSONAL_INFO.fullName}</div>
            <div className="opacity-60">Portfolio — {new Date().getFullYear()}</div>
          </div>
        </div>

        <div className="flex items-end gap-3">
          <span className="font-poster text-[clamp(7rem,30vw,24rem)] leading-[0.78] tabular-nums">
            {String(count).padStart(3, '0')}
          </span>
          <span className="font-marker mb-[4vw] text-4xl sm:text-7xl" style={{ rotate: '-8deg' }}>
            %
          </span>
        </div>

        <div className="space-y-3">
          <div className="h-4 w-full border-2 border-ink bg-paper">
            <div
              className="h-full bg-paint-pink"
              style={{ width: `${count}%`, transition: 'width 80ms linear' }}
            />
          </div>
          <div className="label-mono flex justify-between gap-4">
            <span>{status}…</span>
            <span>Bengaluru, IN</span>
          </div>
        </div>
      </div>

      <DripEdge color="yellow" seed={21} count={22} minLength={30} maxLength={170} />
    </motion.div>
  );
};
