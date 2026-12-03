# Phase 17 — Tableau Analytics

## Reference findings

The live Salesforce Analytics page is titled **Tableau: Visual Analytics from Salesforce**.
The current hero is **Turn data into action. Make every decision count.** It promotes agentic analytics across sales, service, marketing, and industries.

The live page has:

1. Tableau Studio announcement and replay CTA
2. Analytics hero with Watch demo and Learn more
3. Tableau and CRM Analytics introduction
4. Three category selectors for data quality, insights, and actions
5. Tableau customer outcome metrics
6. Gartner Magic Quadrant recognition
7. Engine customer story
8. State of Data and Analytics report
9. Trailhead modules
10. Analytics resources
11. Salesforce CTO services
12. Tableau and CRM Analytics trial/contact paths
13. FAQ

## Route

`/products/analytics`

The Products catalog already uses the `analytics` slug and `/products/analytics` URL.

## Files created

- `client/src/pages/Analytics.jsx`
- `client/src/data/analyticsPage.js`
- `docs/phase-17-notes.md`

## Files modified

- `client/src/App.jsx` — Analytics route
- `client/src/data/productsPage.js` — Tableau card destination
- `client/src/data/navigation.js` — Tableau Analytics navigation
- `README.md` — Phase 17 tracking
- `client/src/pages/Analytics.jsx` — categories now use the live section background
- `client/src/data/analyticsPage.js` — live categories background asset

## Interactions

- The category dropdown switches among the three live analytics categories.
- Capability cards expose working external links.
- The FAQ opens one answer at a time.
- Hero, report, resource, trail, trial, analyst, and contact CTAs use public Salesforce or Tableau destinations.
- Product and resource links remain keyboard-accessible and open external destinations in a new tab where appropriate.

## Assets

Public Salesforce/WordPress assets are used for the hero, capability background, outcome metrics, Gartner recognition, customer story, report, resources, CTO section, and closing CTA. `SafeImage` hides an image when it fails to load.

## Verification

- `/products/analytics` loads inside the shared layout.
- The Tableau card in the Products catalog points to `/products/analytics`.
- The live Salesforce page was inspected for section order, text, images, links, and FAQ content.
- The key hero, Gartner, story, and closing background assets return HTTP 200.
- Production build passed. Vite transformed 79 modules and reported only the existing JavaScript chunk-size warning.
- `oxlint` exited successfully with only the existing `PromoBar.jsx` set-state-in-effect warning.
- Browser checks at 1425px, 768px, and 390px reported zero horizontal overflow.
- The category dropdown changed from `quality` to `insights`, and the Tableau FAQ opened through a keyboard-accessible button.
- Clicking the Tableau card in `/products` resolved to `/products/analytics`.
- Representative homepage and product routes returned HTTP 200.
- Backend `/api/health` returned `"status": "ok"`.

## Known differences

- The live page uses Salesforce Page Builder sub-navigation and responsive media queries that are not reproduced exactly in this shared clone.
- The capability experience is implemented as an accessible native dropdown rather than Salesforce's full desktop mobile-switching carousel markup.
- Long-form FAQ answers are retained from the live page, with plain-text rendering for the FAQ.
- Salesforce uses its own web fonts and page-specific CSS variables; the clone uses the project's existing Salesforce Sans-style design tokens.

## Beginner notes

`App.jsx` connects `/products/analytics` to `Analytics.jsx`.

`analyticsPage.js` contains the page text, category records, outcome metrics, external URLs, and asset URLs. This keeps content separate from layout.

`Analytics.jsx` imports that data and chooses the selected category with `categoryId`. The category cards update from the selected record. `openFaq` stores the one FAQ item that is expanded.

The shared `MainLayout`, header, promo bar, and footer are reused. Only the page-specific content and interactions are implemented.
