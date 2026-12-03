# Phase 16 — Data 360

## Reference findings

The public page title is **Data 360 (Formerly Data Cloud)**. The live headline is **Give every human and AI agent trusted enterprise context.** The older “Activate Trusted Data Everywhere” line is not the current hero.

Data 360 is positioned as the evolution of Data Cloud: enterprise data becomes context for people and AI agents, including zero-copy access so data does not have to be moved.

## Route

`/products/data`

The products list already used the slug `data`.

## Section order

1. Page announcement for Data 360 Headless
2. Hero
3. Close the gap between data and action (seven-card carousel)
4. Capability tabs: Headless Data Platform, Agent Context Engine, CDP
5. Trusted organizations logo strip and customer stories
6. Forrester and Gartner recognition
7. Datablazer community
8. Zero-copy partners: Snowflake, Databricks, Google BigQuery, AWS
9. Resources
10. Talk to an expert and get started
11. FAQ

## Files created

- `client/src/pages/Data360.jsx`
- `client/src/data/data360Page.js`
- `docs/phase-16-notes.md`

## Files modified

- `client/src/App.jsx` — route `products/data`
- `client/src/data/productsPage.js` — Data 360 card and the data highlight
- `client/src/data/navigation.js` — Data menu item **Data 360** only
- `client/src/data/employeeServicePage.js` — related Data 360 link
- `client/src/data/homePlatform.js` — Explore Data 360 destination
- `README.md` — Phase 16 checklist

Connectivity and Data Security & Privacy stay on preview routes.

## Interactions

- The seven-card carousel uses Previous and Next.
- Capability tabs swap the numbered list and image. Left and right arrow keys move between tabs.
- The logo strip advances every four seconds. Pause and Play stop and restart it.
- Customer stories use Previous and Next.
- The FAQ opens one answer at a time.
- CTAs open the public Salesforce pages.

## Assets

Images are public files on `wp.sfdcdigital.com`: the keynote thumbnail, feature illustrations, partner and AI-surface logos, FedEx, Heathrow, Pacers, UChicago, and MIMIT story images, Forrester and Gartner graphics, the Datablazer image, and resource covers. A failed image hides itself.

## Verification

- `/products/data` loads. The products card href is `/products/data` and opened that page.
- CDP tab selected, the gap carousel reached 2 of 7, the story carousel showed Heathrow, Pause became Play, and the data-modeling FAQ expanded.
- 21 content images loaded. None of those had a natural width of 0.
- No horizontal overflow at client widths 1425, 768, and 390.
- At 390, Open navigation became Close navigation.
- Homepage heading: Get started with the #1 AI CRM.
- Products overview heading: The #1 CRM.
- Agentforce, Sales, Service, Marketing, Commerce, Revenue Management, Field Service, and IT & HR Service each rendered their own heading.
- The IT & HR Service Data 360 card now points at `/products/data`.
- Client build succeeded (77 modules). Vite noted that the JavaScript chunk is larger than 500 kB (`index-DlHxnfJh.js`, 593.66 kB).
- oxlint exited 0. The only warning is the existing one in `PromoBar.jsx`.
- `GET /api/health` returned `"status": "ok"` at `2026-12-02T00:14:34.157Z`.

## Known differences

- The live “Get activated now” control is a hash link. Here it opens the public Data 360 contact page.
- The first card under Agent Context Engine and under CDP repeats the Snowflake sentence on the live page. That sentence is kept.
- The public MIMIT story button points at the UChicago Medicine story. The clone uses that same URL.
- Join now uses the public Datablazer destination, which is the Salesforce data blog.
- FAQ answers are shortened.
- The logo strip shows the AI and app marks published on the page, six at a time.

## Beginner notes

`App.jsx` maps `/products/data` to `Data360`, inside `MainLayout`.

`data360Page.js` holds the headlines, cards, image URLs, and FAQ answers. The page reads that file.

`capabilityId` is one string. The visible tab is the capability with that id. Arrow keys change the string.

`logosPaused` decides whether a timer moves `logoIndex`. Pause sets the flag. The timer is cleared when the flag is true or when the page unmounts.

Study `App.jsx`, then `data360Page.js`, then the tab list and the logo timer in `Data360.jsx`.

## Recommended next phase

Tableau, researched from the live page. The products slug is `analytics`. That page was not started.
