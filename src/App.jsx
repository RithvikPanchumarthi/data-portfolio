import React, { Suspense, lazy, useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import GrainOverlay from './components/GrainOverlay';
import PoolIntro from './components/PoolIntro';
import EliasHero from './components/EliasHero';
import BuilderStats from './components/BuilderStats';
import About from './components/About';
import Experience from './components/Experience';
import PipelineArchitecture from './components/PipelineArchitecture';
import Projects from './components/Projects';
import GitHubActivity from './components/GitHubActivity';
import LearningJourney from './components/LearningJourney';
import Contact from './components/Contact';

// Loaded on its own chunk (border-beam + the knowledge file) once the intro is done.
const ChatWidget = lazy(() => import('./components/ChatWidget'));

// Visitors who ask for reduced motion skip the pool intro (the Elias splash skips itself too).
const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Load sequence: pool intro (2 s) → Elias ink splash → hero. The page mounts at the handoff, so the ink splash
// starts its own timers then and the section reveals below don't fire while hidden.
// The Elias hero carries the only navigation (its own navbar); there is no sticky Header.
function App() {
  const [poolDone, setPoolDone] = useState(prefersReducedMotion);
  const finishPool = useCallback(() => setPoolDone(true), []);

  return (
    <div className="min-h-screen bg-background text-foreground isolate">
      <GrainOverlay />
      <AnimatePresence>
        {!poolDone && (
          <motion.div key="pool-intro" exit={{ opacity: 0 }} transition={{ duration: 0.4, ease: 'easeOut' }}>
            <PoolIntro onDone={finishPool} />
          </motion.div>
        )}
      </AnimatePresence>
      {poolDone && (
        <main>
          <EliasHero />
          <section aria-label="Building with AI" className="pt-24 md:pt-32">
            <BuilderStats />
          </section>
          <About />
          <Experience />
          <PipelineArchitecture />
          <Projects />
          <GitHubActivity />
          <LearningJourney />
          <Contact />
        </main>
      )}
      {poolDone && (
        <Suspense fallback={null}>
          <ChatWidget />
        </Suspense>
      )}
    </div>
  );
}

export default App;
