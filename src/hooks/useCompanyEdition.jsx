import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { COMPANY_PARAM, DIRECTORY_SLUG, listEditions } from '../editions/registry.js';

const CompanyEditionContext = createContext(null);

const readCompany = () => {
  if (typeof window === 'undefined') return null;
  const raw = new URLSearchParams(window.location.search).get(COMPANY_PARAM);
  if (!raw) return null;
  return raw.trim().toLowerCase();
};

const writeCompany = (slug, historyMode) => {
  const url = new URL(window.location.href);
  if (!slug) url.searchParams.delete(COMPANY_PARAM);
  else url.searchParams.set(COMPANY_PARAM, slug);
  const next = `${url.pathname}${url.search}`;
  if (historyMode === 'replace') {
    window.history.replaceState(null, '', next);
  } else {
    window.history.pushState(null, '', next);
  }
};

export const CompanyEditionProvider = ({ children }) => {
  const [company, setCompany] = useState(readCompany);
  const editions = useMemo(() => listEditions(), []);

  useEffect(() => {
    const onPop = () => setCompany(readCompany());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const openEdition = useCallback((slug) => {
    const next = slug ? slug.trim().toLowerCase() : null;
    writeCompany(next, 'push');
    setCompany(next);
    window.scrollTo(0, 0);
  }, []);

  const openDirectory = useCallback(() => {
    openEdition(DIRECTORY_SLUG);
  }, [openEdition]);

  const closeEdition = useCallback(() => {
    writeCompany(null, 'push');
    setCompany(null);
    window.scrollTo(0, 0);
  }, []);

  const value = useMemo(
    () => ({ company, editions, openEdition, openDirectory, closeEdition }),
    [company, editions, openEdition, openDirectory, closeEdition],
  );

  return (
    <CompanyEditionContext.Provider value={value}>
      {children}
    </CompanyEditionContext.Provider>
  );
};

export const useCompanyEdition = () => {
  const value = useContext(CompanyEditionContext);
  if (!value) throw new Error('useCompanyEdition must be used inside CompanyEditionProvider');
  return value;
};
