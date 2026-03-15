---
sidebar_position: 3
---

# Transit API

**Prefix**: `/api/v1/transit` | **File**: `backend/routers/transit.py`

GTFS static data plus real-time enriched features.

---

## Routes

| Endpoint | Description |
|---|---|
| `GET /routes` | All routes with color/name |
| `GET /routes/{route_id}` | Route + first 50 trips |

---

## Stops

### `GET /transit/stops`
Paginated stop list. Params: `limit` (1–2000, default 500), `offset`.

### `GET /transit/stops/nearby`
Stops within radius sorted by distance.

| Param | Required | Default | Range |
|---|---|---|---|
| `lat` | Yes | — | WGS84 latitude |
| `lon` | Yes | — | WGS84 longitude |
| `radius_m` | No | 500 | 50–5000 m |
| `limit` | No | 20 | |

Adds `distance_m` field to each stop.

### `GET /transit/stops/{stop_id}`
Stop detail + upcoming departures.

### `GET /transit/stops/vulnerability`
Health map: worst maintenance status per stop (based on serving buses).

```json
[{
  "stop_id": "ST_001",
  "stop_name": "Oshawa GO",
  "stop_lat": 43.8971,
  "stop_lon": -78.8659,
  "status": "critical",
  "worst_bus": "9401",
  "km_late": 6200
}]
```
**Status**: `ok` | `overdue` | `critical`

---

## Trips

### `GET /transit/trips/{trip_id}`
Full ordered stop sequence.

---

## Route Shape

### `GET /transit/route-shape/{route_id}`
GTFS polyline + ordered stops.

```json
{
  "route_id": "915",
  "shape_id": "shape_915_1",
  "route_color": "0072BC",
  "points": [[43.8971, -78.8659], [43.8950, -78.8700]],
  "stops": [{"stop_id": "ST_001", "stop_name": "Oshawa GO", "lat": 43.8971, "lon": -78.8659, "stop_sequence": 1}]
}
```

---

## Breakdown Simulation

### `GET /transit/breakdown/{vehicle_id}`
Simulates ripple impact if a vehicle fails — affected stops + ridership estimate.

```json
{
  "vehicle_id": "9401",
  "trip_id": "trip_1234",
  "route_id": "915",
  "affected_stops": 12,
  "estimated_passengers_affected": 340,
  "stops": [...]
}
```

---

## Maintenance Prediction

### `GET /transit/maintenance-prediction/{vehicle_id}`
Full per-vehicle prediction with weather + elevation factors.

```json
{
  "vehicle_id": "9401",
  "alias": "9401",
  "bus_type": "standard",
  "current_km": 45230,
  "km_to_next_service": -1200,
  "km_threshold": 10000,
  "estimated_daily_km": 170.4,
  "hours_limit_per_day": 19,
  "hours_elapsed_today": 8.5,
  "weather_factor": 0.9,
  "elevation_factor": 1.1,
  "predicted_maintenance_date": "2025-12-08",
  "days_until_maintenance": 3,
  "readiness_pct": 78,
  "service_urgency": "urgent",
  "weather": {"description": "light rain", "temp_c": 4.2},
  "maintenance_info": {"pmdescription": "PM-A Service", "dayslate": 12}
}
```

**Weather Factors**: Snow/ice → 0.80, Rain → 0.90, Heat >35°C → 0.90, Normal → 1.00

**Bus Hour Limits**: Electric → 6 h/day | Standard/Hybrid/Articulated → 19 h/day

**`service_urgency`**: `ok` (&gt;30 days) | `soon` (7–30 days) | `urgent` (&lt;7 days or overdue)

---

## Calendar

### `GET /transit/calendar`
Service calendar with operating days per `service_id`.
