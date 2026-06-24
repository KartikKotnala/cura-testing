# Backend Architecture

## Layering

```
src/
├── index.js          # Entry
├── server.js         # Bootstrap (DB + listen)
├── app.js            # Express factory
├── config/           # env, database
├── contracts/        # API contracts (JSDoc)
├── constants/        # HTTP status codes
├── routes/           # Route mounting
├── controllers/      # HTTP adapters (thin)
├── services/         # Business logic
├── models/           # Mongoose schemas
├── middleware/       # Cross-cutting concerns
├── validators/       # Zod schemas
└── utils/            # Shared helpers
```

## Request lifecycle

```
Request → requestId → requestLogger → rateLimit → cors → json
       → route → validate → authMiddleware? → controller → service
       → response
       → (on error) errorHandler
```

## JWT strategy

| Token | Secret | TTL | Storage |
|-------|--------|-----|---------|
| Access | `JWT_ACCESS_SECRET` | `JWT_ACCESS_EXPIRES` (default 15m) | Client SecureStore |
| Refresh | `JWT_REFRESH_SECRET` | `JWT_REFRESH_EXPIRES` (default 7d) | Client + hashed on User |

**Refresh rotation:** Each login/register/refresh issues a new `jti` + bcrypt hash on the user document. Old refresh tokens fail `jti` check.

**Logout:** Clears refresh fields and increments `tokenVersion` to invalidate access tokens.

## Rate limits (per IP, 15 min window)

- Global: 200
- `/api/auth/*`: 20
- `/api/ai/*`: 30

## AI inference (placeholder)

`USE_ML_SERVICE=false` → stub response from `ai.service.js`  
`USE_ML_SERVICE=true` → proxy to FastAPI ML service

## Contracts

See `backend/src/contracts/` and `docs/api.md`.
