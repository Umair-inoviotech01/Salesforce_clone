# Phase 4I — Get Started CTA

## Verified section boundary (live salesforce.com)

After Deep Dive resource tabs, before **Frequently Asked Questions**:

1. Heading — Get started with the / #1 AI CRM (white, line break)
2. CTA — **Start a free trial** (white pill)
3. Subcopy — No credit card needed · No software to install.
4. Decorations — Agent Astro + yellow/pink spark icons

On the live site this block shares the same blue→purple gradient shell as Deep Dive.

## Verified vs recreated

| Item | Status |
|------|--------|
| Heading, CTA label, subcopy | Verified |
| White pill CTA / navy text | Recreated via shared `Button` `light` |
| Astro + spark CDN assets | Verified public hotlinks (`a.sfdcstatic.com`) |
| Shared gradient with Deep Dive | Recreated — wrapper in `Home.jsx` |
| Live free-trial opens new tab to Salesforce | Approximated — `/preview/free-trial` local placeholder |
| Scroll-in motion on decorations | Approximate — static placement (no Framer Motion) |

## Integration note (Deep Dive)

`DeepDive.jsx` no longer owns the blue→purple background. `Home.jsx` wraps **DeepDive + GetStartedCTA** in one gradient shell so the two blocks match the live continuous section. Deep Dive content/tabs are unchanged.

## Homepage order after 4I

Hero → DemoExperience → CustomerLogos → PlatformStorytelling → ProductDiscovery → Values → CustomerStories → G2Recognition → DeepDive → GetStartedCTA

## Study order

1. `client/src/data/homeGetStarted.js`
2. `client/src/components/home/GetStartedCTA.jsx`
3. `client/src/pages/Home.jsx` (shared gradient wrapper)

## Out of scope (later)

Pricing pages, product pages, forms. FAQ is Phase 4J.
