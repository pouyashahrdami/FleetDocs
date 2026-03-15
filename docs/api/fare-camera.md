---
sidebar_position: 9
---

# Fare Camera API

**Prefix**: `/api/v1/fare-camera` | **File**: `backend/routers/fare_camera.py`

Real-time fare evasion detection using YOLOv8 + pose estimation. Supports WebSocket frame streaming and WebRTC.

---

## Detection Pipeline (`backend/fare_detection/`)

| File | Role |
|---|---|
| `processor.py` | `FareProcessor` — YOLO + pose + tracking + state machine |
| `state_machine.py` | Fare payment state transitions |
| `rule_engine.py` | Evasion detection rules |
| `exemption_checker.py` | Accessibility/exemption logic |
| `config.py` | Model paths and thresholds |

Models: `yolov8n.pt` + `yolov8n-pose.pt`, loaded once at startup.

---

## WebSocket Streaming

```
ws://localhost:8000/api/v1/fare-camera/ws/{session_id}
```

### Protocol

**Step 1 — Optional config (TEXT)**:
```json
{
  "type": "config",
  "roi": [100, 50, 900, 650],
  "source": "browser",
  "detect_enabled": true,
  "skip_tracking_viz": false
}
```

**Step 2 — Send frames (BINARY)**: Raw JPEG bytes

**Step 3 — Receive annotated frames (BINARY)**: Annotated JPEG bytes

**Step 4 — Receive events (TEXT)**:
```json
{
  "type": "state_change",
  "person_id": 3,
  "old_state": "boarding",
  "new_state": "fare_evaded",
  "confidence": 0.87,
  "timestamp": "2025-12-05T14:30:00"
}
```

---

## REST Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/session` | POST | Create new session → `{ session_id: UUID }` |
| `/session/{session_id}` | DELETE | Free session resources |
| `/session/{session_id}/summary` | GET | Session fare summary |
| `/backend/activate` | POST | Probe camera → `{ ok: bool }` |
| `/backend/config/{session_id}` | POST | Set ROI + detect flags |
| `/webrtc/offer` | POST | SDP offer → answer (requires `aiortc`) |

---

## Session Summary Response

```json
{
  "total_boardings": 45,
  "valid_payments": 41,
  "evasions_detected": 3,
  "exemptions": 1,
  "evasion_rate_pct": 6.7
}
```

---

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `FARE_STREAM_TARGET_FPS` | `40` | Target FPS (min 15) |
| `FARE_CAPTURE_WIDTH` | `1280` | Camera width px |
| `FARE_CAPTURE_HEIGHT` | `720` | Camera height px |
| `FARE_DETECT_EVERY_N_FRAMES` | `1` | Run YOLO every N frames |
| `FARE_DETECT_INPUT_MAX_WIDTH` | `640` | Max YOLO input width |
