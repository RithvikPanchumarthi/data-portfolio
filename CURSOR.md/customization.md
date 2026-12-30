# Customization

## Add or edit projects

Edit `portfolioData.projects` in `src/data/portfolioData.js`:

```javascript
{
  id: 7,
  title: "Your New Project",
  description: "Project description...",
  technologies: ["React", "Node.js", "MongoDB"],
  github: "https://github.com/username/repo",
  demo: "https://optional-demo-url.example", // optional
  image: "/data-portfolio/your-project.jpg",
  featured: false
}
```

Rules:

- Use the next unused numeric `id`.
- Image paths must include the `/data-portfolio/` prefix (matches Vite `base`).
- Put image files in `public/` (served at `/data-portfolio/<filename>`).
- `featured: true` surfaces the project as featured in the UI.
- Keep descriptions concrete: stack, what was built, outcome when possible.
- Optional `highlights: ["..."]` is the hiring-manager bullet list (Details modal and featured cards). Restate only verified facts from this module, `github.json`, or owner-approved resume wording. No invented metrics.
- Avoid em dashes (U+2014) in titles, descriptions, highlights, and architecture notes. See [copy.md](copy.md).

- `image` is optional. Without one, `logos: ["snowflake", ...]` (keys in `src/data/logos.js`) shows brand logos on the plate; with neither, a cream monogram plate. Never point `image` at a file that isn't in `public/`.
- Array order is display order. Keep `featured: true` to about four projects: featured render as editorial image+text rows, the rest as hairline list rows. Full text shows in the Details modal.
- Optional `architecture: { flow: [{ label, note }], controls: [{ label, note }] }` draws a flow diagram in the Details modal (used by Snowflake, id 7). Only restate what the description already says.
- Filter labels and case-insensitive technology patterns live in `portfolioData.site.projects.filters`. `Projects.jsx` turns each `pattern` into a match function.

## Views

`portfolioData.site.views` holds Workbench / Editorial toggle labels. Initial mode: `?view=` query, then `localStorage` (`portfolio_view_mode_v2`), then `editorial`. Do not hardcode those labels in components.

## Pipelines / workbench

`src/components/Workbench.jsx` renders `portfolioData.pipelines` plus `portfolioData.workbench` (Silver entity DDL keys and quality gates). Editorial Pipelines (`PipelineArchitecture.jsx`) uses the same `pipelines` data plus Silver entity chips. Add a platform, column, metric, or tool only when it is in `portfolioData.profile` or confirmed by the owner.

## Link previews and favicon

`index.html` holds the title, meta description, canonical URL, Open Graph and Twitter tags, theme-color, and `llms.txt` alternate link. Production builds replace the small Person JSON-LD with the full Schema.org graph (Person, WebSite, ProfilePage, project SoftwareSourceCode, FAQPage) and copy `dist/index.html` to `dist/404.html` for GitHub Pages. The preview image is `public/og-image.png` (1200×630) and the tab icon is `public/favicon.svg`, linked as `href="/favicon.svg"` (Vite prepends the base; `%BASE_URL%` double-prefixes in dev). Keep the description in step with `profile.headline`. See [docs/seo/SEO_AUDIT.md](../docs/seo/SEO_AUDIT.md).

## Chat widget ("Ask about me")

The bottom-right bubble (`src/components/ChatWidget.jsx`) answers from `src/data/knowledge.json`, which `scripts/build_knowledge.py` builds from `portfolioData.js` and `github.json`. After editing content, run `npm run build:knowledge` before building the site. Deployment does this before the production build; pull request CI runs it after the build as a separate check. Answers only restate site data. To use a real API later, set `VITE_CHAT_API_URL`: `src/utils/askRithvik.js` POSTs `{ question }` and expects `{ text, links? }`, falling back to the knowledge file on errors.

## Synced data (see the `portfolio-sync` skill)

| Section | Data file | How it updates |
| --- | --- | --- |
| Recent GitHub Activity | `src/data/github.json` | Automatic: `npm run sync:github` runs in CI before each deploy and weekly |
| Experience | `portfolioData.profile` | Manual, from a LinkedIn "Save to PDF" export |
| Building with AI | `portfolioData.aiStats` | Manual, from the Cursor stats page |
| Learning Journey | `portfolioData.learning` (+ dated certifications from `portfolioData.profile`) | Manual, curated |

Never invent values: a `null` stat or empty list keeps its tile or section hidden.

## Hero / about

- The top of the page is a sticky workbench header (`site.header`: name, role, nav, socials) and the medallion console (`site.workbench` + `workbench` + `pipelines`). The header name is the page's only H1. Resume CTA is `site.hero.resume`.
- Martian Dynamics walkthrough copy is project id 9 plus `site.martian` (Frontier I / FSB Jade Kitchen facts; no Mars Warehouse #88).
- About is text + skills from `portfolioData.site.about`. Skills use `logos` keys (`logos.js`) or a Lucide `icon` key. The unverified 30% / 25% pull quote stays removed. Project screenshots belong in `Projects.jsx` only.
- Nav is `site.header.nav`; no AI Builder item.

## Contact information

Update `portfolioData.site.links`, `portfolioData.site.header`, and `portfolioData.site.contact`. The Formspree endpoint is `portfolioData.site.contact.formspreeUrl`.

## Colors / type

The site is **cream-light editorial**. Tokens live in `src/index.css` (`:root` HSL variables) and are mapped in `tailwind.config.js` (`background`, `foreground`, `muted`, `accent`, `border`, plus `font-display` / `font-body`).

- Page: warm cream; type: charcoal; accent: pale Power BI yellow
- Display: Bebas Neue (`font-display`)
- Body: Inter
- No `ThemeToggle` / `themeConfig` today. A dark-mode toggle (cream-light default) is **planned** in `.cursor/rules/portfolio-memory.mdc`; do not build it unless the owner asks.

## Responsive breakpoints

- Mobile: 320px – 767px
- Tablet: 768px – 1023px
- Desktop: 1024px+
