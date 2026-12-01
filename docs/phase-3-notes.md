# Phase 3 Notes — Global Layout & Navigation

## Architecture

- `MainLayout` wraps every page with PromoBar → Header → page content → Footer.
- Navigation/footer links are data-driven from `src/data/navigation.js`.
- Destination pages for most links are temporary `preview/*` placeholders.

## Placeholders

- Logo: educational SVG cloud + wordmark (not an official Salesforce asset file).
- Promo: demo banner text (not a real Salesforce offer).
- Login / Trailhead / Dreamforce / Trust / Help / Careers: real external URLs.
- Internal product/industry destinations: `/preview/...` until later phases.

## Study order

1. `layouts/MainLayout.jsx`
2. `data/navigation.js`
3. `components/layout/Header.jsx`
4. `DesktopNav.jsx` + `MegaMenuPanel.jsx`
5. `MobileNav.jsx`
6. `Footer.jsx`
