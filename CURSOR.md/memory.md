
# Project memory

Durable context for Cursor agents. **Read this at session start. Update it after meaningful work.** Prefer facts written here over chat memory or guesses.

Last updated: 2027-01-01

## Ground truth (do not invent)

| Fact | Value |
| --- | --- |
| Project | `data-portfolio`; React 18 + Vite 4 + Tailwind 3 portfolio |
| Owner | Rithvik Panchumarthi |
| License | MIT for source code only; personal content, biography and resume data, images and other media, and personal branding are all rights reserved to Rithvik Panchumarthi. See [LICENSE](../LICENSE). |
| Live site | https://rithvikpanchumarthi.github.io/data-portfolio/ |
| Vite base | `/data-portfolio/` |
| Local URL | Vite default http://localhost:5173/data-portfolio/. On the owner's machine this clone uses **5174** because a sibling clone holds 5173. Cloud sessions use 5173. The Claude desktop preview (`.claude/launch.json`) is pinned to **5180** (`--strictPort`). |
| Theme | Cream-light editorial (warm cream page, charcoal type, pale yellow accent). Bebas Neue + Inter + IBM Plex Mono (SQL) + Figtree (Elias). Tokens in `src/index.css`. Elias hero keeps `--color-ea-*` orange/ink. No `ThemeToggle`. Dual **view** toggle (Editorial \| Workbench) is not dark mode. |
| Views | Default `editorial`. Query `?view=workbench\|editorial` wins, then `localStorage` `portfolio_view_mode_v2`, then Editorial. Toggle labels in `site.views`. Initial hash deep links scroll once the view mounts; switching views via `ViewToggle` clears stale section hashes and scrolls to the top. Workbench content is `React.lazy`. Only the active view mounts an `<h1>`. |
| Company editions | Optional recruiter skins via `?company=<slug>` (lazy UI) and `?company=all` (directory). Registry: `src/editions/registry.js` (`import.meta.glob` of 60 plugin folders). Unofficial showcases, typographic marks only, facts from `portfolioData`. Chrome copy in `site.editions`. Add companies with `npm run new:edition`. Directory: search + 7 category pills (`role="tablist"`) + Twin Cities / MN HQ (`MN` or `Minnesota` in HQ, `aria-pressed`). Copy Recruiter Link / Outreach Note / Share Pack (offline SVG QR + Direct Link, LinkedIn DM, Recruiter Email). Export CSV (60) downloads `rithvik-company-editions.csv`. `document.title` and meta description follow `?company=` (restore default on `/`). Print / Save PDF via `@media print` (share pack hidden). Headers show **Company Editions (N)** from `listEditions().length`. QA: `npm run verify:editions` (landmarks, images, `meta.js` schema, 0 console errors). CI: `.github/workflows/verify-editions.yml` on PR/push when editions, scripts, `App.jsx`, or `package.json` change. |
| Pipelines | Workbench: `#workbench` 3-pane console (DAG + conceptual Silver DDL for 7 entities + 4 quality gates) with `#pipelines` alias. Editorial: `PipelineArchitecture.jsx` tabs plus Silver entity chips (`entity`, `address`, `phone`, `claim`, `policy`, `risk`, `coverage`). Same `portfolioData.pipelines`. No Fabric / AutoSys. Tokens `--bronze` / `--silver` / `--gold`. |
| SEO / previews | `npm run build` regenerates `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`, and `profile.json` in `public/`. Production HTML includes semantic fallback and Schema.org `Person`, `WebSite`, `ProfilePage`, project `SoftwareSourceCode`, and `FAQPage` with recruiter Q&A from chat knowledge. Vite copies `dist/index.html` to `dist/404.html` for GitHub Pages. Company editions, the directory, and unknown company routes use the main canonical URL and `noindex, follow` after React renders. The default portfolio is indexable (`index, follow` in `index.html`). PR CI runs `npm run verify:seo` and `npm run verify:edition-chat`. Open Graph + Twitter tags include locale, image type, and alt; `theme-color` `#f6f4f0`; `llms.txt` is advertised as `rel="alternate"`. `public/og-image.png` and Vite-managed `href="/favicon.svg"` remain. GA4 and Clarity load on idle when their respective Vite IDs are configured; click events in `src/utils/track.js`. Audit: `docs/seo/SEO_AUDIT.md`. |
| Hero | Workbench: sticky header H1 (name) and Senior Data Engineer role + medallion console. Editorial: Elias hero (`site.eliasHero`) with the Curi/Databricks headline as its H1 and the featured project alongside it on wide screens. Portrait off. |
| Header | Shared sticky `PortfolioHeader` keeps the Editorial \| Workbench toggle on the right and shows the Company Editions link in both views. Editorial retains its orange-and-ink wordmark; Workbench shows the name and role with `site.header.nav`. |
| Intro | The old pool intro was removed after both landing paths stopped using it. |
| Chat widget | `ChatWidget.jsx` lazy-loaded from `App.jsx`: `aria-modal="true"` + focus trap. Answers via `askRithvik.js` / `knowledge.json`. Copy in `site.chat`. On `?company=<slug>` editions the launcher is **Ask about Rithvik × [Company]** (accent ring, print-hidden) with 3 meta-derived chips; fit answers cite edition highlights plus verified Curi / Databricks / Martian / cert facts and never claim employment at the named company. Default `/` chat is unchanged. |
| Motion | The default Editorial hero and Chat use `framer-motion`. Grain overlay in `GrainOverlay.jsx`. Reveal is CSS. |
| Project data | Array order = display order. Featured (capped at four): **9, 7, 4, 2** (Martian Dynamics, Snowflake, Tableau campaign analytics, Advanced SQL). Martian Dynamics (9) is the Frontier I 8-agent platform (FSB / Jade Kitchen demo domain; no public repo URL). Snowflake (7) and Martian Dynamics (9) have `architecture` diagrams. |
| Contact | Formspree `https://formspree.io/f/xgvlranb` in `portfolioData.site.contact.formspreeUrl`. Form errors appear only after interaction (CSS `:user-invalid`, messages in `site.contact.fields.*.error`, `--destructive` token); `useUserInvalidAria` in `Contact.jsx` syncs `aria-invalid` / `aria-describedby` and announces via one polite live region. Submit sends a `_gotcha` honeypot field (Formspree spam filter). |
| Deploy | GitHub Pages via GitHub Actions (`build_type: workflow`) on push to `main` + weekly + manual dispatch. No `gh-pages` script or dependency. `netlify.toml` removed (2026-11-19); no Netlify site deploys this repo. |
| Synced data | `npm run sync:github` refreshes `src/data/github.json` and regenerates the public SEO files. The snapshot date only changes when GitHub data changes. LinkedIn profile, Cursor stats, learning timeline, projects, and pipelines live in `src/data/portfolioData.js`. `logos.js` stays the SVG import map. |
| Docs hub | `README.md` is the quick start and script reference. `CURSOR.md/` has setup, structure, customization, and deployment guides. |
| Skills | `.cursor/skills/portfolio-init`, `portfolio-dev`, `portfolio-content`, `portfolio-sync` |
| Claude Code | `CLAUDE.md` (imports `AGENTS.md` + this file); `.claude/skills/*` symlink to `.cursor/skills/*`; `.claude/settings.json`. Owner installed the `modern-web-guidance@googlechrome` plugin (user scope, not in the repo, 2026-12-03); run its CLI with `DISABLE_TELEMETRY=1`. |
| Logos | Brand SVGs in `src/assets/logos/` (sources in its README), registered in `src/data/logos.js`. Used by About → Skills (logo per tool; `lucide-react` line icons for general skills and dbt) and by Projects: a project with `logos: [...]` and no `image` shows those logos on a plate (Snowflake id 7, WorkVibe id 8). |
| Cursor rules | `.cursor/rules/portfolio-memory.mdc` (always-on): memory protocol + GrokBot Bridge (path lanes @Lew / @Roy / @Sam / @Val, data accuracy gate, no em dashes in user-visible copy). Copy punctuation: `CURSOR.md/copy.md`. `src/data/portfolioData.js` is the content module. **Planned** and not built: `/docs/contracts`, `/docs/architecture`, `/docs/ui/brief.md`, `/tests`, `/docs/qa-reports`, dark-mode toggle. |
| Owner-verified facts | On the site: DP-203, DP-900, DP-600 (`portfolioData.profile`), Curi Databricks (including silver_stage, duplicate detection, GitHub CI/CD from the owner resume where it matches Curi), Martian Dynamics (`portfolioData.projects` id 9; Frontier I wording: 8-agent Git-backed team, PostgreSQL 17 / Supabase Bronze–Silver, DuckDB / MotherDuck Gold, FSB / Jade Kitchen, 653 demo orders over 90 days with 46/46 checks, FSB-User 19 merged PRs, Data-Software 177/164 PRs; no Mars Warehouse #88; no revenue or churn-model score). Project cards carry verified `highlights` (no 25%/30% project metrics). The unverified About pull quote (“30% efficiency / 25% query performance”) was removed. Pending owner wording: Cloud IT Tec GCP Dataproc, Curi MLflow, Midtown Fabric / Synapse ML, UCF DARE. Serverless E-Commerce ETL (GCP/Airflow/PySpark) is on the resume under Professional Development and is not a site project yet (no public repo URL). |
| Roadmap | `CURSOR.md/roadmap.md`; Phases 1–3 shipped (Phase 1 re-rank 2026-11-04); Phase 4 is the ongoing low-maintenance cadence |

## Current workspace state

- Content is `src/data/portfolioData.js` (`portfolioData`, `hasExperience`). Split files `profile.js`, `projects.js`, `pipelines.js`, `learning.js`, and `aiStats.js` are gone. `github.json` and `logos.js` remain.
- Deploy is GitHub Actions only. `netlify.toml` and the `gh-pages` script/devDependency are gone. The Pages build reads both optional analytics IDs from Actions secrets.
- PRs #3–#31 merged and deployed (2026-11-18: #11 rule reconcile, #12 DP-600 + Martian Dynamics; 2026-12-01: #18 Elias hero, #19 pool intro; 2026-12-03: #20 chat widget, deploy incl. the “Build chat knowledge” step succeeded; #22 Projects UI polish, deploy succeeded and the live bundle has the new labels; #24 Contact polish, deploy succeeded and the live bundle has the new form copy; #26 Pipelines tabs, deploy succeeded and the live bundle has the new tablist label; 2026-12-23: #30 unified Workbench | Editorial toggle, merge commit `827c4be`, live at https://rithvikpanchumarthi.github.io/data-portfolio/; 2026-12-23: #31 no-em-dash copy + verified project `highlights`). PRs #28 and #29 were closed unmerged (superseded by #30).
- Dual view defaults to Editorial, with Workbench content loaded on demand.
- Company Editions: 60 plugin folders, recruiter toolkit, Share Pack, CSV export, CI `verify-editions.yml`, edition-aware chat. Live on `cursor/final-editions-rc-2d2e` (PR #51). `portfolioData.js` keeps PR #31 highlights and no-em-dash Frontier I copy plus `site.editions` / `site.chat.edition`. Do not merge editions PRs unless the owner asks.
- The remote `claude` and `claude-cloud-session` branches are gone (2026-11-18: only `main` on origin), so `claude/*` branch names work again.
- Formspree and Vite base `/data-portfolio/` unchanged.

## Session log (newest first)

### 2027-01-01: [Devin] Add the code-only MIT license

- Licensed source code under MIT and reserved Rithvik Panchumarthi's rights to personal content, biography and resume data, media, and personal branding. The README explains the scope, and npm metadata points to the license file.

### 2026-12-30: [Devin] Correct analytics setup docs

- Clarified how to update IDs through local environment configuration or GitHub Actions repository secrets. PR #73 is live with both providers configured.

### 2026-12-30: [Devin] Make analytics opt-in

- Moved GA4 and Clarity IDs to Vite environment variables. Each provider loads independently on idle only when its ID is configured.

### 2026-12-30: [Cursor] SEO audit plus high-confidence technical fixes

- Wrote `docs/seo/SEO_AUDIT.md`. Live Lighthouse (mobile, 12.6.0): Performance 57, Accessibility 97, Best Practices 79, SEO 100. Local preview after: 64 / 97 / 79 / 100.
- Added WebSite JSON-LD, PostalAddress, 404.html clone, og:locale, theme-color, llms.txt alternate, idle GA/Clarity, GA4 click events (`resume_click`, `outbound_click`, `contact_email_click`, `project_open`). IDs unchanged. Font deferral was reverted after `verify:editions` overflow at 390 px.
- `verify:seo` now checks WebSite, address, locale, theme-color, llms.txt, and 404 parity.

### 2026-12-30: [Devin] Stabilize the portfolio view toggle

- Kept the Editorial-first toggle in the same right-hand slot in both views and reserved the scrollbar gutter to prevent horizontal shifts.

### 2026-12-27: [Devin] Sweep dead portfolio code

- Removed the disconnected pool intro and its sprite atlas. Removed unused exports and redundant edition-chat fallbacks without changing the landing paths, edition routing, or SEO assets.

### 2026-12-26: [Devin] Wire GitHub stats refresh to SEO

- `npm run sync:github` runs `build:seo` after the GitHub refresh. The profile and both LLM files include public repo and follower counts, and the sitemap considers the GitHub snapshot date.
- Unchanged stats and refresh PR pushes to this repo do not bump the snapshot date on their own. Recurring Devin scheduling is a separate step; the existing Pages workflow is unchanged.

### 2026-12-26: [Devin] SEO, AEO, and agent discovery Step 2

- Added six recruiter Q&As grounded in portfolio data, surfaced in chat knowledge and the prerendered FAQ.
- General certification queries retain the full chat answer; Microsoft-specific queries link to the Education and certifications section.
- Verified canonical and robots metadata for company routes and added PR checks for generated discovery assets and edition chat. Scheduled freshness remains a separate step.

### 2026-12-26: [Devin] Polish technical SEO and first paint

- Editorial renders the hero without a fallback or splash delay; Workbench content stays lazy. Updated heading semantics, project-image alternatives, and social image metadata. Hero excerpts avoid regex lookbehind for older Safari.
- Removed the retired WorkVibe demo URL and kept its GitHub link. Resume PDF and credential verification links are pending owner-provided URLs.

### 2026-12-26: [Devin] Build SEO, AEO, and agent-discovery assets

- Added `npm run build:seo`, run automatically by `npm run build`. Vite embeds portfolio fallback HTML and Schema.org JSON-LD in the production page. The generator uses `portfolioData.js` and existing chat answers without changing either source.

### 2026-12-26: [Devin] Move the Editorial wordmark into the sticky header

- Removed the separate Elias navbar. Editorial still exposes Resume & Links alongside the hero links, and its section anchors remain available. Workbench is unchanged.

### 2026-12-26: [Devin] Simplify Editorial header and hero

- The Editorial navbar shows the first name in orange and the last name in ink. Removed the oversized landing name and pointer spotlight. The intro and featured project now share a responsive grid.

### 2026-12-26: [Devin] Christmas Santa hat cursor

- Added a site-wide Santa hat cursor and a gold-sparkle variant for interactive controls, replacing the Editorial hero's ink cursor. Text fields retain their I-beam.

### 2026-12-26: [Devin] Split hero and motion chunks to reduce main bundle size

- Lazy-loaded `EliasHero` inside `EditorialView.jsx` with a `100svh` `#f6f4f0` Suspense fallback so `elias-author-hero` and `framer-motion` stay out of the main entry chunk and are skipped on Workbench and edition routes.
- Switched `ChatWidget.jsx` from `motion` to `LazyMotion` + `domAnimation` + `m` so it shares the same lightweight animation feature set as `EliasHero` instead of pulling in `domMax`.
- Added `manualChunks` in `vite.config.js` (`react-vendor`, `motion-vendor`), keeping `base: '/data-portfolio/'` unchanged. Main `index` chunk dropped from 522.22 kB (170.07 kB gzip) to 184.32 kB (57.17 kB gzip) with zero Vite chunk-size warnings.

### 2026-12-26: [Devin] Align docs and rules with Editorial default view

- Updated `README.md`, `AGENTS.md`, `CLAUDE.md`, `.cursor/rules/portfolio-memory.mdc`, `CURSOR.md/project-structure.md`, `CURSOR.md/customization.md`, and `.cursor/skills/portfolio-init/SKILL.md` so all docs and rules reflect Editorial as the default eager view, Workbench as lazy-loaded, and `portfolio_view_mode_v2` as the `localStorage` key.

### 2026-12-26: [Devin] Editorial landing and hero

- Editorial is the default for new and returning visitors without a saved v2 preference. Workbench remains selectable and honors its explicit URL.
- After the ink splash the hero navbar shows the full wordmark on the left. The ink dot, link ring, and book disc track the pointer directly relative to the hero, with its bounds refreshed on pointer entry, scroll, and resize.

### 2026-12-25: [Devin] Fix Workbench and Editorial view toggle jumping to Projects

- Switching between Workbench and Editorial in `useViewMode.jsx` now clears any stale section hash (such as `#projects`) from the URL and scrolls to the top instead of scrolling into the hashed section. `DefaultPortfolio` in `App.jsx` runs `jumpToHash()` on initial mount only so direct deep links (`/#projects`, `?view=editorial#projects`) still work, and `useCompanyEdition.jsx` also clears stale hashes when switching to or from company editions.

### 2026-12-25: [Devin] Edition QA navigation

- Both edition browser checks stub telemetry with HTTP 204 and wait for page load and the expected UI instead of global network idle. Production analytics and Google Fonts are unchanged.

### 2026-12-25 [Devin] Refresh onboarding and setup docs

- Made the root README the first-run guide for clone, install, local development, PR checks, preview, and optional edition QA. Aligned the supporting docs with the workflows.

### 2026-12-25 [Cursor] Merge main (PR #31) into editions RC

- Merged `origin/main` into `cursor/final-editions-rc-2d2e` (no rebase, no force-push). Kept PR #31 no-em-dash Martian/project `highlights` and regenerated knowledge. Kept `site.chat.edition`, Share Pack, CI/a11y, 60 editions. Shared chrome/chat strings have no U+2014. Owner-only merge of PR #51, retarget base to `main`.

### 2026-12-24 [Cursor] Final all-in-one editions RC

- New branch `cursor/final-editions-rc-2d2e` off `cursor/unified-60-editions-a0b6`. Merged Upgrade A `origin/cursor/editions-ci-a11y-ce74` (PR #48), Upgrade B `origin/cursor/recruiter-share-pack-e2f1` (PR #49), Upgrade C `origin/cursor/edition-aware-chat-8e68` (PR #50). Did not touch those PR branches, `main`, or rebase.
- Integration: kept a11y print `aria-label` with Share Pack in `EditionChrome`. Share Pack modal now `createPortal`s to `document.body` so sticky chrome `backdrop-filter` does not clip the QR dialog.
- QA: `npm run build` (main JS **92.07 KB gzip**, Editorial **24.18 KB gzip**, ChatWidget **37.38 KB gzip**, SharePackModal **11.07 KB gzip**). `verify:editions` **60/60 PASS** at 1440 and 390. `verify:edition-chat` pass (60 logic + tesla/medtronic/databricks/target/xai at 1440 and 390). Headless: titles for `/`, `?company=tesla`, `?company=all`; CSV 60 rows; SVG QR + Direct Link / LinkedIn DM / Recruiter Email + QR download; 390 Tesla overflow 0. Frontier I Martian Dynamics copy intact. Owner-only merge. Target `cursor/dual-view-toggle-a82c`.

### 2026-12-24 [Cursor] Edition-aware AI recruiter chat (Upgrade C)

- On `cursor/edition-aware-chat-8e68` off unified 60 editions. `ChatWidget` receives edition `meta` from `App.jsx` only when `kind === 'edition'`. Default `/` and `?company=all` keep the original greeting, chips, and retrieval.
- Starter chips and fit answers come from `src/utils/editionChat.js` using edition `slug/name/hq/industry/tagline/description/highlights` plus verified `portfolioData` / `knowledge.json` (Curi Databricks medallion, quality gates, Snowflake, Martian Dynamics, DP-203/DP-900/DP-600). Affiliation note is mandatory. No invented employment or metrics.
- Launcher label `Ask about Rithvik × [Company]`, accent ring, `print:hidden` plus existing `.chat-widget` print hide. QA: `npm run verify:edition-chat` (60 logic checks + tesla/medtronic/databricks/target/xai at 1440 and 390).

### 2026-12-24 [Cursor] Recruiter Share Pack (Upgrade B)

- Share Pack modal (`SharePackModal.jsx`): offline SVG QR via `qrcode` (no image APIs), Direct Link / LinkedIn DM / Recruiter Email copy tabs, Download QR SVG. Facts from Curi Databricks, 5+ yrs ETL/ELT (Aarleo Mar 2019 onward), DP-203/DP-600/DP-900, Minneapolis MN, unofficial homage. Button in edition chrome and on directory cards; hidden in print. Modal chunk **11.06 KB gzip**.
- Dynamic `document.title` and meta description for `?company=<slug>`, `?company=all`, restored on default `/`.
- Directory **Export CSV (60)** writes `rithvik-company-editions.csv`. `npm run build` then `verify:editions`: **60/60**. Headless Chrome 1440 and 390: titles, QR `<svg>`, copy tabs, QR download, CSV 60 rows, 0 console errors, 0 overflow. Did not push `main` or merge. Main JS **91.33 KB gzip**.

### 2026-12-24 [Cursor] Editions CI workflow + WCAG / keyboard polish

- Added `.github/workflows/verify-editions.yml` (Node 18, npm cache, Playwright Chromium if system Chrome is missing, `npm run build`, `npm run verify:editions`) on PR/push for `src/editions/**`, `scripts/**`, `src/App.jsx`, `package.json`. Did not change `deploy.yml` or `ci.yml`. Did not push `main`.
- Switcher/directory: `:focus-visible` outlines, combobox search with `aria-expanded` / `aria-controls`, native select `aria-label`, directory industry pills as `role="tablist"` with arrow keys, MN HQ stays `aria-pressed`. Shared `src/editions/a11y.js`. `prefers-reduced-motion` on chrome, directory, and site-wide.
- Flagship editions (tesla, databricks, unitedhealth-group, medtronic, target, best-buy, xai, nvidia, apple, palantir): tablists/keyboard where interactive, contrast bumps on dark/light kickers and badges. `EditionFrame` main id is `#main-content`.
- `verify-editions.mjs` now imports each `meta.js` and requires `slug`, `name`, `hq`, `industry`, `accent`, `tagline`; asserts `<main>` or landmark, no broken/missing-alt `<img>`, 0 console/page errors. Playwright Chromium path is discovered if present.
- `npm run build` then verify: **60/60 PASS** at 1440 and 390. Main JS **90.00 KB gzip**. Branch `cursor/editions-ci-a11y-ce74` off `cursor/unified-60-editions-a0b6`. Owner merges.

### 2026-12-24 [Cursor] Unified 60 company editions + QA suite

- Combined Batch 1 (already on recruiter-toolkit) with 55 plugin folders from 11 remote batch branches onto `cursor/unified-60-editions-a0b6`. Did not touch those batch branches or `main`. Shared helpers reconciled (`kit.jsx`, `fromPortfolio.js`, `EditionFrame`, `EditionSwitcherBar` wrapping `EditionChrome`) so mixed batch imports resolve.
- Directory pills collapsed to 7 categories. MN HQ filter matches `MN` or `Minnesota` in `meta.hq`. Headers link to `?company=all` as **Company Editions (60)**. App wraps every edition with searchable grouped switcher chrome (inner bars no-op when hosted).
- Added `npm run verify:editions` (`scripts/verify-editions.mjs`). `npm run build` then verify: **60/60** pass at 1440 and 390 (1 h1, no overflow, banner, 0 console/page errors). Directory cards 60, MN filter, Tesla search OK.
- Build: main JS **89.87 KB gzip** (shared chrome + registry), Editorial **24.18 KB gzip**, ChatWidget **34.96 KB gzip**. Per-edition JS chunks ~0.9–2.5 KB gzip. Catalog in `src/editions/README.md`. `portfolioData.js` not edited.

### 2026-12-24 [Cursor] Recruiter toolkit and edition scaffolder

- Added `scripts/create-edition.mjs` / `npm run new:edition` (`--slug`, `--name`, `--hq`, `--industry`, `--accent`, `--tagline`, `--dry-run`). Writes `src/editions/<slug>/{meta.js,index.jsx}` for `import.meta.glob`. Temporary `qa-tmp` scaffold + `npm run build` succeeded; temp folder removed.
- Directory (`?company=all`): search by name/HQ/industry, industry pills, Twin Cities / MN HQ toggle, Copy Recruiter Link (live `https://rithvikpanchumarthi.github.io/data-portfolio/?company=<slug>`), Copy Outreach Note from verified Curi / cert facts.
- Edition switcher: Print / Save PDF. `@media print` hides chrome, chat, and the contact form.
- Batch 1 folders unchanged. Docs: `src/editions/README.md`.

### 2026-12-24 [Cursor] Company Editions framework + Batch 1

- Added extensible plugin registry (`import.meta.glob` lazy `index.jsx`, eager `meta.js`), `?company=` routing, directory at `?company=all`, header Editions button, and per-edition switcher chrome.
- Batch 1: tesla (lineup bands), carvana (vending finder), mercedes-benz (obsidian showroom), target (merchandising grid), best-buy (spec sheets). Copy from `portfolioData` only. No official logos.
- `npm run build` clean. Edition UI chunks ~1–1.4 KB gzip each. Headless Chrome 1440 and 390: 1 h1, no overflow, no console errors; Tesla Model Y maps to Snowflake; Carvana Analytics filter maps to Campaign Analytics.

### 2026-12-23 [Cursor] No em dashes, verified project bullets, record PR #30

- Added a project-level no-em-dash rule (`CURSOR.md/copy.md`, `.cursor/rules/portfolio-memory.mdc` item 8, `AGENTS.md`). Scrubbed user-visible U+2014 from `portfolioData.js`, Experience/LearningJourney punctuation, Martian/WorkVibe titles, and regenerated `knowledge.json`.
- Added `highlights` on every project (hiring-manager bullets from `github.json` + existing verified copy + owner resume facts that match current entries). Dropped unverified 25%/30% project metrics. Did not add Cloud IT Tec Dataproc, Curi MLflow, Midtown Fabric/Synapse ML, UCF DARE, or a new Serverless E-Commerce project (no matching public repo).
- Recorded PR #30 merge (`827c4be`, 2026-12-23) and deploy to GitHub Pages; #28 and #29 closed unmerged.

### 2026-12-23 [Cursor] Martian Dynamics Frontier I copy (PR #30)

- Replaced Mars Warehouse #88 / synthetic-demo Martian Dynamics copy with the owner-submitted Founders Inc Frontier I facts in `portfolioData.projects` id 9 (description, architecture flow/controls, technologies) and `site.martian`. Both Workbench walkthrough and Editorial project card/modal read that module.
- Kept featured first (9, 7, 4, 2). No new repo URLs. 653 orders labeled as a 90-day demo window. Regenerated `knowledge.json`.

### 2026-12-21 [Cursor] Unified dual-view (Workbench \| Editorial)

- Combined review-ready Version A (#28) and Version B (#29) on a new branch. Did not merge or close #28/#29.
- Shared `portfolioData.js`: P0/P1 polish (Senior Data Engineer, empty Cloud IT Tec hidden, DP-203/DP-900/DP-600 featured, filler certs hidden, unattributed % claims already restated, `formatDate` local parse). Featured 9/7/4/2. Toggle copy in `site.views`.
- Default Workbench (eager 3-pane console + Martian walkthrough). Editorial lazy (`EliasHero` + Pipelines chips). `?view=` then `localStorage` `portfolio_view_mode`. Pool intro off the landing path.
- `npm run build`: main JS **73.59 KB gzip**, Editorial **24.26 KB gzip**, ChatWidget **34.77 KB gzip**. `dist/index.html` has `/data-portfolio/favicon.svg` and JSON-LD Person.
- Headless Chrome 1440×900 and 390×844: 1 h1, 0 console errors, 0 overflow; Bronze→Silver→`claim` DDL; Editorial chips; reload persistence; `#projects` / `#contact` deep links.

### 2026-12-03 [Claude] Pipelines section polish (Modern Web Guidance)

- Owner asked to apply Modern Web Guidance to Pipelines. Guides: tabs, scoped-component-transitions, directional-navigation-transitions.
- `PipelineArchitecture.jsx`: layer cards became `role="tab"` buttons in a `role="tablist"` (connectors are presentational), with one Tab stop, Arrow / Home / End keys and selection following focus. Each tab is named by its layer and described by its summary. Each layer has its own `role="tabpanel"`; the panels are stacked in one grid cell, so the box keeps the tallest panel's height. Inactive panels are `inert` and `visibility: hidden`. The noisy `aria-live` on the whole detail box was removed. The selected tab shows a charcoal frame plus a 3px pseudo-element bar (not colour alone). The panel fades and slides 12px in the direction of travel; reduced motion turns that off. No new dependency: `focusgroup` is Chrome 150+ only, and its polyfill would be a new package.
- Data: `site.pipelines.tablistLabel`. The focus-ring rule in `index.css` now also covers `.pipelines-section` and tab panels.
- Checked with playwright-core + Chrome at 1440, 390 and 1440 reduced motion: one tabbable tab, focus lands on the selected tab, Arrow / End / wrap-around select and focus the right layer, Tab moves on to the panel, clicking works, panel box height constant across layers, no horizontal scroll, no console errors. `npm run build` passes. Merged as #26 (2026-12-03); the GitHub Pages deploy succeeded.

### 2026-12-03 [Claude] Contact section polish (Modern Web Guidance)

- Owner asked to apply Modern Web Guidance to Contact. Guides: forms, validate-input-after-interaction, required-field-feedback, accessible-error-announcement, natural-interactions.
- Form: `autocomplete` / `enterkeyhint` / no autocorrect on email, `maxlength`, 16px+ inputs with 48px targets, resizable message, `action` + `method="POST"` fallback, visual-only `*` plus “Fields marked * are required.”, inline errors after interaction (native bubble suppressed; focus goes to the first invalid field), result message in a `role="status"`, `_gotcha` honeypot, charcoal focus underline. Rows and links: accent hover rule, focus ring, “(opens in a new tab)” for screen readers.
- Data: `site.contact.fields.*.error`, `requiredNote`, `newTabLabel`. Focus-ring rule in `index.css` now covers `.contact-section` too.
- Checked with playwright-core + Chrome at 1440 and 390 (Formspree mocked, nothing sent): no errors before interaction, empty submit shows all four errors with `aria-invalid` and focuses Name without posting, bad email announced once on blur and cleared when fixed, success and 500 paths show the right status, honeypot posts empty, no horizontal scroll. `npm run build` passes. Merged as #24 (2026-12-03); the GitHub Pages deploy succeeded. A real Formspree send was not tested (owner to send one).

### 2026-12-03 [Claude] Projects section UI polish (Modern Web Guidance)

- Owner installed the GoogleChrome `modern-web-guidance` Claude Code plugin and asked for Projects UI tweaks using it; chose a11y/focus, stable image layout, animated filters and a visual refresh. Guides used: group-element-transitions, dynamic-sort, card, natural-interactions, scrollability-affordance-hints.
- `Projects.jsx`: pill filter chips with counts (horizontal scroll + edge fade on phones), `role="status"` result count, empty state, view-transition filter changes (element-scoped → document → plain; skipped for reduced motion), stretched title button as the single card/row target (duplicate row Details button removed; “Details →” is a visual hint), visually hidden “(opens in a new tab)” on external links, `width`/`height`/`decoding` on images and logos. `Reveal` gained a `still` prop so cards don't replay the scroll fade after a filter change.
- Data: `imageSize` on the 6 image projects; `site.projects.resultsLabel`, `emptyLabel`, `newTabLabel`. No project facts changed.
- Checked with playwright-core + Chrome at 1440, 390 and 1440 reduced motion: CLS 0 in `#projects`, no horizontal scroll, filter + status + `aria-pressed` work, all cards visible after re-filtering, card focus ring, card click opens the modal and Escape returns focus, no console errors or failed requests. `npm run build` passes. Merged as #22 (2026-12-03); the GitHub Pages deploy succeeded.

### 2026-12-01 [Claude] “Ask about me” chat widget

- Owner asked for a glossy bottom-right chatbot (border-beam demo look) answering questions about Rithvik, with their own API to come later and Python building the answers from repo data for now. Owner chose: knowledge file (no server), dark glossy, bubble that opens on click.
- Added `border-beam@1.4.1`, `src/components/ui/border-beam.tsx` (verbatim re-export), `scripts/build_knowledge.py` → `src/data/knowledge.json` (29 entries: intro, current role, each role, work history, education, certifications, skills, each project, pipelines, GitHub, AI stats, contact, resume, location; plus greeting, suggestions, fallback), `src/utils/askRithvik.js`, `ChatWidget.jsx`. `App.jsx` lazy-loads the widget once the intro ends (own 108 KB chunk; main bundle stays ~423 KB). `deploy.yml` gained a “Build chat knowledge” step.
- Checked with playwright-core + Chrome at 1440 and 390: bubble hidden during the pool, appears bottom-right after; suggestion chip and typed questions route to the right entries; unknown questions get the fallback; Escape closes and refocuses the bubble; no horizontal scroll, no console errors or failed requests. `npm run build` passes.

### 2026-12-01 [Claude] Pool intro before the Elias hero

- Owner asked for the 21st.dev Lazy Float Pool to play for 2 s on load, then the existing ink splash, then the page (owner chose pool → ink splash, and self-hosting the art).
- Vendored as `src/components/ui/lazy-float-pool.tsx` (only change: no `"use client"`). Atlas downloaded to `public/pool-cast.webp` (1940×712). `PoolIntro.jsx` is the fixed overlay; `App.jsx` holds `<main>` until it finishes so the Elias splash timers and section reveals start at the handoff. No edits to `elias-author-hero.tsx`.
- Merged as #19 (stacked on #18, retargeted to `main`); both deploys succeeded and `pool-cast.webp` serves 200 on the live site.
- Checked with playwright-core + Chrome at 1440 and 390: pool with all four animals at 1 s, ink splash at 2.6 s, hero at 6 s; one `<h1>`, no horizontal scroll, no console errors or failed requests. Key press skips; reduced motion shows the hero directly. `npm run build` passes.

### 2026-11-25 [Claude] Elias author hero replaces Header + Hero

- Owner asked to integrate the Elias author-hero template and chose: replace Header and Hero, keep the template's orange/ink look, use verified site data now, add their own portrait later.
- Vendored the template as `src/components/ui/elias-author-hero.tsx` (Vite compiles `.tsx`; no shadcn CLI, TS migration or `@/` alias). Local edits are listed at the top of the file: `framer-motion` import instead of `motion/react`, `<div>` root instead of `<main>`, `h-[76px]` for Tailwind v3, lowercase `fetchpriority`, `nameScale` prop (first line drops to sit above the last so the book card stays clear), no empty paper block without a portrait.
- Content in `portfolioData.site.eliasHero`, wired by `src/components/EliasHero.jsx`. Fonts added to the Google Fonts link. Deleted `Header.jsx`, `Hero.jsx`, the two Header-only hooks and `--header-height`.
- Checked with playwright-core + Chrome at 1440, 1280, 1024 and 390: no horizontal scroll, no console errors or failed requests, one `<h1>`, splash opens, nav anchors land on their sections, reduced motion skips the splash. `npm run build` passes.

### 2026-11-25 [Claude] Hidden name H1

- Added `<h1 className="sr-only">` to `Hero.jsx` (text from `portfolioData.site.header.identity`). Header's wrapper changed from `h1` to `div` so the page has exactly one `h1` (verified in headless Chrome DOM). Visual design unchanged; `npm run build` passes.

### 2026-11-25 [Claude] Repo audit and doc cleanup

- Audited memory against the code: base path, section order, featured ids, favicon href, deploy triggers all match.
- Removed stale Netlify wording (`CURSOR.md/README.md`, `portfolio-dev` skill description), Node 16+ → 18+ in `README.md` (CI uses 18), deleted unused `src/hooks/useReveal.js`, added `PipelineArchitecture.jsx` to `project-structure.md`, added `public/robots.txt`. `npm run build` passes and emits `dist/robots.txt`.
- Not done (needs owner OK): JSON-LD Person schema, dbt logo. Noted but untouched: unneeded `@types/*` devDependencies, old `lucide-react` pin.

### 2026-11-24 [Claude] Favicon dev 404 fix

- Checked local `main` against `origin/main` (`1fbd49a`): identical, clean tree.
- Headless check at 390 px (menu, Pipelines nav jump, SQL filter, Details modal): no horizontal overflow, 16/16 images load. Only fault was a dev-only 404 at `/data-portfolio/data-portfolio/favicon.svg`.
- Cause: Vite 4 prefixes the base onto `%BASE_URL%` in dev, so the base was applied twice. `index.html` now uses `href="/favicon.svg"` (Vite adds the base itself). Verified: dev serves `/data-portfolio/favicon.svg` (200), `npm run build` output has the same href, and a re-run shows no console errors or failed requests. Supersedes the `%BASE_URL%favicon.svg` note in the 2026-11-19 entry.
- Carried the lesson into shared agent context: `CLAUDE.md` (index.html asset-link rule + how to verify UI headlessly), `.cursor/skills/portfolio-dev/SKILL.md` (hard constraint + stuck tip; shared with `.claude/skills` via symlink), `CURSOR.md/customization.md` (favicon line). `.claude/settings.json` and `launch.json` unchanged.
- Aligned the port docs with `.claude/launch.json`: terminal dev = 5173 (falls forward if taken), owner's clone often 5174, Claude desktop preview = 5180 strict. Documented in `CLAUDE.md`, `portfolio-dev` skill, and the Local URL row above. No config changed.
- Dev server on this machine was on 5173 (free at the time), not 5174.

### 2026-11-19 [Cursor] Single data module and repo cleanup

- Added `src/data/portfolioData.js` and pointed Header, Hero, About, BuilderStats, Experience, PipelineArchitecture, Projects, LearningJourney, Contact, and App at it. Deleted the five split data files. `github.json` and `logos.js` stay.
- Section copy, skills (logo keys + Lucide icon keys), links, locations, and the Formspree URL now live in `portfolioData.site`. About no longer shows the unverified 30% / 25% pull quote.
- Favicon link in `index.html` uses `%BASE_URL%favicon.svg` so the built file resolves under `/data-portfolio/`. GA, Clarity, and OG/canonical tags unchanged. Vite `base` unchanged.
- Deleted `netlify.toml`. Removed `predeploy`, `deploy`, and the `gh-pages` devDependency. `deploy.yml` untouched.

### 2026-11-18 [Claude] Merged #11 and #12

- Owner merged both. Deploy of `d3eaa1b` succeeded; the live bundle contains Martian Dynamics and DP-600.
- Added Martian Dynamics (id 9, list row, architecture diagram) and DP-600. `Projects.jsx` renders GitHub links only when `github` is set. Checked in headless Chromium at 1440 and 390: no errors, no local 404s, no horizontal scroll.
- Owner will supply the remaining facts (Dataproc, MLflow, Fabric / Synapse ML, UCF DARE) later. Martian Dynamics stays unfeatured. No "under construction" labels.

### 2026-11-18 [Claude] Reconcile GrokBot rule with the repo

- `.cursor/rules/portfolio-memory.mdc`: points at the split `src/data/*` files instead of the nonexistent `portfolioData.js`. `portfolioData.js`, the `/docs` lanes, `/tests` and the dark-mode toggle are kept but labeled **Planned**. The fact list stays as written, with a note on which facts are on the site. Deploy is stated as GitHub Pages.
- Verified the deploy host: Pages `build_type: workflow`, 20/20 deployments `github-pages`, no Netlify statuses. `deployment.md` now marks Netlify as not active.
- Consistency: `AGENTS.md` (rule row + Planned non-negotiable), `customization.md` and `portfolio-content` skill (toggle is planned, not built). No Next.js / Vercel / dark-first leftovers found.
- Content additions (DP-600, Martian Dynamics project) go in a separate PR for owner review.

### 2026-11-05 [Claude] Suggestions batch (owner asked for all 12)

- Done: Open Graph / Twitter tags + canonical + `public/og-image.png`; title and description now match the LinkedIn headline; new `public/favicon.svg` (old `/vite.svg` 404'd); deleted 12 unreferenced `public/` images (bg, overlay, pic01–09, training, ~880 KB); featured capped at 4 (7, 5, 2, 1); new “Pipelines & Warehousing” filter (matches 7, 2, 4); Snowflake architecture diagram in the Details modal; Pipelines section (Databricks medallion, Curi facts only); About paragraph no longer repeats the 30% / 25% figures and now describes the Curi work.
- Removed the About line “Currently pursuing opportunities…” while rewriting that paragraph (owner is currently at Curi). Restore if still job-seeking.
- Not done, needs the owner: resume PDF (#8), certification verification links (#9), Snowflake / WorkVibe screenshots (#7; WorkVibe demo unreachable from the sandbox), new metrics and Fabric / AutoSys facts (#10–11), deleting the remote `claude` branch (#12; session got 403 on delete).
- Playwright at 1440 and 390: no errors or local 404s, no horizontal scroll, favicon and og-image 200, nav “Pipelines” scrolls to the section, filter and modal diagram work. `npm run build` passed.

### 2026-11-04 [Claude] Re-rank projects + logo plates

- Roadmap Phase 1 done: `projects.js` reordered to 7 Snowflake, 5 COVID, 2 SQL, 1 Python, 4 Tableau, 6 Power BI, 8 WorkVibe (all featured), then 3 Excel (not featured). Python and SQL became featured. No deletions, no copy changes.
- Missing project images now show brand logos: Snowflake (id 7) drops the nonexistent `/data-portfolio/Snowflake.png` (was a 404) for `logos: ["snowflake"]`; WorkVibe (id 8) gets `logos: ["nextjs", "typescript", "supabase", "postgresql"]`. Monogram stays as the fallback when neither exists.
- Moved `src/assets/skills/` → `src/assets/logos/`, added Devicon Next.js / TypeScript / Supabase / PostgreSQL, and a shared registry `src/data/logos.js` used by About and Projects.
- Before/after Playwright at 1440 and 390: no 404s, no page errors, no horizontal scroll. `npm run build` passed.

### 2026-11-04 [Claude] Brand logos in Skills

- Replaced generic icons with brand logos where they exist: Devicon (Azure, AWS, GCP, Spark, Airflow, Python, Jupyter) and Simple Icons (Databricks, Snowflake), copied into `src/assets/skills/` (no new runtime dependency). Power BI, Excel and Tableau are hand-drawn simple marks (neither library ships them); dbt keeps a lucide icon in dbt orange. The Azure row shows Azure + Databricks logos.
- Before/after Playwright check at 1440 and 390: 12/12 logo images load, no errors, no horizontal scroll. `npm run build` passed.

### 2026-11-04 [Claude] Skill icons + memory refresh

- Added a small `lucide-react` icon beside each of the 17 skills in About → Skills (no new dependency; icons use `currentColor` / `text-accent`). Checked with Playwright at 1440 and 390: 17 icons, no errors, no horizontal scroll. `npm run build` passed.
- Earlier this session: built a Pipeline Architecture section (Medallion + AutoSys → Airflow), then **reverted it at the owner's request**. It was never pushed (403). Not in the codebase.
- Memory: marked PR #3 as merged, clarified 5173 vs 5174, recorded the cloud push 403, and replaced Open next steps with a prioritized plan. Roadmap Phase 1 project list updated to the current 8 entries.

### 2026-10-14 [Cursor] Commit cream restyle + agent context

- Skills and docs now match the cream-light site so later local/cloud agents do not assume the old dark restyle: identity in Header, hero without a giant name H1, AI stats in hero, sticky quote, About without project plates, no AI Builder nav.
- Committing restyle + docs on `cursor` for a PR into `main` (Pages deploy waits on merge). No `src/data/*` edits.

### 2026-10-14 [Cursor] Identity in sticky header

- Moved “Rithvik Panchumarthi | Agentic Data Engineer” into the sticky header as the site identity (button scrolls to `#hero`). Desktop: identity left, data-oil quote center, GitHub / LinkedIn / Email right. Mobile: same identity with Menu + socials; quote stays under the bar.
- Removed the duplicate name H1 from Hero. Kept `profile.headline`, Minneapolis, Resume & Links, and BuilderStats at the top-left of `#hero`. No AI Builder nav. No `src/data/*` edits.
- Verified at `http://localhost:5174/data-portfolio/` (desktop 1440 + mobile 390). Cream tokens unchanged.

### 2026-10-14 [Cursor] Compact top-left hero

- Replaced the full-bleed stacked all-caps poster (RITHVIK / PANCHUMARTHI / DATA ENGINEER) with a two-line compact headline, top-left: “Rithvik Panchumarthi” / “Agentic Data Engineer”.
- Kept LinkedIn `profile.headline`, Minneapolis, and Resume & Links under the new H1. Wrapper is `items-start` with modest padding-top (section still uses `pt-[var(--header-height)]`). BuilderStats stays in `#hero`. No AI Builder nav. No `src/data/*` edits.
- Verified at `http://localhost:5174/data-portfolio/` (desktop 1440: H1 ~72px / 16% of viewport height; mobile 390: ~48px / 10%).

### 2026-10-14 [Cursor] Cream polish verified at 5174

- Cache-bust load of this repo on 5174 showed cream, not the stale dark theme. Computed page `rgb(248, 246, 241)`, charcoal type, accent `hsl(45 72% 48%)`.
- Confirmed: no AI Builder nav; BuilderStats in the hero; About has no project plates; Projects still has Tableau / COVID / Power BI; sticky quote stays visible while scrolling; Contact footer has no quote duplicate; form fields fill (not submitted). `npm run build` succeeded.
- Added `scroll-margin-top: var(--header-height)` so section jumps clear the sticky quote bar. Corrected customization.md monogram copy from “dark tile” to cream plate.

### 2026-10-14 [Cursor] Cream editorial polish

- About is text-first: dropped Tableau / COVID / Power BI plates (those images stay in Projects only). Skills band uses `--secondary` cream.
- Folded Building with AI (`BuilderStats`) into the hero under the name. Removed the later AI Builder section and nav item.
- Pinned the data-oil quote in a sticky header bar; removed it from the Contact footer.
- Retokened to cream / charcoal / pale yellow (`src/index.css`). Swept hardcoded dark classes. Grain uses multiply at low opacity.

### 2026-10-13 [Cursor] Restyle preview back up

- Started `npm run dev` for this repo. Use **5174**, not 5173 (sibling `data-portfolio` clone holds 5173).

### 2026-10-11 [Cursor] Saved restyle, stopped preview

- Committed the dark editorial restyle.
- Stopped local Vite on port 5173 so work can continue later.

### 2026-10-11 [Cursor] Dark editorial restyle

- Restyled the existing SPA against the Bruce Banner / Lovable photo-portfolio look (design system + section patterns only). Section order and all Rithvik data kept.
- Dark-only: removed `ThemeToggle.jsx`, `useTheme.js`, `themeConfig.js`, and the theme FOUC script in `index.html`. Tokens in `src/index.css` / `tailwind.config.js`; display font Bebas Neue, body Inter; film grain; corner mix-blend nav with hide-on-scroll; Framer Motion `whileInView` reveals.
- Typographic hero (no stock portrait). About/Experience/Projects/GitHub/Learning/Builder/Contact restyled as editorial plates and hairline rows. Contact form is underline fields; footer merged into Contact. Details modal sits above the grain overlay.
- Added only `framer-motion`. Kept Vite base `/data-portfolio/`, Formspree, GA, Clarity.
- QA at localhost:5173 (desktop 1440 + mobile ~390): nav/menu, project SQL filter + modal, GitHub TypeScript filter + Show all 16 + modal, contact fields filled (not submitted). Fixed mobile nav intercepting clicks (`pointer-events-none` on the fixed chrome), modal z-index, and framed/dimmed white screenshots (`.img-plate`).
- Docs: `CURSOR.md/customization.md`, `project-structure.md`, `roadmap.md`, `.cursor/skills/portfolio-content/SKILL.md`.

### 2026-10-11 [Claude] Filled LinkedIn + Cursor data

- `profile.js` filled from the user's LinkedIn PDF export (2026-10-11): headline, 7 roles (Curi Senior Data Engineer, current), 2 degrees, 7 certifications. The export gives no certification issuers or dates (DP-203/DP-900 come from its summary), so certs show under Experience only, not in the Learning timeline.
- `aiStats.js` filled from the user's Cursor profile screenshot (2026-10-11): 95.5M tokens, 5 agents, longest agent 7.5h, models Grok 4.6 and Claude Opus 5.5.
- Hero subtitle now reads `profile.headline`; About intro says "Senior Data Engineer" to match LinkedIn.

### 2026-10-11 [Claude] Profile-driven sections + UX upgrade

- Added `scripts/sync-github.mjs` → `src/data/github.json` (19 repos + README excerpts); keeps the last snapshot if the API fails. `deploy.yml` now runs it before build and also deploys weekly (Mon 06:00 UTC) and on manual dispatch.
- New sections: Experience (`profile.js`), Recent GitHub Activity, Learning Journey (`learning.js`), Building with AI (`aiStats.js`). Shared `DetailModal`, `Reveal`, `SectionHeader`; hooks `useActiveSection`, `useReveal`. (`useTheme` was removed in the later restyle.)
- Added WorkVibe (id 8, live demo) to `projects.js`. Cards show a gradient fallback tile when an image is missing (covers `Snowflake.png`). Fixed the uncompilable `group-hover` class.
- Header nav comes from `sections` in `App.jsx`, with active-section highlighting. Footer has a LinkedIn follow callout.
- LinkedIn (sign-in wall) and `cursor.com/@rithvikbuilds4u` (404) couldn't be read, so `profile.js` and `aiStats.js` hold no values yet. Experience and the Cursor stat tiles stay hidden until they're filled.
- New shared skill `portfolio-sync` (`.cursor/skills`, symlinked into `.claude/skills`). Added `.claude/launch.json` for the desktop preview.

### 2026-10-05 [Claude] Claude Code scaffolding

- Added root `CLAUDE.md` (imports `AGENTS.md` and this file, plus Claude-specific notes).
- Added `.claude/skills/{portfolio-init,portfolio-dev,portfolio-content}` as relative symlinks to `.cursor/skills/`; one shared copy for both tools.
- Added `.claude/settings.json` (allow npm dev/build/preview/install and read-only git; ask before `npm run deploy` / `git push`).
- `.gitignore`: added `.claude/settings.local.json`, `.claude/worktrees/`.
- Additive mentions of Claude Code in `AGENTS.md` and `CURSOR.md/README.md`. No `.cursor/` files changed; no site source changed.

### 2026-07-31 Added Snowflake project card

- Added project id 7 to `src/data/projects.js`: "Snowflake Cloud Data Warehouse & Governance", sourced from `https://github.com/RithvikPanchumarthi/Snowflake` (Tasty Bytes Zero-to-Snowflake quickstart; multi-schema warehouse, RBAC role hierarchy, data masking, resource monitors/financial governance). `featured: true`.
- Image path set to `/data-portfolio/Snowflake.png` but the file does not yet exist in `public/`; needs to be added before the card renders correctly (see Open next steps).
- Started local dev server via `portfolio-dev` (`npm install` + `npm run dev`); running at `http://localhost:5174/data-portfolio/` (port 5173 was already occupied).

### 2026-07-31 Long-term roadmap doc

- Added `CURSOR.md/roadmap.md`: phased long-term plan to (1) re-prioritize `projects.js` featured/order toward core data engineering work without deleting any project, (2) add a live "Recent GitHub Activity" component (`src/components/GitHubActivity.jsx`, spec only) pulling from the public GitHub REST API so the site reflects pushes with no manual edits, (3) add a static LinkedIn follow badge (no API/sync), (4) document the low-maintenance cadence.
- Linked `roadmap.md` from `CURSOR.md/README.md` doc index.
- No component code was changed in this session; Phases 2–4 in the roadmap remain unimplemented specs for a future session.

### 2026-07-30 Init + memory unit

- Added `portfolio-init` skill for cold-start context refresh.
- Added always-apply rule `.cursor/rules/portfolio-memory.mdc`.
- Added root `AGENTS.md` entrypoint.
- Wired `portfolio-dev` / `portfolio-content` to read/update this memory file.

### 2026-07-30 Cursor-friendly scaffolding

- Previewed portfolio on local Vite (`npm install` + `npm run dev`).
- Created `CURSOR.md/` docs split from README.
- Added project skills: `portfolio-dev`, `portfolio-content`.

## Open next steps

- **Search Console (owner):** submit `https://rithvikpanchumarthi.github.io/data-portfolio/sitemap.xml`. Optional later: self-host fonts, raise Elias contrast, convert `TABLEAU.jpg` to WebP. See `docs/seo/SEO_AUDIT.md`.
- **Chat API (owner):** when the API exists, set `VITE_CHAT_API_URL` (build env / GitHub Actions); request `{ question }`, response `{ text, links? }`. Until then the widget uses `knowledge.json`.
0. **Elias hero, owner input:** portrait (transparent cut-out cropped at the waist → `public/portrait.webp`, then set `site.eliasHero.portrait` with its pixel size), personalized intro roles / headline, and optional “letter to tomorrow” text (add a `letter` prop in `EliasHero.jsx`).
1. **Owner wording needed (owner will send later)** for the remaining verified facts: Cloud IT Tec GCP Dataproc highlight, Curi MLflow detail, Midtown Fabric / Synapse ML detail, and what UCF DARE is and where it belongs. Add them to `src/data/portfolioData.js` using the owner's wording only. The resume's Serverless E-Commerce ETL (GCP, Airflow, PySpark) is not on the site until the owner wants a project card (no public repo URL in `github.json`).
2. **Owner input needed:**
   - Resume PDF → put in `public/` and point “Resume & Links” (`portfolioData.site.hero.resume`) / Contact at it.
   - Certification verification links (Microsoft Learn / Credly) and dates → `portfolioData.profile.certifications`.
   - Real screenshots for Snowflake (7) and WorkVibe (8) → `public/` + `image`.
   - Newer metrics for About, and Microsoft Fabric / AutoSys → Airflow facts if they should appear in Pipelines.
3. **Optional; real dbt logo** in `src/assets/logos/`.
4. **Recurring** (`portfolio-sync`): refresh `portfolioData.profile` / `portfolioData.aiStats` when LinkedIn or Cursor stats change. `cursor.com/@rithvikbuilds4u` returned 404 signed out; confirm it is public.
5. **Optional**: real portrait in `public/` wired into `Hero.jsx` if a photo hero is wanted.

## Anti-hallucination rules

1. If a fact is not in this file, `CURSOR.md/`, or the repo source; verify in code before stating it.
2. Never invent project IDs, image paths, Formspree IDs, analytics IDs, or deploy URLs.
3. Image paths must use `/data-portfolio/` prefix.
4. Do not change Vite `base` unless the user explicitly requests a hosting path change.
5. When unsure, read the file; do not fabricate from README-like memory.

## How agents update this file

After completing a task that changes project behavior, structure, or decisions:

1. Bump `Last updated`.
2. Patch **Ground truth** / **Current workspace state** if facts changed.
3. Prepend a dated bullet under **Session log**, tagged with the tool used: `[Cursor]` or `[Claude]`.
4. Move finished items out of **Open next steps**; add new ones if work remains.
5. Keep entries short and factual; no speculative “probably” notes.
