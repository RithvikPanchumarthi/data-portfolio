import { lazy } from 'react';

const metaModules = import.meta.glob('./*/meta.js', { eager: true });
const componentModules = import.meta.glob('./*/index.jsx');

export const COMPANY_PARAM = 'company';
export const DIRECTORY_SLUG = 'all';

const slugFromPath = (path) => {
  const match = path.match(/^\.\/([^/]+)\//);
  return match ? match[1] : null;
};

const bySlug = new Map();

Object.entries(metaModules).forEach(([path, module]) => {
  const folder = slugFromPath(path);
  const meta = module?.default;
  if (!folder || !meta?.slug) return;
  if (meta.slug !== folder) {
    throw new Error(`Edition slug "${meta.slug}" must match folder "${folder}"`);
  }
  bySlug.set(meta.slug, {
    meta,
    load: componentModules[`./${folder}/index.jsx`] || null,
  });
});

const lazyCache = new Map();

export const getEditionMeta = (slug) => bySlug.get(slug)?.meta ?? null;

export const listEditions = () =>
  [...bySlug.values()]
    .map((entry) => entry.meta)
    .sort((a, b) => a.name.localeCompare(b.name));

export const loadEditionComponent = (slug) => {
  if (lazyCache.has(slug)) return lazyCache.get(slug);
  const load = bySlug.get(slug)?.load;
  if (!load) return null;
  const Component = lazy(load);
  lazyCache.set(slug, Component);
  return Component;
};

export const readCompanySlug = () => {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get(COMPANY_PARAM);
};

export const navigateCompany = (slug) => {
  const url = new URL(window.location.href);
  if (!slug) {
    url.searchParams.delete(COMPANY_PARAM);
  } else {
    url.searchParams.set(COMPANY_PARAM, slug);
  }
  window.history.pushState({}, '', `${url.pathname}${url.search}${url.hash}`);
  window.dispatchEvent(new PopStateEvent('popstate'));
};
