import React from 'react';
import { Award, CheckCircle2, Code2, Compass, Palette, Sparkles, Trophy } from 'lucide-react';
import {
  ACHIEVEMENTS,
  BEYOND_TECHNOLOGY,
  BEYOND_THE_CODE,
  CERTIFICATIONS,
} from '../data/portfolioData';
import { PaintColor, accentStyle, paintVar } from '../lib/paint';
import { DripEdge } from './street/DripEdge';
import { Scribble } from './street/Scribble';
import { SprayBlob } from './street/SprayBlob';
import { Reveal } from './ui/Reveal';
import { CountUp } from './ui/CountUp';
import { GraffitiWord, SectionHeading } from './ui/SectionHeading';

const ACHIEVEMENT_STYLE: { color: PaintColor; icon: React.ElementType; doodle: 'crown' | 'spark' }[] = [
  { color: 'pink', icon: Code2, doodle: 'spark' },
  { color: 'blue', icon: Trophy, doodle: 'crown' },
];

const CERT_COLORS: PaintColor[] = ['blue', 'pink'];
const LANGUAGE_COLORS: PaintColor[] = ['blue', 'lime', 'orange', 'violet'];
const MILESTONE_COLORS: PaintColor[] = ['yellow', 'blue', 'lime'];

/** Circular rubber stamp with the issuing platform's name. */
const Stamp: React.FC<{ text: string; color: PaintColor }> = ({ text, color }) => {
  const pathId = `stamp-${text.replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
  <svg viewBox="0 0 120 120" className="h-24 w-24 -rotate-12 opacity-90" aria-hidden="true">
    <defs>
      <path id={pathId} d="M60 60 m-42 0 a42 42 0 1 1 84 0 a42 42 0 1 1 -84 0" />
    </defs>
    <circle cx="60" cy="60" r="56" fill="none" stroke={paintVar(color)} strokeWidth="4" />
    <circle cx="60" cy="60" r="30" fill="none" stroke={paintVar(color)} strokeWidth="2.5" />
    <text fill={paintVar(color)} fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700" letterSpacing="3">
      <textPath href={`#${pathId}`}>{`${text.toUpperCase()} · CERTIFICATE · `}</textPath>
    </text>
    <text x="60" y="66" textAnchor="middle" fill={paintVar(color)} fontFamily="Archivo, sans-serif" fontWeight="900" fontSize="18">
      ★
    </text>
  </svg>
  );
};

export const CredentialsAndBeyond: React.FC = () => (
  <>
    {/* ============================ ACHIEVEMENTS ============================ */}
    <section
      id="achievements"
      aria-labelledby="achievements-title"
      className="relative z-20 bg-paint-yellow pb-32 pt-28 text-ink sm:pb-40 sm:pt-36"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-halftone absolute inset-0" style={{ '--dot': 'rgb(0 0 0 / 0.09)' } as React.CSSProperties} />
        <div className="bg-grain absolute inset-0 opacity-[0.16] mix-blend-multiply" />
        <SprayBlob color="pink" seed={91} className="absolute -right-24 -top-10 w-[38vw] max-w-[500px] opacity-70" />
        <SprayBlob color="orange" seed={97} className="absolute -left-28 bottom-[30%] w-[30vw] max-w-[400px] opacity-50" />
      </div>

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="05"
          label="Competitive & algorithmic track record"
          color="pink"
          titleId="achievements-title"
          title={
            <>
              Achievements &amp; <GraffitiWord fill="paper" shadow="pink">milestones</GraffitiWord>
            </>
          }
          description="Demonstrated consistency in algorithmic problem-solving and international collegiate programming competitions."
        />

        <ul className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-10">
          {ACHIEVEMENTS.map((achievement, i) => {
            const style = ACHIEVEMENT_STYLE[i % ACHIEVEMENT_STYLE.length];
            const Icon = style.icon;
            const [metricMain, ...metricRest] = achievement.metric.split(' ');
            return (
              <Reveal as="li" key={achievement.id} delay={i * 0.12} rotate={i % 2 ? 1 : -1}>
                <article
                  className="poster relative flex h-full flex-col p-7 shadow-[12px_12px_0_0_var(--accent)] sm:p-9"
                  style={accentStyle(style.color)}
                >
                  <span className="tape tape-pink -top-3 left-1/2 -translate-x-1/2 rotate-[-3deg]" />
                  <div className="flex items-center justify-between gap-4">
                    <span className="chip min-w-0 whitespace-normal border-ink text-ink/80">{achievement.contextTag}</span>
                    <span className="grid h-12 w-12 shrink-0 place-items-center border-2 border-ink bg-(--accent) text-(--accent-on) shadow-hard-sm">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="relative mt-6">
                    <p className="font-poster flex items-end gap-3 text-[clamp(5.5rem,13vw,10rem)] leading-[0.8]">
                      <CountUp value={metricMain} />
                      {metricRest.length > 0 && (
                        <span className="font-marker mb-2 text-3xl normal-case sm:text-4xl" style={{ rotate: '-6deg' }}>
                          {metricRest.join(' ')}
                        </span>
                      )}
                    </p>
                    <Scribble
                      variant={style.doodle}
                      color={style.color}
                      strokeWidth={5}
                      delay={0.4}
                      className="absolute -top-8 right-0 h-16 w-20 sm:right-6"
                    />
                  </div>

                  <h3 className="font-poster mt-6 text-3xl sm:text-4xl">{achievement.title}</h3>
                  <p className="label-mono mt-2 text-ink/60">{achievement.subtitle}</p>
                  <p className="mt-5 text-base leading-relaxed text-ink/85">{achievement.description}</p>
                </article>
              </Reveal>
            );
          })}
        </ul>

        {/* Certifications */}
        <div className="mt-28">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="label-mono flex items-center gap-3">
                <span className="font-poster grid h-9 min-w-9 place-items-center border-2 border-ink bg-ink px-1.5 text-lg text-paint-yellow">
                  06
                </span>
                Continuous learning
              </p>
              <h3 className="font-poster mt-4 text-[clamp(2.4rem,5vw,4.25rem)]">Certifications &amp; learning</h3>
              <p className="mt-3 max-w-2xl text-base text-ink/75">
                Structured technical coursework reinforcing full-stack web engineering and advanced Data Structures
                &amp; Algorithms.
              </p>
            </div>
          </div>

          <ul className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2">
            {CERTIFICATIONS.map((cert, i) => {
              const color = CERT_COLORS[i % CERT_COLORS.length];
              return (
                <Reveal as="li" key={cert.id} delay={i * 0.1}>
                  <article
                    className="relative flex h-full overflow-hidden border-2 border-ink bg-paper shadow-hard"
                    style={accentStyle(color)}
                  >
                    {/* Ticket stub */}
                    <div className="relative flex w-14 shrink-0 items-center justify-center border-r-2 border-dashed border-ink bg-(--accent) text-(--accent-on) sm:w-16">
                      <span className="label-mono whitespace-nowrap [writing-mode:vertical-rl] rotate-180">
                        {cert.platform}
                      </span>
                    </div>
                    <div className="relative flex-1 p-6 sm:p-7">
                      <div className="absolute right-3 top-3">
                        <Stamp text={cert.platform} color={color} />
                      </div>
                      <p className="label-mono flex items-center gap-2 pr-24 text-ink/60">
                        <Award className="h-4 w-4" aria-hidden="true" />
                        {cert.platform} · {cert.instructor}
                      </p>
                      <h4 className="font-poster mt-3 pr-20 text-3xl sm:text-[2.1rem]">{cert.title}</h4>
                      <ul className="mt-5 space-y-2 text-sm text-ink/85">
                        {cert.focusAreas.map((area) => (
                          <li key={area} className="flex items-start gap-2.5">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>{area}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>

      <DripEdge color="yellow" seed={101} />
    </section>

    {/* =========================== BEYOND THE CODE =========================== */}
    <section
      id="beyond"
      aria-labelledby="beyond-title"
      className="relative z-10 bg-paint-pink pb-32 pt-36 text-ink sm:pb-40 sm:pt-44"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-bricks absolute inset-0" />
        <div className="bg-grain absolute inset-0 opacity-[0.15] mix-blend-multiply" />
        <SprayBlob color="yellow" seed={111} className="absolute -left-24 top-1/4 w-[34vw] max-w-[440px] opacity-60" />
        <SprayBlob color="blue" seed={113} className="absolute -right-20 bottom-[20%] w-[30vw] max-w-[400px] opacity-40" />
      </div>

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="07"
          label="Personal dimensions"
          color="yellow"
          titleId="beyond-title"
          title={
            <>
              Beyond the <GraffitiWord fill="yellow" shadow="blue">code</GraffitiWord>
            </>
          }
          description="Technical curiosities, visual arts, and multilingual communication."
        />

        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {/* Interests */}
          <Reveal rotate={-1}>
            <article className="poster h-full p-7">
              <span className="tape -top-3 left-6 -rotate-6" />
              <div className="flex items-center justify-between border-b-2 border-ink pb-4">
                <h3 className="font-poster text-4xl">Interests</h3>
                <Compass className="h-6 w-6" aria-hidden="true" />
              </div>
              <ul className="mt-5 space-y-4">
                {BEYOND_THE_CODE.interests.map((item, i) => (
                  <li key={item.name} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-1 h-3.5 w-3.5 shrink-0 rounded-full border-2 border-ink"
                      style={{ backgroundColor: paintVar(LANGUAGE_COLORS[i % LANGUAGE_COLORS.length]) }}
                    />
                    <span>
                      <span className="block font-bold">{item.name}</span>
                      <span className="block text-sm text-ink/70">{item.detail}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          {/* Hobbies */}
          <Reveal rotate={1} delay={0.08}>
            <article className="poster h-full p-7">
              <span className="tape tape-blue -top-3 right-6 rotate-6" />
              <div className="flex items-center justify-between border-b-2 border-ink pb-4">
                <h3 className="font-poster text-4xl">Creative hobbies</h3>
                <Palette className="h-6 w-6" aria-hidden="true" />
              </div>
              <ul className="mt-5 space-y-4">
                {BEYOND_THE_CODE.hobbies.map((item) => (
                  <li key={item.name}>
                    <span className="font-marker block text-2xl leading-tight">{item.name}</span>
                    <span className="block text-sm text-ink/70">{item.detail}</span>
                  </li>
                ))}
              </ul>
              <Scribble variant="zigzag" color="pink" strokeWidth={4} className="mt-6 h-5 w-40" />
            </article>
          </Reveal>

          {/* Languages — "HELLO I speak" name-tag stickers */}
          <Reveal delay={0.16} className="md:col-span-2 lg:col-span-1">
            <h3 className="sr-only">Languages spoken</h3>
            <ul className="grid grid-cols-2 gap-5">
              {BEYOND_THE_CODE.languages.map((lang, i) => {
                const color = LANGUAGE_COLORS[i % LANGUAGE_COLORS.length];
                return (
                  <li
                    key={lang.name}
                    className="overflow-hidden rounded-xl border-2 border-ink bg-paper shadow-hard"
                    style={{ ...accentStyle(color), rotate: `${[-3, 2, 2.5, -2][i % 4]}deg` }}
                  >
                    <div className="bg-(--accent) px-3 py-2 text-center text-(--accent-on)">
                      <span className="font-poster block text-2xl leading-none">Hello</span>
                      <span className="label-mono block text-[0.58rem]">I speak</span>
                    </div>
                    <div className="px-3 py-4 text-center">
                      <span className="font-marker block text-2xl leading-none">{lang.name}</span>
                      <span className="label-mono mt-2 block text-[0.6rem] text-ink/60">{lang.proficiency}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>

        {/* Beyond technology — Danz Addix */}
        <div className="mt-28">
          <p className="label-mono flex items-center gap-3">
            <span className="font-poster grid h-9 min-w-9 place-items-center border-2 border-ink bg-ink px-1.5 text-lg text-paint-pink">
              08
            </span>
            Extracurricular leadership &amp; stage performance
          </p>
          <h3 className="font-poster mt-4 text-[clamp(2.4rem,5vw,4.25rem)]">Beyond technology</h3>

          <div className="mt-12 grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
            <Reveal rotate={-2} className="lg:col-span-6">
              <figure className="relative border-2 border-ink bg-paper p-3 pb-4 shadow-hard-lg">
                <span className="tape -top-4 left-1/2 -translate-x-1/2 rotate-[-4deg]" />
                <div className="overflow-hidden border-2 border-ink">
                  <img
                    src={BEYOND_TECHNOLOGY.imageUrl}
                    alt="Danz Addix collegiate performance crew on stage"
                    loading="lazy"
                    decoding="async"
                    width={1376}
                    height={768}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between gap-3 px-1">
                  <span className="font-marker text-xl">{BEYOND_TECHNOLOGY.organization}</span>
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </figcaption>
              </figure>
            </Reveal>

            <div className="lg:col-span-6">
              <p className="chip border-ink bg-ink text-paper">{BEYOND_TECHNOLOGY.role}</p>
              <p className="font-poster mt-5 text-[clamp(2rem,3.6vw,3rem)]">
                Teamwork, stage presence &amp; cultural representation
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink/85 sm:text-lg">{BEYOND_TECHNOLOGY.summary}</p>

              <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
                {BEYOND_TECHNOLOGY.milestones.map((milestone, i) => (
                  <Reveal as="li" key={milestone.id} delay={i * 0.08} rotate={[-2, 1.5, -1][i % 3]}>
                    <div
                      className="h-full border-2 border-ink bg-(--accent) p-4 text-(--accent-on) shadow-hard"
                      style={accentStyle(MILESTONE_COLORS[i % MILESTONE_COLORS.length])}
                    >
                      <p className="label-mono text-[0.62rem] opacity-80">{milestone.highlight}</p>
                      <p className="font-poster mt-2 text-xl leading-[0.95]">{milestone.title}</p>
                      <p className="mt-2 text-xs leading-relaxed opacity-90">{milestone.description}</p>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <DripEdge color="pink" seed={121} />
    </section>
  </>
);
