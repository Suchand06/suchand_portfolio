import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FEATURED_PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolioData';
import { filterProjects } from '../utils/portfolioLogic';
import { PaintColor, accentStyle } from '../lib/paint';
import { ProjectPoster } from './ProjectPoster';
import { SprayBlob } from './street/SprayBlob';
import { Splatter } from './street/Splatter';
import { GraffitiWord, SectionHeading } from './ui/SectionHeading';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: { id: ProjectCategory; color: PaintColor }[] = [
  { id: 'All', color: 'orange' },
  { id: 'Full Stack', color: 'pink' },
  { id: 'AI/ML', color: 'blue' },
  { id: 'Backend', color: 'lime' },
  { id: 'Other', color: 'yellow' },
];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const projects = filterProjects(FEATURED_PROJECTS, activeCategory);

  const filters = (
    <div
      role="group"
      aria-label="Filter projects by category"
      className="flex flex-wrap gap-1.5 border-2 border-ink bg-paper p-1.5 shadow-[6px_6px_0_0_var(--color-paint-orange)]"
    >
      {CATEGORIES.map(({ id, color }) => {
        const selected = activeCategory === id;
        const count = filterProjects(FEATURED_PROJECTS, id).length;
        return (
          <button
            key={id}
            type="button"
            aria-pressed={selected}
            onClick={() => setActiveCategory(id)}
            className={`label-mono relative px-3 py-2 transition-colors ${
              selected ? 'text-(--accent-on)' : 'text-ink hover:bg-ink/[0.07]'
            }`}
            style={accentStyle(color)}
          >
            {selected && (
              <motion.span
                layoutId="project-filter-pill"
                className="absolute inset-0 border-2 border-ink bg-(--accent)"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative z-10">
              {id} <span className="opacity-60">({count})</span>
            </span>
          </button>
        );
      })}
    </div>
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative bg-wall pb-32 pt-40 sm:pb-40 sm:pt-48"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-grain absolute inset-0 opacity-[0.14] mix-blend-multiply" />
        <SprayBlob color="orange" seed={81} className="absolute -right-24 top-24 w-[40vw] max-w-[520px] opacity-50" />
        <SprayBlob color="blue" seed={83} className="absolute -left-32 top-[45%] w-[36vw] max-w-[460px] opacity-30" />
        <SprayBlob color="pink" seed={87} className="absolute bottom-0 right-[20%] w-[30vw] max-w-[400px] opacity-35" />
        <Splatter color="orange" seed={14} className="absolute left-[46%] top-28 hidden w-24 lg:block" />
      </div>

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="04"
          label="Featured engineering work"
          color="orange"
          titleId="projects-title"
          title={
            <>
              Things I&apos;ve <GraffitiWord fill="orange" shadow="blue">built</GraffitiWord>
            </>
          }
          description="Turning ideas into practical software solutions — from local-first RAG engines and AI database workspaces to deep-learning traffic predictors and 60fps canvas games."
          aside={filters}
        />

        <p className="sr-only" aria-live="polite">
          Showing {projects.length} {projects.length === 1 ? 'project' : 'projects'}
          {activeCategory === 'All' ? '' : ` in ${activeCategory}`}
        </p>

        <motion.div layout data-testid="projects-grid" className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-x-12 lg:gap-y-16">
          <AnimatePresence mode="popLayout" initial={false}>
            {projects.map((project) => (
              <ProjectPoster
                key={project.id}
                project={project}
                index={FEATURED_PROJECTS.indexOf(project)}
                onSelect={onSelectProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
