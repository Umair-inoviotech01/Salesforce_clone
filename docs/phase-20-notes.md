# Phase 20 — Salesforce Platform

## Official reference findings

Reviewed the live [Salesforce Platform page](https://www.salesforce.com/platform/) on December 2, 2026. Its current framing is the trusted, open, unified platform for an Agentic Enterprise. The observed content order is:

1. AIforce announcement banner.
2. Agentic Enterprise hero with a Watch now video.
3. Meet the Salesforce Platform: expandable Agentforce, Data 360, Customer 360, and Slack cards.
4. Ten linked capability cards: AI Agents; Metadata & Data; Integration & Automation; Security, Privacy & Compliance; Analytics & Insights; Applications; DevOps; Websites & Custom Apps; Ecosystem; Infrastructure.
5. CIO trust headline, customer-company logo strip, and an Indeed customer story.
6. CIO architecture guide and State of IT report.
7. Developer Center, Salesforce APIs, and Code Samples.
8. Trailblazer Community, Trailhead, and Dreamforce.
9. Developer free-trial CTA, followed by Salesforce's global footer.

The reference does not show a separate “Latest Salesforce Platform updates” card section. The AIforce banner and expandable hero changelog are the current update entry points. The changelog contains four dated items: Data 360 Clean Rooms (February 2026), Slackbot (January 2026), and two Developer updates (December 2025), plus a “See all releases” link.

## Route and navigation

- Implemented page route: `/products/platform`
- The route, Products catalog item, and Products navigation entry already existed and pointed to this path, so no duplicate catalog item or navigation change was needed.

## Files created or updated for Phase 20

- `client/src/pages/Platform.jsx` — page sections, links, responsive layouts, expandable product cards and changelog, and Watch now video dialog.
- `client/src/data/platformPage.js` — current reference copy, changelog updates, destinations, and Salesforce image assets.
- `docs/phase-20-notes.md` — findings, verification, and limitations.

`README.md` already lists Phase 20 in its progress checklist.

## Sections implemented

- AIforce announcement and Agentic Enterprise hero.
- Meet the Salesforce Platform with Agentforce, Data 360, Customer 360, and Slack.
- Expandable hero changelog with four dated updates and a link to all releases.
- All ten live platform capability cards.
- CIO trust/customer proof, company logos, and Indeed quote.
- Architecture guide and State of IT report.
- Developer Center, Salesforce APIs, Code Samples.
- Trailblazer Community, Trailhead, Dreamforce, and developer trial CTA.
- Shared project header, promotional bar, and footer.

## Interactions

- Pillar cards expand and collapse with accessible `aria-expanded` and associated regions.
- The hero changelog opens and closes accessibly and links to the four current updates and all releases.
- Watch now opens the reference's Salesforce Vidyard video in an accessible dialog; the close button and Escape both dismiss it.
- Internal pillar and capability links use existing clone routes where available.
- The Indeed proof CTA opens the customer story.

## Verification

- Production build: passed; Vite reports a large-chunk advisory (about 652 kB main JS bundle).
- Lint: completed with one existing `react(set-state-in-effect)` warning in `client/src/components/layout/PromoBar.jsx`; no Platform lint warning.
- Browser route: `/products/platform` returned HTTP 200 and rendered the Salesforce Platform heading.
- Regression routes `/`, `/products`, `/products/agentforce`, `/products/sales`, `/products/service`, `/products/data`, `/products/slack`, and `/products/analytics` each returned HTTP 200 and rendered an H1.
- Responsive overflow checks at 1440, 768, and 390 px: no horizontal overflow.
- Platform images: 19 images checked after eager loading; zero failures or pending loads.
- Interaction checks: changelog opened and closed with all four update links; Data 360 panel expanded; Watch now opened the matching Vidyard video, and both its close button and Escape dismissed the dialog.
- Backend `/api/health`: HTTP 200, status `ok`.

## Remaining limitations

- The changelog's original animation, animated logo strip, and bottom swipeable “Explore” layer visual are not reproduced; the changelog itself and its links are functional.
- Salesforce-hosted resources and the hero video require a network connection.
- Existing clone-wide promotional bar and footer remain shared components and may differ from the live Salesforce site.
