# ADR 003: Database & Auth Strategy (Phase 1)

**Status:** Accepted (Phase 1 — Mongo + JWT)  
**Date:** 2026-05-29

## Context

Vision mentions Firebase and MongoDB. Running both as user stores without a plan causes split-brain data.

## Decision (Phase 1)

| Concern | Choice | Notes |
|---------|--------|-------|
| Primary user store | **MongoDB** via Mongoose | Backend `User` model; wired at startup |
| Auth | **JWT** (backend-issued) | `JWT_SECRET` in env; routes in Phase: Authentication |
| Firebase | **Deferred** | Use later for push, analytics, or Auth if product requires |

## Decision (Future — revisit before auth ship)

If Firebase Auth is adopted:

- Mobile obtains Firebase ID token
- Backend verifies with Firebase Admin SDK
- Mongo stores extended profile only

Do not implement Firebase until auth phase is scoped.

## Collections (Phase 2)

| Collection | Purpose |
|------------|---------|
| `users` | Auth + profile + healthScore |
| `scans` | Medical scan history |
| `healthmetrics` | Vitals for dashboard |
| `aiinsights` | AI insight feed |

See [`docs/database-schema.md`](../database-schema.md).

## Implementation

- [x] `mongoose.connect` on backend boot + ping health check
- [x] Graceful shutdown
- [x] Register / login / refresh / me routes
- [x] `authMiddleware` on protected routes
- [x] Domain models: Scan, HealthMetric, AiInsight
- [x] `GET /api/dashboard`, `GET|POST /api/scans`
- [x] User bootstrap on register + `npm run seed`
