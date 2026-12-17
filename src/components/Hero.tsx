import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, Code2, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import {
  EDUCATION_TIMELINE,
  HERO_SPECIALIZATIONS,
  HERO_STATS,
  PERSONAL_INFO,
} from '../data/portfolioData';
import { PAINT_COLORS, PaintColor, accentStyle, paintVar } from '../lib/paint';
import { prefersReducedMotion } from '../lib/env';
import { scrollToSection } from '../lib/smoothScroll';
import { useLiveClock } from '../hooks/useLiveClock';
import { SprayCanvas } from './fx/SprayCanvas';
import { SprayBlob } from './street/SprayBlob';
import { Splatter } from './street/Splatter';
import { Scribble } from './street/Scribble';
import { Sticker } from './street/Sticker';

interface HeroProps {
  onOpenResume: () => void;
  /** Becomes true once the preloader lifts — starts the intro animation. */
  ready: boolean;
}

const ROLE_COLORS: PaintColor[] = ['yellow', 'pink', 'lime', 'blue'];
const STAT_COLORS: PaintColor[] = ['yellow', 'pink', 'lime', 'blue'];

const SOCIALS = [
  { href: PERSONAL_INFO.links.github, label: 'GitHub', icon: Github, color: 'lime' as PaintColor, external: true },
  { href: PERSONAL_INFO.links.linkedin, label: 'LinkedIn', icon: Linkedin, color: 'blue' as PaintColor, external: true },
  { href: PERSONAL_INFO.links.leetcode, label: 'LeetCode', icon: Code2, color: 'yellow' as PaintColor, external: true },
  { href: PERSONAL_INFO.links.email, label: 'Email', icon: Mail, color: 'pink' as PaintColor, external: false },
];

/** A single poster letter that hops and takes a paint colour on hover. */
const Letter: React.FC<{ char: string; index: number; ready: boolean; baseDelay: number }> = ({
  char,
  index,
  ready,
  baseDelay,
}) => {
  if (char === ' ') return <span className="inline-block w-[0.22em]" />;
  const color = PAINT_COLORS[index % PAINT_COLORS.length];
  return (
    <motion.span
      className="inline-block will-change-transform"
      initial={{ opacity: 0, y: '0.6em', rotate: index % 2 ? 8 : -8 }}
      animate={ready ? { opacity: 1, y: 0, rotate: 0 } : undefined}
      transition={{ delay: baseDelay + index * 0.045, type: 'spring', stiffness: 260, damping: 18 }}
      whileHover={{ y: '-0.08em', rotate: index % 2 ? 5 : -5, color: paintVar(color), transition: { duration: 0.15 } }}
    >
      {char}
    </motion.span>
  );
};

export const Hero: React.FC<HeroProps> = ({ onOpenResume, ready }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const time = useLiveClock(PERSONAL_INFO.timeZone);
  const degree = EDUCATION_TIMELINE[0];

  const [firstName, ...rest] = PERSONAL_INFO.fullName.toUpperCase().split(' ');
  const lastName = rest.join(' ');
  const roles = PERSONAL_INFO.rotatingTitles;

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = window.setInterval(() => setRoleIndex((i) => (i + 1) % roles.length), 2600);
    return () => window.clearInterval(id);
  }, [roles.length]);

  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-wall pb-10 pt-28 sm:pt-32 lg:pb-14 lg:pt-36"
    >
      {/* ---------- Wall: texture, spray paint & live paint canvas ---------- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-bricks absolute inset-0" />
        <div className="bg-grain absolute inset-0 opacity-[0.13] mix-blend-multiply" />
        <SprayBlob color="yellow" seed={5} className="absolute -left-[12%] top-[6%] w-[70vw] max-w-[760px] opacity-95" />
        <SprayBlob color="pink" seed={9} className="absolute -right-[10%] top-[24%] w-[46vw] max-w-[560px] opacity-80" />
        <SprayBlob color="blue" seed={13} className="absolute bottom-[8%] left-[38%] w-[26vw] max-w-[320px] opacity-50" />
        <SprayBlob color="lime" seed={17} className="absolute -top-16 right-[22%] w-[22vw] max-w-[260px] opacity-70" />
        <Splatter color="blue" seed={6} className="absolute right-[6%] top-[12%] hidden w-28 opacity-90 md:block" />
        <Splatter color="pink" seed={12} className="absolute bottom-[30%] left-[2%] w-16 opacity-80" />
      </div>
      <SprayCanvas targetRef={sectionRef} className="-z-[5]" />

      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* ---------- Meta strip ---------- */}
        <motion.div
          {...enter(0.05)}
          className="label-mono flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b-2 border-ink pb-3 text-ink"
        >
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {PERSONAL_INFO.location}
            <span className="hidden sm:inline">
              · <time>{time}</time> IST
            </span>
          </span>
          <span className="hidden md:inline">
            B.E. ISE · {degree.institution} · {degree.year}
          </span>
          <span className="hidden sm:inline">Portfolio © {new Date().getFullYear()}</span>
        </motion.div>

        {/* ---------- Name ---------- */}
        <div className="relative mt-8 sm:mt-10">
          <motion.p
            {...enter(0.15)}
            className="font-marker relative inline-block text-2xl text-ink sm:text-3xl"
            style={{ rotate: '-4deg' }}
          >
            hello, i&apos;m
            <Scribble variant="underline" color="pink" className="absolute -bottom-3 left-0 h-3 w-full" strokeWidth={4} delay={0.6} stretch />
          </motion.p>

          <h1 id="hero-title" className="relative mt-2">
            <span className="sr-only">
              {PERSONAL_INFO.fullName} — {roles.join(', ')}
            </span>
            <span aria-hidden="true" className="block">
              <span className="font-poster relative inline-block text-[clamp(4.6rem,20vw,14rem)] text-ink">
                {firstName.split('').map((ch, i) => (
                  <Letter key={i} char={ch} index={i} ready={ready} baseDelay={0.2} />
                ))}
                <Scribble
                  variant="crown"
                  color="pink"
                  strokeWidth={6}
                  delay={1}
                  className="absolute -right-[0.18em] -top-[0.2em] h-[0.34em] w-[0.5em] rotate-[14deg]"
                />
              </span>
              <span
                className="font-poster graffiti-3d block text-[clamp(4.6rem,20vw,14rem)]"
                style={{ '--fill': 'var(--color-paper)', '--shadow-c': 'var(--color-paint-pink)' } as React.CSSProperties}
              >
                {lastName.split('').map((ch, i) => (
                  <Letter key={i} char={ch} index={i + firstName.length} ready={ready} baseDelay={0.35} />
                ))}
              </span>
            </span>
          </h1>

          {/* Tagline tag sprayed across the name */}
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={ready ? { opacity: 1, scale: 1 } : undefined}
            transition={{ delay: 1.05, type: 'spring', stiffness: 200, damping: 14 }}
            className="font-tag pointer-events-none absolute bottom-[4%] right-[2%] hidden text-[clamp(2rem,4.2vw,3.8rem)] leading-none text-paint-blue md:block lg:right-[30%]"
            style={{ rotate: '-8deg', textShadow: '3px 3px 0 var(--color-paint-yellow)' }}
          >
            build · learn · solve
          </motion.span>

          {/* Draggable sticker pile (desktop) */}
          <StickerPile ready={ready} constraintsRef={sectionRef} />
        </div>

        {/* ---------- Intro + CTAs ---------- */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
          <motion.div {...enter(0.55)} className="lg:col-span-7">
            <p className="relative inline text-[clamp(1.45rem,2.6vw,2.15rem)] font-extrabold leading-tight tracking-tight text-ink">
              Building intelligent solutions through{' '}
              <span className="relative inline-block">
                code.
                <Scribble
                  variant="circle"
                  color="pink"
                  strokeWidth={4}
                  delay={1.2}
                  className="absolute -inset-x-3 -inset-y-2 h-[calc(100%+1rem)] w-[calc(100%+1.5rem)]"
                  stretch
                />
              </span>
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink/80 sm:text-lg">
              {PERSONAL_INFO.heroDescription}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="label-mono text-ink/70">Currently /</span>
              <span className="relative inline-flex h-10 min-w-[15rem] items-center overflow-hidden" aria-hidden="true">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={roles[roleIndex]}
                    initial={{ y: '110%', rotate: -4 }}
                    animate={{ y: 0, rotate: -2 }}
                    exit={{ y: '-110%', rotate: 2 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="font-poster inline-block border-2 border-ink bg-(--accent) px-3 py-1 text-2xl text-(--accent-on) shadow-hard-sm"
                    style={accentStyle(ROLE_COLORS[roleIndex % ROLE_COLORS.length])}
                  >
                    {roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </div>
          </motion.div>

          <motion.div {...enter(0.7)} className="flex flex-col gap-6 lg:col-span-5 lg:items-start lg:pt-2">
            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('projects');
                }}
                className="btn btn-yellow"
              >
                View my projects
                <ArrowDown className="h-4 w-4" />
              </a>
              <button type="button" onClick={onOpenResume} className="btn">
                <Download className="h-4 w-4" />
                Download resume
              </button>
            </div>

            <ul className="flex flex-wrap items-center gap-3" aria-label="Profiles">
              {SOCIALS.map(({ href, label, icon: Icon, color, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    aria-label={external ? `${label} (opens in a new tab)` : `${label} ${PERSONAL_INFO.email}`}
                    className="icon-btn"
                    style={{ '--hover-bg': paintVar(color) } as React.CSSProperties}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                </li>
              ))}
              <li className="font-marker hidden pl-1 text-lg text-ink/70 xl:block" style={{ rotate: '-3deg' }}>
                ← say hi!
              </li>
            </ul>

            <ul className="flex flex-wrap gap-2" aria-label="Specializations">
              {HERO_SPECIALIZATIONS.map((spec, i) => (
                <li
                  key={spec}
                  className="chip border-ink bg-paper text-ink"
                  style={{ rotate: `${i % 2 ? 1.5 : -1.5}deg` }}
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full border border-ink"
                    style={{ backgroundColor: paintVar(PAINT_COLORS[i % PAINT_COLORS.length]) }}
                  />
                  {spec}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* ---------- Proof strip ---------- */}
        <motion.dl
          {...enter(0.85)}
          className="mt-14 grid grid-cols-2 border-2 border-ink bg-paper shadow-hard lg:mt-16 lg:grid-cols-4"
        >
          {HERO_STATS.map((stat, i) => (
            <div
              key={stat.id}
              className={`relative flex flex-col-reverse justify-end gap-2 p-4 pt-6 sm:p-6 sm:pt-7 ${
                i % 2 === 0 ? 'border-r-2 border-ink' : ''
              } ${i < 2 ? 'border-b-2 border-ink lg:border-b-0' : ''} ${i === 1 ? 'lg:border-r-2' : ''}`}
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-2 border-b-2 border-ink"
                style={{ backgroundColor: paintVar(STAT_COLORS[i]) }}
              />
              <dt className="text-xs leading-snug text-ink/70 sm:text-sm">{stat.label}</dt>
              <dd className="font-poster flex items-baseline gap-2 text-5xl text-ink sm:text-6xl">
                {stat.value}
                {stat.suffix && <span className="label-mono text-ink/60">{stat.suffix}</span>}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */

const PILE = [
  { id: 'solved', shape: 'burst' as const, color: 'yellow' as PaintColor, rotate: -10, pos: 'right-[6%] top-[-6%]', size: 'h-40 w-40' },
  { id: 'ieee', shape: 'circle' as const, color: 'pink' as PaintColor, rotate: 12, pos: 'right-[20%] top-[30%]', size: 'h-36 w-36' },
  { id: 'cgpa', shape: 'pill' as const, color: 'lime' as PaintColor, rotate: -6, pos: 'right-[2%] top-[52%]', size: '' },
  { id: 'focus', shape: 'rect' as const, color: 'blue' as PaintColor, rotate: 5, pos: 'right-[8%] top-[76%]', size: '' },
];

const StickerPile: React.FC<{ ready: boolean; constraintsRef: React.RefObject<HTMLElement | null> }> = ({
  ready,
  constraintsRef,
}) => {
  const content: Record<string, React.ReactNode> = {
    solved: (
      <span className="block px-2 leading-none">
        <span className="font-poster block text-4xl">400+</span>
        <span className="label-mono mt-1 block text-[0.6rem]">problems solved</span>
      </span>
    ),
    ieee: (
      <span className="block px-3 leading-none">
        <span className="font-poster block text-4xl">4th</span>
        <span className="label-mono mt-1 block text-[0.58rem]">IEEEXtreme 18.0 · collegiate</span>
      </span>
    ),
    cgpa: <span className="font-poster block px-5 py-2 text-3xl">CGPA 8.25</span>,
    focus: (
      <span className="label-mono block px-4 py-3 text-[0.68rem]">
        RAG · LLMs · Full-Stack · DSA
      </span>
    ),
  };

  return (
    <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-[34%] xl:block">
      {PILE.map((s, i) => (
        <motion.div
          key={s.id}
          drag
          dragConstraints={constraintsRef}
          dragElastic={0.15}
          dragMomentum={false}
          whileDrag={{ scale: 1.08, zIndex: 20 }}
          initial={{ opacity: 0, scale: 0.4 }}
          animate={ready ? { opacity: 1, scale: 1 } : undefined}
          transition={{ delay: 0.9 + i * 0.12, type: 'spring', stiffness: 260, damping: 15 }}
          className={`absolute ${s.pos} cursor-grab touch-none select-none active:cursor-grabbing`}
          data-cursor-label="Drag"
          data-no-paint
        >
          <Sticker color={s.color} shape={s.shape} rotate={s.rotate} className={s.size}>
            {content[s.id]}
          </Sticker>
        </motion.div>
      ))}
      <motion.span
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ delay: 1.6 }}
        className="font-marker absolute bottom-[-4%] right-[44%] whitespace-nowrap text-lg text-ink/80"
        style={{ rotate: '-6deg' }}
      >
        ↖ drag us around
      </motion.span>
    </div>
  );
};
