# Rithvik Panchumarthi: Data Portfolio

React 18 + Vite 4 + Tailwind 3 site for Rithvik Panchumarthi, a Senior Data Engineer. Live at [https://rithvikpanchumarthi.github.io/data-portfolio/](https://rithvikpanchumarthi.github.io/data-portfolio/).

The site has two views behind one persistent **Workbench | Editorial** toggle (default **Editorial**):

- **Workbench** (`?view=workbench`): read-only medallion console (Bronze → Silver DDL → Gold quality gates), Martian Dynamics walkthrough, then experience, projects, a collapsible GitHub drawer, and a compact Building with AI strip.
- **Editorial** (`?view=editorial`): cream Elias author hero, Pipelines with the seven verified Silver-entity chips, experience, projects, GitHub activity, and Building with AI below Projects.

The toggle lives in the top chrome on both views. It is keyboard-accessible (`role="radiogroup"`), writes `localStorage` key `portfolio_view_mode_v2`, and updates `?view=` with `history.replaceState` while preserving initial section hash deep links (`#projects`, `#experience`, `#contact`, …). Workbench is lazy-loaded so the default Editorial view loads eagerly.

One content module feeds both views: `src/data/portfolioData.js`. Pool intro / WebGL float-pool are not on the landing path, so hash deep links resolve on first paint.

## Stack

- React 18, Vite 4 (`base: '/data-portfolio/'`), Tailwind 3
- Formspree contact form
- Optional Google Analytics and Microsoft Clarity via Vite environment variables
- JSON-LD `Person` in `index.html`
- Chat widget answers from `src/data/knowledge.json` (built by `npm run build:knowledge`)

## Quick start

Install Git and Node.js with npm (CI uses Node.js 18). Install Python 3 to run the
chat knowledge check; no Python packages are needed. The site runs locally from
committed data without a backend, database, `.env` file, or GitHub token.

```bash
git clone https://github.com/RithvikPanchumarthi/data-portfolio.git
cd data-portfolio
npm ci
npm run dev
```

Open **http://localhost:5173/data-portfolio/** (include the Vite base path). If 5173 is taken, Vite falls forward; read the `Local:` line.

Analytics are off by default. To opt in locally, copy `.env.example` to `.env.local`
and set only the IDs you want to use. See [Deployment](CURSOR.md/deployment.md#analytics)
for GitHub Pages setup.

Shareable views:

- http://localhost:5173/data-portfolio/?view=workbench
- http://localhost:5173/data-portfolio/?view=editorial#projects
- http://localhost:5173/data-portfolio/?company=all

## Build, check, and preview

Stop the dev server with Ctrl+C, or open another terminal in the repository.
After `npm ci`, these are the remaining checks from the pull request workflow:

```bash
npm run build
grep -F '/data-portfolio/favicon.svg' dist/index.html
npm run build:knowledge
```

The build writes to `dist/`. The knowledge check regenerates a tracked file. If
only the generation timestamp changed and you were just checking the build,
discard that timestamp-only diff. To preview regenerated content, build again
after regenerating it.

```bash
npm run preview
```

Open **http://localhost:4173/data-portfolio/**, or use the port shown on the
`Local:` line. Always keep the `/data-portfolio/` base. In `index.html`, link
public assets with root paths such as `/favicon.svg`; Vite adds the base. Do not
use `%BASE_URL%` in `index.html`.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview `dist/` |
| `npm run sync:github` | Refresh `src/data/github.json` from the GitHub API and regenerate the public SEO files. `GITHUB_TOKEN` is optional locally; if the API request fails or stats are unchanged, the script keeps the existing snapshot. |
| `npm run build:knowledge` | Use Python 3 to rebuild `src/data/knowledge.json` from portfolio content and the GitHub snapshot. |
| `npm run new:edition` | Scaffold a company edition. See the dry-run example below. |
| `npm run verify:editions` | Check edition metadata and rendered pages at desktop and mobile sizes. |
| `npm run verify:edition-chat` | Check edition chat answers and the chat UI on representative editions. |

There are no separate test, lint, or typecheck scripts in `package.json`. The
two edition checks need a production build and Chrome. If Chrome is outside
the usual install locations, set `CHROME_PATH` to the executable's absolute
path. Each check starts its own Vite preview server.

```bash
npm run new:edition -- --slug acme --name Acme --dry-run
```

The dry run writes nothing. See the [company editions guide](src/editions/README.md)
for the scaffolding and QA workflow.

## Layout

```
data-portfolio/
├── public/                 # favicon, og-image, project screenshots
├── scripts/                # Data refresh, edition scaffolding, and QA
├── src/
│   ├── components/         # Shared sections, Workbench, Elias hero, ChatWidget, ViewToggle
│   ├── views/              # EditorialView (eager default) and WorkbenchView (lazy)
│   ├── editions/           # Company editions and directory
│   ├── hooks/              # useViewMode.jsx
│   ├── data/
│   │   ├── portfolioData.js  # All user-visible facts and copy (including toggle labels)
│   │   ├── github.json       # Generated; do not hand-edit
│   │   ├── knowledge.json    # Generated chat answers
│   │   └── logos.js
│   ├── utils/
│   ├── App.jsx
│   └── index.css
├── .github/workflows/
│   ├── deploy.yml          # GitHub Pages on push to main (never from PRs)
│   ├── ci.yml              # PR build, favicon, and knowledge checks
│   └── verify-editions.yml # Edition QA for changes to relevant files
└── CURSOR.md/              # Setup, structure, customization, and deployment guides
```

Content edits belong in `src/data/portfolioData.js`. Do not invent metrics, employers, or repo URLs.
See the [project structure guide](CURSOR.md/project-structure.md) for more detail.

## Deploy

GitHub Actions deploys to GitHub Pages on pushes to `main`, on a weekly
schedule, and on manual dispatch. The workflow syncs GitHub data, regenerates
chat knowledge, builds, and publishes `dist/`. Pull requests run build checks
and, when relevant files change, edition QA. They do not deploy. See the
[deployment guide](CURSOR.md/deployment.md) for details.

## Support

- Email: rithvikpanchumarthi@gmail.com
- LinkedIn: [Rithvik Panchumarthi](https://www.linkedin.com/in/rithvikpanchumarthi/)
- GitHub: [RithvikPanchumarthi](https://github.com/RithvikPanchumarthi)

## License

The source code is licensed under the [MIT License](LICENSE). Rithvik
Panchumarthi reserves all rights to his personal content, including biography
and resume data, images and other media, and personal branding. Third-party
materials remain subject to their own terms.
