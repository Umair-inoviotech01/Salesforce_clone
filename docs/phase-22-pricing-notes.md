# Phase 22 — Salesforce Pricing & Contact Pages

## Official reference findings

References reviewed:

- [Salesforce Pricing](https://www.salesforce.com/pricing/)
- [Salesforce Contact](https://www.salesforce.com/form/contact/contactme/)

The Contact URL redirected to Salesforce's current `/company/contact-us/` page. Its lead message is “How would you like to contact Salesforce?” and the page offers a request-a-call form, phone contact, help/support, a free-trial option, global offices, and account-management information.

The Pricing overview is organized around product pricing by role and industry. It promotes Salesforce Max Edition and links to product-specific pricing pages rather than publishing one universal set of prices. It also features the Flex Credit Pricing Calculator, Salesforce Digital Wallet, FAQs, and next-step actions. Current product prices and contract terms are product-specific and can change, so this page does not invent or hard-code them.

The official page's calculator and Digital Wallet image URLs returned failed image loads during inspection. These cards are therefore rendered as text and links without those broken image references. The pricing hero image was verified with the image service's supported `resize` query.

## Routes and implementation

- `/pricing` — Salesforce Product Pricing
- `/contact` — Contact Salesforce

The pages use the shared application layout, header, promotional bar, footer, and design system. Pricing links connect to current Salesforce pricing destinations; overview links use existing local product routes where available. Contact and pricing navigation/footer links now use the new local routes.

## Sections and interactions

### Pricing

- Product pricing directory organized by role
- Industry pricing directory
- Salesforce Max Edition promotional panel
- Flex Credit Pricing Calculator and Digital Wallet information cards, linking to their official destinations
- Expandable FAQ accordion with `aria-expanded` and associated answer panels
- Free CRM, request-a-call, and newsletter next steps

No product prices are presented as fixed values. Where relevant, pricing cards link to Salesforce's current product pricing pages.

### Contact

- Contact hero and inquiry options for phone, support, and a free trial
- Request-a-call form with required-field and email validation
- Focusable error summary, linked field errors, and inline invalid state
- Global office and account-management information
- Pricing cross-link and Privacy Statement link

The form performs frontend validation only. It does not submit or store data and explicitly tells the user to use Salesforce's official form. Country/region is represented by a text input and the phone field does not reproduce Salesforce's separate country-code selector.

## Files created and modified

Created:

- `client/src/data/pricingPage.js`
- `client/src/data/contactPage.js`
- `client/src/pages/Pricing.jsx`
- `client/src/pages/Contact.jsx`
- `docs/phase-22-pricing-notes.md`

Modified:

- `client/src/App.jsx`
- `client/src/data/navigation.js`
- `client/src/data/footer.js`
- `README.md`

## Verification

- Frontend production build: passed. Vite reports the existing main JavaScript chunk exceeds its 500 kB advisory threshold.
- Frontend lint: passed with one existing `react(set-state-in-effect)` warning in `client/src/components/layout/PromoBar.jsx`; no Phase 22 lint warning was reported.
- Browser route check: `/`, `/products`, `/products/agentforce`, `/products/sales`, `/products/service`, `/products/marketing`, `/products/commerce`, `/products/revenue-management`, `/products/field-service`, `/products/it-hr-service`, `/products/data`, `/products/slack`, `/products/analytics`, `/products/platform`, `/pricing`, and `/contact` rendered with their expected primary headings.
- Responsive check: Pricing and Contact were checked at 1425px, 768px, and 390px browser widths. No horizontal overflow was detected.
- Images: Pricing images loaded in the browser; no broken images were detected on the tested route set.
- Pricing interaction: FAQ accordion expanded and collapsed with the expected `aria-expanded` changes.
- Contact interaction: blank submission showed eight required-field errors; invalid email was rejected; valid data displayed the frontend-only/no-submission status.
- Backend health: `http://localhost:5000/api/health` could not be reached because no service was listening on port 5000 during verification.

## Limitations

- Current product pricing details and the Flex Credit calculator remain official Salesforce destinations rather than local reproductions.
- The Contact page intentionally does not transmit form data. Its contact form is a frontend-only demonstration.
- Contact country/region and phone controls are simplified compared with Salesforce's live form.
- The backend health endpoint was unavailable during verification; no backend changes were made.
