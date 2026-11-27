# QuantumDataLytica — Developer Delivery

Prepared 14 October 2026. This is a content and planning handoff, not a deployed website.

## Start here

1. Open **QDL Developer Tracker.xlsx**. The Summary tab gives section counts; Pages contains all 84 original entries, filters, owners, dependencies and relative file paths.
2. Extract the ZIP before opening the page files. Keep the workbook alongside the numbered folders; the copy and handoff paths are relative to that folder.
3. Open the relevant page folder. Use `02 Content.md` for page copy, `schema.jsonld` for structured data and `03 Developer Handoff.md` for build instructions. Some brief-only pages intentionally have no public copy or schema.
4. Supplied final homepage/platform documents and the platform HTML reference are preserved in their page folders. They have not been rewritten.

## Current completion

| Stage | Entries |
|---|---:|
| Final copy | 3 |
| Additional drafted copy | 49 |
| Article briefs; full writing/research pending | 20 |
| Customer evidence briefs; customer stories pending | 6 |
| Legal review briefs; policies pending | 4 |
| Technical implementation briefs | 2 |
| Total original entries | 84 |

Only the three Final copy entries are final. The 49 new page drafts are not publication-ready, and the 32 briefs are not finished page copy. There are 81 entries still to finalise. Two final pages were supplied by the user; Workflow Designer passed independent QA previously.

## What was checked

- Automated checks ran on all 50 actual copy files: zero errors and 58 warnings. The warning details are in `00 Reference/authored-copy-check.json`.
- Checks cover metadata length, H1s, internal URL membership, selected copy patterns, schema vocabulary and visible FAQ/schema matching where applicable.
- Missing planned copy is tracked as a brief, not forced into the public-copy checks.
- The new batch did not complete independent fact and conversion reviews: the account usage limit interrupted the review agents. No independent scores or Final status have been assigned to these drafts.
- The tracker summary formulas were tested with a temporary stage edit and restored; both sheets were rendered for visual review.
- No browser flow, live internal-link status, form submission, asset loading, structured-data eligibility or deployed performance is claimed as tested.

## Development order

- Start with the three final copy pages and the shared navigation, footer, page and article templates.
- Use Tier 1 draft pages for layout preparation: demo/contact, pricing shell, core features, industry hub, hospitality, templates and integrations. Do not publish until editorial QA and page-specific inputs are cleared.
- Pricing: use the confirmed compute-based explanation; rates, units and commercial conditions are still missing. No invented tiers or calculator.
- Integrations and templates: obtain the live inventory before rendering vendor logos, availability badges, connector actions or deploy buttons.
- Customer stories: only the supplied Switchboard 51% / 500+ headline result is approved. Detailed measurement context and other customer narratives remain needed.
- Developer pages: landing copy is drafted; it does not replace real versioned API/CLI reference material.
- Blog articles: page-specific briefs are supplied for 20 titles; article writing, migration sources, research, imagery and editorial QA remain.
- Legal policies: legal briefs only. Preserve current approved policies until replacements have been reviewed and signed off.
- XML sitemap/robots.txt: implementation briefs only; no new sitemap, keyword plan or production crawl files have been generated.

## Shared rules

Preserve the approved sitemap URLs. Homepage positioning is “unified data platform”; Platform Overview owns “no code data pipeline”. Use one shared Organization ID: `https://www.quantumdatalytica.com/#organization`. The supplied homepage graph needs that ID added at integration.

Render substantive copy as HTML, use one H1, accessible navigation/forms and real product captures. Editorial file titles and square-bracket markers are not visible page headings. Show form success only after server acceptance. Verify route/status behaviour, mobile layout, keyboard use and reduced motion before release.

## Needed later

- Exact compute unit, rates, billing cadence, minimums/exclusions, refund and cancellation terms.
- Engineering-owned live connector inventory and template catalogue, including authentication and supported operations.
- Current versioned CLI/API documentation, commands, endpoints, authentication and verified examples.
- Customer-approved narratives, measurement context, quotes and asset permissions for planned case studies.
- Legal owner/entity, privacy data map, subprocessors/retention, cookie inventory and approved policies.
- Company leadership/biographies, partner permissions, live vacancies, changelog releases and community destination.
- Real product screenshots, walkthrough recordings, social preview images and implementation verification.
- Original published blog exports, current source URLs, research and completed article copy.
