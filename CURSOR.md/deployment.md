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

## Agent checklist before deploy

- [ ] `npm run build` succeeds
- [ ] Image paths use `/data-portfolio/...`
- [ ] Contact / Formspree still work if contact UI changed
- [ ] No accidental `base` path change
