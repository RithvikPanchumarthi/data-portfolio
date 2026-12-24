/**
 * Extensible edition plugin contract.
 * Each folder `src/editions/<slug>/` exports:
 *   meta.js   → `export const meta = { slug, name, hq, industry, tagline, accent, bg, fg, layoutStyle, recruiterPitch }`
 *   index.jsx → `export default function Edition({ data, meta, onBackToDefault, onSwitchEdition, editions })`
 *
 * New batches add folders only. This glob registry picks them up without a central slug list.
 */

const metaModules = import.meta.glob('./*/meta.js', { eager: true });
const pageLoaders = import.meta.glob('./*/index.jsx');

const pathSlug = (path) => path.replace(/^\.\//, '').replace(/\/meta\.js$/, '');

const readMeta = (mod, slug) => {
  const meta = mod?.meta ?? mod?.default?.meta ?? mod?.default;
  if (!meta || typeof meta !== 'object') return null;
  return { ...meta, slug: meta.slug || slug };
};

export const DIRECTORY_SLUG = 'all';

export const editions = Object.keys(metaModules)
  .map((path) => {
    const slug = pathSlug(path);
    const meta = readMeta(metaModules[path], slug);
    const loader = pageLoaders[`./${slug}/index.jsx`];
    if (!meta?.slug || !loader) return null;
    return { meta, load: loader };
  })
  .filter(Boolean)
  .sort((a, b) => a.meta.name.localeCompare(b.meta.name));

export const editionsBySlug = Object.fromEntries(
  editions.map((entry) => [entry.meta.slug, entry]),
);

export const listEditionMeta = () => editions.map((entry) => entry.meta);

export const hasEdition = (slug) => Boolean(slug && editionsBySlug[slug]);

export const isDirectorySlug = (slug) => slug === DIRECTORY_SLUG;

export const getEditionLoader = (slug) => editionsBySlug[slug]?.load ?? null;
