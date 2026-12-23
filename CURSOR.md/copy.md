# Copy rules

## No em dashes

Avoid em dashes (`—`, U+2014) in **all user-visible portfolio and previewing content**:

- `src/data/portfolioData.js` (the single content module)
- `index.html` (title, meta, Open Graph, Twitter, JSON-LD)
- `src/components/**` strings that render on the site
- Generated chat knowledge (`src/data/knowledge.json` via `npm run build:knowledge`)

Use commas, colons, parentheses, or separate sentences instead.

Date ranges may use an en dash (`–`, U+2013) or the word "to" (`Oct 2025 to Present`). Do not use an em dash as a date separator.

Agent-only docs (this folder, skills, comments in vendored UI) should follow the same punctuation when writing new copy, but the hard gate is what visitors and link previews see.
