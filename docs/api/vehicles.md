---
sidebar_position: 2
---

# Vehicles API

**Prefix**: `/api/v1/vehicles` | **File**: `backend/routers/vehicles.py`

---

## `GET /api/v1/vehicles/positions`

Live bus positions from GTFS-RT VehiclePositions feed.

```json
{
  "count": 47,
  "vehicles": [
    {
      "entity_id": "v_9401",
      "vehicle_id": "9401",
      "label": "9401",
      "lat": 43.8971,
      "lon": -78.8659,
      "speed_ms": 12.5,
      "bearing": 270,
      "route_id": "915",
      "trip_id": "trip_1234",
      "timestamp": 1710432000,
      "trip_headsign": "Oshawa GO",
      "bus_type": "standard"
    }
  ]
}
```

**`bus_type`**: `standard` | `hybrid` | `electric` | `articulated`

---

## `GET /api/v1/vehicles/trip-updates`

Trip delay updates per stop from GTFS-RT TripUpdates feed.

```json
{
  "count": 12,
  "trip_updates": [
    {
      "trip_id": "trip_1234",
      "route_id": "915",
      "vehicle_id": "9401",
      "stop_time_updates": [
        {
          "stop_id": "ST_001",
          "stop_sequence": 5,
          "arrival_delay": 180,
          "departure_delay": 180
        }
      ]
    }
  ]
}
```

---

## `GET /api/v1/vehicles/passengers`

YOLOv8 door-counter passenger readings.

**Query params**: `limit` (int, 1–500, default 50)

```json
[
  {
    "vehicle_id": "9401",
    "passenger_in": 14,
    "passenger_out": 9,
    "status": "active",
    "timestamp": "2025-12-05T14:23:00"
  }
]
```
