// Extensible recruiter-edition plugin registry.
// Other batches add `src/editions/<slug>/meta.js` + `index.jsx` only.
// Vite globs pick them up without editing this file.

const editionModules = import.meta.glob('./*/index.jsx');
const metaModules = import.meta.glob('./*/meta.js', { eager: true });

const folderFrom = (path) => {
  const match = path.match(/^\.\/([^/]+)\//);
  return match ? match[1] : null;
};

export const COMPANY_QUERY_PARAM = 'company';
export const EDITION_DIRECTORY_SLUG = 'all';

export const editions = Object.entries(metaModules)
  .map(([path, mod]) => {
    const folder = folderFrom(path);
    const meta = mod?.meta;
    if (!folder || !meta?.slug) return null;
    const load = editionModules[`./${folder}/index.jsx`];
    if (typeof load !== 'function') return null;
    return { ...meta, slug: meta.slug, load };
  })
  .filter(Boolean)
  .sort((a, b) => String(a.name).localeCompare(String(b.name)));

export const editionsBySlug = Object.fromEntries(
  editions.map((edition) => [edition.slug, edition]),
);

export const getEdition = (slug) => editionsBySlug[slug] ?? null;

export const listEditionMeta = () =>
  editions.map(({ load, ...meta }) => meta);
