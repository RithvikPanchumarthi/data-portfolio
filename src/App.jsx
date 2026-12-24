import React, { Suspense, lazy, useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import GrainOverlay from './components/GrainOverlay';
import WorkbenchHeader from './components/WorkbenchHeader';
import WorkbenchView from './views/WorkbenchView';
import { ViewModeProvider, useViewMode } from './hooks/useViewMode';
import { portfolioData } from './data/portfolioData.js';
import EditionSwitcherBar from './editions/EditionSwitcherBar.jsx';
import EditionsDirectory from './editions/EditionsDirectory.jsx';
import {
  DIRECTORY_SLUG,
  getEditionMeta,
  loadEditionComponent,
  readCompanySlug,
  writeCompanySlug,
} from './editions/registry.js';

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
  <main id="main-content" className="min-h-screen px-4 py-24 text-sm tracking-widest uppercase text-slate-500">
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

function DefaultShell() {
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
  const [company, setCompany] = useState(readCompanySlug);

  useEffect(() => {
    const onPop = () => setCompany(readCompanySlug());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const onNavigate = useCallback((slug) => {
    writeCompanySlug(slug);
    setCompany(slug);
    window.scrollTo(0, 0);
  }, []);

  const meta = company && company !== DIRECTORY_SLUG ? getEditionMeta(company) : null;
  const Edition = useMemo(() => {
    if (!meta?.slug) return null;
    return loadEditionComponent(meta.slug);
  }, [meta]);

  if (company === DIRECTORY_SLUG) {
    return (
      <div className="min-h-screen">
        <a href={a11y.target} className="skip-link">
          {a11y.skipToContent}
        </a>
        <EditionsDirectory onNavigate={onNavigate} />
      </div>
    );
  }

  if (meta && Edition) {
    return (
      <div className="min-h-screen">
        <a href={a11y.target} className="skip-link">
          {a11y.skipToContent}
        </a>
        <EditionSwitcherBar
          currentSlug={meta.slug}
          companyName={meta.name}
          onNavigate={onNavigate}
        />
        <Suspense fallback={<EditionFallback />}>
          <Edition data={portfolioData} meta={meta} />
        </Suspense>
        <Suspense fallback={null}>
          <ChatWidget />
        </Suspense>
      </div>
    );
  }

  return <DefaultShell />;
}

function App() {
  return (
    <ViewModeProvider>
      <Shell />
    </ViewModeProvider>
  );
}

export default App;
