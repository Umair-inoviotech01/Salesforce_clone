# Phase 24 — Industries Overview and Automotive

## Official references

- [Salesforce Industries](https://www.salesforce.com/industries/)
- [Salesforce Automotive](https://www.salesforce.com/automotive/)

The official pages were reviewed on December 2, 2026. The Industries reference
was retrieved through page fetch; its browser page did not load in the research
browser. The Automotive reference was also inspected in the browser. The current
Industries page presents a directory of 17 industries, a connected-industry
platform story spanning data, applications and workflows, AI agents, insights,
and engagement, customer logos, and an AI-readiness assessment CTA.

The Automotive page positions Automotive Cloud around connected driver,
vehicle, dealer, and finance experiences. It features customer proof from Ford,
CarMax, Goodyear, and Volkswagen Group, plus Salesforce Customer Success Survey
figures: 14 days average implementation time, 33% faster automation, and 21%
lower IT costs. The page also directs visitors to automotive capabilities,
use cases, and resources. The reported “12 of 15 top global automotive OEMs”
claim is included in the hero.

## Routes and implementation

- Added `/industries` and `/industries/automotive` under the existing shared
  application layout.
- The Industries overview includes the hero, all 17 industry cards, five
  connected-platform capability cards, five customer logos, and an
  AI-readiness CTA.
- Automotive includes the hero and CTAs, verified customer-story links and
  logos, survey metrics with attribution, Automotive Cloud, challenges and
  connected solutions, product integrations, automotive use cases, resources,
  and a final CTA.
- Internal links point to existing local product, Contact, and Customer
  Stories routes. Automotive product and use-case destinations that do not
  exist locally remain official Salesforce links.
- Navigation exposes local routes for Automotive and All industries. Existing
  unrelated navigation links were preserved. The footer was not changed.
- Both newly added pages reset scroll to the top when entered through
  client-side navigation.
- Images use a shared accessible fallback component; customer logo links and
  external CTAs open official destinations in a new tab.

## Interactions

- “Explore industries” anchors to the industry directory.
- Automotive and All industries navigation/card links open their local routes.
- Industry, capability, resource, and CTA cards link to distinct local or
  verified official destinations; no inert controls were added.
- Contact and relevant product integrations use the existing local routes.
- No Automotive form submission or backend behavior is claimed.

## Files created and modified

Created:

- `client/src/components/industries/IndustryImage.jsx`
- `client/src/data/industriesPage.js`
- `client/src/data/automotivePage.js`
- `client/src/pages/Industries.jsx`
- `client/src/pages/Automotive.jsx`
- `docs/phase-24-industries-notes.md`

Modified:

- `client/src/App.jsx`
- `client/src/data/navigation.js`
- `README.md`
- `docs/FINAL-DELIVERY-REPORT.md`

No existing product, Pricing, Contact, or Customer Stories page component was
modified. No footer, backend, or database changes were made for these pages.

## Verification

- `npm run build --prefix client`: passed; Vite reports a bundle-size advisory
  above the 500 kB threshold.
- `npm run lint --prefix client`: passed with the existing
  `PromoBar.jsx` `react(set-state-in-effect)` warning.
- `git diff --check`: passed; Windows reported line-ending conversion notices
  for LF files.
- The homepage, Products overview, all product pages, Pricing, Contact,
  Customer Stories, Industries, and Automotive rendered with headings at
  1425px, 768px, and 390px. No horizontal overflow or browser console/page
  errors were observed.
- All 14 Industries and 20 Automotive page images loaded; no image fallbacks
  were needed.
- The 17 industry cards were checked: Automotive navigates locally and the
  other 16 use their respective official Salesforce destinations.
- Desktop and mobile navigation, the Automotive industry card, and the All
  industries route were exercised. Navigating from the Automotive card and
  mobile menu returned the new page to the top; the mobile menu closed after
  navigation.
- No backend changes were made; backend health was not retested for this
  page-focused implementation.

## Known differences and limitations

- Only Automotive is implemented locally. The other 16 industry cards link to
  individual official Salesforce pages; their menu links remain explicitly
  unimplemented previews.
- The pages use concise local copy and a simplified card-based layout rather
  than reproducing every live-page section, carousel, customer quote, or
  responsive detail.
- Automotive Cloud and its OEM, dealer, finance, and connected-vehicle
  subpages remain external destinations.
- Customer logos, images, customer stories, and survey metrics are externally
  hosted or linked. Their availability can change; image fallbacks are shown
  if assets fail.
- The Industries reference was researched through page fetch rather than a
  successful research-browser load. Its current section structure and content
  were recorded from the fetched official page.
