# Phase 12 — Commerce Product Detail

Educational clone of the public Commerce Cloud page. Not affiliated with Salesforce.

## Reference research

Live page reviewed: `https://www.salesforce.com/commerce/` (December 2026). Title: “Commerce Cloud | Salesforce”.

This page does not follow the Agentforce, Sales, Service, or Marketing layouts.

### Sections, in order

1. Shared site header (already in `MainLayout`)
2. Hero — **Commerce Cloud**, **Turn every conversation into a conversion**, **Watch demo**, **See what's new**
3. Logo carousel — “These leaders trust Salesforce to power their ecommerce success”
4. **Here’s what sets Commerce Cloud apart** — 99.99% uptime, 30% revenue, 35% productivity
5. **Grow more. Worry less.** — Unified Commerce, connected B2B, and faster time to value
6. Newsletter prompt and the YETI quote from Scott Streit
7. Trailhead
8. Trends and resources
9. **Get in touch and stay connected** — expert, newsletter, LinkedIn
10. **Salesforce Commerce FAQ**
11. Shared footer

### Interactions on the live page

- Customer logos autoplay, with previous, next, and pause
- FAQ questions open one answer at a time
- Watch demo and See what's new leave the page for official Commerce pages

## Implementation

| Item | Location |
|------|----------|
| Route | `/products/commerce` inside `MainLayout` |
| Page | `client/src/pages/Commerce.jsx` |
| Content | `client/src/data/commercePage.js` |
| Products overview | The Commerce card now uses `/products/commerce` |
| Nav | Products → Commerce → Commerce overview now uses `/products/commerce` |

B2C Commerce, B2B Commerce, and Order Management stay on `/preview/products/commerce`. Agentforce, Sales, Service, Marketing, the products overview layout, and the homepage were not rebuilt.

## Assets

All images are public files on `wp.sfdcdigital.com`, shown at their natural ratio and hidden if they fail to load.

| Asset | File |
|-------|------|
| Hero | `2025/09/background-commerce-ai-1600x500-1.webp` (loaded at 2880px natural width) |
| B2C, orders, POS | `2023/10/top-asset-left.png`, `top-asset-middle.png`, `top-asset-right.png` |
| Logos | Crocs, Siemens, Pandora, Conair, MillerKnoll, West Marine, Pacsun, SharkNinja, Lovesac, Under Armour |

The YETI portrait on the live page did not finish loading during research, so the quote is text only.

## Responsive behavior

- Hero stacks, then two columns from `lg`
- Logos: 2 columns, 4 from `sm`
- Stats and product groups: 1 column, 3 from `md`
- Resource cards: 1, 2 from `sm`, 4 from `xl`
- Closing cards: 1 column, 3 from `md`

## Verification

Checked on the running Vite app at `http://localhost:5175` (December 1, 2026).

- `/products/commerce` rendered “Turn every conversation into a conversion” inside the shared header, promo bar, and footer
- Hero, three product images, and the visible logo set loaded. None of the rendered images failed
- Pause stopped the logo carousel and the control changed to Play. The carousel reached page 3 of 3
- The Demandware FAQ opened
- The Commerce card on `/products` navigated to `/products/commerce`
- Marketing, Service, Sales, Agentforce, and the homepage still rendered their own headings
- No horizontal overflow at client widths 1425, 768, and 390
- At 390 the menu button opened the mobile navigation
- `npm run build --prefix client` succeeded (69 modules)
- `oxlint` exited 0 with the existing `PromoBar.jsx` warning only
- `GET /api/health` returned `"status": "ok"`

## Known limitations

- The logo carousel shows four logos at a time instead of a continuous marquee
- Product illustrations are assigned left, middle, and right in page order. The live page does not label those files
- FAQ answers are shortened
- Deeper product, story, resource, contact, and newsletter links use `/preview/*`. Demo, innovations, Trailhead, and LinkedIn open the public sites

## Beginner notes

`useEffect` is the right place for a timer. The effect starts an interval that moves the logo page, and the cleanup function clears that interval when the component unmounts or when Pause changes. Pause is state, so turning it on runs the effect again and the cleanup stops the old timer.

The words still live in `commercePage.js`. The page only decides which four logos to slice out of that list.
