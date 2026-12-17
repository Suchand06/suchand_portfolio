import React from 'react';
import { BookOpen, Code2, Cpu, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import {
  ABOUT_PILLARS,
  BEYOND_THE_CODE,
  EDUCATION_TIMELINE,
  PERSONAL_INFO,
} from '../data/portfolioData';
import { PaintColor, accentStyle, paintVar } from '../lib/paint';
import { CodeWorkbench } from './CodeWorkbench';
import { DripEdge } from './street/DripEdge';
import { Scribble } from './street/Scribble';
import { SprayBlob } from './street/SprayBlob';
import { Sticker } from './street/Sticker';
import { Reveal } from './ui/Reveal';
import { ScrollRevealText } from './ui/ScrollRevealText';
import { GraffitiWord, SectionHeading } from './ui/SectionHeading';

const SUMMARY_HIGHLIGHTS = [
  { phrase: 'Data Structures and Algorithms', color: 'yellow' as PaintColor },
  { phrase: 'C++, C,', color: 'pink' as PaintColor },
  { phrase: 'full-stack development', color: 'lime' as PaintColor },
  { phrase: 'high-performance solutions', color: 'yellow' as PaintColor },
];

const PILLAR_STYLE: Record<string, { color: PaintColor; tilt: number; icon: React.ElementType }> = {
  'problem-solving': { color: 'yellow', tilt: -1.5, icon: Code2 },
  'software-engineering': { color: 'pink', tilt: 1, icon: Cpu },
  'ai-systems': { color: 'lime', tilt: -0.75, icon: Sparkles },
};

const EDUCATION_COLORS: PaintColor[] = ['pink', 'blue', 'orange'];

export const AboutAndEducation: React.FC = () => {
  const degree = EDUCATION_TIMELINE[0];

  return (
    <>
      {/* ================================ ABOUT ================================ */}
      <section
        id="about"
        aria-labelledby="about-title"
        className="relative z-20 bg-paint-blue pb-28 pt-32 text-paper sm:pb-36 sm:pt-40"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="bg-halftone absolute inset-0" style={{ '--dot': 'rgb(255 255 255 / 0.1)' } as React.CSSProperties} />
          <div className="bg-grain absolute inset-0 opacity-[0.12] mix-blend-overlay" />
          <SprayBlob color="pink" seed={31} className="absolute -right-32 top-24 w-[42vw] max-w-[560px] opacity-70" />
          <SprayBlob color="yellow" seed={37} className="absolute -left-40 bottom-40 w-[38vw] max-w-[480px] opacity-45" />
        </div>

        <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <SectionHeading
            index="01"
            label="Profile & engineering philosophy"
            color="yellow"
            tone="dark"
            titleId="about-title"
            title={
              <>
                A little <GraffitiWord fill="yellow" shadow="pink">about me</GraffitiWord>
              </>
            }
            description={
              <span className="font-mono text-sm uppercase tracking-wider">
                Information Science &amp; Engineering · B.M.S. College of Engineering
              </span>
            }
          />

          <ScrollRevealText
            text={PERSONAL_INFO.resumeSummary}
            highlights={SUMMARY_HIGHLIGHTS}
            className="mt-14 max-w-5xl text-[clamp(1.6rem,3.6vw,3.1rem)] font-bold leading-[1.15] tracking-tight sm:mt-20"
          />

          <div className="mt-20 grid grid-cols-1 items-start gap-14 lg:mt-24 lg:grid-cols-12 lg:gap-12">
            {/* Narrative poster */}
            <Reveal rotate={-1.5} className="lg:col-span-5">
              <article className="poster p-7 text-ink sm:p-9">
                <span className="tape -top-3 left-10 -rotate-6" />
                <span className="tape tape-pink -top-3 right-8 rotate-[8deg]" />
                <p className="label-mono text-ink/60">The person behind the code</p>
                <p className="mt-4 text-base leading-relaxed sm:text-lg">{PERSONAL_INFO.personalNarrative}</p>

                <dl className="mt-7 grid grid-cols-1 gap-3 border-t-2 border-dashed border-ink/25 pt-6 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="label-mono text-ink/50">Based in</dt>
                    <dd className="mt-1 inline-flex items-center gap-1.5 font-semibold">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {PERSONAL_INFO.location}
                    </dd>
                  </div>
                  <div>
                    <dt className="label-mono text-ink/50">Studying</dt>
                    <dd className="mt-1 font-semibold">
                      B.E. ISE · Class of {degree.year}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="label-mono text-ink/50">Speaks</dt>
                    <dd className="mt-1 font-semibold">
                      {BEYOND_THE_CODE.languages.map((l) => l.name).join(' · ')}
                    </dd>
                  </div>
                </dl>
              </article>
            </Reveal>

            {/* Workbench */}
            <Reveal delay={0.1} className="relative lg:col-span-7">
              <p
                className="font-marker mb-4 inline-block text-xl text-paint-yellow"
                style={{ rotate: '-3deg' }}
              >
                interactive — flip through the files ↓
              </p>
              <CodeWorkbench />
            </Reveal>
          </div>

          {/* Pillars */}
          <ul className="mt-24 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-7 lg:gap-9">
            {ABOUT_PILLARS.map((pillar, i) => {
              const style = PILLAR_STYLE[pillar.id];
              const Icon = style.icon;
              return (
                <Reveal as="li" key={pillar.id} delay={i * 0.1} rotate={style.tilt} className="h-full">
                  <div
                    className="group flex h-full flex-col border-2 border-ink bg-(--accent) p-7 text-ink shadow-hard-lg transition-[translate,rotate,box-shadow] duration-300 hover:-translate-y-2 hover:rotate-[1deg]"
                    style={accentStyle(style.color)}
                  >
                    <div className="flex items-start justify-between">
                      <span className="font-poster text-7xl leading-none text-paper [-webkit-text-stroke:2px_var(--color-ink)] [paint-order:stroke_fill]">
                        {pillar.index}
                      </span>
                      <span className="grid h-12 w-12 place-items-center border-2 border-ink bg-paper shadow-hard-sm transition-transform duration-300 group-hover:rotate-12">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="font-poster mt-6 text-4xl">{pillar.title}</h3>
                    <p className="label-mono mt-2 text-ink/70">{pillar.subtitle}</p>
                    <ul className="mt-5 space-y-3 text-[15px] leading-snug">
                      {pillar.highlights.map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <span aria-hidden="true" className="mt-1.5 h-2.5 w-2.5 shrink-0 border-2 border-ink bg-paper" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-auto pt-7">
                      <span className="chip whitespace-normal border-ink bg-ink text-paper">{pillar.metricLabel}</span>
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>

        <DripEdge color="blue" seed={41} />
      </section>

      {/* ============================== EDUCATION ============================== */}
      <section
        id="education"
        aria-labelledby="education-title"
        className="relative z-[15] bg-wall pb-28 pt-36 sm:pb-36 sm:pt-44"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="bg-bricks absolute inset-0" />
          <div className="bg-grain absolute inset-0 opacity-[0.12] mix-blend-multiply" />
          <SprayBlob color="pink" seed={51} className="absolute -left-24 top-1/3 w-[34vw] max-w-[420px] opacity-35" />
          <SprayBlob color="lime" seed={53} className="absolute -right-20 bottom-10 w-[30vw] max-w-[380px] opacity-45" />
        </div>

        <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <SectionHeading
            index="02"
            label="Academic foundation"
            color="pink"
            titleId="education-title"
            title={
              <>
                Education &amp; <GraffitiWord fill="pink" shadow="yellow">coursework</GraffitiWord>
              </>
            }
            description="A consistent academic track record across engineering and foundational sciences in Karnataka."
          />

          <div className="mt-16 grid grid-cols-1 gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-12">
            {/* Sticky scoreboard */}
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <Reveal className="relative inline-block">
                  <Sticker color="lime" shape="burst" rotate={-8} className="h-56 w-56 sm:h-64 sm:w-64">
                    <span className="block px-6">
                      <span className="label-mono block text-[0.62rem]">{degree.primaryScoreLabel}</span>
                      <span className="font-poster block text-6xl sm:text-7xl">
                        {degree.primaryScoreValue.split(' ')[0]}
                      </span>
                      <span className="label-mono block text-[0.62rem]">out of 10 · BMSCE</span>
                    </span>
                  </Sticker>
                  <span
                    className="font-marker absolute -right-4 bottom-2 text-lg text-ink sm:-right-16"
                    style={{ rotate: '-10deg' }}
                  >
                    current CGPA!
                  </span>
                </Reveal>

                <ol className="mt-10 space-y-3" aria-label="Academic timeline">
                  {EDUCATION_TIMELINE.map((item, i) => (
                    <li key={item.id} className="flex items-center gap-3">
                      <span
                        className="font-poster grid h-9 min-w-16 place-items-center border-2 border-ink px-2 text-lg"
                        style={{ backgroundColor: paintVar(EDUCATION_COLORS[i]), color: i === 1 ? '#fff' : undefined }}
                      >
                        {item.year}
                      </span>
                      <span className="text-sm font-semibold">{item.institution}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Timeline */}
            <div className="relative lg:col-span-8">
              <span
                aria-hidden="true"
                className="absolute bottom-4 left-[11px] top-4 w-[6px] rounded-full sm:left-[19px]"
                style={{
                  backgroundImage:
                    'linear-gradient(180deg, var(--color-paint-pink), var(--color-paint-blue) 55%, var(--color-paint-orange))',
                }}
              />
              <Scribble
                variant="arrow"
                color="ink"
                strokeWidth={3}
                className="absolute -bottom-14 left-4 hidden h-14 w-24 sm:block"
              />
              <ol className="relative space-y-12 pl-8 sm:pl-12">
                {EDUCATION_TIMELINE.map((item, index) => {
                  const color = EDUCATION_COLORS[index % EDUCATION_COLORS.length];
                  return (
                    <li key={item.id} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[33px] top-7 h-6 w-6 rounded-full border-[3px] border-ink sm:-left-[41px]"
                        style={{ backgroundColor: paintVar(color) }}
                      />
                      <Reveal rotate={index % 2 ? 0.6 : -0.6}>
                        <article className="poster p-6 sm:p-8" style={accentStyle(color)}>
                          <span className="tape tape-lime -top-3 right-10 rotate-[4deg]" />
                          <div className="flex flex-col gap-5 border-b-2 border-dashed border-ink/25 pb-6 md:flex-row md:items-start md:justify-between">
                            <div className="space-y-2">
                              <p className="label-mono flex flex-wrap items-center gap-2 text-ink/60">
                                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                                <span>{item.location}</span>
                                <span className="chip chip-solid">Class of {item.year}</span>
                              </p>
                              <h3 className="font-poster text-[clamp(1.9rem,3.4vw,2.9rem)]">{item.institution}</h3>
                              <p className="text-base font-semibold text-ink/80">{item.degree}</p>
                            </div>
                            <div className="shrink-0 md:text-right">
                              <p className="label-mono text-ink/60">{item.primaryScoreLabel}</p>
                              <p className="font-poster mt-1 inline-block border-2 border-ink bg-(--accent) px-3 py-1 text-4xl text-(--accent-on) shadow-hard-sm">
                                {item.primaryScoreValue}
                              </p>
                              {item.secondaryScore && (
                                <p className="label-mono mt-2 text-ink/70">{item.secondaryScore}</p>
                              )}
                            </div>
                          </div>
  
                          <ul className="mt-6 space-y-2.5 text-[15px] leading-relaxed text-ink/85">
                            {item.highlights.map((hl) => (
                              <li key={hl} className="flex gap-3">
                                <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 bg-(--accent) outline-2 outline-ink" />
                                <span>{hl}</span>
                              </li>
                            ))}
                          </ul>
  
                          {item.coursework && item.coursework.length > 0 && (
                            <div className="mt-6">
                              <p className="label-mono mb-3 flex items-center gap-2 text-ink/60">
                                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                                Relevant coursework
                              </p>
                              <ul className="flex flex-wrap gap-2">
                                {item.coursework.map((course, ci) => (
                                  <li
                                    key={course}
                                    className="chip border-ink bg-paper text-ink"
                                    style={{ rotate: `${ci % 2 ? 1 : -1}deg` }}
                                  >
                                    {course}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </article>
                      </Reveal>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>

        {/* Paint-roller stripe that drips into the next wall */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3 bg-paint-pink" />
        <DripEdge color="pink" seed={57} count={12} maxLength={90} />
      </section>
    </>
  );
};
