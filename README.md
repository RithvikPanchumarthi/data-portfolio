# Rithvik Panchumarthi — Data Portfolio

React 18 + Vite 4 + Tailwind 3 site for Rithvik Panchumarthi, a Senior Data Engineer. Live at [https://rithvikpanchumarthi.github.io/data-portfolio/](https://rithvikpanchumarthi.github.io/data-portfolio/).

The site has two views behind one persistent **Workbench | Editorial** toggle (default **Workbench**):

- **Workbench** (`?view=workbench`) — read-only medallion console (Bronze → Silver DDL → Gold quality gates), Martian Dynamics walkthrough, then experience, projects, a collapsible GitHub drawer, and a compact Building with AI strip.
- **Editorial** (`?view=editorial`) — cream Elias author hero, Pipelines with the seven verified Silver-entity chips, experience, projects, GitHub activity, and Building with AI below Projects.

The toggle lives in the top chrome on both views. It is keyboard-accessible (`role="radiogroup"`), writes `localStorage` key `portfolio_view_mode`, and updates `?view=` with `history.replaceState` without dropping a shared section hash (`#projects`, `#experience`, `#contact`, …). Editorial is lazy-loaded so the first Workbench paint stays a small JS chunk.

One content module feeds both views: `src/data/portfolioData.js`. Pool intro / WebGL float-pool are not on the landing path, so hash deep links resolve on first paint.

## Stack

- React 18, Vite 4 (`base: '/data-portfolio/'`), Tailwind 3
- Formspree contact form
- Google Analytics (`G-HSZSSRQ2ST`) and Microsoft Clarity in `index.html`
- JSON-LD `Person` in `index.html`
- Chat widget answers from `src/data/knowledge.json` (built by `npm run build:knowledge`)

## Local

Requires Node.js 18+.

```bash
npm ci
npm run dev
```

Open **http://localhost:5173/data-portfolio/** (include the Vite base path). If 5173 is taken, Vite falls forward; read the `Local:` line.

Shareable views:

- http://localhost:5173/data-portfolio/?view=workbench
- http://localhost:5173/data-portfolio/?view=editorial#projects

```bash
npm run build     # production bundle in dist/
npm run preview   # serve dist/ with the same /data-portfolio/ base
```

`index.html` public assets use root paths (`/favicon.svg`). Vite prepends `/data-portfolio/`. Do not use `%BASE_URL%` in `index.html`. After a production build, `dist/index.html` must contain `/data-portfolio/favicon.svg`.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview `dist/` |
| `npm run sync:github` | Refresh `src/data/github.json` from the GitHub API |
| `npm run build:knowledge` | Rebuild chat `knowledge.json` from site data |

## Layout

```
data-portfolio/
├── public/                 # favicon, og-image, project screenshots
├── scripts/                # sync-github.mjs, build_knowledge.py
├── src/
│   ├── components/         # Shared sections, Workbench, Elias hero, ChatWidget, ViewToggle
│   ├── views/              # WorkbenchView (eager) and EditorialView (lazy)
│   ├── hooks/              # useViewMode.jsx
│   ├── data/
│   │   ├── portfolioData.js  # All user-visible facts and copy (including toggle labels)
│   │   ├── github.json       # Generated — do not hand-edit
│   │   ├── knowledge.json    # Generated chat answers
│   │   └── logos.js
│   ├── utils/
│   ├── App.jsx
│   └── index.css
├── .github/workflows/
│   ├── deploy.yml          # GitHub Pages on push to main (never from PRs)
│   └── ci.yml              # pull_request: install, build, favicon check, knowledge
└── CURSOR.md/              # Agent docs
```

Content edits belong in `src/data/portfolioData.js`. Do not invent metrics, employers, or repo URLs.

## Deploy

Pushes to `main` deploy through `.github/workflows/deploy.yml` (GitHub Actions, Pages `build_type: workflow`). The workflow also runs weekly and on manual dispatch. Pull requests run `.github/workflows/ci.yml` only — they never deploy.

## Support

- Email: rithvikpanchumarthi@gmail.com
- LinkedIn: [Rithvik Panchumarthi](https://www.linkedin.com/in/rithvikpanchumarthi/)
- GitHub: [RithvikPanchumarthi](https://github.com/RithvikPanchumarthi)
