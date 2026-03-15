---
sidebar_position: 6
---

# Weather API

**Prefix**: `/api/v1/weather` | **File**: `backend/routers/weather.py`

Wraps OpenWeatherMap free-tier API. Feeds weather factors into maintenance predictions.

---

## `GET /weather/current`
Current weather at DRT HQ (Oshawa, ON).

```json
{
  "location": "Oshawa",
  "lat": 43.8971,
  "lon": -78.8659,
  "timestamp": "2025-12-05T14:30:00",
  "temp_c": 2.4,
  "feels_like_c": -1.8,
  "humidity_pct": 82,
  "wind_speed_ms": 6.2,
  "wind_deg": 245,
  "visibility_m": 9000,
  "description": "light snow",
  "icon": "13d"
}
```

---

## `GET /weather/forecast`
5-day daily aggregated forecast.

```json
{
  "location": "Oshawa",
  "forecast": [{
    "date": "2025-12-06",
    "temp_min_c": -3.0,
    "temp_max_c": 1.2,
    "humidity_pct": 78,
    "precip_prob": 0.6,
    "snow_mm": 4.5,
    "description": "snow",
    "icon": "13d"
  }]
}
```

---

## `GET /weather/forecast/hourly`
3-hour slots (up to 40 entries). Param: `cnt` (1–40, default 40).

---

## `GET /weather/custom`
Weather at arbitrary location. Params: `lat`, `lon`.

---

## Weather Factors in Maintenance

| Condition | Factor | Effect on Wear |
|---|---|---|
| Snow or ice | 0.80 | +25% wear per km |
| Rain | 0.90 | +11% wear per km |
| Extreme heat >35°C | 0.90 | +11% wear per km |
| Normal | 1.00 | No change |

Lower factor = faster wear = earlier predicted maintenance date.
