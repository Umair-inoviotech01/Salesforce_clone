# Phase 11 — Marketing Product Detail

Educational clone of the public Marketing Cloud page. Not affiliated with Salesforce.

## Reference research

Live page reviewed: `https://www.salesforce.com/marketing/` (December 2026). Title: “Marketing Software by Marketing Cloud | Salesforce”.

This page does not follow the Agentforce, Sales, or Service layouts.

### Sections, in order

1. Shared site header (already in `MainLayout`)
2. Hero — **Marketing Cloud**, **Multiply every marketer with agents that act.**, **Watch demo**, **Take a tour**
3. Logo row under “Leading marketing teams of every size and industry drive growth with Marketing Cloud.”
4. **How can Marketing Cloud help your business?** — Context, Content, Campaigns, Conversations
5. **Get to know your Campaign Agent**
6. **Here’s what sets Marketing Cloud apart.** — 32% ROI, 34% lifetime value, 32% engagement, 27% lower acquisition cost, then Piper
7. **Discover why Marketing Cloud is the #1 agentic marketing platform.** — 13 product cards
8. Customer story tabs — Indeed, Pacers Sports & Entertainment, Fisher & Paykel
9. **Discover what's new in Marketing.** — Innovation, Content, and Webinars
10. Moment Marketer Community and Trailhead
11. **Ready to take the next step?** — talk to an expert, stay up to date
12. **Marketing Cloud FAQs**
13. Shared footer

### Interactions on the live page

- Customer names switch the featured story
- Innovation, Content, and Webinars switch the resource cards
- FAQ questions open one answer at a time
- Watch demo and Take a tour leave the page for official Marketing demos

## Implementation

| Item | Location |
|------|----------|
| Route | `/products/marketing` inside `MainLayout` |
| Page | `client/src/pages/Marketing.jsx` |
| Content | `client/src/data/marketingPage.js` |
| Products overview | The Marketing card now uses `/products/marketing` |
| Nav | Products → Marketing → Marketing overview now uses `/products/marketing` |

B2C Marketing, B2B Marketing, and Personalization stay on `/preview/products/marketing`. The products overview has no separate Marketing highlight. Agentforce, Sales, Service, the products overview layout, and the homepage were not rebuilt.

## Assets

All images are public files on `wp.sfdcdigital.com`, shown at their natural ratio and hidden if they fail to load.

| Asset | File |
|-------|------|
| Hero marquee | `2026/05/marquee-background-1600x500-1.webp` |
| Context | `2026/09/product-feature-blade-1-contentful-Palmata-asset-1-720x720-1.webp` |
| Content | `2026/06/story-blade-conversational-asset-1-720x720-1.webp` |
| Campaigns | `2026/09/Assemble-campaigns@2x.png` |
| Conversations | `2026/09/n-up-blade-contentful-agentforce-commerce-asset-2-720x720-1.webp` |
| Campaign Agent | `2026/09/Personalize-content-1@2x-1.png` |
| Indeed, Fisher & Paykel, Formula 1 logos | `2026/05/*-logogrid-agentforce-marketing-category-320x180-1.webp` |

## Responsive behavior

- Hero and Campaign Agent stack, then two columns from `lg`
- Help cards: 1 column, 2 from `md`
- Stats: 1, 2 from `sm`, 4 from `xl`
- Product and news cards: 1, 2 from `sm` or `md`, 3 from `xl` or `md`
- Story and news tabs wrap

## Verification

Checked on the running Vite app at `http://localhost:5175` (December 1, 2026).

- `/products/marketing` rendered “Multiply every marketer with agents that act.” inside the shared header, promo bar, and footer
- Nine content images loaded with natural width. None of those images failed
- The Pacers story tab swapped the story. The Content tab swapped the resource cards to State of Marketing
- The Marketing card on `/products` navigated to `/products/marketing`
- `/products/service`, `/products/sales`, `/products/agentforce`, and `/` still rendered
- No horizontal overflow at client widths 1425, 768, and 390
- At 390 the menu button opened the mobile navigation
- `npm run build --prefix client` succeeded (67 modules)
- `oxlint` exited 0 with the existing `PromoBar.jsx` warning only
- `GET /api/health` returned `"status": "ok"`

## Known limitations

- The live page autoplays some story and resource carousels. This clone uses manual tabs
- FAQ answers are shortened. Two later public answers read like general marketing-software copy, and that wording is kept in shortened form
- Two FAQ questions about product-name differences and connecting other tools are not included
- Deeper product, story, community, contact, and newsletter links use `/preview/*`. Demo, tour, and Trailhead links open the public sites
- Piper’s “Learn more” goes to the existing Agentforce page

## Beginner notes

React Router matches the URL `/products/marketing` to the `Marketing` element inside `MainLayout`. The layout draws the header, promo bar, and footer. The page component only draws the middle.

`marketingPage.js` is a list of plain objects. The page imports those objects and maps them into cards. `useState` remembers which story tab, which news tab, and which FAQ answer is open. Clicking a tab calls `setStoryId` or `setNewsId`, React renders again, and the panel shows the matching object.

Images are normal `<img>` tags. `h-auto w-full` keeps the file’s own shape. `onError` hides a picture that fails, so a broken URL does not leave a broken icon in the layout.

Study these files in this order: `client/src/App.jsx` for the route, `client/src/data/marketingPage.js` for the words, then `client/src/pages/Marketing.jsx` for the tabs.
