---
sidebar_position: 8
---

# Geospatial API

**Prefix**: `/api/v1/geospatial` | **File**: `backend/routers/geospatial.py`

---

## `GET /geospatial/communities`
Durham Region community centroids. Converts UTM Zone 17N → WGS84 at query time.

```json
{
  "count": 142,
  "communities": [{
    "id": 1,
    "name": "Oshawa",
    "community_type": "City",
    "municipality": "Oshawa",
    "lat": 43.8971,
    "lon": -78.8659
  }]
}
```

---

## `GET /geospatial/future-roads`
Planned roads aggregated by municipality.

```json
{
  "count": 8,
  "municipalities": [{
    "municipality": "Oshawa",
    "lat": 43.8971,
    "lon": -78.8659,
    "road_count": 14,
    "total_length_km": 28.4,
    "by_function": [{"code": "AA", "label": "Main Regional Road", "count": 3, "length_m": 8200}]
  }]
}
```

---

## `GET /geospatial/future-roads-lines`
Individual road segments as polylines (from GeoJSON file).

```json
{
  "count": 47,
  "features": [{
    "id": "road_001",
    "municipality": "Oshawa",
    "function_code": "AA",
    "function_label": "Main Regional Road",
    "length_m": 1240,
    "coordinates": [[43.8971, -78.8659], [43.9012, -78.8700]]
  }]
}
```

Used by `TrafficMap.tsx` to overlay planned infrastructure.

---

## Function Codes

| Code | Label |
|---|---|
| `AA` | Main Regional Road |
| `AE` | High-Speed Arterial |
| `BA` | Major Collector |
| `BE` | Expressway Feeder |
| `CA` | Local Collector |
| `CE` | Expressway Link |
