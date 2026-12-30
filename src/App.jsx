import React, { Suspense, lazy, useEffect, useLayoutEffect } from 'react';
import GrainOverlay from './components/GrainOverlay';
import PortfolioHeader from './components/PortfolioHeader';
import EditorialView from './views/EditorialView';
import { ViewModeProvider, useViewMode } from './hooks/useViewMode';
import { CompanyEditionProvider, useCompanyEdition } from './hooks/useCompanyEdition.jsx';
import { loadEditionLazy } from './editions/registry.js';
import { EditionChromeHost } from './editions/EditionChrome.jsx';
import EditionDocumentMeta from './editions/EditionDocumentMeta.jsx';
import { portfolioData } from './data/portfolioData.js';
import { installClickTracking } from './utils/track.js';

const ChatWidget = lazy(() => import('./components/ChatWidget'));
const WorkbenchView = lazy(() => import('./views/WorkbenchView'));
const EditionsDirectory = lazy(() => import('./editions/EditionsDirectory'));

const a11y = portfolioData.site.a11y;
const views = portfolioData.site.views;
const editionsCopy = portfolioData.site.editions;

const WorkbenchFallback = () => (
  <p className="min-h-screen px-4 py-24 text-sm tracking-widest uppercase text-muted-foreground">
    {views.loadingWorkbench}
  </p>
);

const EditionFallback = () => (
  <main id="main-content" className="min-h-screen px-4 py-24 text-sm tracking-widest uppercase">
    {editionsCopy.loading}
  </main>
);

const jumpToHash = () => {
  const id = window.location.hash.replace(/^#/, '');
  if (!id) return undefined;
  let tries = 0;
  let timer;
  const jump = () => {
    if (window.location.hash.replace(/^#/, '') !== id) return;
    document.getElementById(id)?.scrollIntoView();
    if (tries++ < 16) timer = window.setTimeout(jump, 50);
  };
  jump();
  return () => window.clearTimeout(timer);
};

function InitialHashJump() {
  useLayoutEffect(() => jumpToHash(), []);
  return null;
}

function DefaultPortfolio() {
  const { mode } = useViewMode();

  return (
    <div id="top" className="min-h-screen bg-background text-foreground isolate">
      <GrainOverlay />
      <PortfolioHeader />
      <main id="main-content">
        {mode === 'workbench' ? (
          <Suspense fallback={<WorkbenchFallback />}>
            <WorkbenchView />
            <InitialHashJump />
          </Suspense>
        ) : (
          <>
            <EditorialView />
            <InitialHashJump />
          </>
        )}
      </main>
    </div>
  );
}

function Shell() {
  const { kind, meta, editions, setCompany, backToDefault } = useCompanyEdition();
  const Edition = meta ? loadEditionLazy(meta.slug) : null;

  return (
    <>
      <a href={a11y.target} className="skip-link">
        {a11y.skipToContent}
      </a>
      {kind === 'directory' || kind === 'unknown' ? (
        <Suspense fallback={<EditionFallback />}>
          <EditionsDirectory />
        </Suspense>
      ) : kind === 'edition' && Edition ? (
        <Suspense fallback={<EditionFallback />}>
          <EditionChromeHost
            meta={meta}
            editions={editions}
            onBackToDefault={backToDefault}
            onSwitchEdition={setCompany}
          >
            <Edition
              data={portfolioData}
              meta={meta}
              onBackToDefault={backToDefault}
              onSwitchEdition={setCompany}
              editions={editions}
            />
          </EditionChromeHost>
        </Suspense>
      ) : (
        <DefaultPortfolio />
      )}
      <Suspense fallback={null}>
        <ChatWidget edition={kind === 'edition' ? meta : null} />
      </Suspense>
    </>
  );
}

function AnalyticsListener() {
  useEffect(() => installClickTracking(), []);
  return null;
}

function App() {
  return (
    <ViewModeProvider>
      <CompanyEditionProvider>
        <EditionDocumentMeta />
        <AnalyticsListener />
        <Shell />
      </CompanyEditionProvider>
    </ViewModeProvider>
  );
}

export default App;
