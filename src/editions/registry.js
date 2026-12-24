import { lazy } from 'react';

// Shared plugin contract for recruiter editions.
// Batches add src/editions/<slug>/{meta.js,index.jsx} only.
// This file stays identical so folders merge without conflict.

const metaModules = import.meta.glob('./*/meta.js', { eager: true });
const componentModules = import.meta.glob('./*/index.jsx');

export const COMPANY_PARAM = 'company';
export const DIRECTORY_SLUG = 'all';

const slugFromPath = (path) => {
  const match = path.match(/^\.\/([^/]+)\//);
  return match ? match[1] : null;
};

const readMeta = (module) => module?.default || module?.meta || null;

const editions = Object.entries(metaModules)
  .map(([path, module]) => {
    const folder = slugFromPath(path);
    const meta = readMeta(module);
    if (!folder || !meta?.slug || meta.slug !== folder) return null;
    if (!componentModules[`./${folder}/index.jsx`]) return null;
    return meta;
  })
  .filter(Boolean)
  .sort((a, b) => a.name.localeCompare(b.name));

export const listEditions = () => editions;

export const getEditionMeta = (slug) => editions.find((item) => item.slug === slug) || null;

export const loadEditionComponent = (slug) => {
  const loader = componentModules[`./${slug}/index.jsx`];
  if (!loader) return null;
  return lazy(loader);
};

export const readCompanySlug = () => {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get(COMPANY_PARAM);
};

export const writeCompanySlug = (slug) => {
  const url = new URL(window.location.href);
  if (!slug) url.searchParams.delete(COMPANY_PARAM);
  else url.searchParams.set(COMPANY_PARAM, slug);
  window.history.pushState({ company: slug || null }, '', `${url.pathname}${url.search}${url.hash}`);
};
