# Phase 4F — Customer Stories

## Verified section boundary (live salesforce.com)

After Values / Pledge, before **“Salesforce recognized as a Leader across 397 G2 Grid® Reports”**:

1. Heading — Meet the customers who are building their **Agentic Enterprise**
2. Horizontal story carousel (8 verified customer stories)
3. Controls — Pause/Play, Previous, Next (autoplay on reference)

## Verified vs recreated

| Item | Status |
|------|--------|
| Heading + 8 story titles | Verified |
| Soft blue `#90D0FE` background | Verified (`sf-soft-blue`) |
| Portrait → landscape responsive card sizes | Recreated from live Tailwind classes |
| Vidyard posters + Contentful logos | Verified public hotlinks |
| Autoplay + pause/prev/next | Recreated (≈4.5s interval estimated) |
| Live Vidyard video modal on card click | Approximate — cards link to `/preview/customers/{slug}` |
| Infinite duplicated track | Approximate — single track with wrap-around index |

## Links (temporary preview routes)

Documented in `client/src/data/homeCustomerStories.js`.

## Homepage order after 4F

Hero → DemoExperience → CustomerLogos → PlatformStorytelling → ProductDiscovery → Values → CustomerStories

## Study order

1. `client/src/data/homeCustomerStories.js`
2. `client/src/components/home/CustomerStories.jsx`
3. `client/src/pages/Home.jsx`

## Out of scope (later)

G2 leader section, resources, FAQ, pricing, standalone story pages.
