# Phase 14 — Field Service and Operations

Educational clone of the public Field Service page. Not affiliated with Salesforce.

## Reference research

Live page reviewed: `https://www.salesforce.com/service/field-service-management/` (December 2026).

Browser title: **Field Service Management Software | Salesforce**. The product name on the page is **Field Service and Operations**. The products overview already used the slug `field-service`, so the route is `/products/field-service`.

### Hero

Eyebrow **Field Service and Operations**, with the field-service icon. Headline: **Unleash human expertise in the AI era**. The body introduces Scheduling Agent, humans, assets, and AI agents, and Felix, the Field Agent. Buttons: **Watch demo** and **Take a guided tour**. The hero is a light wash, text first, the same pattern on desktop and mobile.

### Section order

1. Hero
2. Customer logos — G2, Axis Water, Pella, Bouygues, TOMRA, CPI, Fisher & Paykel — plus the State of Field Service report
3. What is Field Service and Operations?
4. Stats — 35% faster resolution, 36% mobile-worker productivity, 38% customer satisfaction, 35% employee productivity (Salesforce Customer Success Metrics 2026)
5. How it helps — Elevate scheduling, Empower dispatchers, Augment teams, Set up features with AIforce
6. Agentforce — scheduling, mobile workers, dispatchers, monitoring
7. Mobile productivity — offline app, extensibility, forms and maps, revenue
8. Scheduling and dispatch
9. Work and assets
10. Operations analytics — Operations Home, intelligence, capacity planning
11. Customer experience — Visual Remote Assistant, Appointment Assistant
12. Customer quotes and stories — Axis Water, Pella, Bouygues, TOMRA, CPI
13. Related products
14. Pricing, with a currency selector
15. Partner logos
16. Serviceblazer Community and Trailhead
17. Resources
18. Trial, expert, and newsletter
19. FAQ

### Pricing verified on the live page

Annual prices read from the public currency selector:

| Edition | USD | AUD | GBP | EUR | JPY | SEK |
| --- | --- | --- | --- | --- | --- | --- |
| Frontline Workforce Management | $30 | AU$42 | £24 | 30 € | 3,600 円 | 300 kr |
| Dispatcher | $175 | AU$245 | £140 | 175 € | 21,000 円 | 1,750 kr |
| Technician | $175 | AU$245 | £140 | 175 € | 21,000 円 | 1,750 kr |
| Field Service+ Core | $250 | AU$350 | £200 | 250 € | 30,000 円 | 2,500 kr |
| Field Service+ Advanced | $450 | AU$630 | £360 | 450 € | 54,000 円 | 4,500 kr |
| Field Service Max | $650 | AU$910 | £520 | 650 € | 78,000 円 | 6,500 kr |

Contractor Plus is priced per user or per login: USD $80 or $32, AUD AU$112 or AU$47, GBP £64 or £28, EUR 80€ or 32€, JPY ¥9,600 or ¥4,160, SEK 800kr or 320kr.

### Interactions on the live page

- Help cards open short videos in a modal. Those buttons have no public URL
- Each capability band is an accordion, and the open item shows a screenshot
- Customer quotes move between Axis Water and Pella
- The pricing currency `<select>` rewrites the amounts
- The FAQ opens one answer at a time

## Implementation

| Item | Location |
|------|----------|
| Route | `/products/field-service` inside `MainLayout` |
| Page | `client/src/pages/FieldService.jsx` |
| Content | `client/src/data/fieldServicePage.js` |
| Products card | Field Service and Operations now uses `/products/field-service` |
| Nav | Products → Service → Field Service now uses `/products/field-service` |

Customer Service, Contact Center, and Service Pricing stay on their existing preview routes. The Service product page was not rebuilt.

## Assets

Public files on `wp.sfdcdigital.com`. Each image keeps its ratio and hides itself if it fails. Sources include the field-service icon, the seven customer logos, the four help stills from October 2026, product screenshots from 2023–2025, Axis and Pella portraits, Bouygues, TOMRA, and CPI story images, partner logos (Bolt, Deloitte, Prontoforms, SightCall, Youreka), and four resource covers.

## Verification

Checked on `http://localhost:5175` (December 1, 2026).

- `/products/field-service` rendered “Unleash human expertise in the AI era” inside the shared header, promo bar, and footer
- Augment teams, Revenue Generation, the Pella quote, the cost FAQ, and the Euro price (`30 € EUR/User/Month`) all updated on click
- The Field Service card on `/products` opened `/products/field-service`
- Homepage, Agentforce, Sales, Service, Marketing, Commerce, and Revenue Cloud still rendered their own headings
- No horizontal overflow at client widths 1425, 768, and 390
- At 390, Open navigation became Close navigation
- Visible content images loaded, including the icon, logos, help still, product screenshots, portraits, and resource covers
- `npm run build --prefix client` succeeded (73 modules). Vite also printed a notice that the JavaScript chunk is larger than 500 kB
- `oxlint` exited 0 with the existing `PromoBar.jsx` warning only
- `GET /api/health` returned `"status": "ok"`

## Known limitations

- The live Watch now buttons open an in-page video. This page links them to the public Field Service demo
- A few accordion items share a screenshot, or have no screenshot, because the live page did not expose a distinct image for every item
- FAQ answers are shortened
- Knowledge Management stays on `/preview/products/field-service/knowledge`
- Prices are the amounts shown by the public selector in December 2026. They are not recalculated in this app

## Beginner notes

`MainLayout` draws the header, promo bar, and footer for every route under `/`. `App.jsx` only decides which page component fills the middle. `/products/field-service` fills it with `FieldService`.

The words, prices, and image URLs live in `fieldServicePage.js`. The page reads that data. The currency `<select>` stores a code such as `EUR`, and each plan looks up `plan.prices[currency]`. Changing the select does not fetch new prices. The six currencies were copied from the live page and stored in the data file.

The capability accordions share one state object, keyed by band id. Opening Revenue Generation does not close Operations Home.

Study `App.jsx` for the route, `fieldServicePage.js` for the prices and copy, then `FieldService.jsx` for the select and `FeatureBand`.
