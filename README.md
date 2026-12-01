# Salesforce.com Website Clone (Educational)

Educational recreation of the public-facing [Salesforce.com](https://www.salesforce.com/) marketing website.

**This project is not affiliated with Salesforce, Inc.** It is built for learning web development with the MERN stack.

## Stack

| Layer | Technology |
| --- | --- |
| Frontend | React + Vite + React Router |
| Backend | Node.js + Express |
| Database | MongoDB + Mongoose (planned for a later phase) |

## Project structure

```
Salesforce/
├── client/          # React frontend (Vite)
├── server/          # Express API
├── docs/            # Project notes
└── package.json     # Root scripts to run both apps
```

## Prerequisites

- Node.js 18+ (tested with Node 22)
- npm 9+

## Setup

```bash
# From the project root
npm install
cd client && npm install && cd ..
cd server && npm install && cd ..
```

Copy environment examples (optional for Phase 1):

```bash
copy client\.env.example client\.env
copy server\.env.example server\.env
```

On macOS/Linux, use `cp` instead of `copy`.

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
curl http://localhost:5000/api/health
```

Expected JSON response includes `"status": "ok"`.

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

## License / disclaimer

Educational clone for learning purposes only. Salesforce names, logos, and trademarks belong to their respective owners.
