# API Reference

## Auth

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/auth/register` | No | Create account |
| POST | `/api/auth/login` | No | Login |
| POST | `/api/auth/refresh` | No | New access token |
| GET | `/api/auth/me` | Bearer | Current user |
| POST | `/api/auth/logout` | Bearer | Logout (client clears tokens) |

### POST `/api/auth/register`

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "secret12",
  "role": "patient"
}
```

### POST `/api/auth/refresh`

Rotates refresh token (old token invalidated).

```json
{ "refreshToken": "<refresh>" }
```

Returns same shape as login.

### POST `/api/auth/login`

```json
{
  "email": "jane@example.com",
  "password": "secret12",
  "role": "patient"
}
```

**Response**

```json
{
  "token": "<access>",
  "refreshToken": "<refresh>",
  "user": {
    "id": "...",
    "name": "Jane Doe",
    "email": "jane@example.com",
    "role": "patient"
  }
}
```

---

## Protected routes

Require header: `Authorization: Bearer <accessToken>`

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/ai/inference` | AI placeholder (or ML proxy if enabled) |
| GET | `/api/users/:id` | Own profile only |

### POST `/api/ai/inference`

```json
{ "prompt": "Hello", "context": {} }
```

**Response (placeholder, `USE_ML_SERVICE=false`)**

```json
{
  "result": "[placeholder] Acknowledged for user ...",
  "confidence": null,
  "modelVersion": "placeholder-v0",
  "requestId": "uuid"
}
```

---

## Public

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Liveness |
