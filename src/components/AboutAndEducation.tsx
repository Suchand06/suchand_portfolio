import React from 'react';
import { ArrowDown, BookOpen, Code2, Cpu, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import {
  ABOUT_PILLARS,
  BEYOND_THE_CODE,
  EDUCATION_TIMELINE,
  PERSONAL_INFO,
} from '../data/portfolioData';
import { CodeWorkbench } from './CodeWorkbench';
import { Reveal } from './ui/Reveal';
import { ScrollRevealText } from './ui/ScrollRevealText';
import { OutlineWord, SectionHeading } from './ui/SectionHeading';

const SUMMARY_HIGHLIGHTS = [
  'Data Structures and Algorithms',
  'C++, C,',
  'full-stack development',
  'high-performance solutions',
];

const PILLAR_ICONS: Record<string, React.ElementType> = {
  'problem-solving': Code2,
  'software-engineering': Cpu,
  'ai-systems': Sparkles,
};

export const AboutAndEducation: React.FC = () => {
  const degree = EDUCATION_TIMELINE[0];

  return (
    <>
      {/* ================================ ABOUT ================================ */}
      <section
        id="about"
        aria-labelledby="about-title"
        className="relative bg-chalk pb-28 pt-28 sm:pb-36 sm:pt-36"
      >
        <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <SectionHeading
            index="01"
            label="Profile & engineering philosophy"
            titleId="about-title"
            title={
              <>
                A little <OutlineWord>about me</OutlineWord>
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
            className="mt-14 max-w-5xl text-[clamp(1.6rem,3.6vw,3.1rem)] font-bold leading-[1.18] tracking-tight text-ink sm:mt-20"
          />

          <div className="mt-20 grid grid-cols-1 items-start gap-14 lg:mt-24 lg:grid-cols-12 lg:gap-12">
            {/* Narrative */}
            <Reveal className="lg:col-span-5">
              <article className="card p-7 sm:p-9">
                <p className="label-mono text-steel">The person behind the code</p>
                <p className="mt-4 text-base leading-relaxed sm:text-lg">{PERSONAL_INFO.personalNarrative}</p>

                <dl className="mt-7 grid grid-cols-1 gap-4 border-t border-ink/20 pt-6 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="label-mono text-steel">Based in</dt>
                    <dd className="mt-1 inline-flex items-center gap-1.5 font-semibold">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {PERSONAL_INFO.location}
                    </dd>
                  </div>
                  <div>
                    <dt className="label-mono text-steel">Studying</dt>
                    <dd className="mt-1 font-semibold">B.E. ISE · Class of {degree.year}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="label-mono text-steel">Speaks</dt>
                    <dd className="mt-1 font-semibold">
                      {BEYOND_THE_CODE.languages.map((l) => l.name).join(' · ')}
                    </dd>
                  </div>
                </dl>
              </article>
            </Reveal>

            {/* Workbench */}
            <Reveal delay={0.1} className="relative lg:col-span-7">
              <p className="label-mono mb-4 flex items-center gap-2 text-steel">
                Interactive — flip through the files
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </p>
              <CodeWorkbench />
            </Reveal>
          </div>

          {/* Pillars — the middle one inverted for rhythm */}
          <ul className="mt-24 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6 lg:gap-8">
            {ABOUT_PILLARS.map((pillar, i) => {
              const Icon = PILLAR_ICONS[pillar.id] ?? Code2;
              const inverted = i === 1;
              return (
                <Reveal as="li" key={pillar.id} delay={i * 0.1} className="h-full">
                  <div
                    className={`group flex h-full flex-col border-2 border-ink p-7 shadow-hard transition-[transform,box-shadow] duration-300 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-hard-lg ${
                      inverted ? 'theme-dark [--shadow-c:var(--color-steel)]' : 'bg-chalk text-ink'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <span className="font-display text-outline text-7xl leading-none" style={{ '--stroke-w': '1.5px' } as React.CSSProperties}>
                        {pillar.index}
                      </span>
                      <span
                        className={`grid h-12 w-12 place-items-center border-2 transition-colors duration-300 ${
                          inverted
                            ? 'border-paper group-hover:bg-paper group-hover:text-ink'
                            : 'border-ink group-hover:bg-ink group-hover:text-paper'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="font-display mt-8 text-4xl">{pillar.title}</h3>
                    <p className={`label-mono mt-3 ${inverted ? 'text-ash' : 'text-steel'}`}>{pillar.subtitle}</p>
                    <ul className="mt-6 space-y-3 text-[15px] leading-snug">
                      {pillar.highlights.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-current" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-auto pt-8">
                      <span className="chip chip-solid whitespace-normal">{pillar.metricLabel}</span>
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ============================== EDUCATION ============================== */}
      <section
        id="education"
        aria-labelledby="education-title"
        className="relative border-y-2 border-ink bg-mist pb-28 pt-28 sm:pb-36 sm:pt-36"
      >
        <div aria-hidden="true" className="bg-dots pointer-events-none absolute inset-0" />

        <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <SectionHeading
            index="02"
            label="Academic foundation"
            titleId="education-title"
            title={
              <>
                Education &amp; <OutlineWord>coursework</OutlineWord>
              </>
            }
            description="A consistent academic track record across engineering and foundational sciences in Karnataka."
          />

          <div className="mt-16 grid grid-cols-1 gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-12">
            {/* Sticky scoreboard */}
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <Reveal>
                  <div className="theme-dark border-2 border-ink p-6 shadow-hard [--shadow-c:var(--color-steel)] sm:p-7">
                    <p className="label-mono text-ash">Current {degree.primaryScoreLabel}</p>
                    <p className="font-display mt-3 flex items-baseline gap-3 text-[clamp(5rem,9vw,7.5rem)]">
                      {degree.primaryScoreValue.split(' ')[0]}
                      <span className="label-mono text-ash">/ 10</span>
                    </p>
                    <p className="label-mono mt-4 border-t border-(--line) pt-4 text-ash">{degree.institution}</p>
                  </div>
                </Reveal>

                <ol className="mt-8 border-2 border-ink bg-chalk" aria-label="Academic timeline">
                  {EDUCATION_TIMELINE.map((item, i) => (
                    <li
                      key={item.id}
                      className={`flex items-center gap-4 px-4 py-3 ${i > 0 ? 'border-t border-ink/20' : ''}`}
                    >
                      <span className="font-display grid h-8 min-w-14 place-items-center bg-ink px-2 text-lg text-paper">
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
              <span aria-hidden="true" className="absolute bottom-4 left-[11px] top-4 w-[2px] bg-ink sm:left-[19px]" />
              <ol className="relative space-y-12 pl-8 sm:pl-12">
                {EDUCATION_TIMELINE.map((item, index) => (
                  <li key={item.id} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[30px] top-8 h-4 w-4 border-2 border-ink sm:-left-[38px] ${
                        index === 0 ? 'bg-ink' : 'bg-mist'
                      }`}
                    />
                    <Reveal>
                      <article className="card p-6 sm:p-8">
                        <div className="flex flex-col gap-5 border-b border-ink/20 pb-6 md:flex-row md:items-start md:justify-between">
                          <div className="space-y-2">
                            <p className="label-mono flex flex-wrap items-center gap-2 text-steel">
                              <GraduationCap className="h-4 w-4" aria-hidden="true" />
                              <span>{item.location}</span>
                              <span className="chip chip-solid">Class of {item.year}</span>
                            </p>
                            <h3 className="font-display text-[clamp(1.9rem,3.4vw,2.9rem)]">{item.institution}</h3>
                            <p className="text-base font-semibold text-steel">{item.degree}</p>
                          </div>
                          <div className="shrink-0 md:text-right">
                            <p className="label-mono text-steel">{item.primaryScoreLabel}</p>
                            <p className="font-display mt-2 inline-block bg-ink px-3 py-1.5 text-4xl text-paper">
                              {item.primaryScoreValue}
                            </p>
                            {item.secondaryScore && (
                              <p className="label-mono mt-2 text-steel">{item.secondaryScore}</p>
                            )}
                          </div>
                        </div>

                        <ul className="mt-6 space-y-2.5 text-[15px] leading-relaxed">
                          {item.highlights.map((hl) => (
                            <li key={hl} className="flex gap-3">
                              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-ink" />
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>

                        {item.coursework && item.coursework.length > 0 && (
                          <div className="mt-6">
                            <p className="label-mono mb-3 flex items-center gap-2 text-steel">
                              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                              Relevant coursework
                            </p>
                            <ul className="flex flex-wrap gap-2">
                              {item.coursework.map((course) => (
                                <li key={course} className="chip text-ink">
                                  {course}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </article>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
