import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ExternalLink, Github, Layers, Users, User } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { ProjectMockup } from './ProjectMockups';

/** Splits "RepoLens — Local-First RAG Engine" into name + tagline. */
export function splitTitle(title: string) {
  const [name, ...rest] = title.split(' — ');
  return { name, tagline: rest.join(' — ') };
}

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, onSelect }) => {
  const wide = project.featuredSpan === 'wide';
  const flip = wide && index % 2 === 1;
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
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      aria-labelledby={`project-${project.id}-title`}
      className={`group relative ${wide ? 'lg:col-span-2' : ''}`}
    >
      <div
        className={`card flex h-full flex-col transition-[transform,box-shadow] duration-300 ease-out hover:-translate-x-1 hover:-translate-y-1 hover:shadow-hard-lg ${
          wide ? 'lg:grid lg:grid-cols-12' : ''
        }`}
      >
        {/* Visual — opens the case file */}
        <button
          type="button"
          onClick={() => onSelect(project)}
          data-cursor-label="Open"
          aria-label={`Open case file: ${name}`}
          className={`relative block overflow-hidden border-b-2 border-ink text-left ${
            wide ? `lg:col-span-7 lg:border-b-0 ${flip ? 'lg:order-2 lg:border-l-2' : 'lg:border-r-2'}` : ''
          }`}
        >
          <ProjectMockup project={project} fill={wide} />
        </button>

        {/* Content */}
        <div className={`relative flex flex-1 flex-col gap-5 p-6 sm:p-8 ${wide ? 'lg:col-span-5' : ''}`}>
          <span
            aria-hidden="true"
            className="font-display text-outline pointer-events-none absolute right-5 top-5 text-6xl sm:right-7 sm:text-7xl"
            style={{ '--stroke-w': '1.5px' } as React.CSSProperties}
          >
            {String(index + 1).padStart(2, '0')}
          </span>

          <ul className="flex flex-wrap items-center gap-2 pr-20" aria-label="Categories">
            <li className="chip chip-solid">{project.category}</li>
            {project.secondaryCategories.map((c) => (
              <li key={c} className="chip border-ink/40 text-steel">
                {c}
              </li>
            ))}
            {project.liveUrl && (
              <li className="chip border-ink text-ink">
                <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-ink" />
                Live
              </li>
            )}
          </ul>

          <div>
            <h3 id={`project-${project.id}-title`} className="font-display text-[clamp(2.2rem,4vw,3.4rem)]">
              {name}
            </h3>
            {tagline && <p className="label-mono mt-3 text-steel">{tagline}</p>}
          </div>

          <p className="text-[15px] leading-relaxed text-ink/85 sm:text-base">{project.shortDescription}</p>

          {project.metrics && (
            <dl className="border-y border-ink/20 py-3">
              {project.metrics.map((m) => (
                <div key={m.label} className="flex items-baseline justify-between gap-4 py-1.5">
                  <dt className="label-mono flex items-center gap-2 text-steel">
                    <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-ink" />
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
            {hiddenCount > 0 && <li className="chip border-ink/25 text-steel">+{hiddenCount} more</li>}
          </ul>

          <p className="flex items-start gap-2 font-mono text-[11px] leading-snug text-steel">
            <OwnerIcon className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {project.ownershipNote}
          </p>

          <div className="mt-auto flex flex-wrap gap-3 pt-2">
            <button type="button" onClick={() => onSelect(project)} className="btn btn-solid btn-sm">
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
                className="btn btn-sm"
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
