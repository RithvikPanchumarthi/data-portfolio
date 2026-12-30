import React from 'react';
import About from '../components/About';
import Experience from '../components/Experience';
import PipelineArchitecture from '../components/PipelineArchitecture';
import Projects from '../components/Projects';
import BuilderStats from '../components/BuilderStats';
import GitHubActivity from '../components/GitHubActivity';
import LearningJourney from '../components/LearningJourney';
import Contact from '../components/Contact';
import EliasHero from '../components/EliasHero';
import { portfolioData } from '../data/portfolioData.js';

const EditorialView = () => (
  <>
    <EliasHero />
    <About />
    <Experience />
    <PipelineArchitecture />
    <Projects />
    <section aria-label={portfolioData.site.builder.label} className="pt-24 md:pt-32">
      <BuilderStats />
    </section>
    <GitHubActivity />
    <LearningJourney />
    <Contact />
  </>
);

export default EditorialView;
