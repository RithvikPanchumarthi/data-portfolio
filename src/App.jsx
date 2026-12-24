import React, { Suspense, lazy, useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import GrainOverlay from './components/GrainOverlay';
import WorkbenchHeader from './components/WorkbenchHeader';
import WorkbenchView from './views/WorkbenchView';
import { ViewModeProvider, useViewMode } from './hooks/useViewMode';
import { portfolioData } from './data/portfolioData.js';
import EditionBar from './editions/EditionBar';
import EditionDirectory from './editions/EditionDirectory';
import { editions, EDITION_DIRECTORY_SLUG, getEdition } from './editions/registry';
import { readCompanyParam, writeCompanyParam } from './editions/companyParam';

const ChatWidget = lazy(() => import('./components/ChatWidget'));
const EditorialView = lazy(() => import('./views/EditorialView'));

const a11y = portfolioData.site.a11y;
const views = portfolioData.site.views;

const EditorialFallback = () => (
  <main id="main-content" className="min-h-screen px-4 py-24 text-sm tracking-widest uppercase text-muted-foreground">
    {views.loadingEditorial}
  </main>
);

const EditionFallback = () => (
  <main id="main-content" className="min-h-screen bg-zinc-950 px-4 py-24 text-sm tracking-widest uppercase text-zinc-400">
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

function DefaultShell({ mode, onOpenDirectory }) {
  return (
    <div id="top" className="min-h-screen bg-background text-foreground isolate">
      <a href={a11y.target} className="skip-link">
        {a11y.skipToContent}
      </a>
      {editions.length > 0 && (
        <div className="relative z-[40] border-b border-border bg-secondary">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-1.5">
            <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Custom Minnesota recruiter editions
            </p>
            <button
              type="button"
              onClick={onOpenDirectory}
              className="text-[11px] uppercase tracking-widest text-foreground underline underline-offset-4"
            >
              Browse editions
            </button>
          </div>
        </div>
      )}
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
  const { mode } = useViewMode();
  const [company, setCompany] = useState(readCompanyParam);

  useEffect(() => {
    const onPop = () => setCompany(readCompanyParam());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const onBackToDefault = useCallback(() => {
    writeCompanyParam(null);
    setCompany(null);
    window.scrollTo(0, 0);
  }, []);

  const onSwitchEdition = useCallback((slug) => {
    writeCompanyParam(slug);
    setCompany(slug);
    window.scrollTo(0, 0);
  }, []);

  useLayoutEffect(() => jumpToHash(), [mode, company]);

  const edition = company && company !== EDITION_DIRECTORY_SLUG ? getEdition(company) : null;
  const Edition = useMemo(() => {
    if (!edition?.load) return null;
    return lazy(edition.load);
  }, [edition]);

  const showDirectory = company === EDITION_DIRECTORY_SLUG || (company && !edition);

  if (showDirectory) {
    return (
      <div className="min-h-screen">
        <a href={a11y.target} className="skip-link">
          {a11y.skipToContent}
        </a>
        <EditionBar
          editions={editions}
          currentSlug={EDITION_DIRECTORY_SLUG}
          onBackToDefault={onBackToDefault}
          onSwitchEdition={onSwitchEdition}
        />
        <EditionDirectory
          editions={editions}
          onSwitchEdition={onSwitchEdition}
          onBackToDefault={onBackToDefault}
        />
      </div>
    );
  }

  if (edition && Edition) {
    return (
      <div className="min-h-screen">
        <a href={a11y.target} className="skip-link">
          {a11y.skipToContent}
        </a>
        <EditionBar
          editions={editions}
          currentSlug={edition.slug}
          onBackToDefault={onBackToDefault}
          onSwitchEdition={onSwitchEdition}
        />
        <Suspense fallback={<EditionFallback />}>
          <Edition
            data={portfolioData}
            meta={edition}
            onBackToDefault={onBackToDefault}
            onSwitchEdition={onSwitchEdition}
            editions={editions}
          />
        </Suspense>
        <Suspense fallback={null}>
          <ChatWidget />
        </Suspense>
      </div>
    );
  }

  return <DefaultShell mode={mode} onOpenDirectory={() => onSwitchEdition(EDITION_DIRECTORY_SLUG)} />;
}

function App() {
  return (
    <ViewModeProvider>
      <Shell />
    </ViewModeProvider>
  );
}

export default App;
