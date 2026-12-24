import React, { Suspense, lazy, useEffect, useMemo } from 'react';
import { portfolioData } from '../data/portfolioData.js';
import { useCompanyEdition } from '../hooks/useCompanyEdition.jsx';
import { getEditionLoader, getEditionMeta, isDirectorySlug } from './registry.js';

const EditionsDirectory = lazy(() => import('./EditionsDirectory.jsx'));

const copy = portfolioData.site.editions;
const defaultTitle = 'Rithvik Panchumarthi | Senior Data Engineer';

const EditionFallback = () => (
  <main id="main-content" className="min-h-screen px-4 py-24 text-sm tracking-widest uppercase text-muted-foreground">
    {copy.loading}
  </main>
);

const useEditionTitle = (title) => {
  useEffect(() => {
    const previous = document.title;
    document.title = title;
    return () => {
      document.title = previous || defaultTitle;
    };
  }, [title]);
};

const LoadedEdition = ({ slug }) => {
  const { editions, openEdition, closeEdition } = useCompanyEdition();
  const meta = getEditionMeta(slug);
  const loader = getEditionLoader(slug);
  const LazyEdition = useMemo(() => (loader ? lazy(loader) : null), [loader]);

  useEditionTitle(`${portfolioData.site.header.name} ${copy.times} ${meta.name} | Recruiter Edition`);

  if (!LazyEdition) {
    return (
      <Suspense fallback={<EditionFallback />}>
        <EditionsDirectory unknownSlug={slug} />
      </Suspense>
    );
  }

  return (
    <Suspense fallback={<EditionFallback />}>
      <LazyEdition
        data={portfolioData}
        meta={meta}
        onBackToDefault={closeEdition}
        onSwitchEdition={openEdition}
        editions={editions}
      />
    </Suspense>
  );
};

const DirectoryRoute = ({ unknownSlug }) => {
  useEditionTitle(`${copy.directoryTitle} | ${portfolioData.site.header.name}`);
  return (
    <Suspense fallback={<EditionFallback />}>
      <EditionsDirectory unknownSlug={unknownSlug} />
    </Suspense>
  );
};

export const EditionRoute = () => {
  const { company } = useCompanyEdition();

  if (!company) return null;
  if (isDirectorySlug(company)) return <DirectoryRoute />;

  const meta = getEditionMeta(company);
  if (!meta) return <DirectoryRoute unknownSlug={company} />;

  return <LoadedEdition key={company} slug={company} />;
};
