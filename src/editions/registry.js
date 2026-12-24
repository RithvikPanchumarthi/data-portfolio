// Extensible recruiter-edition plugin contract.
// Batches add a folder at src/editions/<slug>/{meta.js,index.jsx}.
// This file stays identical across batches so they combine by adding folders.

const editionModules = import.meta.glob('./*/index.jsx');
const metaModules = import.meta.glob('./*/meta.js', { eager: true });

const slugFromMetaPath = (path) => {
  const match = path.match(/^\.\/([^/]+)\/meta\.js$/);
  return match ? match[1] : null;
};

export const editions = Object.entries(metaModules)
  .map(([path, mod]) => {
    const meta = mod?.meta;
    if (!meta || typeof meta !== 'object') return null;
    const folderSlug = slugFromMetaPath(path);
    if (!folderSlug || meta.slug !== folderSlug) return null;
    if (!editionModules[`./${folderSlug}/index.jsx`]) return null;
    return meta;
  })
  .filter(Boolean)
  .sort((a, b) => a.name.localeCompare(b.name));

export const getEditionMeta = (slug) => editions.find((item) => item.slug === slug) || null;

export const loadEdition = (slug) => editionModules[`./${slug}/index.jsx`] || null;
