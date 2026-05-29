# ADR 001: API Gateway Policy

**Status:** Accepted  
**Date:** 2026-05-29  
**Deciders:** Engineering (mobile, backend, ML)

## Context

The mobile app initially supported two HTTP targets:

- `EXPO_PUBLIC_API_URL` → Node.js backend
- `EXPO_PUBLIC_ML_URL` → Python ML service (direct)

Direct client → ML access exposes inference endpoints, prevents auth/rate-limiting, and couples app releases to ML URL changes.

## Decision

**All mobile traffic goes through the backend (BFF).** The ML service is internal-only.

```
Mobile App  ──HTTPS──►  Backend (Express)  ──HTTP──►  ML Service (FastAPI)
                              │
                              └──► MongoDB / Firebase (future)
```

### Rules

| Rule | Enforcement |
|------|-------------|
| Mobile MUST NOT call ML service URLs | Remove `EXPO_PUBLIC_ML_URL`; `aiService` uses `/api/ai/inference` only |
| ML service MUST NOT be public in production | Private network / Railway internal URL |
| Backend owns auth, validation, logging | Middleware on `/api/*` |
| API responses use camelCase for mobile | Backend normalizes ML snake_case before responding |

### Mobile AI flow

```
POST /api/ai/inference
Authorization: Bearer <token>   (when auth lands)
Body: { "prompt": "...", "context": {} }
```

Backend proxies to `ML_SERVICE_URL/inference/predict`, maps `model_version` → `modelVersion`.

## Consequences

**Positive**

- Single client base URL; simpler env config
- JWT validation at one boundary
- Rate limits, audit logs, billing hooks on backend
- ML can be swapped without app store release

**Negative**

- Extra network hop (acceptable for MVP; optimize with edge caching later)
- Backend becomes critical path for AI latency

## Alternatives considered

| Alternative | Rejected because |
|-------------|------------------|
| Direct mobile → ML for speed | No auth, no observability, exposes ML |
| GraphQL gateway | Overkill for current REST surface |
| Firebase Callable for ML | Locks ML to Firebase; we need Python stack |

## Implementation checklist

- [x] Remove `EXPO_PUBLIC_ML_URL` from mobile
- [x] Route `aiService` through backend
- [x] Backend `mlClient` + response normalization
- [ ] Auth middleware on `/api/ai/*` (Phase: Authentication)
- [ ] Rate limiting (Phase: Optimization)
