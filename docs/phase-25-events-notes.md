# Phase 25 — Salesforce Events

## Reference research

Reference: [Salesforce Events](https://www.salesforce.com/events/), reviewed
December 2, 2026 via the official page fetch and browser. The browser displayed
the current page content; several third-party tracking requests were blocked,
but the Events page itself loaded.

The current page order is:

1. Dreamforce on-demand hero, including the 400+ session claim and a Salesforce+
   watch link.
2. Six featured/current event cards.
3. World Tour information and a signup CTA.
4. Salesforce+ on-demand content.
5. A reminder that dates may change and more events may be added.

The listed events and details observed on that date:

| Event | Date shown | City shown |
| --- | --- | --- |
| Dreamforce | On demand | San Francisco |
| World Tour New York | December 3, 2026 | New York City |
| World Tour Essentials Atlanta | December 9, 2026 | Atlanta |
| TDX | March 10-11, 2027 | San Francisco |
| Tableau Conference | Spring 2027 | San Diego |
| Connections | May 19-20, 2027 | Chicago |

Names, dates, locations, the 400+ on-demand session count, and external event
destinations were taken from the live reference. Page copy is paraphrased;
no long-form Salesforce copy, customer quotations, or official event imagery
was reproduced. The local page uses original CSS artwork instead of remote
images. Schedule details are static and time-sensitive; the official event
pages remain authoritative.

## Route and sections

- Added `/events` under the existing `MainLayout`.
- Hero introduces event participation and links to the event list and
  Dreamforce on Salesforce+.
- Featured event cards show the six verified listings and link to their
  corresponding official pages.
- Event-format cards cover live, on-demand, and hands-on participation.
- World Tour section describes learning, peer connections, and hands-on
  discovery and links to the official update form.
- Final Salesforce+ section shows the verified 400+ Dreamforce session count
  and links to Salesforce+.
- The page states that dates can change and directs visitors to the official
  event pages for current details.

No individual event detail pages, registration forms, video players, or
backend-backed event calendar were added.

## Navigation

- TDX, Connections, and More events in the Events menu now route to `/events`;
  Dreamforce and Salesforce+ menu destinations remain official external links.
- The footer Dreamforce destination now points to `/events`.
- Existing homepage Dreamforce and event-finder teaser links now point to
  `/events`. Homepage layout and content were otherwise unchanged.
- The event-specific cards and registration CTAs remain linked to the official
  event destinations.

## Files created and modified

Created:

- `client/src/pages/Events.jsx`
- `client/src/data/eventsPage.js`
- `docs/phase-25-events-notes.md`

Modified:

- `client/src/App.jsx`
- `client/src/data/navigation.js`
- `client/src/data/footer.js`
- `client/src/data/homeDeepDive.js` (event CTA destinations only)
- `README.md`
- `docs/FINAL-DELIVERY-REPORT.md`

No completed product, Pricing, Contact, Customer Stories, or Industries page
component was modified. No backend or database files changed.

## Verification

- `npm run build --prefix client`: passed; Vite reported the existing
  over-500 kB JavaScript chunk advisory (744.58 kB).
- `npm run lint --prefix client`: passed with the existing
  `PromoBar.jsx` `react(set-state-in-effect)` warning.
- `git diff --check`: passed; Windows printed line-ending conversion notices
  for existing LF files.
- Browser checked `/events` at 1425px, 768px, and 390px. Six event cards
  rendered at each width with no horizontal overflow. The page has no
  page-specific `<img>` elements; event visuals are CSS artwork.
- Homepage, `/pricing`, `/contact`, `/customer-stories`, and `/industries`
  rendered with headings during smoke checks and had no horizontal overflow.
- Desktop and mobile Events navigation opened `/events`; mobile navigation
  closed after selection. Homepage event links and the footer Dreamforce link
  were also checked.
- No local browser console errors or page errors were captured.
- Backend health was not retested for this frontend-only phase.

## Limitations

- Event listings and dates are a static snapshot of the official page on
  December 2, 2026; the page and its external links can change.
- Event registration, event details, and video playback remain on Salesforce's
  official sites. The clone does not submit registrations or stream video.
- The existing homepage webinar teaser still points to a preview because a
  webinar-detail page is outside this phase.
- The live page's customer photography is not reused; the local cards use
  original CSS artwork and therefore do not need remote-image fallbacks.
