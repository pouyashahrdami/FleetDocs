---
sidebar_position: 5
---

# Utilities

Supporting libraries in `frontend/lib/`.

---

## `fleetStore.tsx` — Global State

React Context for cross-component state.

```tsx
import { useFleetStore } from '@/lib/fleetStore'
const { criticalCount, setCriticalCount } = useFleetStore()
```

**`criticalCount`**: number of buses in CRITICAL maintenance status. Updated by Overview + BusListPanel; consumed by `TopNav` (badge) and `CountUp` (animation).

---

## `aiCommandBus.ts` — AI Command Events

Event bus letting the AI chat assistant trigger UI actions.

```ts
import { aiCommandBus } from '@/lib/aiCommandBus'

// Emit (from chat page after AI response parsing)
aiCommandBus.emit('filter_fleet', { status: 'critical' })

// Listen (in FleetMap / BusListPanel)
aiCommandBus.on('filter_fleet', ({ status }) => setFilter(status))
```

| Event | Payload | Effect |
|---|---|---|
| `filter_fleet` | `{ status }` | Filters bus list on Fleet Map |
| `navigate_to` | `{ page }` | Programmatic navigation |
| `highlight_bus` | `{ vehicle_id }` | Focuses FleetMap on a bus |

---

## `tts.ts` — Text-to-Speech

```ts
import { tts } from '@/lib/tts'
await tts.speak('Bus 9401 is critically overdue for service.')
```

**How it works**:
1. POSTs `{ text }` to `/api/tts` (Next.js proxy route)
2. Receives `audio/mpeg` response
3. Creates Blob URL → plays via `HTMLAudioElement`

Uses OpenAI `tts-1` model, `nova` voice. Called from the Chat page when voice output is enabled.
