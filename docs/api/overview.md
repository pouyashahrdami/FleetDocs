---
sidebar_position: 1
---

# API Overview

The FleetAi backend is a **FastAPI** server. All endpoints are under `/api/v1/`.

- **Base URL**: `http://localhost:8000/api/v1`
- **Swagger UI**: `http://localhost:8000/docs` (interactive, auto-generated)
- **Frontend config**: set `NEXT_PUBLIC_API_URL` env var

## Routers

| Router | Prefix | File |
|---|---|---|
| Vehicles | `/api/v1/vehicles` | `routers/vehicles.py` |
| Transit | `/api/v1/transit` | `routers/transit.py` |
| Maintenance | `/api/v1/maintenance` | `routers/maintenance.py` |
| Traffic | `/api/v1/traffic` | `routers/traffic.py` |
| Weather | `/api/v1/weather` | `routers/weather.py` |
| Ridership | `/api/v1/ridership` | `routers/ridership.py` |
| Geospatial | `/api/v1/geospatial` | `routers/geospatial.py` |
| Fare Camera | `/api/v1/fare-camera` | `routers/fare_camera.py` |
| Chat | `/api/v1/chat` | `routers/chat.py` |

## Database Helper

All routers query the DB via `services/db.py`:

```python
from services.db import run_query, execute_query

# SELECT
rows = run_query("SELECT * FROM routes WHERE route_id = :id", {"id": "915"})
# Returns: list[dict]

# INSERT / UPDATE / DELETE
execute_query("UPDATE trips SET ... WHERE trip_id = :id", {"id": "..."})
```

Uses SQLAlchemy named params (`:name` style) — safe against SQL injection.

## GTFS-Realtime Parsing

```python
from service.Realtime import Realtime

data = Realtime(url).gtfs_realtime()
# Returns parsed protobuf as dict
# data["entity"] → list of vehicle/trip/alert entities
```

## Static File Mounts

| URL | Filesystem |
|---|---|
| `/bus-image/{filename}` | `backend/bus image/` |
| `/bus-video/{filename}` | `backend/bus footage/` |
