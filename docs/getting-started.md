---
sidebar_position: 2
---

# Getting Started

## Prerequisites

- Python 3.11+
- Node.js 20+
- PostgreSQL 15+ with PostGIS extension
- GTFS static data files in `backend/gtfs/`

## 1. Clone & Configure

```bash
git clone https://github.com/FleetAi/FleetAi.git
cd FleetAi
```

### Backend environment

```bash
cp backend/.env.example backend/.env
```

| Variable | Description |
|---|---|
| `POSTGRES_DB` | Database name |
| `POSTGRES_USER` | DB username |
| `POSTGRES_PASSWORD` | DB password |
| `Host` | DB host (e.g. `localhost`) |
| `ports` | DB port (e.g. `5432`) |
| `TripUpdates` | GTFS-RT TripUpdates feed URL |
| `VehiclePositions` | GTFS-RT VehiclePositions feed URL |
| `Alerts` | GTFS-RT Alerts feed URL |
| `API_KEY` | General API key |
| `OpenWeather` | OpenWeatherMap API key |
| `OPENAI_API_KEY` | OpenAI key (GPT-4 chat + TTS) |

### Frontend environment

```bash
# frontend/.env.local
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
OPENAI_API_KEY=sk-...
```

## 2. Database Setup

Run these **once** after initial clone:

```bash
cd backend/database
python dbsetup.py    # Create tables and PostGIS extensions
python load_gtfs.py  # Load backend/gtfs/*.txt files
```

## 3. Start the Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
# API at http://localhost:8000
# Swagger UI at http://localhost:8000/docs
```

## 4. Start the Frontend

```bash
cd frontend
npm install
npm run dev
# Dashboard at http://localhost:3000
```

## 5. Fare Camera (Optional)

Requires a physical camera or video source. Configure via env vars:

| Variable | Default | Description |
|---|---|---|
| `FARE_STREAM_TARGET_FPS` | `40` | Target streaming FPS (min 15) |
| `FARE_CAPTURE_WIDTH` | `1280` | Camera capture width |
| `FARE_CAPTURE_HEIGHT` | `720` | Camera capture height |
| `FARE_DETECT_EVERY_N_FRAMES` | `1` | Run YOLO every N frames |
| `FARE_DETECT_INPUT_MAX_WIDTH` | `640` | Max YOLO input width |

## Verify the Setup

```bash
curl http://localhost:8000/api/v1/vehicles/positions
# Should return: { "count": 47, "vehicles": [...] }
```

Then open `http://localhost:3000` to see the live fleet dashboard.
