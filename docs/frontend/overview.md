---
sidebar_position: 1
---

# Frontend Overview

**Next.js 16 + React 19 + TypeScript + Tailwind CSS v4**

## Structure

```
frontend/
├── app/                    # Next.js App Router
│   ├── page.tsx            # / — Overview dashboard
│   ├── vehicles/           # /vehicles — Live fleet map
│   ├── traffic/            # /traffic — Delay & loading map
│   ├── maintenance/        # /maintenance — Hotlist
│   ├── ridership/          # /ridership — PRESTO analytics
│   ├── transit/            # /transit — Routes/stops browser
│   ├── fare-camera/        # /fare-camera — YOLO detection
│   ├── chat/               # /chat — AI copilot
│   ├── kiosk/              # /kiosk — Public display
│   └── api/                # Server-side proxy routes
│       ├── tts/route.ts
│       └── realtime/session/route.ts
├── components/             # Shared React components
├── lib/
│   ├── api.ts              # Typed fetch wrappers
│   ├── fleetStore.tsx      # React Context
│   ├── aiCommandBus.ts     # AI event bus
│   └── tts.ts              # TTS helper
└── next.config.ts
```

## Key Technologies

| Tech | Usage |
|---|---|
| Next.js 16 | App Router, server components, API routes |
| React 19 | UI |
| TypeScript | Type-safe API client and components |
| Tailwind CSS v4 | Styling |
| Leaflet + react-leaflet | Interactive maps |
| Recharts | Charts |
| lucide-react | Icons |

## Environment

```bash
# frontend/.env.local
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
OPENAI_API_KEY=sk-...   # Server-side only (TTS + Realtime)
```

`OPENAI_API_KEY` is never exposed to the browser — only used in `/app/api/` routes.

## Development

```bash
cd frontend
npm install
npm run dev    # http://localhost:3000
npm run build  # Production build
npm run lint   # ESLint
```
