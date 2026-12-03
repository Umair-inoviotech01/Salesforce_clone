# Phase 9 — Sales Product Detail

Educational clone of the public Sales Cloud page. Not affiliated with Salesforce.

## Reference research

Live page reviewed: `https://www.salesforce.com/sales/` (December 2026). Title: “Sales Software & Solutions Powered by AI”.

This page does not follow the Agentforce layout.

### Sections, in order

1. Shared site header (already in `MainLayout`)
2. Hero — **Grow revenue with the #1 CRM that works for you**, **Watch demos**, **Try for free**
3. **Your new formula for growth** — Truth, Context, and Action
4. **Choose your path to revenue growth** — six path views
5. Customer proof carousel (simplified here to three cards)
6. **Discover what's new in Sales**
7. Integrated suite — Revenue Cloud, Spiff, PRM, Starter Suite
8. Salesblazer Community and Trailhead
9. Trends and insights
10. **Take the next step with us**
11. **Sales Cloud FAQs**
12. Shared footer

### Interactions

- Truth / Context / Action opens one item at a time
- Path buttons swap the detail panel. The live page also autoplays; this clone uses manual tabs
- FAQ opens one answer at a time
- Watch demos and Try for free open the public Sales pages. Unfinished topics stay on `/preview/*`

## Implementation

| Item | Location |
|------|----------|
| Route | `/products/sales` inside `MainLayout` |
| Page | `client/src/pages/Sales.jsx` |
| Content | `client/src/data/salesPage.js` |
| Products overview | Sales card and the sales highlight link now use `/products/sales` |
| Nav | Products → Sales → Sales overview now uses `/products/sales` |

Agentforce, the products overview layout, and the homepage sections were not rebuilt.

## Assets

| Asset | Source |
|-------|--------|
| Hero product image | `https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/10/sales-overview-6up-data.jpg` (public Salesforce digital site; shown at its natural ratio) |
| Volkswagen Group logo | `https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/10/volkswagen-group-logo.png` |

Images are hidden if they fail to load. The decorative marquee background and Vidyard testimonial video are not reproduced.

## Responsive behavior

- Hero stacks, then two columns from `lg`
- Path tabs stack above the panel until `lg`
- Proof and next-step cards: 1 column, 3 from `md`
- News cards: 1, 2 from `sm`, 3 from `xl`

## Verification

Checked on the running Vite app at `http://localhost:5175` (December 1, 2026).

- `/products/sales` rendered “Grow revenue with the #1 CRM that works for you” inside the shared header, promo bar, and footer
- Hero image loaded at 1024px natural width. The Volkswagen logo loaded. Both keep their own aspect ratio
- The “Bring sales intelligence” path tab swapped the panel
- The Sales card on `/products` navigated to `/products/sales`
- `/products/agentforce` and `/` still rendered
- No horizontal overflow at client widths 1425, 768, and 390
- At 390 the menu button opened the mobile navigation
- `npm run build --prefix client` succeeded
- `oxlint` exited 0 with the existing `PromoBar.jsx` warning only
- `GET /api/health` returned `"status": "ok"`

## Known limitations

- No autoplaying customer carousel or embedded testimonial video
- “What's new” is a shorter set of the verified titles, not every live slide
- FAQ answers are shortened, and not every public question is included
- Sales Force Automation, Sales AI, and CPQ nav links still open preview routes
- Trial and demo buttons leave the clone for the official Salesforce pages. Request a call and newsletter stay on preview routes
