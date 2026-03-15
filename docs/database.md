---
sidebar_position: 4
---

# Database Schema

FleetAi uses **PostgreSQL 15+ with PostGIS**. Setup:

```bash
cd backend/database
python dbsetup.py    # Create all tables + PostGIS extension
python load_gtfs.py  # Load backend/gtfs/*.txt, populate geom columns
```

---

## GTFS Static Tables

### `routes`
| Column | Type | Description |
|---|---|---|
| `route_id` | TEXT PK | Unique route ID |
| `route_short_name` | TEXT | Bus number (e.g. "915") |
| `route_long_name` | TEXT | Full name |
| `route_type` | INT | 3 = Bus |
| `route_color` | TEXT | Hex color (no #) |
| `route_text_color` | TEXT | Text contrast color |

### `stops`
| Column | Type | Description |
|---|---|---|
| `stop_id` | TEXT PK | Unique stop ID |
| `stop_code` | TEXT | Public stop code |
| `stop_name` | TEXT | Stop name |
| `stop_lat` | FLOAT | Latitude |
| `stop_lon` | FLOAT | Longitude |
| `geom` | GEOMETRY(Point, 4326) | PostGIS point |

### `trips`
| Column | Type | Description |
|---|---|---|
| `trip_id` | TEXT PK | Unique trip ID |
| `route_id` | TEXT FK | Route |
| `service_id` | TEXT | Calendar service |
| `trip_headsign` | TEXT | Destination sign |
| `direction_id` | INT | 0 or 1 |
| `shape_id` | TEXT FK | Shape polyline |
| `block_id` | TEXT | Vehicle assignment block |
| `trip_distance_km` | FLOAT | Total distance |

### `stop_times`
| Column | Type | Description |
|---|---|---|
| `trip_id` | TEXT FK | |
| `stop_id` | TEXT FK | |
| `arrival_time` | TEXT | HH:MM:SS (may exceed 24h) |
| `departure_time` | TEXT | HH:MM:SS |
| `stop_sequence` | INT | Order within trip |

### `shapes`
| Column | Type | Description |
|---|---|---|
| `shape_id` | TEXT | Shape identifier |
| `shape_pt_lat` | FLOAT | Point latitude |
| `shape_pt_lon` | FLOAT | Point longitude |
| `shape_pt_sequence` | INT | Order |
| `shape_dist_traveled` | FLOAT | Cumulative distance (m) |

### `calendar`
| Column | Type | Description |
|---|---|---|
| `service_id` | TEXT PK | |
| `monday`–`sunday` | INT | 1 = operates |
| `start_date` | TEXT | YYYYMMDD |
| `end_date` | TEXT | YYYYMMDD |

---

## Maintenance Tables

### `pm_open_activities` — HotList
| Column | Type | Description |
|---|---|---|
| `alias` | TEXT | Bus number (e.g. "9401") |
| `assetdescription` | TEXT | Bus description |
| `pmdescription` | TEXT | Service task |
| `reportdate` | TEXT | When logged |
| `dayslate` | INT | Days past due |
| `unitslate` | FLOAT | KM past due (snapshot) |
| `lastreading` | FLOAT | Odometer at last service |
| `nexttrigger` | FLOAT | KM at which service is due |
| `unitstogo` | FLOAT | KM remaining (can be negative) |
| `frequency` | FLOAT | Service interval (km) |
| `snapshot_date` | DATE | Export date |

### `pm_services_conventional_buses`
Service spec lookup by bus range.

| Column | Description |
|---|---|
| `bus_range` | e.g. "9001-9050" |
| `bus_model` | e.g. "Nova LFS" |
| `service_a_parts` through `service_d_parts` | Parts list per service level |

### `pm_fluids`
| Column | Description |
|---|---|
| `bus_range` | Bus number range |
| `engine_oil` | Oil specification |
| `trans_fluid` | Transmission fluid |
| `hydraulic_oil` | Hydraulic fluid |
| `diff_fluid` | Differential fluid |

---

## Custom Analytics Tables

### `passengers`
YOLOv8 door-counter readings.

| Column | Type | Description |
|---|---|---|
| `vehicle_id` | TEXT | Bus ID |
| `passenger_in` | INT | Boardings since last reset |
| `passenger_out` | INT | Alightings since last reset |
| `status` | TEXT | Detection state |
| `timestamp` | TIMESTAMP | Reading time |

### `presto_ridership`
PRESTO fare-tap data (Dec 1–7 2025 sample).

| Column | Type | Description |
|---|---|---|
| `masked_esn` | TEXT | Anonymized card ID |
| `transaction_type` | TEXT | Tap type |
| `fare_class` | TEXT | Adult / Youth / Senior / PSS1 |
| `trxdate` | DATE | Transaction date |
| `trxtime` | TIME | Transaction time |
| `trxlocationid` | TEXT | Stop/reader location |

---

## Geospatial Tables

### `durham_communities`
| Column | Type | Description |
|---|---|---|
| `objectid` | INT PK | |
| `name` | TEXT | Community name |
| `community_type` | TEXT | Hamlet, Village, etc. |
| `municipality` | TEXT | e.g. "Oshawa" |
| `x` | FLOAT | UTM Zone 17N easting |
| `y` | FLOAT | UTM Zone 17N northing |

Converted to WGS84 at query time using `pyproj`.

### `future_roads`
| Column | Description |
|---|---|
| `municipal` | Municipality code |
| `function_code` | AA / AE / BA / BE / CA / CE |
| `shapestlength` | Segment length (m) |

**Function Codes**: AA = Main Regional Road, AE = High-Speed Arterial, BA = Major Collector, BE = Expressway Feeder, CA = Local Collector, CE = Expressway Link
