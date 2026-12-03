# Phase 13 — Revenue Cloud

Educational clone of the public Revenue Cloud page. Not affiliated with Salesforce.

## Reference research

Live page reviewed: `https://www.salesforce.com/sales/revenue-lifecycle-management/` (December 2026).

Browser title: **Revenue Management Software | Salesforce**. The product name on the page is **Revenue Cloud**. The products overview already called this card **Revenue Management** with slug `revenue-management`, so the route is `/products/revenue-management`.

### Sections, in order

1. Page banner — Dreamforce Revenue Cloud Keynote, Watch Now
2. Hero — Revenue Cloud, **Growth creates complexity. Your revenue engine shouldn’t.**, Watch demo, Watch AI demos
3. **One revenue engine. Your revenue context. Any experience.**
4. **Configure, price, and quote from anywhere.** — quoting and configurator demos, plus three accordion items
5. **Fuel growth with real-time account insights.**
6. **Manage the entire contract lifecycle on CRM.**
7. **Orchestrate the perfect order.**
8. **Take confident action with revenue analytics.** — four items
9. Related products — Sales Cloud, Revenue Cloud Billing, Sales Performance Management, Partner Relationship Management
10. **Get started with Revenue Cloud.** — View detailed pricing
11. Customer stories — Genius Sports and AdMed, Inc.
12. Partner logos — Cognizant, PwC, Deloitte, Accenture, Neocol, with an AgentExchange link
13. Salesblazer Community and Trailhead modules
14. Resources — quote-to-cash playbook, CPQ e-book, finance trends, Gartner CPQ report
15. **Take the next step with us.**
16. FAQ with two topics: Revenue Lifecycle Management and Revenue Operations

The live page uses accordions inside each capability band. The open item shows a product screenshot. Customer proof is a two-slide carousel. The FAQ is two topic tabs.

## Implementation

| Item | Location |
|------|----------|
| Route | `/products/revenue-management` inside `MainLayout` |
| Page | `client/src/pages/Revenue.jsx` |
| Content | `client/src/data/revenuePage.js` |
| Products overview | The Revenue Management card now uses `/products/revenue-management` |

There is no separate Revenue item in the mega menu. Sales → CPQ stays on its preview route. Sales Cloud on this page links to `/products/sales`. Billing, performance management, and PRM stay on `/preview/*`.

## Assets

Public files on `wp.sfdcdigital.com`. Each image keeps its ratio and hides itself if it fails.

| Asset | File |
|-------|------|
| Product icon | `2025/10/sales-revenue-icon.svg` |
| Quote, catalog, configurator | `automatic-quoting-with-agentforce.jpg`, `unified-product-catalog-and-pricing.jpg`, `product-configurator.jpg` |
| Assets, amendments, subscriptions | `asset-lifecycle-management.jpg`, `amendments-renewals-and-cancellations.jpg`, `subscription-management.jpg` |
| Contracts | `contact-creation-and-updates.jpg`, `accelerated-contract-redlining-and-changes.jpg`, `touchpoint-and-obligation-support.jpg` |
| Orders | `order-automation.jpg`, `reduced-order-fallout.jpg`, `downstream-process-initiation.jpg` |
| Analytics | `pricing-analytics.jpg`, `subscription-revenue-analytics.jpg`, `order-analytics.jpg`, `billing-analytics-2.jpg` |
| Stories | `genius-sports-customer-story.png`, `bill-francy-headshot.png` |
| Partners | Cognizant, PwC, Deloitte, Accenture, Neocol logo files from 2023 |

## Verification

Checked on `http://localhost:5175` (December 1, 2026).

- `/products/revenue-management` rendered the growth headline inside the shared header, promo bar, and footer
- Product Configurator opened and swapped in `product-configurator.jpg` (1440px natural width)
- AdMed replaced the Genius Sports quote
- The Revenue Operations FAQ tab replaced the lifecycle questions
- The Revenue Management card on `/products` points to `/products/revenue-management` and opened that page
- Commerce, Marketing, Service, Sales, Agentforce, and the homepage still rendered their own headings
- No horizontal overflow at client widths 1425, 768, and 390
- At 390, Open navigation became Close navigation
- Icon, five feature screenshots, the AdMed portrait, and five partner logos loaded
- `npm run build --prefix client` succeeded (71 modules)
- `oxlint` exited 0 with the existing `PromoBar.jsx` warning only
- `GET /api/health` returned `"status": "ok"`

## Known limitations

- The hero is a light wash with the product icon. The live page also uses a pale marquee background rather than a product screenshot in the hero
- Feature copy is shortened from the live paragraphs
- The live FAQ question says “How do I chose”; this page uses “choose”
- Trailhead module titles are taken from the module slugs. The live page loads those cards from a Trailhead widget
- “Check them out today” was plain text on the live page. Here it links to the public AgentExchange page
- The shared promo bar was left unchanged. The Dreamforce line is a banner on this page only

## Beginner notes

Each capability band keeps its own selected item in one state object, keyed by the band id. Clicking Product Configurator updates only the quote band, so the contract band can stay on Contract Creation. That is why one object is enough for five accordions.

The FAQ topic is a second piece of state. Changing the topic also sets the open question to the first item in that topic, so the old answer does not stay open under a new list.

Study `App.jsx` for the route, `revenuePage.js` for the words and image URLs, then `Revenue.jsx` for `FeatureBand` and the two pieces of FAQ state.
