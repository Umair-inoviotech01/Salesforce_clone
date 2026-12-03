# Phase 18 — Slack

## Reference

The live Salesforce Slack page was reviewed for section order, current messaging, assets, links, statistics, and FAQ content.

## Route

`/products/slack`

## Sections implemented

- Slack announcement strip
- Slack and Salesforce hero
- Customer logo strip
- Getting-started cards
- What's New carousel-style controls
- Slack and Salesforce cloud cards
- More ways to work in Slack
- ROI and productivity statistics
- Microsoft Teams comparison
- Resources
- Conversion paths
- FAQ accordion

## Files created

- `client/src/pages/Slack.jsx`
- `client/src/data/slackPage.js`
- `docs/phase-18-notes.md`

## Files modified

- `client/src/App.jsx`
- `client/src/data/productsPage.js`
- `client/src/data/navigation.js`
- `README.md`

## Verification

### Build and lint

- Client production build passed with 81 modules transformed.
- Vite reported only the existing JavaScript chunk-size warning.
- Oxlint passed with only the existing `PromoBar.jsx` set-state-in-effect warning.

### Routes and runtime

- `/products/slack` returned HTTP 200.
- `/products`, `/`, `/products/analytics`, and `/products/data` remained available.
- Backend `/api/health` returned `"status": "ok"`.

### Browser checks

- Verified at 1425px, 768px, and 390px.
- No horizontal overflow was detected at any width.
- The Slack hero remained readable and the mobile header exposed "Open navigation."
- Checked 31 loaded images; no broken images were detected.
- The What's New Previous/Next controls changed the displayed update cards.
- The Slack FAQ opened through an accessible button.
- Clicking Slack in the Products catalog resolved to `/products/slack`.

## Known differences

- The live page includes Salesforce Page Builder sub-navigation and additional animated surfaces. This phase reuses the shared clone header and reproduces the main page sections.
- The What's New experience uses three visible cards with Previous/Next controls rather than the live Page Builder's exact carousel implementation.
- The live customer logo strip is represented with available public Salesforce assets.
- FAQ answers are concise recreations of the live public content.
