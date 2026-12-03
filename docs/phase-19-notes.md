# Phase 19 — Tableau Product Detail

## Reference

Reviewed the live Salesforce Tableau product page at `/analytics/tableau/` and the broader Analytics page.

## Audit result

`/products/analytics` was previously complete but implemented the broader Salesforce Analytics portfolio from Phase 17. It was not a Tableau product-detail page. Phase 19 adds Tableau-specific detail content while preserving the existing route.

## Sections implemented

- Announcement strip
- Tableau hero
- 32% productivity proof and customer logos
- What can you do with Tableau
- Capability tabs for exploration, productivity, and data agility
- Related Tableau and Data 360 products
- Three-edition pricing with currency selector
- Customer story
- Tableau Community
- Resources
- Trial, CRM Analytics, and expert conversion paths
- FAQ

## Files created

- `client/src/pages/Tableau.jsx`
- `client/src/data/tableauPage.js`
- `docs/phase-19-notes.md`

## Files modified

- `client/src/App.jsx` — route now renders Tableau
- `client/src/data/productsPage.js` — Tableau catalog description
- `README.md` — Phase 19 checklist

## Interactions

- Capability tabs switch three Tableau feature groups.
- Pricing currency selector changes edition prices and currency labels.
- FAQ accordion opens one answer at a time.
- Internal and external links use the existing route and public Tableau destinations.

## Verification

- Production build passed with 81 modules transformed.
- Vite reported only the existing JavaScript chunk-size warning.
- Oxlint passed with only the existing `PromoBar.jsx` set-state-in-effect warning.
- `/products/analytics`, `/products`, `/`, `/products/data`, `/products/slack`, and `/products/sales` returned HTTP 200.
- Backend `/api/health` returned `"status": "ok"`.
- Browser checks at 1425px, 768px, and 390px reported zero horizontal overflow.
- At each viewport, 17 images loaded and no broken images were detected.
- Capability tab switching changed the selected tab and active feature group.
- EUR currency selection changed all three edition price labels.
- The FAQ opened and closed by keyboard-accessible buttons.
- The Tableau card in `/products` navigated to `/products/analytics`.

## Known differences

- The live Tableau sub-navigation is represented through the shared global navigation.
- Some live promotional and lower-page animation and layout details are not reproduced exactly.
- Pricing is informational and follows the public sample values from the reference.
