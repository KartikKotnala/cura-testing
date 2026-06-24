# AI Mobile App (Cura)

Production-oriented monorepo: Expo mobile client, Express BFF, FastAPI ML service.

## Architecture

- **ADR 001:** Mobile → Backend only; ML is internal
- **ADR 002:** CURA theme (`#29C3F3`, dark app shell, light onboarding)
- **ADR 003:** MongoDB + JWT (Firebase later)

**New here?** Read [`docs/PROJECT-HANDBOOK.md`](docs/PROJECT-HANDBOOK.md) — full plain-English guide (mobile, backend, database, how to hand off to another AI).

Full docs: [`docs/architecture.md`](docs/architecture.md) · [`docs/adr/`](docs/adr/)

## Structure

| Package | Stack | Port |
|---------|-------|------|
| `mobile-app/` | Expo 52, Redux, CURA splash | — |
| `backend/` | Express, Mongoose | 3000 |
| `ml-service/` | FastAPI | 8000 (internal) |

## Quick start

```bash
# MongoDB (or docker compose up mongo)
docker compose up mongo -d

# Backend
cd backend && npm install && cp .env.example .env && npm run dev

# ML (internal)
cd ml-service && pip install -r requirements.txt && uvicorn app:app --reload

# Mobile
cd mobile-app && npm install && cp .env.example .env && npx expo start
```

**Mobile env:** only `EXPO_PUBLIC_API_URL`. Use `10.0.2.2:3000` on Android emulator.

## Onboarding flow

`/` → `/Splash` (3-slide carousel) → `/(app)` placeholder shell

Redux `isOnboarded` gates routing (persist with AsyncStorage in auth phase).

## Development phases

1. Architecture + gateway ✓
2. Design system + splash ✓
3. Authentication skeleton ✓
4. Dashboard (next)
5. First AI feature

## App flow

`Splash` → `login` / `signup` → **Dashboard** (tabs: Home, Scan, History, Profile) → AI Results

Tokens: SecureStore (JWT) + AsyncStorage (session, onboarding flag).
