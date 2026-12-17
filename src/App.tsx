/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TapeBand } from './components/TapeBand';
import { AboutAndEducation } from './components/AboutAndEducation';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectModal } from './components/ProjectModal';
import { CredentialsAndBeyond } from './components/CredentialsAndBeyond';
import { ContactSection, Footer } from './components/ContactAndFooter';
import { ResumeModal } from './components/ResumeModal';
import { Preloader, shouldShowPreloader } from './components/fx/Preloader';
import { CustomCursor } from './components/fx/CustomCursor';
import { ProjectItem } from './data/portfolioData';
import { useActiveSection } from './hooks/useActiveSection';
import { initSmoothScroll } from './lib/smoothScroll';

const OBSERVED_SECTIONS = [
  'home',
  'about',
  'education',
  'skills',
  'projects',
  'achievements',
  'beyond',
  'contact',
] as const;

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [showPreloader, setShowPreloader] = useState(shouldShowPreloader);
  const [introReady, setIntroReady] = useState(() => !showPreloader);
  const activeSection = useActiveSection(OBSERVED_SECTIONS);

  useEffect(() => initSmoothScroll(), []);

  const openResume = useCallback(() => setResumeOpen(true), []);
  const closeResume = useCallback(() => setResumeOpen(false), []);
  const closeProject = useCallback(() => setSelectedProject(null), []);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      {showPreloader && (
        <Preloader onReveal={() => setIntroReady(true)} onDone={() => setShowPreloader(false)} />
      )}
      <CustomCursor />

      <Navbar activeSection={activeSection} onOpenResume={openResume} />

      {/* Clips decorative paint (splatters, tapes, stickers) that bleeds past the
          viewport edge. `clip` (unlike `hidden`) keeps sticky positioning working. */}
      <div className="overflow-x-clip">
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero onOpenResume={openResume} ready={introReady} />
          <TapeBand />
          <AboutAndEducation />
          <SkillsSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <CredentialsAndBeyond />
          <ContactSection />
        </main>
        <Footer />
      </div>

      <ProjectModal project={selectedProject} onClose={closeProject} />
      <ResumeModal isOpen={resumeOpen} onClose={closeResume} />
    </MotionConfig>
  );
}
