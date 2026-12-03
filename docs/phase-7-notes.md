# Phase 7 — Products Overview Page

Educational clone of the public Salesforce products overview. Not affiliated with Salesforce.

## Reference research

Live page reviewed: `https://www.salesforce.com/products/` (December 2026).

### Sections, in order

1. Shared site header and promo (already in `MainLayout`; not rebuilt)
2. Hero — “The #1 CRM”, short intro, **Take guided tour**, **Jump to products**
3. Audience band — “Salesforce delivers value fast for companies of all sizes” with **Emerging Businesses** / **Enterprise Businesses** tabs and a success-story panel
4. Four feature statements (interfaces, agents, Customer 360 apps, Data 360)
5. Product catalog — “All Salesforce products. One deeply unified platform.” grouped as AI & Interfaces, CRM Apps, Data & Analytics, Salesforce Ecosystem
6. FAQ accordion
7. Shared footer (already in `MainLayout`)

### Visual patterns

- Light wash hero (`sf-wash`), white catalog, navy story panel, white cards with a light border and small shadow
- Outfit-style display headings, Source Sans body
- Pill tabs and existing button styles
- Category jump links, then a responsive card grid

### Product groups

- **AI & Interfaces:** AIforce, Agentforce, Slack, Claudeforce, Agentforce Coworker, Headless Toolkit, Agentforce Operations, Agent Fabric
- **CRM Apps:** Sales, Service, Marketing, Commerce, Revenue Management, Field Service and Operations, IT & HR Service
- **Data & Analytics:** Data 360, Platform, Informatica, Tableau, MuleSoft
- **Salesforce Ecosystem:** Small Business, Customer Success, Partners, AgentExchange, Heroku, Net Zero Cloud

### Interactions

- Audience tabs swap the story panel
- “Jump to products” and category links scroll to anchors
- Product “Learn more” links go to `/preview/products/{slug}` until detail pages exist
- FAQ opens one answer at a time; the first item starts open

## Implementation

| Item | Location |
|------|----------|
| Route | `/products` inside `MainLayout` (`App.jsx`) |
| Page | `client/src/pages/Products.jsx` |
| Content | `client/src/data/productsPage.js` |
| Nav | Products mega menu “All products” now points to `/products` |
| Footer | “All Cloud Products” now points to `/products` |

Homepage sections were not changed. Unfinished destinations stay on `/preview/*`.

## Assets

No new image files. Product cards use a letter mark so the page does not depend on remote product art. Header and footer logos are unchanged.

## Responsive behavior

- Highlights: 1 column, 2 columns from `md`, 4 columns from `xl`
- Product cards: 1 column, 2 from `sm`, 4 from `xl`
- Hero actions stack on small screens and sit side by side from `sm`
- Anchor targets use `scroll-mt-24` so the sticky header does not cover headings

## Verification

Checked on the running Vite app at `http://localhost:5175` (December 1, 2026).

- Frontend already running; `/products` rendered “The #1 CRM” with the shared header and footer
- `npm run build --prefix client` succeeded
- `npm run lint --prefix client` exited 0. One existing warning remains in `PromoBar.jsx` (not introduced here)
- `GET /api/health` returned `"status": "ok"`
- Desktop (~1440, measured client width 1425): no horizontal overflow. Enterprise tab swapped the story heading. Agentforce card opened `/preview/products/agentforce`. Logo returned home. Products → All products returned to `/products`
- Tablet 768: no overflow; product grid is two columns
- Mobile 390: no overflow; product grid is one column; hamburger opens and Products expands
- Homepage still shows the existing hero, demo, and FAQ
- Footer “All Cloud Products” href is `/products`

## Known limitations

- This is an overview, not a product-detail page for every cloud
- Story panels summarize the two audience headings; they do not reproduce the live customer carousel or video
- Feature and FAQ copy is shortened from the public page
- Guided tour and individual product links still open the preview placeholder
- No new photography
