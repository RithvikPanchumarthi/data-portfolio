# Rithvik Panchumarthi — Data Portfolio

A cream-light editorial SPA for hiring managers: Senior Data Engineer & AI Data Platform Engineer work, built with React 18, Vite 4, and Tailwind 3.

## Live site

[https://rithvikpanchumarthi.github.io/data-portfolio/](https://rithvikpanchumarthi.github.io/data-portfolio/)

Vite `base` is `/data-portfolio/`. Local URLs must include that path.

## Stack

- React 18 + Vite 4 + Tailwind 3
- Framer Motion (hero splash + reveals)
- Lucide React
- Formspree (`portfolioData.site.contact.formspreeUrl`)
- Google Analytics `G-HSZSSRQ2ST` and Microsoft Clarity (both in `index.html`)

No backend, no database. Content lives in `src/data/portfolioData.js`.

## Prerequisites

- Node.js 18+
- npm

## Getting started

```bash
npm install
npm run dev
```

Open the URL Vite prints, including the base path (default `http://localhost:5173/data-portfolio/`). If 5173 is taken, Vite falls forward (5174, …).

```bash
npm run build
npm run preview
```

`index.html` asset hrefs use root paths such as `/favicon.svg`. Vite prepends the base. Do not write `%BASE_URL%` there (Vite 4 would double-prefix in dev).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve `dist/` |
| `npm run sync:github` | Refresh `src/data/github.json` from the GitHub API |
| `npm run build:knowledge` | Rebuild `src/data/knowledge.json` for the chat widget |

## Layout

The Elias author hero is the top of the page (its own navbar, giant name H1, orange/ink palette). There is no sticky header. The rest of the site is cream-light editorial.

Section order: Hero → About → Experience → Pipelines → Projects → Building with AI → GitHub → Learning → Contact.

Deep links (`#pipelines`, `#projects`, `#contact`) resolve on first paint. The WebGL pool intro is not in the default landing flow.

## Source layout

```
data-portfolio/
├── public/                  # Static assets (favicon, og-image, project images)
├── scripts/
│   ├── sync-github.mjs
│   └── build_knowledge.py
├── src/
│   ├── components/          # Sections + shared UI (EliasHero, Experience, …)
│   │   └── ui/              # Vendored Elias hero, chat border-beam
│   ├── data/
│   │   ├── portfolioData.js # Profile, projects, pipelines, copy
│   │   ├── github.json      # Generated GitHub snapshot
│   │   ├── knowledge.json   # Generated chat answers
│   │   └── logos.js         # Brand SVG import map
│   ├── utils/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .github/workflows/
│   ├── deploy.yml           # GitHub Pages on push to main
│   └── ci.yml               # PR: npm ci, build, favicon check, knowledge
├── CURSOR.md/               # Agent / project docs
├── package.json
└── vite.config.js
```

Content edits go in `src/data/portfolioData.js`. Do not invent metrics. See `CURSOR.md/` for agent memory and customization.

## Deploy

Pushes to `main` deploy through `.github/workflows/deploy.yml` (GitHub Actions, Pages `build_type: workflow`). The workflow also runs weekly and on manual dispatch. Pull requests run `.github/workflows/ci.yml` and **do not deploy**.

There is no `gh-pages` package and no Netlify config.

## Analytics

- Google Analytics 4
- Microsoft Clarity
- Form submission tracking on the contact form

## Contact

- Email: rithvikpanchumarthi@gmail.com
- LinkedIn: [Rithvik Panchumarthi](https://www.linkedin.com/in/rithvikpanchumarthi/)
- GitHub: [RithvikPanchumarthi](https://github.com/RithvikPanchumarthi)
