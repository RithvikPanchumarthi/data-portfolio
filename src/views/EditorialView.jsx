import React from 'react';
import EliasHero from '../components/EliasHero';
import About from '../components/About';
import Experience from '../components/Experience';
import PipelineArchitecture from '../components/PipelineArchitecture';
import Projects from '../components/Projects';
import BuilderStats from '../components/BuilderStats';
import GitHubActivity from '../components/GitHubActivity';
import LearningJourney from '../components/LearningJourney';
import Contact from '../components/Contact';
import ViewToggle from '../components/ViewToggle';
import { portfolioData } from '../data/portfolioData.js';

const copy = portfolioData.site.header;
const resume = portfolioData.site.hero.resume;
const heroNav = [
  ...portfolioData.site.eliasHero.navLinks.left,
  ...portfolioData.site.eliasHero.navLinks.right,
];

const EditorialView = () => (
  <>
    <header className="editorial-chrome">
      <div className="editorial-chrome-inner">
        <a href="#top" className="editorial-chrome-brand">
          {copy.name}
        </a>
        <nav className="editorial-chrome-nav" aria-label={copy.navLabel}>
          {heroNav.map((item) => (
            <a key={item.href} href={item.href} className="editorial-chrome-link">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="editorial-chrome-actions">
          <a
            href={resume.href}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-chrome-resume"
          >
            {resume.label}
          </a>
          <ViewToggle />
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
