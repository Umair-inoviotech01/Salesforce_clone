# Phase 4H — Agentic Enterprise Deep Dive / Resources

## Verified section boundary (live salesforce.com)

After G2 Recognition, before **“Get started with the #1 AI CRM”**:

1. Heading — Your Agentic Enterprise deep dive starts here
2. Tablist — Learn new skills · Attend an event · See what's new
3. Bento resource cards (4 per tab) with Contentful imagery

The free-trial **Get started** CTA sits in the same blue→purple gradient shell on the live site (implemented in Phase 4I). FAQ follows after that.

## Verified vs recreated

| Item | Status |
|------|--------|
| Heading + 3 tabs + card copy | Verified |
| Card colors, badges, CTAs, images | Verified public Contentful hotlinks |
| Bento layout (`lg` 2+1 / 1+2) | Verified |
| Hover scale + arrow affordance | Recreated |
| Tab switch interaction | Recreated (click; no arrow-key roving focus) |
| Trailhead / Slack destinations | External (verified live targets) |
| Salesforce.com destinations | `/preview/...` placeholders |
| Decorative Astro / spark icons near Get Started | Out of scope (part of next CTA block) |

## Homepage order after 4H

Hero → DemoExperience → CustomerLogos → PlatformStorytelling → ProductDiscovery → Values → CustomerStories → G2Recognition → DeepDive

## Study order

1. `client/src/data/homeDeepDive.js`
2. `client/src/components/home/DeepDive.jsx`
3. `client/src/pages/Home.jsx`

## Out of scope (later)

Get started / free trial CTA, FAQ, pricing, product pages.
