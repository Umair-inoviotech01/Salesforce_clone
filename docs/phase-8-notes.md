# Phase 8 — Agentforce Product Detail

Educational clone of the public Agentforce product page. Not affiliated with Salesforce.

## Reference research

Live page reviewed: `https://www.salesforce.com/agentforce/` (December 2026). Title: “Agentforce: The AI Agent Platform”.

### Sections, in order

1. Shared site header (already in `MainLayout`)
2. Dark hero — eyebrow **Agentforce**, heading **Drive outcomes / with Agentforce**, short platform description, **Access all demos**, **Check out what's new**
3. **Five new ways to put agents to work** — switcher for five feature views
4. Proof band — “Over 18K companies already run on Agentforce. Join them.” with Why / How / Experience / Customer Proof
5. Outcomes — “Better outcomes for everyone. That's the point.” plus six use-case cards
6. Platform cards — “Learn more about the Agentforce Platform.”
7. Resources — “Unlock your Agentforce potential.”
8. Closing trio — “Ready to take the next step with Agentforce?”
9. **Agentforce Frequently Asked Questions**
10. Shared footer

### Visual patterns

- Hero background measured as `rgb(7, 21, 54)`, close to `sf-navy`, with teal accent type
- Light wash feature band, white cards, navy resource band
- Pill / tab controls for the five ways and the proof topics

### Interactions

- Five view buttons swap the feature copy. The live page also autoplays; this clone uses manual tabs only.
- Proof topics swap a detail panel
- FAQ opens one answer at a time
- Demo CTAs go to the public Agentforce demo library. Unfinished topics stay on `/preview/*`

## Implementation

| Item | Location |
|------|----------|
| Route | `/products/agentforce` inside `MainLayout` |
| Page | `client/src/pages/Agentforce.jsx` |
| Content | `client/src/data/agentforcePage.js` |
| Products overview | Agentforce card and the two Agentforce highlight links now use `/products/agentforce` |
| Nav | Products → Agentforce → Overview now uses `/products/agentforce` |
| Homepage data | Platform “Explore Agentforce” CTA now uses `/products/agentforce`. No homepage section layout was changed |

## Assets

| Asset | Source |
|-------|--------|
| Hero product screen | Public Contentful image already used on the homepage platform section. Hidden if it fails to load |

No new image files were downloaded. The live page’s video, sparkle illustration, and customer carousel are not reproduced.

## Responsive behavior

- Hero stacks on small screens and becomes two columns from `lg`
- Five-way tabs sit beside the panel from `lg` and stack above it on smaller screens
- Outcome and platform cards: 1 column, 2 from `md` or `sm`, 3 from `xl`
- Anchor targets use `scroll-mt-24`

## Verification

Checked on the running Vite app at `http://localhost:5175` (December 1, 2026).

- `/products/agentforce` rendered “Drive outcomes with Agentforce” inside the shared header, promo bar, and footer
- Hero image loaded (988px natural width)
- “Turn agents into teams” swapped the feature panel
- Products overview Agentforce card navigated to `/products/agentforce`
- `/products` and `/` still rendered their existing pages
- Desktop client width 1425, tablet 768, and mobile 390 had no horizontal overflow
- Outcome grid: 2 columns at 768, 1 column at 390. Mobile menu button stayed visible
- `npm run build --prefix client` succeeded
- `oxlint` exited 0 with the existing `PromoBar.jsx` warning only
- `GET /api/health` returned `"status": "ok"`

## Known limitations

- No product subnav inside the global header
- No autoplaying feature rotator, customer logo film, or embedded video
- Product Recommendation and Event Support share the same supporting sentence on the live page; the clone keeps that wording
- Platform “Learn more” links, most resources, and Contact us still open preview routes
- FAQ answers are shortened from the public page
