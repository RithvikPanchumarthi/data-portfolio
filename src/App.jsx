import React, { Suspense, lazy, useLayoutEffect } from 'react';
import GrainOverlay from './components/GrainOverlay';
import WorkbenchHeader from './components/WorkbenchHeader';
import Workbench from './components/Workbench';
import MartianWalkthrough from './components/MartianWalkthrough';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import GitHubActivity from './components/GitHubActivity';
import LearningJourney from './components/LearningJourney';
import BuilderStats from './components/BuilderStats';
import Contact from './components/Contact';
import { portfolioData } from './data/portfolioData.js';

const ChatWidget = lazy(() => import('./components/ChatWidget'));
const skip = portfolioData.site.a11y;

function App() {
  useLayoutEffect(() => {
    const id = window.location.hash.replace(/^#/, '');
    if (!id) return undefined;
    let tries = 0;
    let timer;
    const jump = () => {
      document.getElementById(id)?.scrollIntoView();
      if (tries++ < 12) timer = window.setTimeout(jump, 50);
    };
    jump();
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground isolate">
      <a href={skip.target} className="skip-link">
        {skip.skipLabel}
      </a>
      <GrainOverlay />
      <WorkbenchHeader />
      <main id="main">
        <Workbench />
        <MartianWalkthrough />
        <About />
        <Experience />
        <Projects />
        <GitHubActivity />
        <LearningJourney />
        <section aria-label={portfolioData.site.builder.label} className="builder-strip">
          <BuilderStats compact />
        </section>
        <Contact />
      </main>
      <Suspense fallback={null}>
        <ChatWidget />
      </Suspense>
    </div>
  );
}

export default App;
