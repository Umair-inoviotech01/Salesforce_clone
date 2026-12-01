# Phase 5 — Whole Homepage Visual QA & Refinement

Educational clone compared against live salesforce.com at ~1440 / 768 / 390.

## Main issues identified

| Priority | Issue |
|----------|--------|
| P1 | Promo bar rendered **above** the header; live order is header → promo → hero |
| P1 | Header used a placeholder SVG logo; live/footer use the public CDN wordmark |
| P1 | Promo `z-index` (60) could paint over sticky header (`z-index` 50) after reorder |
| P1 | Get Started CTA accessible name ran together (`the#1`) across the line break |
| P1 | Platform storytelling images lacked `onError` handling used elsewhere |
| P2 | Hero bottom padding created a heavier seam before the continuous demo gradient |
| P2 | FAQ heading/spacing slightly small vs live white FAQ blade |
| P2 | Below-fold CDN images appear unloaded until scroll (native `loading="lazy"`) |

No P0 broken layouts, missing sections, or horizontal overflow found.

## Fixes completed

1. **`MainLayout.jsx`** — Header then PromoBar (matches live chrome order).
2. **`Logo.jsx`** — Official `a.sfdcstatic.com` cloud wordmark (same asset as footer).
3. **`PromoBar.jsx`** — Lowered z-index so sticky header mega menus stay on top.
4. **`GetStartedCTA.jsx`** — Space before accent line for correct accessible text.
5. **`PlatformStorytelling.jsx`** — Image `onError` fallback (hide broken asset).
6. **`Hero.jsx`** — Reduced bottom padding to blend into demo gradient.
7. **`Faq.jsx`** — Slightly larger heading + vertical padding.

## Functional checks

- Desktop mega menu (Products) opens/closes
- Mobile nav open/close
- Demo tabs present
- Customer stories carousel controls present
- Deep dive resource tabs present
- FAQ multi-open accordion works
- Footer + Worldwide control present
- Preview routes still resolve (shared layout/footer)
- `/api/health` → `ok`

## Responsive checks

| Viewport | Overflow | Notes |
|----------|----------|--------|
| 1440 | None | Desktop nav + official logo |
| 768 | None (prior) | Stacked columns |
| 390 | None | Mobile nav works; FAQ usable |

Section order unchanged: Hero → Demo → Logos → Platform → Product Discovery → Values → Stories → G2 → Deep Dive → Get Started → FAQ → Footer.

## Remaining differences / limitations

- Exact Salesforce proprietary fonts (we use Outfit / Source Sans 3)
- Motion / sticky platform stack / Vidyard modals remain phase approximations
- Cookie Preferences is a preview route (not OneTrust)
- Worldwide selector is a simplified region menu
- Some CDN assets load lazily below the fold
- Decorative Get Started icons / exact card media may still differ slightly

## Timeboxed / not completed

- Pixel-perfect spacing pass on every section
- Replacing every remote asset with local mirrors
- Animation parity with live page

## Git note

Working tree remains untracked project files only (no unexpected secrets). No push performed.
