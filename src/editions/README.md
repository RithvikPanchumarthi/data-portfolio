# Company Editions

Recruiter-facing layouts that restyle the same verified data in `src/data/portfolioData.js`. They are unofficial design homages. Do not add trademarked logos or claim employment at the target company.

## Add a company in seconds

```bash
npm run new:edition -- --slug acme --name Acme --hq "Minneapolis, MN" --industry Retail --accent "#cc0000" --tagline "Same-day data delivery"
```

That writes `src/editions/<slug>/meta.js` and `src/editions/<slug>/index.jsx`. Vite's `import.meta.glob` registry (`registry.js`) picks both up automatically. Do **not** add the slug to `portfolioData.js` (copy strings live under `site.editions`; listing companies there would conflict with later batches).

| Flag | Required | Default |
| --- | --- | --- |
| `--slug` | yes | kebab-case folder name |
| `--name` | no | title-cased slug |
| `--hq` | no | `Minneapolis, MN` |
| `--industry` | no | `Technology` |
| `--accent` | no | `#1c1915` |
| `--tagline` | no | `Custom recruiter showcase for <name>` |
| `--dry-run` | no | print files, write nothing |
| `--force` | no | overwrite an existing folder |

Preview without touching the tree:

```bash
npm run new:edition -- --slug acme --name Acme --dry-run
```

Then share `?company=acme`. Customize the generated dossier (or add a company CSS file) without changing the `{meta.js, index.jsx}` plugin contract.

## Manual two-file pattern (same contract)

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

## Recruiter sharing workflow

1. Open the directory: `https://rithvikpanchumarthi.github.io/data-portfolio/?company=all`
2. Search by company, HQ, or industry. Filter with industry pills or **Twin Cities / MN HQ**.
3. On a card:
   - **Open Edition** loads `?company=<slug>`
   - **Copy Recruiter Link** copies `https://rithvikpanchumarthi.github.io/data-portfolio/?company=<slug>` (always the live GitHub Pages URL, not localhost)
   - **Copy Outreach Note** copies a short, honest LinkedIn/recruiter message that names the unofficial showcase and restates verified facts only (Curi role, location, DP-203 / DP-600 / DP-900). No employment claim at the target company.
4. On any edition, **Print / Save PDF** in the switcher bar opens the browser print dialog. `@media print` hides the floating switcher, chat bubble, and contact form, and avoids splitting cards across pages. Use the system dialog's Save as PDF for a 1–2 page recruiter dossier.

## Rules

- Copy facts from `portfolioData` only (including Martian Dynamics Frontier I wording).
- Label the page as a custom recruiter edition.
- Use a typographic or geometric wordmark, not an official logo.
- No em dashes in new user-visible copy (commas, colons, or separate sentences).
- Leave Batch 1 folders (`tesla`, `carvana`, `mercedes-benz`, `target`, `best-buy`) on their existing contract so later company batches can merge cleanly.
