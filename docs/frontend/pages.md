---
sidebar_position: 2
---

# Pages

All pages live in `frontend/app/` using the Next.js App Router.

---

## Overview — `/`
Fleet-wide KPI dashboard. Shows critical/overdue counts (animated), weather summary, and quick navigation cards.

---

## Fleet Map — `/vehicles`
**Components**: `FleetMap`, `BusListPanel`, `CommandPalette`

- Real-time bus positions from `/api/v1/vehicles/positions`
- Buses colored: red (critical), orange (overdue), green (ok)
- Click a bus → pan/zoom + show maintenance details popup
- Selected bus draws route polyline from `/api/v1/transit/route-shape/{route_id}`
- Sidebar (`BusListPanel`) for search/filter
- `Cmd+K` / `Ctrl+K` opens command palette

---

## Traffic — `/traffic`
**Component**: `TrafficMap`

- Delay markers: orange (moderate >3 min), red (severe >10 min)
- Historical loading baseline bands (weekday vs weekend)
- Future road infrastructure overlay
- Toggle between delay view and loading view

---

## Maintenance — `/maintenance`
**Component**: `MaintenanceWorkOrdersTable`

- Sortable work order table with risk badges
- KM late and days late columns
- Fleet risk predictions from `/api/v1/maintenance/predict/fleet`
- Parts/fluids recommendations
- Filter to overdue-only

---

## Ridership — `/ridership`
- Total taps, unique cards, pass vs e-purse breakdown
- Hourly peak chart (Recharts bar)
- Daily trend line
- Fare class breakdown (Adult / Youth / Senior / PSS1)

---

## Transit — `/transit`
- Route list with colors
- Stop search + nearby finder
- Route shape map preview
- Trip stop sequence viewer
- Stop departure board

---

## Fare Camera — `/fare-camera`
- Creates detection session via `POST /api/v1/fare-camera/session`
- WebSocket frame streaming + annotated results
- ROI drag-to-draw
- Detection toggles (on/off, tracking viz, backend vs browser capture)
- Session summary: boardings, evasions, evasion rate

---

## Chat — `/chat`
- GPT-4 conversational interface
- AI auto-calls backend tools for real data
- Markdown-rendered responses
- Download buttons for Excel/Word reports
- Voice input via OpenAI Realtime API (WebRTC)
- TTS playback via `lib/tts.ts`

---

## Kiosk — `/kiosk`
Simplified public display for passenger screens. Large-format upcoming departures, service alerts, live time.

---

## Next.js API Routes (Server-Side)

### `POST /api/tts`
Proxies to OpenAI TTS model (`tts-1`, voice `nova`).
- Request: `{ text: string }`
- Response: `audio/mpeg`

### `GET /api/realtime/session`
Creates ephemeral OpenAI Realtime API token for WebRTC voice.
- Response: `{ client_secret: { value: string }, ... }`
