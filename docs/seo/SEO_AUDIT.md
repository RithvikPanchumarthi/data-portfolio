# SEO and web-performance audit

Site: [https://rithvikpanchumarthi.github.io/data-portfolio/](https://rithvikpanchumarthi.github.io/data-portfolio/)  
Owner: Rithvik Panchumarthi, Minneapolis-based Senior Data Engineer  
Audience: recruiters and hiring managers searching for data engineers and AI data-platform engineers  
Audit date: 2026-12-30  
Auditor: Cursor cloud agent (SEO and web specialist pass)

This document ranks findings by impact, records what this PR changed, and lists remaining work. Lighthouse numbers are measured, not estimated.

## Stack and crawl surface

| Item | Fact |
| --- | --- |
| Framework | React 18 SPA, Vite 6, Tailwind 3 |
| Routing | No path router. Landing is `/data-portfolio/`. Views use `?view=editorial` (default) or `?view=workbench`. Recruiter skins use `?company=<slug>` and `?company=all`. Section jumps use `#hash`. |
| Host | GitHub Pages from `.github/workflows/deploy.yml` (`build_type: workflow`). Vite `base` is `/data-portfolio/`. No Netlify or Vercel config. |
| Indexable URL | Canonical `https://rithvikpanchumarthi.github.io/data-portfolio/` only. Company query strings are `noindex, follow` after React paints. |
| Crawler HTML | `npm run build` injects a semantic fallback (`<main>` with H1, experience, pipelines, projects, FAQ) into `#root` and a Schema.org `@graph`. Google can see content without executing the SPA. |

## Lighthouse scores (measured)

Chrome headless, Lighthouse 12.6.0, default mobile throttling, URL `https://rithvikpanchumarthi.github.io/data-portfolio/`.

### Live site (before this PR)

Fetched 2026-12-30T17:51:10Z.

| Category | Score |
| --- | --- |
| Performance | **57** |
| Accessibility | **97** |
| Best Practices | **79** |
| SEO | **100** |

Core Web Vitals (lab, mobile):

| Metric | Value | Score |
| --- | --- | --- |
| FCP | 2.7 s | 0.61 |
| LCP | 2.9 s | 0.80 |
| TBT | 5,830 ms | 0 |
| CLS | 0.003 | 1.00 |
| Speed Index | 5.5 s | 0.55 |
| TTI | 11.5 s | 0.18 |

SEO audits all passed (title, description, canonical, crawlable anchors, viewport, robots.txt). Structured-data audit was informative/valid.

Largest lab issues:

- **TBT / third parties:** gtag.js (~185 KiB, ~807 ms main-thread blocking) and Microsoft Clarity (~710 ms blocking).
- **Render-blocking:** Google Fonts CSS (~801 ms listed) and the app CSS bundle (~241 ms).
- **Unused JS:** gtag (~79 KiB wasted) plus `motion-vendor` (~26 KiB wasted on first paint).
- **GitHub Pages cache:** hashed `/assets/*` served with `max-age=600` (10 minutes).
- **Accessibility:** cream/orange contrast on Elias accent (`#ff4829` on `#f8f6f1`, 3.13:1) and muted body (`#77716e` on `#f6f4f0`, 4.37:1). Book-carousel control accessible name does not include the visible cover lines (`label-content-name-mismatch`).
- **Best Practices:** third-party cookies from analytics/Clarity.

### Local production preview (after this PR)

Chrome headless, Lighthouse 12.6.0, default mobile throttling, `http://127.0.0.1:4173/data-portfolio/` (`npm run preview` of this branch). Fetched 2026-12-30T17:53:55Z.

The local preview used for this audit did not have the GitHub Pages asset cache, but it loaded Google Analytics and Clarity on idle before PR #73 moved the IDs to environment variables. Use its results as a regression check, not a like-for-like CWV claim.

| Category | Live (before) | Local after |
| --- | --- | --- |
| Performance | 57 | **64** |
| Accessibility | 97 | 97 |
| Best Practices | 79 | 79 |
| SEO | 100 | **100** |

| Metric | Live (before) | Local after |
| --- | --- | --- |
| FCP | 2.7 s | 2.1 s |
| LCP | 2.9 s | 2.3 s |
| TBT | 5,830 ms | 4,760 ms |
| CLS | 0.003 | 0.003 |
| Speed Index | 5.5 s | 4.2 s |
| TTI | 11.5 s | 9.9 s |

Third-party main-thread blocking dropped from 1,520 ms (live) to 1,040 ms (local). Font CSS stays render-blocking (deferral overflowed the 390 px Editorial layout). SEO stayed 100. Accessibility still fails cream/orange contrast and the featured-book accessible name.

## Findings by impact

### High

1. **Main-thread blocking from GA4 and Clarity (performance / CWV).** Scripts were in `<head>` with `async`/`inject`, still competing with first paint. Recruiter bounce risk on mobile. **Fixed in this PR:** stub `gtag` immediately, load gtag.js and Clarity on `requestIdleCallback` (4 s timeout) or `load`. The IDs were unchanged in the audit.
2. **SPA 404s on unknown paths.** `https://…/data-portfolio/not-a-page` returned GitHub’s default 404 HTML (status 404, no portfolio). Recruiters who guess `/projects` or drop a trailing path lost the candidate. **Fixed:** Vite copies `dist/index.html` to `dist/404.html` so GitHub Pages serves the prerendered portfolio.
3. **Google Fonts CSS in the critical path.** Four families (Bebas Neue, Figtree, IBM Plex Mono, Inter) via one render-blocking stylesheet. Preconnect was already present. A `media="print"` deferral was tried and reverted: without the webfonts, the Editorial headline overflowed at 390 px (`verify:editions`). **Remaining:** self-host or subset fonts.
4. **JSON-LD incomplete vs common recruiter rich-result types.** Production already had Person, ProfilePage, ItemList/SoftwareSourceCode, and FAQPage. **Missing WebSite.** Person `address` was a bare string. **Fixed:** WebSite node (`#website`), ProfilePage `isPartOf`, PostalAddress (Minneapolis / MN / US), `mailto:` email.

### Medium

5. **Head tags useful for sharing and Chrome UI were missing.** No `og:locale`, `theme-color`, `color-scheme`, `robots` (`index, follow` on the default URL), `author`, `dns-prefetch` for analytics hosts, or `rel="alternate"` to `llms.txt`. Canonical, OG, Twitter, and `og-image.png` (1200×630) were already present. **Fixed** those tags. Did not change title or meta description wording.
6. **GA4 page views only.** Contact form already fired `form_submit`. Resume (Linktree), GitHub, LinkedIn, Tableau, project GitHub/demo, and project-detail opens were invisible in GA4. **Fixed:** `src/utils/track.js` plus delegated click tracking and `project_open` on project cards. Event plan below.
7. **Company editions vs index.** Query URLs are not in `sitemap.xml` (correct). After hydrate they set `noindex, follow` and keep the main canonical. Crawlers that skip JS still see the same canonical. Residual risk: unique `document.title` after JS with the same canonical. Leave as-is; do not sitemap those URLs.
8. **Keyword targeting is solid but not aggressive.** Title: `Rithvik Panchumarthi | Senior Data Engineer`. Description already includes Minneapolis, SQL, Azure, Databricks, Snowflake, Python, GCP, Power BI, Tableau. Visible H1 on Editorial is the Curi/Databricks headline (from `site.eliasHero`), not the name; crawlers also get the prerendered `<h1>Rithvik Panchumarthi</h1>`. DP-203 / DP-600 / DP-900 appear in profile, FAQ, and llms.txt, not in the title tag. **Not changed** (no meaningful copy edits). Recommendation: owner may later add certifications or “Minneapolis” to the title if Search Console shows weak queries.
9. **Internal linking.** Header and hero jump to `#projects`, `#contact`, `#experience`. Prerendered HTML has section ids and project source/demo links. Hash URLs are not independent landing pages; that is acceptable for a single-page portfolio.

### Low

10. **Image formats.** Project stills are JPEG/PNG in the 6–105 KB range (`TABLEAU.jpg` is the largest at 105 KB). Lighthouse did not flag next-gen formats on the live homepage (hero has no portrait). Optional later: WebP/AVIF for `TABLEAU.jpg` and `og-image.png` without changing layout.
11. **GitHub Pages cache TTL (10 minutes)** on hashed assets. Cannot raise from this repo without a CDN in front of Pages.
12. **Contrast and book accessible name** (see Lighthouse). Out of scope for this PR: cream editorial tokens and Elias book chrome are visual/a11y design, not meta/crawl.
13. **No `apple-touch-icon` PNG.** Favicon is SVG. iOS home-screen icons prefer PNG. Add only if the owner supplies a 180×180 mark.
14. **No physical resume PDF.** “Resume & Links” points at Linktree. Search and ATS still prefer a first-party PDF under `public/` (already on the owner open-next-steps list).
15. **`twitter:site` / `twitter:creator` omitted** because no X/Twitter handle is in `portfolioData`.
16. **Sitemap is one URL.** Correct for this SPA. `lastmod` follows the newest of profile `asOf`, knowledge `generatedAt`, and GitHub `syncedAt`.

## What this PR fixed

- WebSite JSON-LD, PostalAddress, mailto email, ProfilePage `isPartOf`.
- `og:locale`, `theme-color` (`#f6f4f0`), `color-scheme`, default `robots` (`index, follow`), `author`, `llms.txt` alternate, analytics `dns-prefetch`.
- Deferred GA4 and Clarity; queued `gtag` stub so events still fire.
- Left Google Fonts as a blocking stylesheet (deferral overflowed the Editorial headline at 390 px).
- `dist/404.html` clone of the prerendered index for GitHub Pages.
- Click tracking: `resume_click`, `outbound_click` (GitHub, LinkedIn, Tableau, other hosts), `contact_email_click`, `project_open`; contact still uses `form_submit`.
- `rel="me"` on GitHub and LinkedIn header/hero links (identity confirmation, no visual change).
- `verify:seo` assertions for WebSite, PostalAddress, OG locale, theme-color, llms.txt link, and 404 parity.
- This audit file.

Visual design, section copy, Formspree, and analytics IDs were not changed.

## Remaining recommendations

### Content and keyword strategy

Target queries (do not stuff; add only where they match verified facts):

- Primary: `senior data engineer Minneapolis`, `Databricks data engineer`, `Azure data engineer DP-203`, `Snowflake data engineer`.
- Secondary: `Delta Lake`, `medallion architecture`, `ETL/ELT`, `Microsoft Fabric` (only after owner wording exists), `AI data platform engineer` (Martian Dynamics / multi-agent work).
- Title option for the owner: `Rithvik Panchumarthi | Senior Data Engineer in Minneapolis` (adds geo; keep under ~60 characters).
- Optional meta description mention of DP-203 / DP-600 / DP-900 if Search Console shows certification queries with impressions and low CTR.
- Add a first-party resume PDF and certification Credly/Microsoft Learn URLs when the owner provides them.
- Do not restore unverified 30% / 25% metrics. Do not add Cloud IT Tec Dataproc, Curi MLflow, Midtown Fabric, or UCF DARE until the owner sends wording.

### Performance

- Keep telemetry idle-loaded. If TBT is still high, load Clarity only after first interaction.
- Self-host the four font files (or subset Inter + Figtree) to drop fonts.googleapis.com from the critical path entirely.
- GitHub Pages `Cache-Control: max-age=600` is a host limit; a Cloudflare proxy could set long TTL on `/assets/*`.
- Convert `TABLEAU.jpg` (105 KB) to WebP if a visual QA pass is acceptable.
- Owner portrait (`site.eliasHero.portrait`) should be compressed WebP with `width`/`height` when added, so LCP does not regress.

### Accessibility (SEO-adjacent)

- Raise Elias accent and muted text to 4.5:1, or accept AA failure on decorative orange.
- Include visible book cover text in the featured-book button accessible name (`label-content-name-mismatch`).

### Crawl / AEO

- Submit the sitemap in Google Search Console: `https://rithvikpanchumarthi.github.io/data-portfolio/sitemap.xml`.
- Inspect `llms.txt`, `llms-full.txt`, and `profile.json` after each `sync:github`.
- Keep company editions out of the sitemap.

## GA4 event-tracking plan

Analytics are off by default. `src/utils/telemetry.js` loads each provider on idle only when its own Vite environment variable is set: `VITE_GA4_ID` for GA4 and `VITE_CLARITY_ID` for Clarity.

With GA4 configured, `src/utils/telemetry.js` defines `gtag` before React renders. `src/utils/track.js` no-ops if `gtag` is missing.

| Event name | When | Suggested params | Status |
| --- | --- | --- | --- |
| `page_view` | Default gtag config | `page_location`, `page_title` | Existing |
| `form_submit` | Contact Formspree success | `event_category: Contact`, `event_label: Portfolio Contact Form` | Existing; now via `trackEvent` |
| `resume_click` | Linktree / Resume & Links | `link_url`, `link_domain`, `event_label: resume` | Added (delegated) |
| `outbound_click` | GitHub, LinkedIn, Tableau, other hosts | `link_url`, `link_domain`, `event_label` | Added (delegated) |
| `contact_email_click` | `mailto:` | `link_url` | Added (delegated) |
| `project_open` | Project card / row opens Details | `event_label` (title), `project_id` | Added |
| `generate_lead` | Optional alias for successful contact | keep `form_submit` for history | Not added |
| `file_download` | Future resume PDF | `file_name`, `link_url` | When a PDF ships |
| `chat_open` / `chat_question` | Chat widget | `event_label` (not the question text if PII) | Optional later |
| `view_edition` | `?company=` hydrate | `edition_slug` | Optional; pages are noindex |

Recommended GA4 Explore report for recruiters: `resume_click`, `outbound_click` where `event_label` is `linkedin` or `github`, `form_submit`, `project_open`.

To change IDs, update them in the ignored `.env.local` for local use or in [GitHub Actions repository secrets](../../CURSOR.md/deployment.md#analytics) for Pages. Use only IDs provided by the owner and do not commit them.

## Local Lighthouse (after)

See the table under **Local production preview (after this PR)**. Lab caveat: local preview has no GitHub Pages cache headers. Treat live scores as the production baseline; treat local as a regression check (SEO 100, no new a11y failures from this PR, lower TBT after idle telemetry).
