import { lazy } from 'react';

// Plugin registry for company recruiter editions.
// Other batches add `src/editions/<slug>/{meta.js,index.jsx}` only.
// Vite globs pick them up without editing this file.

const metaModules = import.meta.glob('./*/meta.js', { eager: true });
const componentModules = import.meta.glob('./*/index.jsx');

export const COMPANY_QUERY = 'company';
export const DIRECTORY_SLUG = 'all';

const readMeta = (mod) => {
  const raw = mod?.default ?? mod?.meta;
  if (!raw || typeof raw.slug !== 'string') return null;
  return raw;
};

export const listEditions = () =>
  Object.values(metaModules)
    .map(readMeta)
    .filter(Boolean)
    .sort((a, b) => String(a.name).localeCompare(String(b.name)));

export const getEditionMeta = (slug) =>
  listEditions().find((item) => item.slug === slug) ?? null;

const lazyCache = new Map();

export const loadEditionComponent = (slug) => {
  if (lazyCache.has(slug)) return lazyCache.get(slug);
  const loader = componentModules[`./${slug}/index.jsx`];
  if (!loader) return null;
  const Component = lazy(() => loader());
  lazyCache.set(slug, Component);
  return Component;
};

export const readCompanySlug = () => {
  if (typeof window === 'undefined') return null;
  const value = new URLSearchParams(window.location.search).get(COMPANY_QUERY);
  if (!value) return null;
  const trimmed = value.trim();
  return trimmed.length ? trimmed : null;
};

export const writeCompanySlug = (slug) => {
  if (typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  if (!slug) url.searchParams.delete(COMPANY_QUERY);
  else url.searchParams.set(COMPANY_QUERY, slug);
  const next = `${url.pathname}${url.search}${url.hash}`;
  window.history.pushState({}, '', next);
  window.dispatchEvent(new PopStateEvent('popstate'));
};
