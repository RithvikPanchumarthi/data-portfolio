import React, { Suspense, lazy, useLayoutEffect } from 'react';
import GrainOverlay from './components/GrainOverlay';
import WorkbenchHeader from './components/WorkbenchHeader';
import WorkbenchView from './views/WorkbenchView';
import { ViewModeProvider, useViewMode } from './hooks/useViewMode';
import { CompanyEditionProvider, useCompanyEdition } from './hooks/useCompanyEdition.jsx';
import { EditionRoute } from './editions/EditionRoute.jsx';
import { portfolioData } from './data/portfolioData.js';

const ChatWidget = lazy(() => import('./components/ChatWidget'));
const EditorialView = lazy(() => import('./views/EditorialView'));

const a11y = portfolioData.site.a11y;
const views = portfolioData.site.views;

const EditorialFallback = () => (
  <main id="main-content" className="min-h-screen px-4 py-24 text-sm tracking-widest uppercase text-muted-foreground">
    {views.loadingEditorial}
  </main>
);

const jumpToHash = () => {
  const id = window.location.hash.replace(/^#/, '');
  if (!id) return undefined;
  let tries = 0;
  let timer;
  const jump = () => {
    document.getElementById(id)?.scrollIntoView();
    if (tries++ < 16) timer = window.setTimeout(jump, 50);
  };
  jump();
  return () => window.clearTimeout(timer);
};

function Shell() {
  const { mode } = useViewMode();

  useLayoutEffect(() => jumpToHash(), [mode]);

  return (
    <div id="top" className="min-h-screen bg-background text-foreground isolate">
      <a href={a11y.target} className="skip-link">
        {a11y.skipToContent}
      </a>
      <GrainOverlay />
      {mode === 'workbench' ? (
        <>
          <WorkbenchHeader />
          <main id="main-content">
            <WorkbenchView />
          </main>
        </>
      ) : (
        <Suspense fallback={<EditorialFallback />}>
          <EditorialView />
        </Suspense>
      )}
      <Suspense fallback={null}>
        <ChatWidget />
      </Suspense>
    </div>
  );
}

function Root() {
  const { company } = useCompanyEdition();
  if (company) return <EditionRoute />;
  return <Shell />;
}

function App() {
  return (
    <ViewModeProvider>
      <CompanyEditionProvider>
        <Root />
      </CompanyEditionProvider>
    </ViewModeProvider>
  );
}

export default App;
