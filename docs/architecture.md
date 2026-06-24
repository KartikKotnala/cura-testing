# Architecture

> **ADRs:** See [`docs/adr/`](adr/) for accepted decisions.

## System overview

```mermaid
flowchart LR
  subgraph client [Mobile — Expo]
    Splash[Onboarding Splash]
    App[App Shell]
    API[apiClient / aiService]
  end

  subgraph api [Backend :3000 — BFF]
    REST[REST API]
    Auth[JWT — planned]
    Proxy[ML Client]
    DB[(MongoDB)]
  end

  subgraph ml [ML Service :8000 — internal]
    Pre[Preprocessing]
    Inf[Inference]
  end

  Splash --> App
  App --> API
  API --> REST
  REST --> Proxy
  REST --> DB
  Proxy --> Pre
  Pre --> Inf
```

## API gateway policy (ADR 001)

- Mobile **only** calls `EXPO_PUBLIC_API_URL`
- ML service is **not** exposed to clients
- AI: `POST /api/ai/inference` → backend → `ML_SERVICE_URL/inference/predict`
- Responses normalized to **camelCase** at backend + client safety net

## Design system (ADR 002)

| Context | Palette | Source |
|---------|---------|--------|
| Onboarding | Light (white + cyan `#29C3F3`) | `src/theme/splashLayout.ts` |
| App shell | Dark navy + glass tokens | `src/theme/tokens.ts` |

Ported from CURA frontend splash and `constants/theme.ts`.

## Database (ADR 003)

- MongoDB via Mongoose, connected on backend boot
- JWT auth planned; Firebase deferred

## Package map

| Path | Responsibility |
|------|----------------|
| `mobile-app/app/Splash/` | CURA onboarding (carousel + optional step screens) |
| `mobile-app/src/theme/` | Design tokens |
| `mobile-app/src/services/` | Backend HTTP only |
| `backend/src/config/` | Env + DB lifecycle |
| `ml-service/` | Internal inference |

## Build phases

1. ~~Architecture + gateway~~ ✓
2. ~~Design system + splash~~ ✓
3. ~~Authentication~~ ✓
4. Dashboard (next)
5. First AI feature
6. Realtime / optimization / deploy
