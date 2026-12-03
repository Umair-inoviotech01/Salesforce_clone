# Phase 23 — Salesforce Customer Stories

## References and research

Primary reference inspected live on December 2, 2026:

- [Salesforce Customer Stories](https://www.salesforce.com/customer-stories/)
- [Salesforce EU Customer Stories](https://www.salesforce.com/eu/customer-stories/) — the primary US page supplied the necessary current structure and content; the regional page was not used.

The current page opens with “See it. Dream it. Build it.” and explanatory copy, followed by these sections:

1. Impact by the numbers
2. Press play on possibility (customer-film carousel)
3. The Salesforce difference (customer-perspective carousel)
4. Get started (free trial, product demos, and pricing)
5. Find a story that sparks your next big idea (story finder and filters)

The live hero had no visible CTA. This page adds a local “Browse customer stories” anchor button as a convenience. The shared `MainLayout` continues to provide the site's navigation and promotional strip; no additional page-specific announcement was added.

The impact cards currently feature Southwest Airlines ($6M projected annual savings), Crocs (50% lower average handle time), FIFA (85% autonomous FAQ resolution), and Legora (setup to ROI in two days). These figures and their customer-story destinations were verified on the live page.

The live finder showed 390 results and multi-select filters for Products, Industries, Business Sizes, and Topics. It also exposed facet searches and a show-more interaction. The local page adds the requested title/customer search and clear-filters control. The local dataset contains 12 curated story cards rather than all 390 live results.

The source page also includes customer films and customer testimonials. Local film entries link to their corresponding verified customer-story pages; customer perspectives are concise paraphrases rather than reproduced quotations.

## Route and implementation

- Added `/customer-stories` under the existing `MainLayout`.
- Added Customer Stories to the Customers dropdown and footer.
- Story cards link to distinct Salesforce customer-story destinations; no story detail pages were added.
- Images use current Salesforce public image assets with accessible fallback presentation if a load fails.

### Sections implemented

- Customer-story hero and local browse CTA
- Customer-impact cards with verified results, logos, and story links
- Customer-film carousel featuring Nestlé, Texas Department of Public Safety, and ENGIE
- Customer-perspective carousel with verified customer names and roles
- Get started cards for free trial, demos, and pricing
- Searchable, filterable story directory with product, industry, business-size, and topic groups

## Interactions

- Search by customer name or story title
- Native keyboard-accessible checkboxes; multiple selections are supported
- Selections within a filter group use OR matching; different groups combine with AND matching
- Clear filters resets search, selected facets, and visible story count
- Empty state offers a clear action
- Show more/show fewer controls reveal the remaining local records; this is client-side display of a static dataset, not server pagination
- Previous/next controls rotate customer films and customer perspectives
- Hero and final CTAs, menu/footer links, and story links have destinations

## Files created and modified

Created:

- `client/src/pages/CustomerStories.jsx`
- `client/src/data/customerStoriesPage.js`
- `docs/phase-23-customer-stories-notes.md`

Modified:

- `client/src/App.jsx`
- `client/src/data/navigation.js`
- `client/src/data/footer.js`
- `README.md`

## Verification

- `npm run build --prefix client`: passed. Vite reported the existing main JavaScript chunk is above the 500 kB advisory threshold (705.09 kB).
- `npm run lint --prefix client`: passed with one existing `react(set-state-in-effect)` warning in `client/src/components/layout/PromoBar.jsx`; no Phase 23 warning was reported.
- `git diff --check`: passed.
- Browser route checks passed for the homepage, Products overview, all existing product detail routes, `/pricing`, `/contact`, and `/customer-stories`.
- Customer Stories rendered without browser console or page errors.
- Responsive layouts were checked at 1425px, 768px, and 390px. No horizontal overflow was detected.
- Featured, film, and all 12 curated story-card images loaded in browser checks; no image fallbacks were needed.
- Search was checked separately by customer name and story title.
- Product, industry, business-size, and topic filters were each exercised. Multi-select within a category, combined filters across categories, clear, empty state, and show more/show fewer were verified.
- The film and customer-perspective carousels advanced to different entries.
- Header and footer Customer Stories links both navigated to `/customer-stories`.
- Backend health was not checked; this phase adds no backend behavior.

## Known differences and limitations

- The local story collection is a curated 12-record sample, not the live page's 390-result catalog. Filter options are limited to categories represented in that sample.
- The story directory is static and client-side; it does not fetch or paginate server-side results.
- Customer-film cards link to verified story pages rather than embedding Salesforce's film player.
- Customer perspectives are paraphrased and are not verbatim quotations.
- The hero anchor CTA is a local addition because no hero CTA was visible on the inspected reference.
- Customer images and logos are externally hosted. If an asset becomes unavailable, an accessible text fallback is shown.
