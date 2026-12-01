# Phase 4C — Platform Storytelling

## Verified section boundary (live salesforce.com)

After customer logos, before “Salesforce is open…” / product discovery:

1. Intro: **Salesforce powers the Agentic Enterprise** + supporting body copy
2. Layer cards (top → bottom): Platform → AIforce → Agentforce → Customer 360 → Data 360

## Verified vs recreated

| Item | Status |
|------|--------|
| Section order & headings | Verified from live homepage |
| Layer titles / summaries | Verified (or lightly shortened for layout) |
| Explore expand / secondary details | Verified pattern; details text recreated where live panel copy was incomplete |
| Blue gradient cards, stacked layout | Recreated with design-system tokens + approximate gradient |
| Product illustrations | Public Salesforce Contentful CDN URLs (hotlinked) |
| Exact motion / parallax / sticky stack | Approximate — single accordion open at a time |

## Interaction

Each layer has an Explore / Hide details control (`aria-expanded`, `aria-controls`) revealing secondary copy + CTA. Only one panel open at a time.

## Assets

Public Salesforce marketing images via `images.ctfassets.net` — see `client/src/data/homePlatform.js`. Educational use; not claimed as locally owned assets.

## Homepage order after 4C

Hero → DemoExperience → CustomerLogos → PlatformStorytelling

## Study order

1. `client/src/data/homePlatform.js`
2. `client/src/components/home/PlatformStorytelling.jsx`
3. `client/src/pages/Home.jsx`

## Out of scope (Phase 4D+)

Product grids, industries, stories, resources, FAQ, pricing.
