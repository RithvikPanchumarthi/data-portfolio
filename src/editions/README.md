# Company Editions

Recruiter-facing layouts that restyle the same verified data in `src/data/portfolioData.js`. They are unofficial design homages. Do not add trademarked logos or claim employment at the target company.

## Add a company in two files

Create `src/editions/<slug>/`:

1. `meta.js` (eager, tiny)

```js
export const meta = {
  slug: 'acme',
  name: 'Acme',
  hq: 'City, ST',
  industry: 'Industry label',
  tagline: 'Short switcher line',
  accent: '#cc0000',
  bg: '#111111',
  fg: '#ffffff',
  layoutStyle: 'one-line layout metaphor',
  recruiterPitch: 'One sentence for the directory card, using only verified facts.',
};
```

2. `index.jsx` (lazy UI chunk)

```jsx
export default function Edition({ data, meta, onBackToDefault, onSwitchEdition, editions }) {
  return (
    <div>
      {/* Use EditionChrome + EditionContact from ../ */}
      {/* Read projects, profile, pipelines from `data`. Never invent metrics. */}
    </div>
  );
}
```

Vite picks both up automatically:

- `import.meta.glob('./*/index.jsx')` in `registry.js` lazy-loads the UI
- `import.meta.glob('./*/meta.js', { eager: true })` lists the edition in the directory and switcher

Share a link with `?company=<slug>`. Use `?company=all` for the searchable directory.

## Rules

- Copy facts from `portfolioData` only (including Martian Dynamics Frontier I wording).
- Label the page as a custom recruiter edition.
- Use a typographic or geometric wordmark, not an official logo.
- No em dashes in new user-visible copy (commas, colons, or separate sentences).
