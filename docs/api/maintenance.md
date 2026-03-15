---
sidebar_position: 4
---

# Maintenance API

**Prefix**: `/api/v1/maintenance` | **File**: `backend/routers/maintenance.py`

Manages HotList work orders, risk scoring, fleet predictions, and service recommendations.

---

## KM Enrichment

Every response enriches work order data with live odometer readings:

1. Fetch GTFS-RT VehiclePositions → map `vehicle_id → block_id`
2. Compute cumulative block distance from GTFS shape data
3. Calculate `km_late = current_km - nexttrigger`
4. `km_source = "realtime_block_days"` or `"snapshot"` (fallback)

---

## Risk Scoring

| Label | Condition | Color |
|---|---|---|
| `CRITICAL` | `km_late > 5000` OR `dayslate > 30` | Red |
| `HIGH` | `km_late > 1000` OR `dayslate > 7` | Orange |
| `MEDIUM` | Any overdue | Yellow |
| `LOW` | No issues | Green |

---

## Endpoints

### `GET /maintenance/summary`
Fleet-wide counts.

```json
{
  "total_buses": 185,
  "critical_count": 8,
  "overdue_count": 34,
  "ok_count": 143,
  "avg_km_late": 2340.5
}
```

---

### `GET /maintenance/hotlist`
All work orders sorted by urgency. Param: `limit` (1–500, default 50).

```json
[{
  "alias": "9401",
  "assetdescription": "2019 Nova LFS #9401",
  "pmdescription": "PM-A Service",
  "reportdate": "2025-11-15",
  "dayslate": 19,
  "current_km": 45230,
  "km_late": 1230,
  "km_over": 1230,
  "predicted_due_date": "2025-11-26",
  "km_source": "realtime_block_days"
}]
```

---

### `GET /maintenance/overdue`
Only overdue buses. Params: `min_days_late` (default 0), `limit` (1–500).

---

### `GET /maintenance/predict/fleet`
Risk prediction for the whole fleet. Param: `limit` (1–1000, default 200).

```json
{
  "total": 185,
  "model": "rule-based",
  "predictions": [{
    "alias": "9401",
    "risk_label": "HIGH",
    "risk_color": "orange",
    "km_late": 1230,
    "dayslate": 8,
    "pmdescription": "PM-A Service"
  }]
}
```

---

### `GET /maintenance/predict/bus/{alias}`
Risk prediction for a single bus. Returns `BusPrediction[]` (one per open work order).

---

### `GET /maintenance/bus/{alias}/model`
Bus model and service range.

```json
{ "alias": "9401", "bus_model": "Nova LFS", "bus_range": "9401-9450" }
```

---

### `GET /maintenance/recommendations`
Service recommendations with matched parts and fluids.

Params: `limit` (1–500, default 50), `only_overdue` (bool, default false)

```json
{
  "total": 34,
  "recommendations": [{
    "alias": "9401",
    "bus_model": "Nova LFS",
    "pmdescription": "PM-A Service",
    "dayslate": 19,
    "km_late": 1230,
    "risk_label": "HIGH",
    "parts": ["Oil Filter", "Air Filter"],
    "fluids": { "engine_oil": "15W-40", "trans_fluid": "Dexron VI" }
  }]
}
```
