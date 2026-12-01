# Phase 4A — Homepage Hero

## What we built

Centered text hero matching the researched Salesforce homepage intro block.

## Verified reference traits

- Headline: “Get started with the **#1 AI CRM**” (`#1 AI CRM` in teal)
- Subcopy about agents, team, and data
- CTAs: Start for free (white pill) + Watch demo (ghost pill)
- Background gradient: `#022AC0` → `#066AFE`
- Centered layout; content max width ~1024px (`max-w-5xl`)
- No image/video inside this first hero block

## Assets

None. This hero is typography + gradient + CTAs only.
The product demo UI under the hero on the live site is a **separate section** (not Phase 4A).

## CTA destinations

| CTA | Destination | Notes |
| --- | --- | --- |
| Start for free | `/preview/pricing` | Temporary local route until pricing phase |
| Watch demo | Official Salesforce demo URL (external) | Real public page; opens in new tab |

## Study order

1. `components/home/Hero.jsx`
2. `pages/Home.jsx`
3. `components/ui/Button.jsx`
4. `index.css` (`bg-hero-gradient`, button variants)
