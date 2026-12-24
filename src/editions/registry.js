import { lazy } from 'react';

// Plugin registry for company recruiter editions.
// UI chunks stay lazy. Meta is eager so the directory and switcher know every slug.

const uiModules = import.meta.glob('./*/index.jsx');
const metaModules = import.meta.glob('./*/meta.js', { eager: true });

export const COMPANY_QUERY = 'company';
export const DIRECTORY_SLUG = 'all';

export const editions = Object.values(metaModules)
  .map((mod) => mod.meta)
  .filter((meta) => meta && typeof meta.slug === 'string')
  .sort((a, b) => a.name.localeCompare(b.name));

const lazyCache = new Map();

export const getEditionMeta = (slug) => editions.find((item) => item.slug === slug);

export const loadEditionLazy = (slug) => {
  if (lazyCache.has(slug)) return lazyCache.get(slug);
  const loader = uiModules[`./${slug}/index.jsx`];
  if (!loader) return null;
  const Component = lazy(() => loader());
  lazyCache.set(slug, Component);
  return Component;
};

export const recruiterHref = (slug) => {
  const origin = typeof window === 'undefined' ? '' : window.location.origin;
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  return `${origin}${base}?${COMPANY_QUERY}=${encodeURIComponent(slug)}`;
};
