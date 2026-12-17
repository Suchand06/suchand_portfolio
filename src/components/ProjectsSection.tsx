import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FEATURED_PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolioData';
import { filterProjects } from '../utils/portfolioLogic';
import { ProjectCard } from './ProjectCard';
import { OutlineWord, SectionHeading } from './ui/SectionHeading';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'Full Stack', 'AI/ML', 'Backend', 'Other'];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const projects = filterProjects(FEATURED_PROJECTS, activeCategory);

  const filters = (
    <div
      role="group"
      aria-label="Filter projects by category"
      className="flex flex-wrap gap-1 border-2 border-ink bg-chalk p-1 shadow-hard"
    >
      {CATEGORIES.map((id) => {
        const selected = activeCategory === id;
        const count = filterProjects(FEATURED_PROJECTS, id).length;
        return (
          <button
            key={id}
            type="button"
            aria-pressed={selected}
            onClick={() => setActiveCategory(id)}
            className={`label-mono relative px-3 py-2 transition-colors ${
              selected ? 'text-paper' : 'text-ink hover:bg-ink/[0.07]'
            }`}
          >
            {selected && (
              <motion.span
                layoutId="project-filter-pill"
                className="absolute inset-0 bg-ink"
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
      className="relative bg-paper pb-32 pt-28 sm:pb-40 sm:pt-36"
    >
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="04"
          label="Featured engineering work"
          titleId="projects-title"
          title={
            <>
              Things I&apos;ve <OutlineWord>built</OutlineWord>
            </>
          }
          description="Turning ideas into practical software solutions — from local-first RAG engines and AI database workspaces to deep-learning traffic predictors and 60fps canvas games."
          aside={filters}
        />

        <p className="sr-only" aria-live="polite">
          Showing {projects.length} {projects.length === 1 ? 'project' : 'projects'}
          {activeCategory === 'All' ? '' : ` in ${activeCategory}`}
        </p>

        <motion.div
          layout
          data-testid="projects-grid"
          className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-x-10 lg:gap-y-14"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {projects.map((project) => (
              <ProjectCard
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
