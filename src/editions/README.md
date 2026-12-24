# Company Editions

Lazy recruiter showcases. The default Workbench / Editorial bundle does not load edition UI until `?company=` is set.

## Add a company in two files

1. Create `src/editions/<slug>/` (slug is lowercase, hyphenated, and **must** match `meta.slug`).
2. Add only these two files:

### `meta.js`

```js
export const meta = {
  slug: 'acme',
  name: 'Acme',
  hq: 'City, ST',
  industry: 'Industry label',
  tagline: 'One-line layout hook.',
  accent: '#cc0000',
  bg: '#111111',
  fg: '#f5f5f5',
  layoutStyle: 'Short layout name',
  recruiterPitch: 'What a recruiter sees, using only verified portfolio facts.',
};
```

The directory reads every `meta.js` eagerly (`import.meta.glob('./*/meta.js', { eager: true })`), so the switcher lists the new company without loading its UI chunk.

### `index.jsx`

```jsx
export default function Edition({ data, meta, onBackToDefault, onSwitchEdition, editions }) {
  return (
    <div>
      {/* Custom layout. Wrap with EditionChrome for the shared bars. */}
    </div>
  );
}
```

`index.jsx` is lazy (`import.meta.glob('./*/index.jsx')`). Wrap the layout in `EditionChrome` so every edition has the same top/bottom bars (default portfolio, all editions, switcher) and the “Custom Recruiter Edition · Rithvik Panchumarthi × Company” label.

## Rules

- Read facts only from `data` (`portfolioData.js`). Never invent metrics, revenue, or employment at the named company.
- No official/trademarked logos. Typographic wordmarks or simple geometric marks only.
- No em dashes (`—`) in user-visible copy. Use `withoutEmDash()` from `facts.js` when rendering project titles and descriptions.
- Shareable URL: `https://rithvikpanchumarthi.github.io/data-portfolio/?company=<slug>`
- Directory: `?company=all`

Vite picks up the folder automatically. No registry array to edit.
