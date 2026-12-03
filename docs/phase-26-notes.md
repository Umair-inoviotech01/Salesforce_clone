# Phase 26 — Small Business, CRM and Net Zero

## Reference research

- [Salesforce Small Business](https://www.salesforce.com/small-business/) redirected to the current Small Business page. It promotes Starter Suite, Pro Suite, tailored solutions, small-business customer stories, resources, and free-trial/contact CTAs.
- [Salesforce CRM](https://www.salesforce.com/crm/) presents CRM as an integrated platform spanning customer-facing teams, shared customer context, Salesforce product categories, business sizes, customer stories, and CRM resources.
- [Salesforce Net Zero](https://www.salesforce.com/net-zero/) presents Net Zero Cloud for ESG and supplier data, compliance reporting, and sustainability operations. It features connected Salesforce tools and customer impact metrics.

Page copy is paraphrased from the live pages. External Salesforce story and product destinations remain external where no local detail page exists. Net Zero customer impact metrics are shown with the live page's note that they refer to one customer.

## Routes and implementation

- `/small-business` — Small Business hero, value propositions, Starter/Pro/Bespoke options, verified customer stories, and conversion CTAs.
- `/crm` — CRM hero, connected CRM benefits, local product links, business-size paths, verified customer logos/stories, and CTAs.
- `/net-zero` — Net Zero Cloud hero, verified customer metrics, product overview, connected capabilities, ecosystem options, and CTAs.

## Files created

- `client/src/pages/SmallBusiness.jsx`
- `client/src/pages/CRM.jsx`
- `client/src/pages/NetZero.jsx`
- `client/src/data/smallBusinessPage.js`
- `client/src/data/crmPage.js`
- `client/src/data/netZeroPage.js`
- `docs/phase-26-notes.md`

## Files modified

- `client/src/App.jsx` — registered the three routes.
- `client/src/data/navigation.js` — connected Small Business and Net Zero navigation destinations.
- `client/src/data/footer.js` — connected CRM and Sustainability destinations.
- `README.md` — added routes and Phase 26 status.
- `docs/FINAL-DELIVERY-REPORT.md` — added the new routes, scope, and verification outcomes.

## Interactions and responsive behavior

- CTAs navigate to local product, pricing, contact, customer-story, and industry routes or to the relevant official Salesforce destinations.
- Shared responsive grids, responsive CTA layouts, and the existing image fallback component are used throughout.

## Verification

- `npm run build --prefix client`: passed; Vite reports a 772.31 kB minified JavaScript chunk, above its 500 kB advisory threshold.
- `npm run lint --prefix client`: passed with one existing warning in `client/src/components/layout/PromoBar.jsx` (`react(set-state-in-effect`).
- `git diff --check`: passed; Windows emitted line-ending conversion notices only.
- Browser-tested all three routes at 1425px, 768px, and 390px. Each returned HTTP 200, displayed its expected heading, and had no horizontal overflow.
- Scrolled through each page and verified all page images loaded. No page errors or browser console errors were observed; no empty `href` links were found.
- Tested the mobile Products menu and confirmed its Small Business and Net Zero links point to the new local routes.

## Limitations

- Small Business suite pricing/trial, Salesforce forms, and customer-story details remain on Salesforce's official site.
- CRM customer proof is represented by linked logos, not a local live story feed.
- Net Zero customer metrics are attributed to one customer as stated on the source page; the page does not identify that customer beside the metrics.
- Final MongoDB connection attempt after frontend verification still received an Atlas authentication failure; the backend did not start and `/api/health` did not respond. Phase 26 did not modify the MongoDB configuration.
