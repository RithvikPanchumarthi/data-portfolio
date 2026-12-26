---
name: portfolio-content
description: >-
  Add or update portfolio projects, contact details, hero/about copy, colors,
  and theme settings. Use when the user asks to edit portfolioData.js, add a project
  card, change featured projects, update email/LinkedIn/GitHub links, tweak
  Tailwind primary colors, or customize portfolio content.
---

# Portfolio Content

## Quick start

1. If context is cold, run [portfolio-init](../portfolio-init/SKILL.md) and read [CURSOR.md/memory.md](../../../CURSOR.md/memory.md).
2. Read [CURSOR.md/customization.md](../../../CURSOR.md/customization.md).
3. Confirm edit targets in [CURSOR.md/project-structure.md](../../../CURSOR.md/project-structure.md).
4. For product context, skim [CURSOR.md/overview.md](../../../CURSOR.md/overview.md).
5. After meaningful work, update [CURSOR.md/memory.md](../../../CURSOR.md/memory.md).

## Workflows

### Add / edit a project

1. Open `portfolioData.projects` in `src/data/portfolioData.js`.
2. Add or update an entry with: `id`, `title`, `description`, optional `highlights`, `technologies`, `github`, optional `demo`, `image`, `featured`.
3. Place new images in `public/` and set `image` to `/data-portfolio/<filename>`.
4. Use the next unused numeric `id`.
5. Keep descriptions and `highlights` concrete (what, stack, outcome). No em dashes (`—`). No invented metrics.

### Update contact / social

Edit both when relevant:

- `src/components/Contact.jsx`
- `portfolioData.site.header.socialLinks` (feeds the hero's social links)

### Update header / hero / about copy

- **Two views, one data module.** Toggle labels live in `portfolioData.site.views`. Workbench copy is `site.workbench` / `workbench` / `pipelines`; Editorial hero copy is `site.eliasHero`. Only the active view mounts an `<h1>`.
- Building with AI stats (`BuilderStats` / `portfolioData.aiStats`) are a compact strip in Workbench and a full section after Projects in Editorial.
- About: text + skills from `portfolioData.site.about` only. **No project screenshot plates** — Tableau / COVID / Power BI images stay in `Projects.jsx`. The unverified 30% / 25% pull quote stays removed.
- Workbench nav is `site.header.nav`. Editorial has a single sticky bar; its wordmark uses `site.eliasHero.name`.

### Company editions

- Scaffold with `npm run new:edition -- --slug <slug> --name <Name> --hq "City, ST" --industry <label> --accent "#cc0000" --tagline "..."`. Use `--dry-run` first.
- Vite glob-registers `src/editions/<slug>/{meta.js,index.jsx}`. Do not list slugs in `portfolioData.js`. Recruiter copy lives in `site.editions`.
- Recruiter link is always `https://rithvikpanchumarthi.github.io/data-portfolio/?company=<slug>`. Facts from `portfolioData` only. Share Pack (QR SVG + outreach tabs) and Export CSV live on the directory and edition chrome. See `src/editions/README.md`.

### Colors / type

- Palette: `src/index.css` HSL tokens, mapped in `tailwind.config.js`
- Cream-light editorial theme (warm cream page, charcoal type, pale yellow accent; Bebas Neue + Inter). No `ThemeToggle` / light-dark switch today (a toggle is planned in `.cursor/rules/portfolio-memory.mdc`; do not build it unless asked).

## Hard constraints

- Image and public asset URLs must include `/data-portfolio/`.
- Do not invent new project schema fields unless the UI already consumes them (`Projects.jsx`).
- Prefer data edits in `portfolioData.js` over hardcoding project cards or section copy in components.
- Preserve Formspree / analytics integrations unless the user asks to change them.

## Verify

- [ ] Project appears in the Projects section
- [ ] Featured flag behaves as expected
- [ ] Links open correctly
- [ ] Desktop and mobile layout still read cleanly
