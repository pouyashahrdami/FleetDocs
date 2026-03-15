---
sidebar_position: 7
---

# Ridership API

**Prefix**: `/api/v1/ridership` | **File**: `backend/routers/ridership.py`

PRESTO fare-tap analytics. Data: Dec 1–7 2025 sample from `presto_ridership` table.

---

## `GET /ridership/summary`
Aggregate tap statistics.

```json
{
  "total_taps": 48320,
  "unique_cards": 12840,
  "period_pass_taps": 31200,
  "e_purse_taps": 17120,
  "adult_taps": 38500,
  "youth_taps": 4200,
  "senior_taps": 3800,
  "ps1_taps": 1820
}
```

---

## `GET /ridership/by-date`
Daily tap totals.

```json
[{ "date": "2025-12-01", "taps": 7240, "period_pass": 4680, "e_purse": 2560 }]
```

---

## `GET /ridership/by-hour`
Hourly distribution (aggregated across all dates).

```json
[
  { "hour": 7, "taps": 3820 },
  { "hour": 8, "taps": 6140 },
  { "hour": 17, "taps": 5980 }
]
```

Hours range 0–23. Used to render peak-hour bar charts on the Ridership page.
