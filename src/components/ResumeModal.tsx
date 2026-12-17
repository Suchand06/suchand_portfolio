import React from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  ACHIEVEMENTS,
  BEYOND_TECHNOLOGY,
  CERTIFICATIONS,
  EDUCATION_TIMELINE,
  FEATURED_PROJECTS,
  PERSONAL_INFO,
  SKILL_CATEGORIES,
} from '../data/portfolioData';
import { downloadResume, printResume } from '../utils/resumeActions';
import { Modal } from './ui/Modal';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const Heading: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h4 className="label-mono mb-3 flex items-center gap-3 text-ink">
    <span aria-hidden="true" className="h-3 w-3 border-2 border-ink bg-paint-pink" />
    {children}
    <span aria-hidden="true" className="h-0.5 flex-1 bg-ink/15" />
  </h4>
);

/** Résumé preview sheet with print-to-PDF and HTML download. */
export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => (
  <Modal
    open={isOpen}
    onClose={onClose}
    labelledBy="resume-modal-title"
    panelClassName="max-w-4xl border-2 border-ink bg-paper text-ink shadow-[12px_12px_0_0_var(--color-paint-yellow)]"
  >
    {/* Action bar */}
    <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink bg-paint-yellow px-5 py-4 sm:px-8">
      <div>
        <p className="label-mono text-ink/70">Curriculum vitae</p>
        <h2 id="resume-modal-title" className="font-poster text-3xl sm:text-4xl">
          {PERSONAL_INFO.fullName} — Resume
        </h2>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={printResume} className="btn btn-sm">
          <Printer className="h-3.5 w-3.5" />
          Print / Save PDF
        </button>
        <button type="button" onClick={downloadResume} className="btn btn-ink btn-sm" data-autofocus>
          <Download className="h-3.5 w-3.5" />
          Download resume
        </button>
        <button type="button" onClick={onClose} aria-label="Close resume" className="icon-btn h-10 w-10">
          <X className="h-5 w-5" />
        </button>
      </div>
    </div>

    {/* Sheet */}
    <div className="space-y-8 p-5 text-sm sm:p-10">
      <div className="flex flex-col justify-between gap-4 border-b-2 border-ink pb-6 sm:flex-row sm:items-end">
        <div>
          <h3 className="font-poster text-5xl">{PERSONAL_INFO.fullName}</h3>
          <p className="label-mono mt-2 text-ink/70">Information Science &amp; Engineering · Software Engineer</p>
        </div>
        <div className="space-y-0.5 font-mono text-xs text-ink/70 sm:text-right">
          <div>{PERSONAL_INFO.location}</div>
          <div>{PERSONAL_INFO.email}</div>
          <div>github.com/Suchand06 · linkedin.com/in/suchand-c-achar</div>
        </div>
      </div>

      <section>
        <Heading>Summary</Heading>
        <p className="leading-relaxed text-ink/85">{PERSONAL_INFO.resumeSummary}</p>
      </section>

      <section>
        <Heading>Education</Heading>
        <ul className="space-y-3">
          {EDUCATION_TIMELINE.map((ed) => (
            <li
              key={ed.id}
              className="flex flex-col justify-between gap-2 border-2 border-ink/15 bg-wall/60 p-4 sm:flex-row sm:items-center"
            >
              <div>
                <div className="font-bold">
                  {ed.institution} ({ed.location})
                </div>
                <div className="text-xs text-ink/75">{ed.degree}</div>
              </div>
              <div className="shrink-0 font-mono text-xs sm:text-right">
                <div className="font-bold">
                  {ed.primaryScoreLabel}: {ed.primaryScoreValue}
                </div>
                <div className="text-ink/60">
                  {ed.year}
                  {ed.secondaryScore ? ` · ${ed.secondaryScore}` : ''}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <Heading>Technical skills</Heading>
        <ul className="grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2">
          {SKILL_CATEGORIES.map((cat) => (
            <li key={cat.id} className="border-2 border-ink/15 bg-wall/60 p-3">
              <span className="font-bold">{cat.title}: </span>
              <span className="text-ink/80">{cat.skills.map((s) => s.name).join(', ')}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <Heading>Featured projects</Heading>
        <ul className="space-y-2.5">
          {FEATURED_PROJECTS.map((proj) => (
            <li key={proj.id} className="space-y-1 border-2 border-ink/15 bg-wall/60 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold">{proj.title}</span>
                <span className="font-mono text-xs text-ink/60">{proj.techStack.slice(0, 5).join(' · ')}</span>
              </div>
              <p className="text-xs text-ink/80">{proj.shortDescription}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <section>
          <Heading>Achievements &amp; certifications</Heading>
          <ul className="space-y-2 text-xs text-ink/80">
            {ACHIEVEMENTS.map((a) => (
              <li key={a.id}>
                • <strong className="text-ink">{a.metric} {a.title}:</strong> {a.description}
              </li>
            ))}
            {CERTIFICATIONS.map((c) => (
              <li key={c.id}>
                • <strong className="text-ink">{c.title}</strong> — {c.instructor} ({c.platform})
              </li>
            ))}
          </ul>
        </section>
        <section>
          <Heading>Extracurricular leadership</Heading>
          <div className="space-y-1.5 text-xs text-ink/80">
            <div className="font-bold text-ink">
              {BEYOND_TECHNOLOGY.organization} — {BEYOND_TECHNOLOGY.role}
            </div>
            {BEYOND_TECHNOLOGY.milestones.map((m) => (
              <div key={m.id}>• {m.description}</div>
            ))}
          </div>
        </section>
      </div>
    </div>
  </Modal>
);
