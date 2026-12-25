# Company Editions

Recruiter-facing layouts that restyle the same verified data in `src/data/portfolioData.js`. They are unofficial design homages. Do not add trademarked logos or claim employment at the target company.

The live directory is [https://rithvikpanchumarthi.github.io/data-portfolio/?company=all](https://rithvikpanchumarthi.github.io/data-portfolio/?company=all). Share a company with `?company=<slug>`.

## Add a company in seconds

```bash
npm run new:edition -- --slug acme --name Acme --hq "Minneapolis, MN" --industry Retail --accent "#cc0000" --tagline "Same-day data delivery"
```

That writes `src/editions/<slug>/meta.js` and `src/editions/<slug>/index.jsx`. Vite's `import.meta.glob` registry (`registry.js`) picks both up automatically. Do **not** add the slug to `portfolioData.js`.

Preview without touching the tree:

```bash
npm run new:edition -- --slug acme --name Acme --dry-run
```

Then share `?company=acme`. Customize the generated dossier (or add a company CSS file) without changing the `{meta.js, index.jsx}` plugin contract.

## Automated QA

```bash
npm run build
npm run verify:editions
npm run verify:edition-chat
```

`verify:editions` serves `dist/` with Vite preview and checks in headless Chrome (system Chrome or Playwright Chromium):

- `meta.js` schema for all 60 editions: `slug`, `name`, `hq`, `industry`, `accent`, `tagline`
- Default portfolio and unknown slug (`?company=nonexistent-test`): 0 console or page errors, landmark present, no broken `<img>`
- Directory (`?company=all`): 60 cards, Twin Cities / MN HQ filter, search, 0 errors
- Every edition at 1440px and 390px: 0 console/page errors, exactly one `h1`, `<main>` or landmark, no broken images, no horizontal overflow, and the "Custom Recruiter Edition" banner

`verify:edition-chat` tests chat logic for every edition and the chat UI on
representative editions at desktop and mobile sizes. It needs Chrome. If
Chrome is outside the usual install locations, set `CHROME_PATH` to its
absolute executable path.

CI runs `verify:editions` on pull requests and pushes that touch
`src/editions/**`, `scripts/**`, `src/App.jsx`, `package.json`, or
`.github/workflows/verify-editions.yml` itself.

## Recruiter sharing workflow

1. Open the directory: `https://rithvikpanchumarthi.github.io/data-portfolio/?company=all`
2. Search by company, slug, HQ, industry, or tagline. Filter with category pills or **Twin Cities / MN HQ** (HQ strings that include `MN` or `Minnesota`).
3. On a card:
   - **Open Edition** loads `?company=<slug>`
   - **Copy Recruiter Link** copies `https://rithvikpanchumarthi.github.io/data-portfolio/?company=<slug>`
   - **Copy Outreach Note** copies a short, honest recruiter message from verified Curi / cert facts
   - **Share Pack** opens an offline SVG QR code plus Direct Link, LinkedIn DM, and Recruiter Email copy tabs
4. **Export CSV (60)** downloads `rithvik-company-editions.csv` (Company, Slug, HQ, Category, Industry, Recruiter_URL, Tagline).
5. On any edition, **Share Pack** and **Print / Save PDF** sit in the switcher. `@media print` hides the switcher, share pack, chat bubble, and contact form. The document title becomes `Rithvik Panchumarthi × {company}: Custom Recruiter Edition` while `?company=<slug>` is active.
6. The **Ask about Rithvik × [Company]** chat launcher is edition-aware: three starter chips map verified Curi / Databricks / Martian Dynamics / certification facts to that company. Answers never invent employment at the named company. Default `/` chat is unchanged.

## Catalog (60)

| Company | Slug | HQ | Category | Live Recruiter URL |
| --- | --- | --- | --- | --- |
| 3M | 3m | Maplewood / St. Paul, MN | Industrial & Logistics | https://rithvikpanchumarthi.github.io/data-portfolio/?company=3m |
| Abbott | abbott | Major Twin Cities, MN MedTech hub | Healthcare & MedTech | https://rithvikpanchumarthi.github.io/data-portfolio/?company=abbott |
| Allianz Life | allianz-life | Golden Valley, MN | Financial Services | https://rithvikpanchumarthi.github.io/data-portfolio/?company=allianz-life |
| Amazon / AWS | amazon | Seattle, WA | Retail & Consumer | https://rithvikpanchumarthi.github.io/data-portfolio/?company=amazon |
| Ameriprise Financial | ameriprise-financial | Minneapolis, MN | Financial Services | https://rithvikpanchumarthi.github.io/data-portfolio/?company=ameriprise-financial |
| Anthropic | anthropic | San Francisco, CA | Data & AI | https://rithvikpanchumarthi.github.io/data-portfolio/?company=anthropic |
| APi Group | api-group | New Brighton / Minneapolis, MN | Industrial & Logistics | https://rithvikpanchumarthi.github.io/data-portfolio/?company=api-group |
| Apple | apple | Cupertino, CA | Retail & Consumer | https://rithvikpanchumarthi.github.io/data-portfolio/?company=apple |
| Best Buy | best-buy | Richfield, MN | Retail & Consumer | https://rithvikpanchumarthi.github.io/data-portfolio/?company=best-buy |
| Boston Scientific | boston-scientific | Arden Hills & Maple Grove, MN | Healthcare & MedTech | https://rithvikpanchumarthi.github.io/data-portfolio/?company=boston-scientific |
| C.H. Robinson | ch-robinson | Eden Prairie, MN | Industrial & Logistics | https://rithvikpanchumarthi.github.io/data-portfolio/?company=ch-robinson |
| Capital One | capital-one | McLean, VA | Financial Services | https://rithvikpanchumarthi.github.io/data-portfolio/?company=capital-one |
| Cargill | cargill | Minnetonka / Wayzata, MN | Industrial & Logistics | https://rithvikpanchumarthi.github.io/data-portfolio/?company=cargill |
| Carvana | carvana | Tempe, AZ | Automotive & Mobility | https://rithvikpanchumarthi.github.io/data-portfolio/?company=carvana |
| Caterpillar | caterpillar | Irving, TX | Industrial & Logistics | https://rithvikpanchumarthi.github.io/data-portfolio/?company=caterpillar |
| CHS | chs | Inver Grove Heights, MN | Industrial & Logistics | https://rithvikpanchumarthi.github.io/data-portfolio/?company=chs |
| CVS Health | cvs-health | Woonsocket, RI | Healthcare & MedTech | https://rithvikpanchumarthi.github.io/data-portfolio/?company=cvs-health |
| Databricks | databricks | San Francisco, CA | Data & AI | https://rithvikpanchumarthi.github.io/data-portfolio/?company=databricks |
| Donaldson Company | donaldson | Bloomington, MN | Industrial & Logistics | https://rithvikpanchumarthi.github.io/data-portfolio/?company=donaldson |
| Ecolab | ecolab | St. Paul, MN | Industrial & Logistics | https://rithvikpanchumarthi.github.io/data-portfolio/?company=ecolab |
| Fastenal | fastenal | Winona, MN | Industrial & Logistics | https://rithvikpanchumarthi.github.io/data-portfolio/?company=fastenal |
| Ford Motor Company | ford | Dearborn, MI | Automotive & Mobility | https://rithvikpanchumarthi.github.io/data-portfolio/?company=ford |
| General Mills | general-mills | Golden Valley / Minneapolis, MN | Retail & Consumer | https://rithvikpanchumarthi.github.io/data-portfolio/?company=general-mills |
| General Motors | general-motors | Detroit, MI | Automotive & Mobility | https://rithvikpanchumarthi.github.io/data-portfolio/?company=general-motors |
| Google | google | Mountain View, CA | Data & AI | https://rithvikpanchumarthi.github.io/data-portfolio/?company=google |
| Graco | graco | Minneapolis, MN | Industrial & Logistics | https://rithvikpanchumarthi.github.io/data-portfolio/?company=graco |
| Hormel Foods | hormel-foods | Austin, MN | Retail & Consumer | https://rithvikpanchumarthi.github.io/data-portfolio/?company=hormel-foods |
| Jamf | jamf | Minneapolis, MN | Enterprise Tech | https://rithvikpanchumarthi.github.io/data-portfolio/?company=jamf |
| John Deere | john-deere | Moline, IL | Industrial & Logistics | https://rithvikpanchumarthi.github.io/data-portfolio/?company=john-deere |
| JPMorgan Chase | jpmorgan-chase | New York, NY | Financial Services | https://rithvikpanchumarthi.github.io/data-portfolio/?company=jpmorgan-chase |
| Land O'Lakes | land-olakes | Arden Hills, MN | Retail & Consumer | https://rithvikpanchumarthi.github.io/data-portfolio/?company=land-olakes |
| Mayo Clinic | mayo-clinic | Rochester, MN | Healthcare & MedTech | https://rithvikpanchumarthi.github.io/data-portfolio/?company=mayo-clinic |
| Medline | medline | Healthcare supply chain & clinical distribution | Healthcare & MedTech | https://rithvikpanchumarthi.github.io/data-portfolio/?company=medline |
| Medtronic | medtronic | Fridley / Minneapolis, MN operational HQ | Healthcare & MedTech | https://rithvikpanchumarthi.github.io/data-portfolio/?company=medtronic |
| Mercedes-Benz | mercedes-benz | Stuttgart, Germany | Automotive & Mobility | https://rithvikpanchumarthi.github.io/data-portfolio/?company=mercedes-benz |
| Meta | meta | Menlo Park, CA | Data & AI | https://rithvikpanchumarthi.github.io/data-portfolio/?company=meta |
| Microsoft | microsoft | Redmond, WA | Data & AI | https://rithvikpanchumarthi.github.io/data-portfolio/?company=microsoft |
| NVIDIA | nvidia | Santa Clara, CA | Data & AI | https://rithvikpanchumarthi.github.io/data-portfolio/?company=nvidia |
| OpenAI | openai | San Francisco, CA | Data & AI | https://rithvikpanchumarthi.github.io/data-portfolio/?company=openai |
| Palantir | palantir | Denver, CO | Data & AI | https://rithvikpanchumarthi.github.io/data-portfolio/?company=palantir |
| Patterson Companies | patterson-companies | St. Paul, MN | Healthcare & MedTech | https://rithvikpanchumarthi.github.io/data-portfolio/?company=patterson-companies |
| Polaris | polaris | Medina / Minneapolis, MN | Automotive & Mobility | https://rithvikpanchumarthi.github.io/data-portfolio/?company=polaris |
| Rivian | rivian | Irvine, CA | Automotive & Mobility | https://rithvikpanchumarthi.github.io/data-portfolio/?company=rivian |
| Securian Financial | securian-financial | St. Paul, MN | Financial Services | https://rithvikpanchumarthi.github.io/data-portfolio/?company=securian-financial |
| Sleep Number | sleep-number | Minneapolis, MN | Retail & Consumer | https://rithvikpanchumarthi.github.io/data-portfolio/?company=sleep-number |
| Snowflake | snowflake | Bozeman, MT | Data & AI | https://rithvikpanchumarthi.github.io/data-portfolio/?company=snowflake |
| Solventum | solventum | Eagan, MN (2026 MN Fortune 500 Health Care Tech) | Healthcare & MedTech | https://rithvikpanchumarthi.github.io/data-portfolio/?company=solventum |
| SPS Commerce | sps-commerce | Minneapolis, MN | Enterprise Tech | https://rithvikpanchumarthi.github.io/data-portfolio/?company=sps-commerce |
| Stripe | stripe | South San Francisco, CA | Financial Services | https://rithvikpanchumarthi.github.io/data-portfolio/?company=stripe |
| Target | target | Minneapolis, MN | Retail & Consumer | https://rithvikpanchumarthi.github.io/data-portfolio/?company=target |
| Tesla | tesla | Austin, TX | Automotive & Mobility | https://rithvikpanchumarthi.github.io/data-portfolio/?company=tesla |
| The Cigna Group | cigna | Bloomfield, CT | Healthcare & MedTech | https://rithvikpanchumarthi.github.io/data-portfolio/?company=cigna |
| The Toro Company | toro | Bloomington, MN | Industrial & Logistics | https://rithvikpanchumarthi.github.io/data-portfolio/?company=toro |
| Thrivent | thrivent | Minneapolis, MN | Financial Services | https://rithvikpanchumarthi.github.io/data-portfolio/?company=thrivent |
| U.S. Bancorp | us-bancorp | Minneapolis, MN | Financial Services | https://rithvikpanchumarthi.github.io/data-portfolio/?company=us-bancorp |
| UnitedHealth Group / Optum | unitedhealth-group | Eden Prairie & Minnetonka, MN | Healthcare & MedTech | https://rithvikpanchumarthi.github.io/data-portfolio/?company=unitedhealth-group |
| Walmart Global Tech | walmart | Bentonville, AR | Retail & Consumer | https://rithvikpanchumarthi.github.io/data-portfolio/?company=walmart |
| Waymo | waymo | Mountain View, CA | Automotive & Mobility | https://rithvikpanchumarthi.github.io/data-portfolio/?company=waymo |
| xAI | xai | Palo Alto, CA | Data & AI | https://rithvikpanchumarthi.github.io/data-portfolio/?company=xai |
| Xcel Energy | xcel-energy | Minneapolis, MN | Industrial & Logistics | https://rithvikpanchumarthi.github.io/data-portfolio/?company=xcel-energy |

## Rules

- Copy facts from `portfolioData` only (including Martian Dynamics Frontier I wording).
- Label the page as a custom recruiter edition.
- Use a typographic or geometric wordmark, not an official logo.
- No em dashes in new user-visible copy (commas, colons, or separate sentences).
- Keep plugin folders under `src/editions/<slug>/` so later company batches can merge cleanly.
