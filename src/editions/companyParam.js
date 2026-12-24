import { COMPANY_QUERY_PARAM } from './registry';

export const readCompanyParam = () => {
  if (typeof window === 'undefined') return null;
  const value = new URLSearchParams(window.location.search).get(COMPANY_QUERY_PARAM);
  const slug = value?.trim();
  return slug || null;
};

export const writeCompanyParam = (slug) => {
  if (typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  if (!slug) url.searchParams.delete(COMPANY_QUERY_PARAM);
  else url.searchParams.set(COMPANY_QUERY_PARAM, slug);
  const next = `${url.pathname}${url.search}`;
  window.history.pushState(null, '', next);
};
