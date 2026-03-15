---
sidebar_position: 1
---

# FleetAi Overview

**FleetAi** is a real-time fleet management dashboard built for **Durham Region Transit (DRT)** as a hackathon project. It combines live GTFS-Realtime feeds, AI-powered maintenance predictions, fare evasion detection, and a GPT-4 chat assistant into a single operations platform.

## What It Does

| Feature | Description |
|---|---|
| **Live Vehicle Tracking** | Real-time bus positions, speeds, headings from GTFS-RT |
| **Maintenance Intelligence** | Risk scoring, overdue detection, service predictions per bus |
| **Traffic & Delay Detection** | GPS vs schedule comparison, bus bunching, loading analysis |
| **Fare Evasion Detection** | YOLOv8 + pose estimation via WebSocket video stream |
| **AI Fleet Copilot** | GPT-4 tool-calling assistant with Excel/Word export |
| **Ridership Analytics** | PRESTO fare-tap breakdowns by hour, day, and fare class |
| **Weather Integration** | OpenWeatherMap conditions feeding into maintenance predictions |
| **Stop Vulnerability Map** | Which stops are served by buses with critical maintenance issues |

## Technology Stack

### Backend
- **FastAPI** (Python) — REST API + WebSocket server
- **PostgreSQL + PostGIS** — GTFS static data + custom tables
- **GTFS-Realtime** — live positions, trip updates, service alerts
- **YOLOv8** — door passenger counting + fare evasion detection
- **OpenAI GPT-4** — tool-calling chat agent
- **OpenWeatherMap** — weather data

### Frontend
- **Next.js 16 + React 19** — app framework
- **TypeScript** — type-safe API client
- **Tailwind CSS v4** — styling
- **Leaflet + react-leaflet** — interactive maps
- **Recharts** — data visualizations
- **OpenAI Realtime API** — voice assistant (WebRTC)

## Quick Navigation

- [Getting Started](./getting-started) — run the project locally
- [Architecture](./architecture) — system design overview
- [API Reference](./api/overview) — all backend endpoints
- [Frontend](./frontend/overview) — pages, components, and utilities
- [Database Schema](./database) — PostgreSQL tables
