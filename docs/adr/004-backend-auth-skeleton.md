# ADR 004: Backend Auth Skeleton

**Status:** Accepted  
**Date:** 2026-05-29

## Decision

- Separate `app.js` (Express factory) from `server.js` (bootstrap)
- Dual JWT secrets (access vs refresh)
- Refresh token rotation with `jti` + bcrypt hash on User
- `tokenVersion` for logout / session revoke
- `express-rate-limit` on global, auth, and AI routes
- Structured JSON logging with `X-Request-Id`
- Zod validation at route boundary
- AI route returns placeholder unless `USE_ML_SERVICE=true`

## API contract

Responses use camelCase. Auth shape:

```json
{
  "token": "<access>",
  "refreshToken": "<refresh>",
  "user": { "id", "name", "email", "role" }
}
```
