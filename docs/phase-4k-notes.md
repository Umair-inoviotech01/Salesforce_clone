# Phase 4K — Site Footer

## Verified reference (salesforce.com `hgf-footer`)

Footer begins after FAQ. Structure:

1. **Upper footer** (light / white)
   - Official cloud wordmark logo
   - Social icons (Facebook → X/Twitter → LinkedIn → Instagram → YouTube → TikTok)
   - Phone text: `Call us at 1-800-664-9073`
   - Three columns: New to Salesforce? · About Salesforce · Popular Links
2. **Bottom legal bar** (navy `#032D60` / `sf-navy`)
   - Worldwide globe selector
   - Legal links
   - Copyright + Salesforce Tower address

No curved wave transition verified in the current component; none added.

## Link groups (verified labels)

### New to Salesforce?
What is CRM?, Agentic Enterprise, Digital Marketing, Customer Service Software, Email Marketing, Ecommerce, Artificial Intelligence, AI Agents, SaaS

### About Salesforce
What is Salesforce?, Newsroom, Customer Success, Blog, Careers, Trust, Sustainability, Investors

### Popular Links
Salesforce Login, New Release Features, Find or Become a Partner, Dreamforce, Salesforce+, CRM Software, All Cloud Products, Product Pricing, Newsletter Sign-Up

### Legal bar
Legal, Terms of Service, Privacy Information, Responsible Disclosure, Trust, Contact, Cookie Preferences, Your Privacy Choices

## Assets

| Asset | Source |
|-------|--------|
| Footer logo SVG | `https://a.sfdcstatic.com/shared/images/c360-nav/salesforce-with-type-logo.svg` (public Salesforce CDN) |
| Social icons | Inline SVGs in `Footer.jsx` |
| Privacy choices icon | Approximate inline SVG |

## Files

| File | Change |
|------|--------|
| `client/src/data/footer.js` | Created — brand, columns, social, legal, regions |
| `client/src/components/layout/Footer.jsx` | Replaced Phase 3 generic footer |
| `client/src/data/navigation.js` | Removed old `footerNav` |
| `README.md` | Phase 4K checklist |
| `docs/phase-4k-notes.md` | This file |

`MainLayout.jsx` still mounts a single `<Footer />` — no duplicate footer.

## Worldwide selector

Simple disclosure toggle listing Americas / EMEA / Asia Pacific regions. Region destinations use `/preview/region/...` placeholders (except United States → `/`). Not a full locale switcher.

## Approximations

- Cookie Preferences → `/preview/cookie-preferences` (live uses OneTrust `#`)
- Most content links → `/preview/...`
- Social icon artwork is simplified vs live icon font
- No decorative top wave
- Educational disclaimer line kept under copyright

## Verification

| Check | Result |
|-------|--------|
| Single footer after FAQ | Pass |
| Desktop 1440 — no overflow | Pass |
| Tablet 768 — stacked columns, no overflow | Pass |
| Mobile 390 — no overflow; mobile nav works | Pass |
| Worldwide toggle + region links | Pass |
| Social + phone + legal links present | Pass |
| `/api/health` | `ok` |

## Study order

1. `client/src/data/footer.js`
2. `client/src/components/layout/Footer.jsx`
3. `client/src/layouts/MainLayout.jsx`
