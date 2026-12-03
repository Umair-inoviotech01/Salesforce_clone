# Phase 15 — IT & HR Service / IT Service Cloud

## Reference findings

`https://www.salesforce.com/service/employee-service-management/` redirects to `https://www.salesforce.com/service/it-service-management/`.

The live page title is **IT Service Management (ITSM) Software | IT Service Cloud**. The product name on the page is **IT Service Cloud**. The headline is **Deliver 24/7 agentic resolutions for every employee.**

HR Service is a separate public page (`/service/hr-service-management/`) and a related product on the IT page. This phase recreates the IT Service Cloud page, which is where the employee-service URL now lands. Paige is described there as one interface for IT and HR. The products card name stays **IT & HR Service**.

The HR page was reviewed so the related-product card and the IT-and-HR positioning stay accurate. It was not built as its own route.

## Route

`/products/it-hr-service`

The products list already used the slug `it-hr-service`. That slug is the route. No alias was added.

## Section order

1. Hero
2. What is IT Service Cloud?
3. How can IT Service Cloud help your business? (four topics)
4. Dreamforce keynote link
5. Resolve issues instantly with AI agents
6. Amplify IT Service Desk productivity with agents
7. CMDB and Service Graph
8. Proactive Hardware Asset Management
9. Scalable, secure, and compliant IT Service
10. Customer quotes (Sunrun, CoolSys, EPB)
11. Pricing with a currency selector
12. Partner logos
13. Resources with filters
14. Related products
15. Trial, expert, and newsletter
16. FAQ

There is no customer-logo strip, statistics band, Trailhead block, or community block on the live IT page, so none was added.

## Components

`EmployeeService` is one page inside `MainLayout`. `FeatureBand` draws one capability accordion and the screenshot for the open item. Shared `Button` is used for the hero actions.

## Files created

- `client/src/pages/EmployeeService.jsx`
- `client/src/data/employeeServicePage.js`
- `docs/phase-15-notes.md`

## Files modified

- `client/src/App.jsx` — route `products/it-hr-service`
- `client/src/data/productsPage.js` — IT & HR Service card href
- `client/src/data/navigation.js` — Service menu item **IT & HR Service**
- `README.md` — Phase 15 checklist

Customer Service, Contact Center, and Service Pricing were left on their existing destinations. The Service product page was not rebuilt.

## Assets

Images are public files on `wp.sfdcdigital.com`: the service marquee, four help stills, feature screenshots, Sunrun, CoolSys, and EPB logos, partner logos, and resource covers. A missing image hides itself. Security, Trust, and Guardrails has no distinct public screenshot on the live page, so that item has no image.

## Interactions

- Four help topics swap the still. Watch now opens the public IT Service demo.
- Each capability band opens one item and swaps its screenshot.
- Sunrun, CoolSys, and EPB switch with the tabs and with Previous and Next.
- The currency selector rewrites every price. Amounts were copied from the live selector in December 2026.
- Resource filters: Content, Analyst Reports & Coverage, Events, and More. More shows the full list.
- The FAQ opens one answer at a time.
- Service Cloud and Agentforce use existing routes. HR Service and Data 360 use preview routes. View all products goes to `/products`.

## Verification

- The IT & HR Service card on `/products` uses `/products/it-hr-service` and opened that page.
- Help topic “Drive strategic value for leaders”, Coworker for IT Teams, the EPB quote, Events filter, the coexistence FAQ, and the Euro price (`15 € EUR/User/Month`) all changed on click.
- 32 content images loaded. None of the sampled images had a natural width of 0.
- No horizontal overflow at client widths 1425, 768, and 390.
- At 390, Open navigation became Close navigation. The Service menu includes IT & HR Service pointing at `/products/it-hr-service`.
- Homepage heading: Get started with the #1 AI CRM.
- Products overview heading: The #1 CRM.
- Agentforce heading: Drive outcomes with Agentforce.
- Sales heading: Grow revenue with the #1 CRM that works for you.
- Service, Marketing, Commerce, Revenue Management, and Field Service were loaded and rendered their own pages.
- Client build succeeded (75 modules). Vite noted that the JavaScript chunk is larger than 500 kB (`index-x2yUSpYY.js`, 565.39 kB).
- oxlint exited 0. The only warning is the existing one in `PromoBar.jsx`.
- `GET /api/health` returned `"status": "ok"` at `2026-12-02T00:04:48.708Z`.

## Known differences

- The live Watch now buttons open an in-page video. Here they go to the public IT Service demo.
- Security, Trust, and Guardrails has no screenshot.
- FAQ answers are shortened from the live panels.
- The live More control is a menu. Here More shows every resource.
- Two YouTube cards use the video URLs found on the page. The page did not label which id belongs to which title in the accessible text.
- Slack webinar and “Where IT Service is Headed Next” reuse related covers because a unique thumbnail was not exposed.
- Prices are the December 2026 public amounts. They are stored in the data file, not recalculated.
- HR Service remains a preview destination.

## Beginner notes

`MainLayout` draws the header, promo bar, and footer. `App.jsx` fills the middle. The path `/products/it-hr-service` fills it with `EmployeeService`.

`employeeServicePage.js` holds the headlines, feature copy, image URLs, resource filters, and prices. The page reads that file. It does not fetch the live Salesforce site.

The currency control stores a short code such as `EUR`. Each plan looks up `plan.prices[currency]`.

The capability accordions share one state object. The key is the band, and the value is the open item. Opening Coworker leaves Paige’s band on its own item.

The resource filter is one string. `content`, `analyst`, and `events` keep matching cards. `more` skips the filter and shows every card.

Study `App.jsx` for the route, `employeeServicePage.js` for the prices and filters, then `FeatureBand` and the currency select in `EmployeeService.jsx`.

## Recommended next phase

Data 360, researched from the live page. The products slug is `data`. That page was not started.
