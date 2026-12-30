# Deployment

## Production build

```bash
npm run build
```

Output: `dist/` (bundled assets under `dist/assets/`). Follow the
[README checks and preview steps](../README.md#build-check-and-preview) to
verify the build locally.

## GitHub Pages

GitHub Pages uses GitHub Actions as its source. [The deploy workflow](../.github/workflows/deploy.yml)
runs on pushes to `main`, Mondays at 06:00 UTC, and manual dispatch. The
workflow installs dependencies with `npm ci`, refreshes the GitHub snapshot
using the Actions-provided token, regenerates chat knowledge, then builds and
uploads `dist/` to Pages.

[Pull request checks](../.github/workflows/ci.yml) install dependencies,
build, check the favicon base path, and regenerate chat knowledge, in that
order. [Edition QA](../.github/workflows/verify-editions.yml) runs on pull
requests and pushes that touch the editions, scripts, `src/App.jsx`,
`package.json`, or the edition QA workflow itself. Neither check deploys.

There is no `gh-pages` script. `netlify.toml` was removed; no Netlify site deploys this repo.

Live: https://rithvikpanchumarthi.github.io/data-portfolio/

## Analytics

Before merging the analytics change, open [Actions secrets in the portfolio repository settings](https://github.com/RithvikPanchumarthi/data-portfolio/settings/secrets/actions).
Under **Repository secrets**, select **New repository secret** for each entry:

| Name | Secret value |
| --- | --- |
| `VITE_GA4_ID` | The current GA4 web stream's Measurement ID from Google Analytics: **Admin > Data streams > select the web stream > Measurement ID**. |
| `VITE_CLARITY_ID` | The current Clarity project ID from Microsoft Clarity: **Settings > Overview > Project ID**. |

Save both before merging. The next Pages build (triggered by the merge to
`main`) reads these repository secrets. A missing or blank value disables only
its own provider. The IDs are visible in the published browser assets; storing
them in GitHub keeps them out of the tracked source and fork builds by default.

## Agent checklist before deploy

- [ ] `npm run build` succeeds
- [ ] Image paths use `/data-portfolio/...`
- [ ] Contact / Formspree still work if contact UI changed
- [ ] No accidental `base` path change
