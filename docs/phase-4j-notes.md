# Phase 4J — Frequently Asked Questions

## Verified section boundary (live salesforce.com)

After Get Started CTA, before the site footer:

1. Heading — Frequently Asked Questions
2. Four accordion items (first open by default)
3. Multiple items may stay open at once
4. Plus / minus icons toggle open state

Footer content such as “New to Salesforce?” is **not** part of this phase.

## Verified questions

1. What is Salesforce?
2. What is CRM and why do I need one?
3. What is agentic AI and how is it used in Salesforce?
4. How does Salesforce CRM help my small business grow?

## Verified vs recreated

| Item | Status |
|------|--------|
| Heading + 4 questions/answers | Verified |
| Multi-open accordion | Recreated |
| First item open by default | Recreated |
| Plus/minus icon swap | Recreated |
| Purple question titles | Recreated (`sf-purple`) |
| Inline answer links | Mapped to `/preview/...` |
| Live scroll/height animation | Approximate — show/hide with `hidden` |
| Exact Salesforce serif on questions | Approximate — project display font (Outfit) |

## Homepage order after 4J

Hero → … → G2Recognition → DeepDive → GetStartedCTA → Faq → (footer)

## Study order

1. `client/src/data/homeFaq.js`
2. `client/src/components/home/Faq.jsx`
3. `client/src/pages/Home.jsx`

## Verification (Stage 5)

| Check | Result |
|-------|--------|
| Order: DeepDive → GetStartedCTA → Faq | Pass |
| First item default open | Pass |
| Multi-open accordion | Pass |
| Independent close | Pass |
| Preview links | Pass (`/preview/...`) |
| Keyboard (focus + Space/Enter on native buttons) | Pass |
| Desktop 1440 — no horizontal overflow | Pass |
| Tablet 768 — no overflow; mobile nav available | Pass |
| Mobile 390 — no overflow; open/close nav | Pass |
| `/api/health` | `ok` |
| Console errors | None observed |

## Out of scope (later)

Footer redesign, product pages, forms, Phase 4K+.
