# Rithvik Panchumarthi — Data Portfolio

React 18 + Vite 4 + Tailwind 3 site for Rithvik Panchumarthi, a Senior Data Engineer. Live at [https://rithvikpanchumarthi.github.io/data-portfolio/](https://rithvikpanchumarthi.github.io/data-portfolio/).

The page is a **read-only engineering workbench** in a cream/ink palette: a medallion console for the verified Curi Databricks / AWS platform, a Martian Dynamics star-schema walkthrough, then experience, projects, GitHub, and contact.

## Stack

- React 18, Vite 4 (`base: '/data-portfolio/'`), Tailwind 3
- Formspree contact form
- Google Analytics (`G-HSZSSRQ2ST`) and Microsoft Clarity in `index.html`
- Chat widget answers from `src/data/knowledge.json` (built by `npm run build:knowledge`)

## Local

Requires Node.js 18+.

```bash
npm ci
npm run dev
```

Open **http://localhost:5173/data-portfolio/** (include the Vite base path). If 5173 is taken, Vite falls forward; read the `Local:` line.

```bash
npm run build     # production bundle in dist/
npm run preview   # serve dist/ with the same /data-portfolio/ base
```

`index.html` public assets use root paths (`/favicon.svg`). Vite prepends `/data-portfolio/`. Do not use `%BASE_URL%` in `index.html`.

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
│   ├── components/         # Workbench, Martian walkthrough, sections, ChatWidget
│   ├── data/
│   │   ├── portfolioData.js  # All user-visible facts and copy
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
