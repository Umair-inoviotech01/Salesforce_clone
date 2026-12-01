# Phase 4D — Product Discovery (Open Ecosystem)

## Verified section boundary (live salesforce.com)

After platform storytelling (Data 360), before **“We believe values create value”**:

1. Intro — **Salesforce is open to every human, agent, and platform**
2. Headless Toolkit panel — Bring Salesforce… + AI logos + BUILD/DEPLOY/GOVERN + BACA quote
3. AgentExchange — Everything your agents need… + partner logos + IDC quote

## Verified vs recreated

| Item | Status |
|------|--------|
| Headings, summaries, CTAs, capability copy | Verified |
| AI + partner logo assets (Contentful CDN) | Verified public hotlinks |
| Blue wash intro + deep gradient panel | Recreated from measured CSS gradients |
| Headless side media | Approximate — Vidyard poster image (no video player) |
| Quote wording | Verified; minor cleanup of duplicated “our teams” phrasing |
| Tabs / carousel / filters | None on reference — static layout |

## Links (temporary preview routes)

Documented in `client/src/data/homeProductDiscovery.js`:

- `/preview/products/headless`
- `/preview/products/agentexchange`
- `/preview/products/integrations/{slug}`
- `/preview/customers/baca-systems`

Live AgentExchange destination is external (`agentexchange.salesforce.com`); clone uses preview routes until later phases.

## Homepage order after 4D

Hero → DemoExperience → CustomerLogos → PlatformStorytelling → ProductDiscovery

## Study order

1. `client/src/data/homeProductDiscovery.js`
2. `client/src/components/home/ProductDiscovery.jsx`
3. `client/src/pages/Home.jsx`

## Out of scope (later)

Values, customer stories, industry discovery, FAQ, pricing, standalone product pages.
