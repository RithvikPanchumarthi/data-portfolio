// Plugin registry for company recruiter editions.
// UI chunks stay lazy. Meta is eager so the directory and switcher can list
// every edition without pulling layout code into the default Workbench bundle.

const editionLoaders = import.meta.glob('./*/index.jsx');
const metaModules = import.meta.glob('./*/meta.js', { eager: true });

const slugFromPath = (path) => {
  const match = path.match(/^\.\/([^/]+)\//);
  return match ? match[1] : null;
};

const bySlug = new Map();

Object.entries(metaModules).forEach(([path, module]) => {
  const folder = slugFromPath(path);
  const meta = module?.meta;
  if (!folder || !meta?.slug) return;
  if (meta.slug !== folder) {
    throw new Error(`Edition slug "${meta.slug}" must match folder "${folder}"`);
  }
  bySlug.set(meta.slug, {
    meta,
    load: editionLoaders[`./${folder}/index.jsx`] || null,
  });
});

export const DIRECTORY_SLUG = 'all';
export const COMPANY_PARAM = 'company';

export const listEditions = () =>
  [...bySlug.values()]
    .map((entry) => entry.meta)
    .sort((a, b) => a.name.localeCompare(b.name));

export const getEditionMeta = (slug) => bySlug.get(slug)?.meta ?? null;

export const getEditionLoader = (slug) => bySlug.get(slug)?.load ?? null;

export const isDirectorySlug = (slug) => slug === DIRECTORY_SLUG;

export const recruiterUrl = (slug) => {
  const url = new URL(import.meta.env.BASE_URL, window.location.origin);
  url.searchParams.set(COMPANY_PARAM, slug);
  return url.toString();
};
