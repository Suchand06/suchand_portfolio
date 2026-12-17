import React, { useEffect, useState } from 'react';
import { CheckCircle2, Cpu, ExternalLink, GitCommit, Github, X } from 'lucide-react';
import { FEATURED_PROJECTS, ProjectItem } from '../data/portfolioData';
import { accentStyle } from '../lib/paint';
import { Modal } from './ui/Modal';
import { ProjectMockup } from './ProjectMockups';
import { projectColor, splitTitle } from './ProjectPoster';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

/** Full "case file" for a project: problem, architecture, metrics, features, workflow, links. */
export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  // Keep the last project rendered while the exit animation plays.
  const [shown, setShown] = useState<ProjectItem | null>(project);
  useEffect(() => {
    if (project) setShown(project);
  }, [project]);

  const current = project ?? shown;
  const index = current ? FEATURED_PROJECTS.indexOf(current) : 0;
  const color = current ? projectColor(current.id, index) : 'yellow';

  return (
    <Modal
      open={Boolean(project)}
      onClose={onClose}
      labelledBy="modal-project-title"
      panelClassName="max-w-5xl border-2 border-ink bg-paper text-ink"
      panelStyle={accentStyle(color, { boxShadow: '12px 12px 0 0 var(--accent)' })}
    >
      {current && (
        <>
          {/* Header */}
          <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b-2 border-ink bg-(--accent) px-5 py-4 text-(--accent-on) sm:px-8">
            <div className="min-w-0">
              <p className="label-mono opacity-80">
                Case file {String(index + 1).padStart(2, '0')} · {current.category}
              </p>
              <h2 id="modal-project-title" className="font-poster mt-1 text-[clamp(2rem,5vw,3.5rem)]">
                {splitTitle(current.title).name}
              </h2>
              <p className="mt-1 text-sm font-semibold opacity-90">{current.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              data-autofocus
              className="icon-btn shrink-0"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="border-b-2 border-ink">
            <ProjectMockup project={current} />
          </div>

          <div className="space-y-10 p-5 sm:p-8">
            <p className="flex items-center gap-2 font-mono text-xs text-ink/60">{current.ownershipNote}</p>

            {/* Problem & architecture */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <section className="border-2 border-ink bg-wall p-5">
                <h3 className="label-mono mb-3 inline-block bg-ink px-2 py-1 text-paper">Problem addressed</h3>
                <p className="text-[15px] leading-relaxed">{current.problemSolved}</p>
              </section>
              <section className="border-2 border-ink bg-wall p-5">
                <h3 className="label-mono mb-3 inline-block bg-ink px-2 py-1 text-paper">
                  System architecture &amp; implementation
                </h3>
                <p className="text-[15px] leading-relaxed">{current.architectureSummary}</p>
              </section>
            </div>

            {/* Metrics */}
            {current.metrics && (
              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {current.metrics.map((metric, i) => (
                  <div
                    key={metric.label}
                    className="border-2 border-ink bg-paper p-4 shadow-hard-sm"
                    style={{ rotate: `${(i - 1) * 0.8}deg` }}
                  >
                    <dt className="label-mono text-ink/60">{metric.label}</dt>
                    <dd className="font-poster mt-2 text-3xl">{metric.value}</dd>
                    <dd className="mt-1 text-xs text-ink/65">{metric.detail}</dd>
                  </div>
                ))}
              </dl>
            )}

            {/* Features */}
            <section>
              <h3 className="font-poster mb-4 flex items-center gap-2 text-3xl">
                <Cpu className="h-6 w-6" aria-hidden="true" />
                Feature &amp; technical breakdown
              </h3>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {current.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 border-2 border-ink/15 bg-wall/60 p-3 text-sm leading-relaxed">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Workflow */}
            <section>
              <h3 className="font-poster mb-4 flex items-center gap-2 text-3xl">
                <GitCommit className="h-6 w-6" aria-hidden="true" />
                Engineering workflow
              </h3>
              <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {current.workflowSteps.map((step, i) => (
                  <li key={step} className="flex items-start gap-3 text-sm leading-relaxed">
                    <span className="font-poster grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-ink bg-(--accent) text-xl text-(--accent-on) shadow-hard-sm">
                      {i + 1}
                    </span>
                    <span className="pt-1.5">{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* Stack & links */}
            <div className="flex flex-col gap-6 border-t-2 border-dashed border-ink/25 pt-8 md:flex-row md:items-end md:justify-between">
              <div>
                <h3 className="label-mono mb-3 text-ink/60">Full technology stack</h3>
                <ul className="flex flex-wrap gap-2">
                  {current.techStack.map((tech) => (
                    <li key={tech} className="chip border-ink bg-paper text-ink">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <a href={current.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ink">
                  <Github className="h-4 w-4" />
                  View repository
                </a>
                {current.liveUrl && (
                  <a href={current.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-accent">
                    <ExternalLink className="h-4 w-4" />
                    Open live demo
                  </a>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </Modal>
  );
};
