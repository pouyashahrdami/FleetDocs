---
sidebar_position: 3
---

# Architecture

## System Diagram

```
┌──────────────────────────────────────────────────────┐
│                  Frontend (Next.js 16)                │
│  ┌────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │  Pages     │  │  Components  │  │  lib/api.ts  │  │
│  │  /vehicles │  │  FleetMap    │  │  typed fetch │  │
│  │  /traffic  │  │  TrafficMap  │  │  wrappers    │  │
│  │  /maint.   │  │  BusListPanel│  └──────────────┘  │
│  │  /chat     │  │  CommandPal. │                     │
│  └────────────┘  └──────────────┘                     │
│  ┌──────────────────────────────────────────────────┐ │
│  │  Next.js API Routes (server-side)                │ │
│  │  /api/tts            → OpenAI TTS (nova)         │ │
│  │  /api/realtime/session → OpenAI Realtime token   │ │
│  └──────────────────────────────────────────────────┘ │
└───────────────────────┬──────────────────────────────┘
                        │ HTTP/REST
                        ▼
┌──────────────────────────────────────────────────────┐
│              Backend (FastAPI Python)                 │
│  main.py → registers all routers under /api/v1/      │
│                                                      │
│  /vehicles    → vehicles.py   (GTFS-RT positions)   │
│  /transit     → transit.py    (GTFS static, shapes) │
│  /maintenance → maintenance.py(HotList, predictions)│
│  /traffic     → traffic.py    (delays, loading)     │
│  /weather     → weather.py    (OpenWeatherMap)      │
│  /ridership   → ridership.py  (PRESTO analytics)    │
│  /geospatial  → geospatial.py (communities, roads)  │
│  /fare-camera → fare_camera.py(YOLO WebSocket)      │
│  /chat        → chat.py       (GPT-4 tool agent)    │
│                                                      │
│  services/db.py       → SQLAlchemy singleton        │
│  service/Realtime.py  → GTFS-RT protobuf parser     │
│  api/OpenWeather.py   → Weather API wrapper         │
│  fare_detection/      → YOLOv8 + state machine      │
└──────────┬───────────────────────────┬───────────────┘
           │                           │
           ▼                           ▼
┌──────────────────┐    ┌──────────────────────────────┐
│ PostgreSQL       │    │  External Services            │
│ + PostGIS        │    │                              │
│                  │    │  GTFS-RT feeds (DRT):        │
│ routes, stops,   │    │  • VehiclePositions          │
│ trips, shapes,   │    │  • TripUpdates               │
│ stop_times,      │    │  • Alerts                    │
│ calendar         │    │                              │
│                  │    │  OpenWeatherMap API          │
│ pm_open_activ.   │    │  OpenAI GPT-4 API            │
│ passengers       │    │  OpenAI TTS / Realtime API   │
│ presto_ridership │    └──────────────────────────────┘
│ durham_communits │
│ future_roads     │
└──────────────────┘
```

## Key Data Flows

### Maintenance KM Enrichment
1. `maintenance.py` loads `pm_open_activities` rows from DB
2. Fetches GTFS-RT VehiclePositions → maps `vehicle_id → block_id`
3. Computes cumulative block distance from GTFS shape data
4. Calculates live `km_late = current_km - nexttrigger`
5. Falls back to snapshot `unitslate` if no RT vehicle match

### AI Chat Tool Loop
1. Frontend POSTs `{ message, history }` to `/api/v1/chat/message`
2. GPT-4 receives system prompt + 7 available tools
3. GPT-4 calls tools (maintenance, ridership, weather, etc.) iteratively
4. Tool results are fed back until GPT-4 produces a final text response
5. Response includes optional `exports` array for generated files

### Fare Camera Pipeline
1. Create session: `POST /api/v1/fare-camera/session`
2. Open WebSocket: `ws://.../ws/{session_id}`
3. Client streams JPEG frames as binary WS messages
4. Server: `FareProcessor` runs YOLOv8 + pose + `state_machine.py`
5. Server returns annotated JPEG + JSON events (evasion alerts)

## Risk Scoring Model

Rule-based (deterministic, explainable):

| Label | Condition | Color |
|---|---|---|
| CRITICAL | `km_late > 5000` OR `dayslate > 30` | Red |
| HIGH | `km_late > 1000` OR `dayslate > 7` | Orange |
| MEDIUM | Any overdue | Yellow |
| LOW | No issues | Green |

## Why These Choices?

| Decision | Reason |
|---|---|
| FastAPI | Async-native, auto-generates OpenAPI docs at `/docs` |
| PostgreSQL + PostGIS | GTFS fits naturally in relational tables; PostGIS enables spatial queries |
| Next.js API Routes | Keep `OPENAI_API_KEY` server-side — never exposed to browser |
| Rule-based risk model | Deterministic + explainable vs black-box ML |
