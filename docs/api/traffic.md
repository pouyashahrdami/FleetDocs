---
sidebar_position: 5
---

# Traffic API

**Prefix**: `/api/v1/traffic` | **File**: `backend/routers/traffic.py`

---

## `GET /api/v1/traffic/delays`

Detects late buses by comparing GPS position against GTFS schedule.

**Algorithm**:
1. Fetch live positions from GTFS-RT VehiclePositions
2. Project vehicle GPS onto GTFS route shape
3. Find nearest upcoming stop
4. Compare actual time vs scheduled time (adjusted for TripUpdates offset)
5. Flag if delay > `min_delay_s`

**Params**: `min_delay_s` (int, default 180 = 3 min)

```json
{
  "count": 5,
  "delays": [{
    "vehicle_id": "9401",
    "trip_id": "trip_1234",
    "route_id": "915",
    "lat": 43.8971,
    "lon": -78.8659,
    "bearing": 270,
    "nearest_stop_id": "ST_001",
    "nearest_stop_name": "Oshawa GO Bus Terminal",
    "scheduled_time": "2025-12-05T14:35:00",
    "actual_time": "2025-12-05T14:40:30",
    "delay_s": 330,
    "delay_min": 5.5,
    "tu_adjustment_s": 0,
    "severity": "moderate",
    "trip_headsign": "Pickering GO"
  }]
}
```

**`severity`**: `moderate` (3–10 min) | `severe` (>10 min)

---

## `GET /api/v1/traffic/loading/historical`

Historical hourly ridership baseline from PRESTO tap data.

**Params**: `day_type` — `weekday` | `weekend` | `all` (default `all`)

```json
[
  { "hour": 8, "taps": 1240, "day_type": "weekday" },
  { "hour": 17, "taps": 1680, "day_type": "weekday" }
]
```

Used by `TrafficMap.tsx` to render baseline loading bands for context.
