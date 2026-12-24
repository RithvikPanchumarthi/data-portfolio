import React, { Suspense, lazy, useEffect, useLayoutEffect, useState } from 'react';
import GrainOverlay from './components/GrainOverlay';
import WorkbenchHeader from './components/WorkbenchHeader';
import WorkbenchView from './views/WorkbenchView';
import { ViewModeProvider, useViewMode } from './hooks/useViewMode';
import { portfolioData } from './data/portfolioData.js';
import {
  DIRECTORY_SLUG,
  getEditionMeta,
  loadEditionComponent,
  readCompanySlug,
} from './editions/registry.js';

const ChatWidget = lazy(() => import('./components/ChatWidget'));
const EditorialView = lazy(() => import('./views/EditorialView'));
const EditionsDirectory = lazy(() => import('./editions/EditionsDirectory.jsx'));

const a11y = portfolioData.site.a11y;
const views = portfolioData.site.views;

const EditorialFallback = () => (
  <main id="main-content" className="min-h-screen px-4 py-24 text-sm tracking-widest uppercase text-muted-foreground">
    {views.loadingEditorial}
  </main>
);

const EditionFallback = () => (
  <main id="main-content" className="min-h-screen px-4 py-24 text-sm tracking-widest uppercase text-muted-foreground">
    Loading recruiter edition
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

function DefaultPortfolio() {
  const { mode } = useViewMode();

  useLayoutEffect(() => jumpToHash(), [mode]);

  return (
    <div id="top" className="min-h-screen bg-background text-foreground isolate">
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
    </div>
  );
}

function Shell() {
  const [company, setCompany] = useState(readCompanySlug);

  useEffect(() => {
    const onPop = () => setCompany(readCompanySlug());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useLayoutEffect(() => jumpToHash(), [company]);

  const meta = company && company !== DIRECTORY_SLUG ? getEditionMeta(company) : null;
  const Edition = meta ? loadEditionComponent(meta.slug) : null;

  return (
    <>
      <a href={a11y.target} className="skip-link">
        {a11y.skipToContent}
      </a>
      {company === DIRECTORY_SLUG ? (
        <Suspense fallback={<EditionFallback />}>
          <EditionsDirectory />
        </Suspense>
      ) : meta && Edition ? (
        <Suspense fallback={<EditionFallback />}>
          <Edition data={portfolioData} meta={meta} />
        </Suspense>
      ) : (
        <DefaultPortfolio />
      )}
      <Suspense fallback={null}>
        <ChatWidget />
      </Suspense>
    </>
  );
}

function App() {
  return (
    <ViewModeProvider>
      <Shell />
    </ViewModeProvider>
  );
}

export default App;
