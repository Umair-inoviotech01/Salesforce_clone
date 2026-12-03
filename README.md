# Salesforce.com Website Clone (Educational)

Educational recreation of the public-facing [Salesforce.com](https://www.salesforce.com/) marketing website.

**This project is not affiliated with Salesforce, Inc.** It is built for learning full-stack web development with React and Express.

## Stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, Vite 8, Tailwind CSS 4, React Router 7 |
| Backend | Node.js, Express 5, Mongoose |
| Database | MongoDB connection configured; application data models and persistence are not implemented |

## Project structure

```
Salesforce/
├── client/          # React frontend (Vite)
├── server/          # Express API
├── docs/            # Project notes
└── package.json     # Root scripts to run both apps
```

## Prerequisites

- Node.js 22.12+ (tested with Node 22.12)
- npm 9+

## Setup

```bash
npm run install:all
```

### Environment configuration

The examples are sufficient for local development. Copy them only when the
corresponding `.env` file does not already exist so existing local settings
aren't overwritten. Run from the project root in PowerShell:

```powershell
if (!(Test-Path client\.env)) { Copy-Item client\.env.example client\.env }
if (!(Test-Path server\.env)) { Copy-Item server\.env.example server\.env }
```

Configuration keys:

| File | Variable | Purpose |
| --- | --- | --- |
| `client/.env` | `VITE_API_URL` | Reserved API base URL (`http://localhost:5000`); current frontend pages do not call the API. |
| `server/.env` | `PORT` | Express port; defaults to `5000`. |
| `server/.env` | `CLIENT_URL` | Allowed CORS origin; defaults to `http://localhost:5175`. |
| `server/.env` | `NODE_ENV` | Optional environment label; the current API does not branch on it. |
| `server/.env` | `MONGODB_URI` | Required MongoDB connection string. The backend waits for a successful connection before starting. |

Do not commit local `.env` files or secrets. For MongoDB Atlas, percent-encode
reserved characters in the database username and password (for example, `@`
as `%40`). The backend requires a valid Atlas database user and network access
before it starts.

## Run development servers

From the project root:

```bash
npm run dev
```

This starts:

- Frontend: http://localhost:5175
- Backend: http://localhost:5000

> Note: the Vite port is set to **5175** in `client/vite.config.js` to avoid conflicts with other local apps that may already use 5173.

Or run them separately:

```bash
npm run dev:client
npm run dev:server
```

## Health check

```bash
curl.exe http://localhost:5000/api/health
```

When MongoDB is connected, the response includes `"status": "ok"` and
`"database": "connected"`. The endpoint returns HTTP 503 if the backend is
running without a database connection.

## Implemented routes

There are 23 dedicated frontend routes:

- `/` — Homepage
- `/products` — Products overview
- `/products/agentforce`
- `/products/sales`
- `/products/service`
- `/products/marketing`
- `/products/commerce`
- `/products/revenue-management`
- `/products/field-service`
- `/products/it-hr-service`
- `/products/data`
- `/products/analytics` — Tableau
- `/products/slack`
- `/products/platform`
- `/pricing`
- `/contact`
- `/customer-stories`
- `/industries`
- `/industries/automotive`
- `/events`
- `/small-business`
- `/crm`
- `/net-zero`

`/preview/*` is a generic, clearly labeled placeholder for unimplemented
destinations. It is not a dedicated page for each destination.

## Current limitations

- The navigation and footer include 70 distinct `/preview/*` destinations
  within 110 unique destinations.
  Product cards without a local detail page also lead to the generic preview.
- The product catalog contains 26 entries; 12 have dedicated local detail
  routes and 14 remain placeholders. Automotive is the only local industry
  detail page; other industry cards link to official Salesforce pages. Several
  company, individual event-detail, learning, support, legal, and regional
  destinations are also not implemented. The Events landing page links to
  official event-detail and registration pages.
- Customer Stories uses a curated static sample of 12 stories rather than a
  live or backend-driven catalog.
- Contact form validation is frontend-only. It does not submit or store data.
- The backend currently provides only `GET /api/health`; it has no business
  endpoints, authentication, data models, or application persistence.
- Mongoose connection support is configured, but the current Atlas connection
  attempt is blocked by rejected database credentials.

## Phase status

- [x] Phase 0 — Research and planning
- [x] Phase 1 — Project foundation
- [x] Phase 2 — Design system (`docs/design-system.md`)
- [x] Phase 3 — Global layout, header, navigation, footer (`docs/phase-3-notes.md`)
- [x] Phase 4A — Homepage hero (`docs/phase-4a-notes.md`)
- [x] Phase 4B — Demo experience + customer logos (`docs/phase-4b-notes.md`)
- [x] Phase 4C — Platform storytelling (`docs/phase-4c-notes.md`)
- [x] Phase 4D — Product discovery / open ecosystem (`docs/phase-4d-notes.md`)
- [x] Phase 4E — Values (`docs/phase-4e-notes.md`)
- [x] Phase 4F — Customer stories (`docs/phase-4f-notes.md`)
- [x] Phase 4G — G2 recognition (`docs/phase-4g-notes.md`)
- [x] Phase 4H — Agentic Enterprise deep dive / resources (`docs/phase-4h-notes.md`)
- [x] Phase 4I — Get started CTA (`docs/phase-4i-notes.md`)
- [x] Phase 4J — FAQ (`docs/phase-4j-notes.md`)
- [x] Phase 4K — Site footer (`docs/phase-4k-notes.md`)
- [x] Phase 5 — Whole homepage visual QA & refinement (`docs/phase-5-qa-report.md`)
- [x] Phase 6 — Git checkpoint (`cd25b0a`)
- [x] Phase 7 — Products overview page (`docs/phase-7-notes.md`)
- [x] Phase 8 — Agentforce product detail (`docs/phase-8-notes.md`)
- [x] Phase 9 — Sales product detail (`docs/phase-9-notes.md`)
- [x] Phase 10 — Service product detail (`docs/phase-10-notes.md`)
- [x] Phase 11 — Marketing product detail (`docs/phase-11-notes.md`)
- [x] Phase 12 — Commerce product detail (`docs/phase-12-notes.md`)
- [x] Phase 13 — Revenue Cloud product detail (`docs/phase-13-notes.md`)
- [x] Phase 14 — Field Service and Operations (`docs/phase-14-notes.md`)
- [x] Phase 15 — IT & HR Service / IT Service Cloud (`docs/phase-15-notes.md`)
- [x] Phase 16 — Data 360 (`docs/phase-16-notes.md`)
- [x] Phase 17 — Tableau Analytics (`docs/phase-17-notes.md`)
- [x] Phase 18 — Slack (`docs/phase-18-notes.md`)
- [x] Phase 19 — Tableau product detail (`docs/phase-19-notes.md`)
- [x] Phase 20 — Salesforce Platform (`docs/phase-20-notes.md`)
- [x] Phase 21 — Salesforce Website Sitemap & Route Audit (`docs/phase-21-sitemap-and-route-audit.md`)
- [x] Phase 22 — Salesforce Pricing & Contact Pages (`docs/phase-22-pricing-notes.md`)
- [x] Phase 23 — Salesforce Customer Stories (`docs/phase-23-customer-stories-notes.md`)
- [x] Phase 24 — Final delivery, Industries overview & Automotive (`docs/FINAL-DELIVERY-REPORT.md`, `docs/phase-24-industries-notes.md`)
- [x] Phase 25 — Salesforce Events landing page (`docs/phase-25-events-notes.md`)
- [x] Phase 26 — Small Business, CRM and Net Zero (`docs/phase-26-notes.md`)

## License / disclaimer

Educational clone for learning purposes only. Salesforce names, logos, and trademarks belong to their respective owners.
