import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ExternalLink, Github, Layers, Users, User } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { PaintColor, accentStyle } from '../lib/paint';
import { ProjectMockup } from './ProjectMockups';
import { Sticker } from './street/Sticker';

/** Each project keeps a signature paint colour (cards + case-file modal). */
export const PROJECT_COLORS: Record<string, PaintColor> = {
  repolens: 'blue',
  resumeiq: 'pink',
  datascope: 'lime',
  'space-strike-3d': 'orange',
  spacehack: 'violet',
  'traffic-flow': 'yellow',
};

export const projectColor = (id: string, index = 0): PaintColor =>
  PROJECT_COLORS[id] ?? (['pink', 'yellow', 'blue', 'lime', 'orange', 'violet'] as PaintColor[])[index % 6];

/** Splits "RepoLens — Local-First RAG Engine" into name + tagline. */
export function splitTitle(title: string) {
  const [name, ...rest] = title.split(' — ');
  return { name, tagline: rest.join(' — ') };
}

interface ProjectPosterProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}

export const ProjectPoster: React.FC<ProjectPosterProps> = ({ project, index, onSelect }) => {
  const color = projectColor(project.id, index);
  const wide = project.featuredSpan === 'wide';
  const flip = wide && index % 2 === 1;
  const tilt = index % 2 === 0 ? -0.8 : 0.8;
  const { name, tagline } = splitTitle(project.title);
  const solo = /independently/i.test(project.ownershipNote);
  const OwnerIcon = solo ? User : Users;
  const visibleStack = project.techStack.slice(0, wide ? 8 : 6);
  const hiddenCount = project.techStack.length - visibleStack.length;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      aria-labelledby={`project-${project.id}-title`}
      className={`group relative ${wide ? 'lg:col-span-2' : ''}`}
      style={accentStyle(color)}
    >
      <div
        className={`poster flex h-full rotate-(--tilt) flex-col shadow-[10px_10px_0_0_var(--accent)] transition-[rotate,translate,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:rotate-0 hover:shadow-[14px_14px_0_0_var(--accent)] ${
          wide ? 'lg:grid lg:grid-cols-12' : ''
        }`}
        style={{ '--tilt': `${tilt}deg` } as React.CSSProperties}
      >
        <span className="tape -top-3 left-8 -rotate-[7deg]" />
        {project.liveUrl ? (
          <span className="absolute -right-2 -top-12 z-10 sm:-right-10 sm:-top-14" aria-hidden="true">
            <Sticker color="lime" shape="burst" rotate={14} className="h-20 w-20 sm:h-[5.5rem] sm:w-[5.5rem]">
              <span className="font-poster text-xl leading-none sm:text-2xl">Live!</span>
            </Sticker>
          </span>
        ) : (
          <span className="tape -top-3 right-8 rotate-[6deg]" />
        )}

        {/* Visual — opens the case file */}
        <button
          type="button"
          onClick={() => onSelect(project)}
          data-cursor-label="Open"
          aria-label={`Open case file: ${name}`}
          className={`relative block overflow-hidden border-b-2 border-ink text-left ${
            wide
              ? `lg:col-span-7 lg:border-b-0 ${flip ? 'lg:order-2 lg:border-l-2' : 'lg:border-r-2'}`
              : ''
          }`}
        >
          <ProjectMockup project={project} fill={wide} />
        </button>

        {/* Content */}
        <div className={`relative flex flex-1 flex-col gap-5 p-6 sm:p-8 ${wide ? 'lg:col-span-5' : ''}`}>
          <span
            aria-hidden="true"
            className="font-poster text-outline pointer-events-none absolute right-5 top-4 text-6xl sm:right-7 sm:text-7xl"
            style={{ '--stroke-c': 'var(--color-ink)', '--stroke-w': '1.5px' } as React.CSSProperties}
          >
            {String(index + 1).padStart(2, '0')}
          </span>
          <ul className="flex flex-wrap gap-2 pr-20" aria-label="Categories">
            <li className="chip chip-solid">{project.category}</li>
            {project.secondaryCategories.map((c) => (
              <li key={c} className="chip border-ink/40 text-ink/70">
                {c}
              </li>
            ))}
          </ul>

          <div>
            <h3 id={`project-${project.id}-title`} className="font-poster text-[clamp(2.2rem,4vw,3.4rem)]">
              {name}
            </h3>
            {tagline && <p className="label-mono mt-2 text-ink/60">{tagline}</p>}
          </div>

          <p className="text-[15px] leading-relaxed text-ink/85 sm:text-base">{project.shortDescription}</p>

          {project.metrics && (
            <dl className="border-y-2 border-dashed border-ink/25 py-3">
              {project.metrics.map((m) => (
                <div key={m.label} className="flex items-baseline justify-between gap-4 py-1.5">
                  <dt className="label-mono flex items-center gap-2 text-ink/55">
                    <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 border-2 border-ink bg-(--accent)" />
                    {m.label}
                  </dt>
                  <dd className="text-right font-mono text-xs font-bold sm:text-[13px]">{m.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
            {visibleStack.map((tech) => (
              <li key={tech} className="chip border-ink/25 bg-ink/[0.04] text-ink">
                {tech}
              </li>
            ))}
            {hiddenCount > 0 && <li className="chip border-ink/25 text-ink/60">+{hiddenCount} more</li>}
          </ul>

          <p className="flex items-start gap-2 font-mono text-[11px] leading-snug text-ink/55">
            <OwnerIcon className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {project.ownershipNote}
          </p>

          <div className="mt-auto flex flex-wrap gap-3 pt-2">
            <button type="button" onClick={() => onSelect(project)} className="btn btn-ink btn-sm">
              <Layers className="h-3.5 w-3.5" />
              Case file
            </button>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm"
              aria-label={`${name} source code on GitHub (opens in a new tab)`}
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
              <ArrowUpRight className="h-3 w-3" />
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent btn-sm"
                aria-label={`${name} live demo (opens in a new tab)`}
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live demo
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};
