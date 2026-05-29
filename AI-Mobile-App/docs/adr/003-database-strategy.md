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

## Implementation

- [x] `mongoose.connect` on backend boot
- [x] Graceful shutdown
- [x] Register / login / refresh / me routes
- [x] `authMiddleware` on `/api/ai/*` and `/api/users/:id`
