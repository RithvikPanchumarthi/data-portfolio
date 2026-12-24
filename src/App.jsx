import React, { Suspense, lazy, useLayoutEffect, useMemo } from 'react';
import GrainOverlay from './components/GrainOverlay';
import WorkbenchHeader from './components/WorkbenchHeader';
import WorkbenchView from './views/WorkbenchView';
import { ViewModeProvider, useViewMode } from './hooks/useViewMode';
import { CompanyEditionProvider, useCompanyEdition } from './hooks/useCompanyEdition';
import { portfolioData } from './data/portfolioData.js';
import {
  getEditionLoader,
  hasEdition,
  isDirectorySlug,
  listEditionMeta,
} from './editions/registry';
import EditionDirectory from './editions/EditionDirectory';
import './editions/editions.css';

const ChatWidget = lazy(() => import('./components/ChatWidget'));
const EditorialView = lazy(() => import('./views/EditorialView'));

const a11y = portfolioData.site.a11y;
const views = portfolioData.site.views;

const editionComponentCache = {};

const loadEditionComponent = (slug) => {
  if (!editionComponentCache[slug]) {
    const loader = getEditionLoader(slug);
    editionComponentCache[slug] = lazy(loader);
  }
  return editionComponentCache[slug];
};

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

function EditionRoute() {
  const { slug, setSlug } = useCompanyEdition();
  const editionList = useMemo(() => listEditionMeta(), []);

  if (!slug) return <Shell />;

  if (isDirectorySlug(slug) || !hasEdition(slug)) {
    return (
      <EditionDirectory
        editions={editionList}
        onBackToDefault={() => setSlug(null)}
        onSwitchEdition={setSlug}
        unknownSlug={!isDirectorySlug(slug) && !hasEdition(slug) ? slug : null}
      />
    );
  }

  const Edition = loadEditionComponent(slug);
  const meta = editionList.find((item) => item.slug === slug);

  return (
    <Suspense
      fallback={
        <main className="min-h-screen px-4 py-24 text-sm tracking-widest uppercase">
          Loading recruiter edition
        </main>
      }
    >
      <Edition
        data={portfolioData}
        meta={meta}
        onBackToDefault={() => setSlug(null)}
        onSwitchEdition={setSlug}
        editions={editionList}
      />
    </Suspense>
  );
}

function App() {
  return (
    <CompanyEditionProvider>
      <ViewModeProvider>
        <EditionRoute />
      </ViewModeProvider>
    </CompanyEditionProvider>
  );
}

export default App;
