import React from 'react';
import Workbench from '../components/Workbench';
import MartianWalkthrough from '../components/MartianWalkthrough';
import About from '../components/About';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import GitHubActivity from '../components/GitHubActivity';
import LearningJourney from '../components/LearningJourney';
import BuilderStats from '../components/BuilderStats';
import Contact from '../components/Contact';
import { portfolioData } from '../data/portfolioData.js';

const WorkbenchView = () => (
  <>
    <Workbench />
    <MartianWalkthrough />
    <About />
    <Experience />
    <Projects />
    <GitHubActivity drawer />
    <LearningJourney />
    <section aria-label={portfolioData.site.builder.label} className="builder-strip">
      <BuilderStats compact />
    </section>
    <Contact />
  </>
);

export default WorkbenchView;
