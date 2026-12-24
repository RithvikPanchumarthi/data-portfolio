import React, { Suspense, lazy, useLayoutEffect, useMemo } from 'react';
import GrainOverlay from './components/GrainOverlay';
import WorkbenchHeader from './components/WorkbenchHeader';
import WorkbenchView from './views/WorkbenchView';
import { ViewModeProvider, useViewMode } from './hooks/useViewMode';
import { portfolioData } from './data/portfolioData.js';
import EditionBar from './editions/EditionBar';
import EditionDirectory from './editions/EditionDirectory';
import { useEditionQuery } from './editions/useEditionQuery';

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

function EditionStage({ query }) {
  const {
    mode,
    slug,
    meta,
    unknown,
    editions,
    loadEdition,
    onBackToDefault,
    onSwitchEdition,
    onOpenDirectory,
  } = query;

  const Edition = useMemo(() => {
    if (mode !== 'edition' || !slug) return null;
    const loader = loadEdition(slug);
    return loader ? lazy(loader) : null;
  }, [mode, slug, loadEdition]);

  return (
    <div className="edition-shell">
      <a href={a11y.target} className="skip-link">
        {a11y.skipToContent}
      </a>
      <EditionBar
        currentSlug={mode === 'edition' ? slug : 'all'}
        editions={editions}
        onBackToDefault={onBackToDefault}
        onSwitchEdition={onSwitchEdition}
        onOpenDirectory={onOpenDirectory}
      />
      {mode === 'edition' && Edition && meta ? (
        <Suspense fallback={<main id="main-content" className="edition-fallback">Loading edition</main>}>
          <Edition
            data={portfolioData}
            meta={meta}
            onBackToDefault={onBackToDefault}
            onSwitchEdition={onSwitchEdition}
            editions={editions}
          />
        </Suspense>
      ) : (
        <EditionDirectory
          editions={editions}
          unknown={unknown}
          onSwitchEdition={onSwitchEdition}
        />
      )}
      <Suspense fallback={null}>
        <ChatWidget />
      </Suspense>
    </div>
  );
}

function PortfolioShell() {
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

function Shell() {
  const query = useEditionQuery();
  if (query.mode !== 'default') {
    return <EditionStage query={query} />;
  }
  return <PortfolioShell />;
}

function App() {
  return (
    <ViewModeProvider>
      <Shell />
    </ViewModeProvider>
  );
}

export default App;
