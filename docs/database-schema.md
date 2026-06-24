# Database Schema (MongoDB)

**Strategy:** ADR 003 — MongoDB + JWT. Firebase deferred.

**Database name:** `ai-mobile` (from `MONGODB_URI`)

## Collections

### `users`

| Field | Type | Notes |
|-------|------|-------|
| name, email | String | email unique |
| passwordHash | String | select: false |
| role | patient \| doctor | indexed |
| healthScore | Number 0–100 | dashboard card |
| plan | free \| pro | subscription tier |
| tokenVersion | Number | JWT invalidation |
| refreshToken* | String/Date | rotation fields |

### `scans`

Medical scan / record history (per user).

| Field | Type | Notes |
|-------|------|-------|
| userId | ObjectId | ref User, indexed |
| type | String | e.g. Chest X-Ray |
| category | x-ray \| mri \| skin \| eye \| other | |
| status | normal \| review \| pending \| critical | |
| confidence | Number | 0–100 |
| resultSummary | String | AI summary |
| scannedAt | Date | indexed |

Index: `{ userId: 1, scannedAt: -1 }`

### `healthmetrics`

Latest vitals snapshots for dashboard.

| Field | Type |
|-------|------|
| userId | ObjectId |
| label, value, unit | String |
| trend | String e.g. +12% |
| trendUp | Boolean |
| recordedAt | Date |

### `aiinsights`

AI-generated insights feed.

| Field | Type |
|-------|------|
| userId | ObjectId |
| severity | info \| success \| warning \| critical |
| message | String |
| isRead | Boolean |

## API mapping

| Endpoint | Collections |
|----------|-------------|
| `GET /api/dashboard` | users + scans + healthmetrics + aiinsights |
| `GET /api/scans` | scans |
| `POST /api/scans` | scans |
| `POST /api/auth/register` | users + bootstrap scans/metrics/insights |

## Dev seed

```bash
docker compose up mongo -d
cd backend && cp .env.example .env && npm run seed
# demo@cura.app / demo1234
```
