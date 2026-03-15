---
sidebar_position: 3
---

# Components

All shared components in `frontend/components/`.

---

## `FleetMap.tsx`
Live Leaflet map with vehicle positions and route shapes.

- Markers colored by maintenance health: red (critical), orange (overdue), green (ok)
- Click → pan/zoom + popup with bus details
- Selected bus fetches route polyline from `/api/v1/transit/route-shape/{route_id}`
- Animated bus movement via `requestAnimationFrame` interpolation
- Stop vulnerability overlay (colored by worst maintenance status of serving buses)

```tsx
<FleetMap
  vehicles={vehiclePositions}
  workOrders={workOrders}
  selectedVehicle={selectedId}
  filter="all"  // "all" | "critical" | "overdue" | "ok"
/>
```

---

## `TrafficMap.tsx`
Delay + loading overlay map.

- Delay circles: orange (moderate), red (severe)
- Historical loading heat bands per hour
- Future road infrastructure lines
- Mode toggle: delays vs loading

---

## `BusListPanel.tsx`
Sidebar bus list with status dots.

```tsx
<BusListPanel
  vehicles={vehicles}
  selectedId={selectedId}
  onSelect={(id) => setSelectedId(id)}
/>
```

---

## `CommandPalette.tsx`
Keyboard overlay (Cmd+K / Ctrl+K).

- Search pages, buses, and actions
- Keyboard-navigable results
- Actions: navigate, filter fleet, highlight bus

---

## `MaintenanceWorkOrdersTable.tsx`
Sortable work order table.

- Columns: Bus ID, Description, Days Late, KM Late, Risk Label, Due Date
- Click column header to sort
- Risk label badges colored by severity

---

## `TopNav.tsx`
Top navigation bar — title, breadcrumb, theme toggle.

## `Sidebar.tsx`
Left navigation — page links with icons, collapsible on mobile.

## `ThemeScript.tsx`
Injects dark mode detection before hydration (prevents flash of wrong theme).

## `ThemeToggle.tsx`
Dark/light toggle button — updates `document.documentElement.classList` and persists to `localStorage`.

---

## `ClientProviders.tsx`
Wraps app with `ToastProvider` + Leaflet SSR fix.

---

## `ToastProvider.tsx`
Toast notification system.

```tsx
import { useToast } from '@/components/ToastProvider'
const { show } = useToast()
show('Bus 9401 flagged as CRITICAL', 'error')
show('Report exported', 'success')
```

Types: `success` | `error` | `info` | `warning`

---

## `CountUp.tsx`
Animated KPI counter.

```tsx
<CountUp target={criticalCount} duration={1500} />
```

Smoothly animates 0 → `target` over `duration` ms using `requestAnimationFrame`.
