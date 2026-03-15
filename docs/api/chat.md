---
sidebar_position: 10
---

# Chat API

**Prefix**: `/api/v1/chat` | **File**: `backend/routers/chat.py`

GPT-4 tool-calling agent providing a natural language interface to fleet data.

---

## `POST /api/v1/chat/message`

Send a message to the FleetAi assistant.

### Request
```json
{
  "message": "Which buses are critically overdue?",
  "history": [
    { "role": "user", "content": "How many buses are in service?" },
    { "role": "assistant", "content": "There are 47 active vehicles..." }
  ]
}
```

### Response
```json
{
  "response": "There are 8 critically overdue buses. The worst is bus 9401...",
  "exports": [
    {
      "export_id": "export_abc123",
      "filename": "maintenance_report.xlsx",
      "type": "excel"
    }
  ]
}
```

---

## `GET /api/v1/chat/export/{export_id}`

Download a generated report file. Returns the file as `application/vnd.openxmlformats...`.

---

## Available Tools (GPT-4 Function Calling)

| Tool | Description | Key Params |
|---|---|---|
| `get_maintenance_list` | Overdue work orders | `limit`, `filter: all\|critical\|overdue` |
| `get_fleet_summary` | Total/critical/overdue counts | — |
| `get_ridership_stats` | PRESTO tap breakdown | — |
| `get_busiest_stops` | Peak ridership hours | — |
| `get_weather` | Current Oshawa weather | — |
| `create_excel_report` | Generate Excel file | `report_type`, `title` |
| `create_word_report` | Generate Word document | `report_type`, `title` |

**`report_type`**: `maintenance` | `ridership` | `fleet_summary`

---

## Example Interactions

**Check maintenance**:
> "Show me buses that need service urgently"

→ GPT-4 calls `get_maintenance_list(filter="critical")` then summarizes.

**Generate report**:
> "Create an Excel report of overdue buses"

→ GPT-4 calls `get_maintenance_list` then `create_excel_report`. Response includes `exports[0].export_id`.

**Cross-domain answer**:
> "Are today's delays related to the weather?"

→ GPT-4 calls `get_weather()` and combines with maintenance/delay context.

---

## Behavior Notes

- Always calls tools for live data — never fabricates numbers
- CRITICAL issues are highlighted prominently
- Generated report files stored in `/tmp/` — accessible until server restart
- Professional, operations-focused tone
