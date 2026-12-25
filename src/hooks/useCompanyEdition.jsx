import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  COMPANY_QUERY,
  DIRECTORY_SLUG,
  editions,
  getEditionMeta,
} from '../editions/registry.js';

const CompanyEditionContext = createContext(null);

const readRawSlug = () => {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get(COMPANY_QUERY);
};

const classify = (raw) => {
  if (!raw) return { raw: null, kind: 'default', meta: null };
  if (raw === DIRECTORY_SLUG) return { raw, kind: 'directory', meta: null };
  const meta = getEditionMeta(raw);
  if (meta) return { raw, kind: 'edition', meta };
  return { raw, kind: 'unknown', meta: null };
};

const writeUrl = (slug) => {
  const url = new URL(window.location.href);
  if (!slug) url.searchParams.delete(COMPANY_QUERY);
  else url.searchParams.set(COMPANY_QUERY, slug);
  const next = `${url.pathname}${url.search}${url.hash}`;
  window.history.pushState(null, '', next);
};

export const CompanyEditionProvider = ({ children }) => {
  const [raw, setRaw] = useState(readRawSlug);

  useEffect(() => {
    const onPop = () => setRaw(readRawSlug());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const parsed = useMemo(() => classify(raw), [raw]);

  const setCompany = useCallback((next) => {
    const slug = next == null || next === '' ? null : next;
    writeUrl(slug);
    setRaw(slug);
    window.requestAnimationFrame(() => window.scrollTo(0, 0));
  }, []);

  const value = useMemo(
    () => ({
      raw: parsed.raw,
      kind: parsed.kind,
      meta: parsed.meta,
      editions,
      setCompany,
      openDirectory: () => setCompany(DIRECTORY_SLUG),
      backToDefault: () => setCompany(null),
    }),
    [parsed, setCompany],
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
