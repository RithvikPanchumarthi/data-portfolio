import { lazy } from 'react';
import { portfolioData } from '../data/portfolioData.js';
import { featuredCerts, interpolate, visibleJobs } from './data.js';

// Plugin registry for company recruiter editions.
// UI chunks stay lazy. Meta is eager so the directory and switcher know every slug.

const uiModules = import.meta.glob('./*/index.jsx');
const metaModules = import.meta.glob('./*/meta.js', { eager: true });

export const COMPANY_QUERY = 'company';
export const DIRECTORY_SLUG = 'all';

const normalizeMeta = (raw) => {
  if (!raw || typeof raw.slug !== 'string') return null;
  return {
    bg: '#111111',
    fg: '#f5f5f5',
    recruiterPitch: raw.recruiterPitch || raw.description || raw.tagline || '',
    layoutStyle: raw.layoutStyle || 'recruiter dossier',
    ...raw,
  };
};

export const editions = Object.values(metaModules)
  .map((mod) => normalizeMeta(mod.meta ?? mod.default))
  .filter(Boolean)
  .sort((a, b) => a.name.localeCompare(b.name));

export const listEditions = () => editions;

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

const liveBase = () => {
  const raw = portfolioData.site.editions.liveUrl || 'https://rithvikpanchumarthi.github.io/data-portfolio/';
  return raw.endsWith('/') ? raw : `${raw}/`;
};

export const recruiterHref = (slug) =>
  `${liveBase()}?${COMPANY_QUERY}=${encodeURIComponent(slug)}`;

export const writeCompanySlug = (slug) => {
  if (typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  if (!slug) url.searchParams.delete(COMPANY_QUERY);
  else url.searchParams.set(COMPANY_QUERY, slug);
  const next = `${url.pathname}${url.search}${url.hash}`;
  window.history.pushState(null, '', next);
  window.dispatchEvent(new PopStateEvent('popstate'));
};

export const recruiterOutreachNote = (meta, data = portfolioData) => {
  const job = visibleJobs(data)[0];
  const certs = featuredCerts(data)
    .map((item) => item.name)
    .join(', ');
  return interpolate(data.site.editions.outreachNote, {
    company: meta.name,
    url: recruiterHref(meta.slug),
    role: job?.role ?? data.profile.headline.split('|')[0].trim(),
    employer: job?.company ?? '',
    location: data.profile.location,
    certs,
  });
};
