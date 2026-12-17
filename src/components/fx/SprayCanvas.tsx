import React, { useEffect, useRef } from 'react';
import { hasFinePointer, prefersReducedMotion } from '../../lib/env';
import { PAINT_HEX, getSprayColor } from '../../lib/paint';

interface SprayCanvasProps {
  /** The element whose surface can be painted on (usually the hero section). */
  targetRef: React.RefObject<HTMLElement | null>;
  className?: string;
}

interface Dot {
  x: number;
  y: number;
  r: number;
  color: string;
  born: number;
  life: number;
}

const MAX_DOTS = 4500;

/**
 * Lets mouse users spray-paint the hero wall. Moving sprays a light mist that
 * fades in ~1.6s; holding the button down lays a heavier coat that lingers.
 * Renders only while paint is visible, then idles (no rAF loop at rest).
 */
export const SprayCanvas: React.FC<SprayCanvasProps> = ({ targetRef, className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const target = targetRef.current;
    if (!canvas || !target || !hasFinePointer() || prefersReducedMotion()) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    const resize = () => {
      const rect = target.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(target);

    let dots: Dot[] = [];
    let frame = 0;
    let pressing = false;
    let last: { x: number; y: number } | null = null;

    const draw = () => {
      const now = performance.now();
      ctx.clearRect(0, 0, width, height);
      const alive: Dot[] = [];
      for (const d of dots) {
        const age = (now - d.born) / d.life;
        if (age >= 1) continue;
        alive.push(d);
        ctx.globalAlpha = (1 - age * age) * 0.9;
        ctx.fillStyle = d.color;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      dots = alive;
      ctx.globalAlpha = 1;
      frame = dots.length ? requestAnimationFrame(draw) : 0;
    };

    const spray = (x: number, y: number) => {
      const color = PAINT_HEX[getSprayColor()];
      const now = performance.now();
      const amount = pressing ? 26 : 9;
      const radius = pressing ? 30 : 17;
      const life = pressing ? 6500 : 1600;
      for (let i = 0; i < amount; i++) {
        const angle = Math.random() * Math.PI * 2;
        // Box–Muller-ish falloff: dense centre, misty edge
        const dist = radius * Math.sqrt(-2 * Math.log(Math.random() + 1e-6)) * 0.42;
        dots.push({
          x: x + Math.cos(angle) * dist,
          y: y + Math.sin(angle) * dist,
          r: Math.random() * 1.7 + 0.35,
          color,
          born: now,
          life: life * (0.75 + Math.random() * 0.5),
        });
      }
      if (dots.length > MAX_DOTS) dots.splice(0, dots.length - MAX_DOTS);
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = target.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (last) {
        // Interpolate so fast strokes stay continuous
        const steps = Math.min(8, Math.ceil(Math.hypot(x - last.x, y - last.y) / 9));
        for (let s = 1; s <= steps; s++) {
          spray(last.x + ((x - last.x) * s) / steps, last.y + ((y - last.y) * s) / steps);
        }
      } else {
        spray(x, y);
      }
      last = { x, y };
    };
    const onLeave = () => {
      last = null;
      pressing = false;
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.button === 0) pressing = true;
    };
    const onUp = () => {
      pressing = false;
    };

    target.addEventListener('pointermove', onMove, { passive: true });
    target.addEventListener('pointerleave', onLeave);
    target.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      target.removeEventListener('pointermove', onMove);
      target.removeEventListener('pointerleave', onLeave);
      target.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, [targetRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute left-0 top-0 ${className}`}
    />
  );
};
