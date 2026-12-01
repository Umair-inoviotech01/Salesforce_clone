# Phase 1 Notes — Project Foundation

## Decisions

- Frontend and backend live in separate packages (`client/`, `server/`).
- Root `package.json` uses `concurrently` so both apps start with `npm run dev`.
- React Router is configured with a single placeholder home route.
- Express exposes only `GET /api/health` for now.
- MongoDB is intentionally not installed yet (frontend-first through Phase 11).
- Vite proxies `/api` to the Express server during local development.

## Font / design notes

- Salesforce Sans and ITC Avant Garde are proprietary.
- Phase 2 substitutes: **Outfit** (display) + **Source Sans 3** (body).
- Full token reference: `docs/design-system.md`.
