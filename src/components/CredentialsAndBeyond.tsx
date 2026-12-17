import React from 'react';
import { Award, CheckCircle2, Code2, Compass, Languages, Palette, Trophy } from 'lucide-react';
import {
  ACHIEVEMENTS,
  BEYOND_TECHNOLOGY,
  BEYOND_THE_CODE,
  CERTIFICATIONS,
} from '../data/portfolioData';
import { Reveal } from './ui/Reveal';
import { CountUp } from './ui/CountUp';
import { OutlineWord, SectionHeading } from './ui/SectionHeading';

const ACHIEVEMENT_ICONS = [Code2, Trophy];

/** Circular seal with the issuing platform's name (single ink colour). */
const Seal: React.FC<{ text: string }> = ({ text }) => {
  const pathId = `seal-${text.replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <svg viewBox="0 0 120 120" className="h-20 w-20 text-ink/70" aria-hidden="true">
      <defs>
        <path id={pathId} d="M60 60 m-42 0 a42 42 0 1 1 84 0 a42 42 0 1 1 -84 0" />
      </defs>
      <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="60" cy="60" r="30" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text fill="currentColor" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="700" letterSpacing="3">
        <textPath href={`#${pathId}`}>{`${text.toUpperCase()} · CERTIFICATE · `}</textPath>
      </text>
      <rect x="54" y="54" width="12" height="12" fill="currentColor" />
    </svg>
  );
};

/** Inline index + label used for the sub-sections (06, 08). */
const SubHeading: React.FC<{ index: string; label: string; title: string; dark?: boolean; id?: string }> = ({
  index,
  label,
  title,
  dark,
  id,
}) => (
  <div>
    <p className="label-mono flex items-center gap-3">
      <span
        className={`grid h-8 min-w-8 place-items-center px-1.5 font-bold ${dark ? 'bg-paper text-ink' : 'bg-ink text-paper'}`}
      >
        {index}
      </span>
      {label}
    </p>
    <h3 id={id} className="font-display mt-5 text-[clamp(2.4rem,5vw,4.25rem)]">
      {title}
    </h3>
  </div>
);

export const CredentialsAndBeyond: React.FC = () => (
  <>
    {/* ============================ ACHIEVEMENTS ============================ */}
    <section
      id="achievements"
      aria-labelledby="achievements-title"
      className="theme-dark relative pb-32 pt-28 sm:pb-40 sm:pt-36"
    >
      <div aria-hidden="true" className="bg-grid-dark pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="05"
          label="Competitive & algorithmic track record"
          tone="dark"
          titleId="achievements-title"
          title={
            <>
              Achievements &amp; <OutlineWord>milestones</OutlineWord>
            </>
          }
          description="Demonstrated consistency in algorithmic problem-solving and international collegiate programming competitions."
        />

        <ul className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-2">
          {ACHIEVEMENTS.map((achievement, i) => {
            const Icon = ACHIEVEMENT_ICONS[i % ACHIEVEMENT_ICONS.length];
            const [metricMain, ...metricRest] = achievement.metric.split(' ');
            const light = i % 2 === 0;
            return (
              <Reveal as="li" key={achievement.id} delay={i * 0.12}>
                <article
                  className={`relative flex h-full flex-col p-7 transition-[transform,box-shadow] duration-300 hover:-translate-x-1 hover:-translate-y-1 sm:p-9 ${
                    light
                      ? 'card [--shadow-c:var(--color-steel)] shadow-[8px_8px_0_0_var(--color-steel)] hover:shadow-[12px_12px_0_0_var(--color-steel)]'
                      : 'border-2 border-paper bg-ink text-paper'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="chip min-w-0 whitespace-normal">{achievement.contextTag}</span>
                    <span
                      className={`grid h-12 w-12 shrink-0 place-items-center ${light ? 'bg-ink text-paper' : 'bg-paper text-ink'}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <p className="font-display mt-8 flex items-end gap-4 text-[clamp(5.5rem,13vw,10rem)] leading-[0.8]">
                    <CountUp value={metricMain} />
                    {metricRest.length > 0 && (
                      <span className={`label-mono mb-3 text-sm ${light ? 'text-steel' : 'text-ash'}`}>
                        {metricRest.join(' ')}
                      </span>
                    )}
                  </p>

                  <h3 className="font-display mt-8 text-3xl sm:text-4xl">{achievement.title}</h3>
                  <p className={`label-mono mt-3 ${light ? 'text-steel' : 'text-ash'}`}>{achievement.subtitle}</p>
                  <p className={`mt-5 text-base leading-relaxed ${light ? 'text-ink/85' : 'text-paper/80'}`}>
                    {achievement.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </ul>

        {/* Certifications */}
        <div className="mt-28">
          <SubHeading index="06" label="Continuous learning" title="Certifications & learning" dark />
          <p className="mt-4 max-w-2xl text-base text-ash">
            Structured technical coursework reinforcing full-stack web engineering and advanced Data Structures
            &amp; Algorithms.
          </p>

          <ul className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {CERTIFICATIONS.map((cert, i) => (
              <Reveal as="li" key={cert.id} delay={i * 0.1}>
                <article className="card relative flex h-full overflow-hidden shadow-[8px_8px_0_0_var(--color-steel)]">
                  {/* Ticket stub */}
                  <div className="relative flex w-14 shrink-0 items-center justify-center border-r-2 border-dashed border-ink bg-ink text-paper sm:w-16">
                    <span className="label-mono rotate-180 whitespace-nowrap [writing-mode:vertical-rl]">
                      {cert.platform}
                    </span>
                  </div>
                  <div className="relative flex-1 p-6 sm:p-7">
                    <div className="absolute right-3 top-3 hidden sm:block">
                      <Seal text={cert.platform} />
                    </div>
                    <p className="label-mono flex items-center gap-2 text-steel sm:pr-24">
                      <Award className="h-4 w-4" aria-hidden="true" />
                      {cert.platform} · {cert.instructor}
                    </p>
                    <h4 className="font-display mt-4 text-3xl sm:pr-20 sm:text-[2.1rem]">{cert.title}</h4>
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
            ))}
          </ul>
        </div>
      </div>
    </section>

    {/* =========================== BEYOND THE CODE =========================== */}
    <section
      id="beyond"
      aria-labelledby="beyond-title"
      className="relative border-b-2 border-ink bg-mist pb-32 pt-28 sm:pb-40 sm:pt-36"
    >
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="07"
          label="Personal dimensions"
          titleId="beyond-title"
          title={
            <>
              Beyond the <OutlineWord>code</OutlineWord>
            </>
          }
          description="Technical curiosities, visual arts, and multilingual communication."
        />

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Interests */}
          <Reveal>
            <article className="card h-full p-7">
              <div className="flex items-center justify-between border-b-2 border-ink pb-4">
                <h3 className="font-display text-4xl">Interests</h3>
                <Compass className="h-6 w-6" aria-hidden="true" />
              </div>
              <ul className="mt-5 space-y-4">
                {BEYOND_THE_CODE.interests.map((item, i) => (
                  <li key={item.name} className="flex gap-3">
                    <span aria-hidden="true" className="label-mono mt-0.5 w-6 shrink-0 text-steel">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>
                      <span className="block font-bold">{item.name}</span>
                      <span className="block text-sm text-steel">{item.detail}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          {/* Hobbies — inverted for rhythm */}
          <Reveal delay={0.08}>
            <article className="theme-dark h-full border-2 border-ink p-7 shadow-hard [--shadow-c:var(--color-steel)]">
              <div className="flex items-center justify-between border-b border-(--line) pb-4">
                <h3 className="font-display text-4xl">Creative hobbies</h3>
                <Palette className="h-6 w-6" aria-hidden="true" />
              </div>
              <ul className="mt-5 space-y-5">
                {BEYOND_THE_CODE.hobbies.map((item) => (
                  <li key={item.name}>
                    <span className="font-display block text-2xl">{item.name}</span>
                    <span className="mt-1 block text-sm text-ash">{item.detail}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          {/* Languages */}
          <Reveal delay={0.16} className="md:col-span-2 lg:col-span-1">
            <article className="card h-full p-7">
              <div className="flex items-center justify-between border-b-2 border-ink pb-4">
                <h3 className="font-display text-4xl">Languages</h3>
                <Languages className="h-6 w-6" aria-hidden="true" />
              </div>
              <dl className="mt-5 grid grid-cols-2 border-l border-t border-ink/20">
                {BEYOND_THE_CODE.languages.map((lang) => (
                  <div key={lang.name} className="border-b border-r border-ink/20 p-4">
                    <dt className="font-display text-2xl">{lang.name}</dt>
                    <dd className="label-mono mt-2 text-[0.625rem] text-steel">{lang.proficiency}</dd>
                  </div>
                ))}
              </dl>
            </article>
          </Reveal>
        </div>

        {/* Beyond technology — Danz Addix */}
        <div className="mt-28">
          <SubHeading index="08" label="Extracurricular leadership & stage performance" title="Beyond technology" />

          <div className="mt-12 grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <figure className="card p-3 pb-4">
                <div className="overflow-hidden border-2 border-ink">
                  <img
                    src={BEYOND_TECHNOLOGY.imageUrl}
                    alt="Danz Addix collegiate performance crew on stage"
                    loading="lazy"
                    decoding="async"
                    width={1376}
                    height={768}
                    className="img-mono aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <figcaption className="label-mono mt-3 flex items-center justify-between gap-3 px-1">
                  <span>{BEYOND_TECHNOLOGY.organization}</span>
                  <span aria-hidden="true" className="text-steel">
                    FIG. 01
                  </span>
                </figcaption>
              </figure>
            </Reveal>

            <div className="lg:col-span-6">
              <p className="chip chip-solid max-w-full whitespace-normal">{BEYOND_TECHNOLOGY.role}</p>
              <p className="font-display mt-6 text-[clamp(2rem,3.6vw,3rem)]">
                Teamwork, stage presence &amp; cultural representation
              </p>
              <p className="mt-5 text-base leading-relaxed text-ink/85 sm:text-lg">{BEYOND_TECHNOLOGY.summary}</p>

              <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
                {BEYOND_TECHNOLOGY.milestones.map((milestone, i) => {
                  const dark = i === 1;
                  return (
                    <Reveal as="li" key={milestone.id} delay={i * 0.08}>
                      <div
                        className={`h-full border-2 border-ink p-4 shadow-hard-sm ${
                          dark ? 'theme-dark [--shadow-c:var(--color-steel)]' : 'bg-chalk'
                        }`}
                      >
                        <p className={`label-mono text-[0.625rem] ${dark ? 'text-ash' : 'text-steel'}`}>
                          {milestone.highlight}
                        </p>
                        <p className="font-display mt-3 text-xl leading-[0.95]">{milestone.title}</p>
                        <p className={`mt-3 text-xs leading-relaxed ${dark ? 'text-paper/80' : 'text-ink/80'}`}>
                          {milestone.description}
                        </p>
                      </div>
                    </Reveal>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  </>
);
