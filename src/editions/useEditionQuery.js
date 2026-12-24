import { useCallback, useEffect, useMemo, useState } from 'react';
import { editions, getEditionMeta, loadEdition } from './registry';

export const COMPANY_QUERY_PARAM = 'company';
export const DIRECTORY_SLUG = 'all';

const readSearch = () => {
  if (typeof window === 'undefined') return '';
  return new URLSearchParams(window.location.search).get(COMPANY_QUERY_PARAM);
};

export function resolveCompanyParam(raw) {
  if (!raw) return { mode: 'default', slug: null, meta: null, unknown: null };
  if (raw === DIRECTORY_SLUG) {
    return { mode: 'directory', slug: DIRECTORY_SLUG, meta: null, unknown: null };
  }
  const meta = getEditionMeta(raw);
  if (meta) return { mode: 'edition', slug: raw, meta, unknown: null };
  return { mode: 'directory', slug: DIRECTORY_SLUG, meta: null, unknown: raw };
}

const writeCompany = (slug) => {
  const url = new URL(window.location.href);
  if (!slug) url.searchParams.delete(COMPANY_QUERY_PARAM);
  else url.searchParams.set(COMPANY_QUERY_PARAM, slug);
  const next = `${url.pathname}${url.search}${url.hash}`;
  window.history.pushState(null, '', next);
};

export function useEditionQuery() {
  const [raw, setRaw] = useState(readSearch);

  useEffect(() => {
    const onPop = () => setRaw(readSearch());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const resolved = useMemo(() => resolveCompanyParam(raw), [raw]);

  const setCompany = useCallback((slug) => {
    writeCompany(slug || null);
    setRaw(slug || null);
    window.scrollTo(0, 0);
  }, []);

  const onBackToDefault = useCallback(() => setCompany(null), [setCompany]);
  const onSwitchEdition = useCallback((slug) => setCompany(slug), [setCompany]);
  const onOpenDirectory = useCallback(() => setCompany(DIRECTORY_SLUG), [setCompany]);

  return {
    ...resolved,
    editions,
    loadEdition,
    onBackToDefault,
    onSwitchEdition,
    onOpenDirectory,
  };
}
