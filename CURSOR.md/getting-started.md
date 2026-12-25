# Getting started

Start with the [README quick start](../README.md#quick-start) for prerequisites,
cloning, installing from the lockfile, and starting Vite. The default dev URL
is http://localhost:5173/data-portfolio/. If the port is busy, use the URL
printed by Vite.

Follow [Build, check, and preview](../README.md#build-check-and-preview) before
opening a pull request. The [script reference](../README.md#scripts) covers
data refresh and company edition QA. See [Deployment](deployment.md) for how
GitHub Pages publishes the production build.

## Notes for agents

- Prefer `npm run dev` for iterative UI work.
- After content-only edits, verify the Projects/Contact sections in the browser.
- Keep `base: '/data-portfolio/'` in `vite.config.js`.
