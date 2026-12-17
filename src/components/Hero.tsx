import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, ArrowLeft, Code2, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import {
  EDUCATION_TIMELINE,
  HERO_SPECIALIZATIONS,
  HERO_STATS,
  PERSONAL_INFO,
} from '../data/portfolioData';
import { prefersReducedMotion } from '../lib/env';
import { scrollToSection } from '../lib/smoothScroll';
import { useLiveClock } from '../hooks/useLiveClock';

interface HeroProps {
  onOpenResume: () => void;
  /** Becomes true once the preloader lifts — starts the intro animation. */
  ready: boolean;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const SOCIALS = [
  { href: PERSONAL_INFO.links.github, label: 'GitHub', icon: Github, external: true },
  { href: PERSONAL_INFO.links.linkedin, label: 'LinkedIn', icon: Linkedin, external: true },
  { href: PERSONAL_INFO.links.leetcode, label: 'LeetCode', icon: Code2, external: true },
  { href: PERSONAL_INFO.links.email, label: 'Email', icon: Mail, external: false },
];

/**
 * One display letter: rises in on load. Solid letters hollow out on hover;
 * outlined letters fill in — the whole interaction stays in black & white.
 */
const Letter: React.FC<{
  char: string;
  index: number;
  ready: boolean;
  baseDelay: number;
  outlined?: boolean;
}> = ({ char, index, ready, baseDelay, outlined }) => {
  if (char === ' ') return <span className="inline-block w-[0.2em]" />;
  return (
    <motion.span
      className={`inline-block will-change-transform ${
        outlined ? 'text-outline-fill' : 'transition-colors duration-300 hover:text-transparent hover:[-webkit-text-stroke:2px_var(--color-ink)]'
      }`}
      style={outlined ? ({ '--stroke-w': '2px' } as React.CSSProperties) : undefined}
      initial={{ opacity: 0, y: '0.5em' }}
      animate={ready ? { opacity: 1, y: 0 } : undefined}
      transition={{ delay: baseDelay + index * 0.04, duration: 0.8, ease: EASE }}
    >
      {char}
    </motion.span>
  );
};

export const Hero: React.FC<HeroProps> = ({ onOpenResume, ready }) => {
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
    transition: { delay, duration: 0.7, ease: EASE },
  });

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-paper pb-12 pt-28 sm:pt-32 lg:pb-16 lg:pt-36"
    >
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 -z-10" />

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
        <div className="relative mt-10 sm:mt-12">
          <motion.p {...enter(0.15)} className="label-mono flex items-center gap-3 text-steel">
            <span aria-hidden="true" className="h-px w-8 bg-ink" />
            Hello, I&apos;m
          </motion.p>

          <h1 id="hero-title" className="relative mt-4">
            <span className="sr-only">
              {PERSONAL_INFO.fullName} — {roles.join(', ')}
            </span>
            <span
              aria-hidden="true"
              className="font-display block text-[clamp(3.4rem,17.5vw,14rem)] text-ink xl:text-[min(12.25rem,13.6vw)]"
            >
              <span className="block whitespace-nowrap">
                {firstName.split('').map((ch, i) => (
                  <Letter key={i} char={ch} index={i} ready={ready} baseDelay={0.2} />
                ))}
              </span>
              <span className="block whitespace-nowrap">
                {lastName.split('').map((ch, i) => (
                  <Letter key={i} char={ch} index={i + firstName.length} ready={ready} baseDelay={0.3} outlined />
                ))}
              </span>
            </span>
          </h1>

          <IdCard ready={ready} />
        </div>

        {/* ---------- Intro + CTAs ---------- */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          <motion.div {...enter(0.55)} className="lg:col-span-7">
            <p className="text-[clamp(1.45rem,2.6vw,2.15rem)] font-extrabold leading-tight tracking-tight text-ink">
              Building intelligent solutions through{' '}
              <span className="whitespace-nowrap">
                <span className="hl">code.</span>
                <span
                  aria-hidden="true"
                  className="ml-1 inline-block h-[0.9em] w-[0.45em] translate-y-[0.12em] bg-ink [animation:blink_1.1s_steps(1)_infinite]"
                />
              </span>
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-steel sm:text-lg">
              {PERSONAL_INFO.heroDescription}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className="label-mono text-steel">Currently /</span>
              <span className="relative inline-flex h-10 min-w-[15rem] items-center overflow-hidden" aria-hidden="true">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={roles[roleIndex]}
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '-110%' }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="font-display inline-block bg-ink px-3 py-1.5 text-2xl text-paper"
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
                className="btn btn-solid"
              >
                View my projects
                <ArrowDown className="h-4 w-4" />
              </a>
              <button type="button" onClick={onOpenResume} className="btn">
                <Download className="h-4 w-4" />
                Download resume
              </button>
            </div>

            <ul className="flex flex-wrap items-center gap-3 text-ink" aria-label="Profiles">
              {SOCIALS.map(({ href, label, icon: Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    aria-label={external ? `${label} (opens in a new tab)` : `${label} ${PERSONAL_INFO.email}`}
                    className="icon-btn"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                </li>
              ))}
              <li aria-hidden="true" className="label-mono hidden items-center gap-2 pl-1 text-steel xl:flex">
                <ArrowLeft className="h-3.5 w-3.5" />
                Say hello
              </li>
            </ul>

            <ul className="flex flex-wrap gap-2" aria-label="Specializations">
              {HERO_SPECIALIZATIONS.map((spec, i) => (
                <li key={spec} className="chip border-ink/70 bg-chalk text-ink">
                  <span aria-hidden="true" className="text-steel">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {spec}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* ---------- Proof strip ---------- */}
        <motion.dl
          {...enter(0.85)}
          className="mt-14 grid grid-cols-2 border-2 border-ink bg-chalk shadow-hard lg:mt-16 lg:grid-cols-4"
        >
          {HERO_STATS.map((stat, i) => (
            <div
              key={stat.id}
              className={`group relative flex flex-col-reverse justify-end gap-2 p-4 pt-10 transition-colors duration-300 hover:bg-ink hover:text-paper sm:p-6 sm:pt-12 ${
                i % 2 === 0 ? 'border-r-2 border-ink' : ''
              } ${i < 2 ? 'border-b-2 border-ink lg:border-b-0' : ''} ${i === 1 ? 'lg:border-r-2' : ''}`}
            >
              <span aria-hidden="true" className="label-mono absolute left-4 top-4 text-steel group-hover:text-ash sm:left-6">
                [{String(i + 1).padStart(2, '0')}]
              </span>
              <dt className="text-xs leading-snug text-steel group-hover:text-ash sm:text-sm">{stat.label}</dt>
              <dd className="font-display flex items-baseline gap-2 text-5xl sm:text-6xl">
                {stat.value}
                {stat.suffix && (
                  <span className="label-mono text-steel group-hover:text-ash">{stat.suffix}</span>
                )}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */

/** Deterministic barcode widths derived from the name (decorative). */
const BARCODE = PERSONAL_INFO.fullName
  .split('')
  .flatMap((ch) => [(ch.charCodeAt(0) % 3) + 1, (ch.charCodeAt(0) % 2) + 1]);

/**
 * Engineer ID card beside the name (xl screens). Every field comes from the
 * portfolio data; shows the profile photo when `PERSONAL_INFO.profileImage`
 * is set, otherwise a monogram.
 */
const IdCard: React.FC<{ ready: boolean }> = ({ ready }) => {
  const degree = EDUCATION_TIMELINE[0];
  const fields: [string, string][] = [
    ['Program', 'B.E. — Information Science & Engg.'],
    ['Institute', degree.institution],
    ['Class of', degree.year],
    [degree.primaryScoreLabel, degree.primaryScoreValue],
  ];

  return (
    <motion.aside
      aria-label="Profile summary"
      initial={{ opacity: 0, y: 30 }}
      animate={ready ? { opacity: 1, y: 0 } : undefined}
      transition={{ delay: 0.9, duration: 0.8, ease: EASE }}
      className="card absolute right-0 top-2 hidden w-[clamp(230px,19vw,280px)] transition-[transform,box-shadow] duration-300 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-hard-lg xl:block"
    >
      <div className="flex items-center justify-between bg-ink px-3 py-2 text-paper">
        <span className="label-mono">ID — 001</span>
        <span className="label-mono text-ash">Engineer</span>
      </div>

      <div className="relative aspect-video overflow-hidden border-b-2 border-ink bg-mist">
        {PERSONAL_INFO.profileImage ? (
          <img
            src={PERSONAL_INFO.profileImage}
            alt={`Portrait of ${PERSONAL_INFO.fullName}`}
            className="img-mono h-full w-full object-cover"
          />
        ) : (
          <>
            <div aria-hidden="true" className="hatch absolute inset-0 text-ink/10" />
            <span aria-hidden="true" className="font-display absolute inset-0 grid place-items-center text-6xl text-ink">
              {PERSONAL_INFO.brand}
            </span>
          </>
        )}
      </div>

      <dl className="divide-y divide-ink/15 px-3 py-1">
        {fields.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between gap-3 py-1.5">
            <dt className="label-mono shrink-0 text-[0.625rem] text-steel">{k}</dt>
            <dd className="text-right text-xs font-semibold leading-tight">{v}</dd>
          </div>
        ))}
      </dl>

      <div aria-hidden="true" className="flex h-9 items-stretch gap-[2px] border-t-2 border-ink px-3 py-1.5">
        {BARCODE.map((w, i) => (
          <span key={i} className={i % 2 ? 'bg-transparent' : 'bg-ink'} style={{ width: `${w}px` }} />
        ))}
      </div>
    </motion.aside>
  );
};
