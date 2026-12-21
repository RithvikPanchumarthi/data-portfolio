import React, { Suspense, lazy, useEffect } from 'react';
import GrainOverlay from './components/GrainOverlay';
import EliasHero from './components/EliasHero';
import BuilderStats from './components/BuilderStats';
import About from './components/About';
import Experience from './components/Experience';
import PipelineArchitecture from './components/PipelineArchitecture';
import Projects from './components/Projects';
import GitHubActivity from './components/GitHubActivity';
import LearningJourney from './components/LearningJourney';
import Contact from './components/Contact';
import { portfolioData } from './data/portfolioData.js';

// Own chunk (border-beam + knowledge.json). Pool intro is not in the landing flow.
const ChatWidget = lazy(() => import('./components/ChatWidget'));

const a11y = portfolioData.site.a11y;

// Main mounts on first paint so #pipelines / #projects / #contact deep links resolve.
// The Elias hero is the only navigation; there is no sticky Header. Building with AI
// sits after Projects so AI tooling supports the engineering story.
function App() {
  useEffect(() => {
    const id = window.location.hash.replace(/^#/, '');
    if (!id) return;
    const jump = () => document.getElementById(id)?.scrollIntoView();
    jump();
    window.requestAnimationFrame(jump);
  }, []);

  return (
    <div id="top" className="min-h-screen bg-background text-foreground isolate">
      <a href="#main-content" className="skip-link">
        {a11y.skipToContent}
      </a>
      <GrainOverlay />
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
      <Suspense fallback={null}>
        <ChatWidget />
      </Suspense>
    </div>
  );
}

export default App;
