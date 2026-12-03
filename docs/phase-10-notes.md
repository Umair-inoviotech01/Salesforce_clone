# Phase 10 — Service Product Detail

Educational clone of the public Service Cloud page. Not affiliated with Salesforce.

## Reference research

Live page reviewed: `https://www.salesforce.com/service/` (December 2026). Title: “Best Customer Service Software Powered by AI | Salesforce”.

This page does not follow the Agentforce or Sales layout. It is organized around customer touchpoints, Fin, role-based agents, industries, and four product groups.

### Sections, in order

1. Shared site header (already in `MainLayout`)
2. Hero — **Service Cloud**, **Drive outcomes at every customer touchpoint**, **Watch demos**, **Try for free**
3. Customer proof — Formula 1, Crocs, and Bloomerang, plus a logo row
4. **The highest-performing Agent for customer service** (Fin, 76% of queries)
5. **AI agents built for every role** — customers, reps, supervisors, field teams, employees
6. **Service Cloud powers every industry**
7. **Turn every service interaction into an agentic experience** — Customer Service, Contact Center, Field Service, Employee Service
8. **See what's new in Service**
9. Closing trio — trial, talk to an expert, stay up to date
10. **Salesforce Customer Service Software FAQ**, grouped by topic
11. Shared footer

### Interactions on the live page

- Customer stories sit in a carousel with previous and next controls
- FAQ topics include Customer Service & Support, Knowledge Management, and Incident Management. Each question opens an answer
- Watch demos and Try for free leave the marketing page for official demo and trial forms

## Implementation

| Item | Location |
|------|----------|
| Route | `/products/service` inside `MainLayout` |
| Page | `client/src/pages/Service.jsx` |
| Content | `client/src/data/servicePage.js` |
| Products overview | The Service card now uses `/products/service` |
| Nav | Products → Service → Service overview now uses `/products/service` |

Customer Service, Field Service, and Contact Center in the menu stay on `/preview/products/service`. The products overview has no separate Service highlight card; the existing highlight that mentions service still points at Sales, which is the Customer 360 apps highlight from Phase 9.

Agentforce, Sales, the products overview layout, and the homepage sections were not rebuilt.

## Assets

| Asset | Source |
|-------|--------|
| Hero product image | `https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/06/Service-Marquee-2880x900-1.jpg` (public Salesforce digital site; shown at its natural ratio) |
| G2, AAA, Southwest, OpenTable, and Fisher & Paykel logos | Matching files on `wp.sfdcdigital.com` |

Images are hidden if they fail to load. The decorative mobile marquee background and any embedded videos are not reproduced.

## Responsive behavior

- Hero stacks, then two columns from `lg`
- Story, next-step, and product-group cards: 1 column, 3 from `md`
- Role, industry, and news cards: 1, 2 from `sm`, 3 from `xl`
- FAQ topic tabs wrap on a narrow screen

## Verification

Checked on the running Vite app at `http://localhost:5175` (December 1, 2026).

- `/products/service` rendered “Drive outcomes at every customer touchpoint” inside the shared header, promo bar, and footer
- Hero image loaded at 1440×450. The five customer logos loaded. All keep their own aspect ratio
- The Knowledge & Incidents FAQ tab swapped the questions and opened “What is knowledge management?”
- The Service card on `/products` navigated to `/products/service`
- `/products/sales` rendered “Grow revenue with the #1 CRM that works for you”
- `/products/agentforce` rendered “Drive outcomes with Agentforce”
- `/` rendered “Get started with the #1 AI CRM”
- No horizontal overflow at client widths 1425, 768, and 390
- At 390 the menu button opened the mobile navigation
- `npm run build --prefix client` succeeded (65 modules)
- `oxlint` exited 0 with the existing `PromoBar.jsx` warning only
- `GET /api/health` returned `"status": "ok"`

## Known limitations

- The live story carousel is a static row of the three verified stories
- Bloomerang’s supporting sentence was cut off on the live page during research, so that card stays shorter than Formula 1 and Crocs
- Industry cards stop at the five stories whose sentences were fully captured. Technology, Education, Transportation, and Public Sector appear on the live page and are not copied here
- FAQ answers are shortened. Knowledge and incident questions share one topic tab
- Deeper product, story, contact, and newsletter links use `/preview/*`. Demo, trial, and Fin links open the public Salesforce pages
- No embedded video or autoplaying carousel

## Beginner notes

A product page in this project is one data file plus one page component plus one route. The data file holds the words and links. The page only decides how those pieces are arranged and which tab is open. That split makes the next product page a copy of the pattern, not a rewrite of the layout shell.

`product.href` is how a card on `/products` opts into a finished page. Without that field, the card still falls through to `/preview/products/{slug}`. Only Service overview and the Service card were switched. The other Service menu items stay on the preview route until those pages exist.
