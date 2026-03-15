---
sidebar_position: 4
---

# API Client

**File**: `frontend/lib/api.ts`

Typed TypeScript fetch wrappers for all backend endpoints. Always import from here — never call `fetch()` directly.

## Base URL

```ts
const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000/api/v1'
```

---

## `vehicles`

```ts
await vehicles.positions()
// { count: number, vehicles: VehiclePosition[] }

await vehicles.tripUpdates()
// TripUpdate[]

await vehicles.passengers(limit?: number)
// PassengerCount[]
```

---

## `transit`

```ts
await transit.routes()                              // Route[]
await transit.allStops(limit?, offset?)             // Stop[]
await transit.nearbyStops(lat, lon, radius?, limit?) // Stop[] + distance_m
await transit.stopDetail(stop_id)                   // Stop + { departures }
await transit.stopVulnerability()                   // StopVulnerability[]
await transit.breakdownImpact(vehicle_id)           // BreakdownImpact
await transit.routeShape(route_id)                  // RouteShape
await transit.maintenancePrediction(vehicle_id)     // MaintenancePrediction
```

---

## `maintenance`

```ts
await maintenance.summary()                          // MaintenanceSummary
await maintenance.hotlist(limit?)                    // WorkOrder[]
await maintenance.overdue(min_days?, limit?)         // OverdueVehicle[]
await maintenance.predictFleet(limit?)               // FleetPredictionResponse
await maintenance.predictBus(alias)                  // BusPrediction[]
await maintenance.busModel(alias)                    // BusModelInfo
await maintenance.recommendations(limit?, overdue?)  // MaintenanceRecommendationResponse
```

---

## `ridership`

```ts
await ridership.summary()   // RidershipSummary
await ridership.byHour()    // HourlyTap[] [{ hour, taps }]
await ridership.byDate()    // DailyTap[]  [{ date, taps, period_pass, e_purse }]
```

---

## `weather`

```ts
await weather.current()   // CurrentWeather
await weather.forecast()  // ForecastDay[]
```

---

## `geospatial`

```ts
await geospatial.communities()      // CommunitiesResponse
await geospatial.futureRoads()      // FutureRoadsResponse
await geospatial.futureRoadLines()  // FutureRoadLinesResponse
```

---

## `trafficApi`

```ts
await trafficApi.delays(min_delay_s?)          // DelaysResponse
await trafficApi.historicalLoading(day_type?)  // HourlyLoading[]
```

---

## `chat`

```ts
await chat.message(message, history)  // ChatResponse { response, exports }
chat.exportUrl(exportId)              // Download URL string
```

---

## Key Types

```ts
type VehiclePosition = {
  vehicle_id: string; label: string
  lat: number; lon: number
  speed_ms: number; bearing: number
  route_id: string; trip_id: string
  trip_headsign: string; timestamp: number
  bus_type: 'standard' | 'hybrid' | 'electric' | 'articulated'
}

type WorkOrder = {
  alias: string; pmdescription: string
  dayslate: number; km_late: number
  km_source: 'snapshot' | 'realtime_block_days'
  predicted_due_date: string
}

type BusPrediction = {
  alias: string
  risk_label: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'
  risk_color: 'red' | 'orange' | 'yellow' | 'green'
  km_late: number; dayslate: number
}

type ChatMessage = { role: 'user' | 'assistant'; content: string }
type ChatExport  = { export_id: string; filename: string; type: 'excel' | 'word' }
```
