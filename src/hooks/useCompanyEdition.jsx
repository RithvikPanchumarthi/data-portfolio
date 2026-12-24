import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DIRECTORY_SLUG, hasEdition, isDirectorySlug } from '../editions/registry';

export const COMPANY_QUERY_PARAM = 'company';

const CompanyEditionContext = createContext(null);

export const readCompanySlug = () => {
  if (typeof window === 'undefined') return null;
  const value = new URLSearchParams(window.location.search).get(COMPANY_QUERY_PARAM);
  if (!value) return null;
  return value.trim().toLowerCase();
};

const writeCompanySlug = (slug) => {
  const url = new URL(window.location.href);
  if (!slug) url.searchParams.delete(COMPANY_QUERY_PARAM);
  else url.searchParams.set(COMPANY_QUERY_PARAM, slug);
  const next = `${url.pathname}${url.search}${url.hash}`;
  window.history.pushState({ company: slug ?? null }, '', next);
};

export const CompanyEditionProvider = ({ children }) => {
  const [slug, setSlugState] = useState(readCompanySlug);

  useEffect(() => {
    const onPop = () => setSlugState(readCompanySlug());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const setSlug = useCallback((next) => {
    const normalized = next ? String(next).trim().toLowerCase() : null;
    writeCompanySlug(normalized);
    setSlugState(normalized);
    window.scrollTo(0, 0);
  }, []);

  const value = useMemo(
    () => ({
      slug,
      setSlug,
      isDirectory: isDirectorySlug(slug),
      isEdition: hasEdition(slug),
    }),
    [slug, setSlug],
  );

  return (
    <CompanyEditionContext.Provider value={value}>{children}</CompanyEditionContext.Provider>
  );
};

export const useCompanyEdition = () => {
  const value = useContext(CompanyEditionContext);
  if (!value) throw new Error('useCompanyEdition must be used inside CompanyEditionProvider');
  return value;
};

export { DIRECTORY_SLUG };
