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
import ViewToggle from '../components/ViewToggle';
import EditionsEntryButton from '../editions/EditionsEntryButton.jsx';
import { portfolioData } from '../data/portfolioData.js';

const { first, last } = portfolioData.site.eliasHero.name;

const EditorialView = () => (
  <>
    <header className="editorial-chrome">
      <div className="editorial-chrome-inner">
        <a href="#top" className="editorial-chrome-brand">
          <span>{first}</span>{' '}{last}
        </a>
        <div className="flex flex-wrap items-center gap-2">
          <ViewToggle />
          <EditionsEntryButton short />
        </div>
      </div>
    </header>
    <main id="main-content">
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
    </main>
  </>
);

export default EditorialView;
