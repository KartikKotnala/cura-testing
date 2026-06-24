# CURA Project Handbook

**Purpose of this file:** Explain the entire project in plain language — for you, or for any new AI/developer when chat context runs out.  
**Project name:** CURA (AI-assisted health mobile app)  
**Repo root:** `Cura-2/`  
**Last updated:** June 2026

---

## 1. What is this project? (30-second version)

CURA is a **health + AI mobile app** (like a startup product) with:

- A **phone app** (what users see and tap)
- A **backend server** (handles login, data, security)
- A **database** (stores users, scans, health data)
- An **ML service** (Python AI — mostly placeholder for now)

Think of it like **Instagram**: the app on your phone is not the whole product. It talks to servers that store data and run heavy work.

---

## 2. Simple analogy (no tech background needed)

| Real world | In this project |
|------------|-----------------|
| Restaurant dining room | **Mobile app** — menus, buttons, screens |
| Waiter / manager | **Backend** — takes orders, checks ID, talks to kitchen |
| Pantry & filing cabinets | **Database (MongoDB)** — stores everything long-term |
| Specialist chef (AI) | **ML service** — runs medical image / AI analysis |
| Membership card | **JWT token** — proves you logged in |

**Important rule:** The phone app **never talks directly to the AI kitchen**. It only talks to the manager (backend). The manager decides if you're allowed in, then forwards AI requests internally.

---

## 3. Tech stack — what each word means

### Mobile (`mobile-app/`)

| Term | What it means |
|------|----------------|
| **React Native** | Write UI once in JavaScript/TypeScript; runs on iPhone & Android |
| **Expo** | Toolkit that makes React Native easier (camera, build, dev server) |
| **TypeScript** | JavaScript with types — catches mistakes earlier |
| **Expo Router** | File-based navigation — folders in `app/` = screens |
| **Redux** | Global app memory (e.g. "has user finished onboarding?") |
| **Context (AuthContext)** | Shares login state across screens |
| **SecureStore** | Encrypted storage for JWT tokens on the phone |
| **AsyncStorage** | Simple key-value storage (onboarding flag, user session JSON) |

### Backend (`backend/`)

| Term | What it means |
|------|----------------|
| **Node.js** | Runs JavaScript on a server (not in the browser) |
| **Express** | Popular web framework — defines URLs like `/api/auth/login` |
| **REST API** | Client sends HTTP requests (GET/POST); server returns JSON |
| **JWT** | JSON Web Token — a signed string proving "this user logged in" |
| **Middleware** | Code that runs *before* your route (auth check, rate limit, logging) |
| **Mongoose** | Library that talks to MongoDB using "models" (schemas) |
| **Zod** | Validates incoming data (e.g. email format, password length) |
| **bcrypt** | Hashes passwords — never store plain text passwords |

### Database

| Term | What it means |
|------|----------------|
| **MongoDB** | NoSQL database — stores JSON-like documents in **collections** |
| **Collection** | Like a table — e.g. `users`, `scans` |
| **Document** | One record — e.g. one user's profile |
| **Seed script** | Fills database with demo data for testing |

### ML service (`ml-service/`)

| Term | What it means |
|------|----------------|
| **Python** | Language used for AI / data science |
| **FastAPI** | Modern Python web framework (like Express for Python) |
| **Inference** | Running a trained model to get a prediction |
| **Placeholder** | Fake/stub response until real model is plugged in |

---

## 4. Project folder structure

```
Cura-2/
├── mobile-app/          ← Phone app (React Native + Expo)
├── backend/             ← API server (Node + Express)
├── ml-service/          ← AI service (Python + FastAPI)
├── docs/                ← Documentation (read this folder!)
├── docker-compose.yml   ← Starts Mongo + backend + ML together
└── README.md            ← Quick start commands
```

### Mobile app (`mobile-app/`)

```
mobile-app/
├── app/                      ← SCREENS (Expo Router)
│   ├── index.tsx             ← Entry: redirects to Splash or Dashboard or Login
│   ├── _layout.tsx           ← Root wrapper (Redux, Auth, SafeArea)
│   ├── Splash/               ← Onboarding carousel (3 slides)
│   ├── (auth)/               ← Login + Signup
│   └── (app)/                ← Logged-in area
│       ├── (tabs)/           ← Bottom tabs: Home, Scan, History, Profile
│       └── results.tsx       ← AI results screen (after scan)
│
├── src/
│   ├── components/
│   │   ├── ui/               ← Reusable buttons, inputs, text (design system)
│   │   ├── dashboard/        ← Home dashboard UI
│   │   └── navigation/       ← Custom bottom tab bar
│   ├── theme/                ← Colors, fonts, spacing (from Splash design)
│   ├── context/              ← AuthContext (who is logged in)
│   ├── services/             ← HTTP calls to backend (auth, AI)
│   ├── hooks/                ← useAI, etc.
│   ├── constants/            ← API URLs, storage keys
│   ├── types/                ← TypeScript interfaces
│   └── utils/                ← apiClient, helpers
│
├── assets/                   ← Images (splash illustrations, logo)
└── package.json              ← Dependencies & scripts
```

**How Expo Router works (beginner):**  
- `app/Splash/index.tsx` → URL `/Splash`  
- `app/(auth)/login.tsx` → URL `/(auth)/login`  
- Folders in `(parentheses)` are **groups** — they organize files but don't always show in the URL.

### Backend (`backend/`)

```
backend/
├── src/
│   ├── index.js              ← Entry point
│   ├── server.js             ← Starts server + connects DB
│   ├── app.js                ← Express app setup
│   │
│   ├── config/               ← env variables, database connection
│   ├── models/               ← Database schemas (User, Scan, etc.)
│   ├── routes/               ← URL definitions (/api/auth, /api/dashboard)
│   ├── controllers/          ← Thin handlers (req → res)
│   ├── services/             ← Business logic
│   ├── middleware/           ← Auth, validation, errors, rate limits
│   ├── validators/           ← Zod schemas
│   ├── contracts/            ← API shape documentation (JSDoc)
│   └── utils/                ← JWT, passwords, logging
│
├── scripts/
│   └── seed.js               ← Demo data: demo@cura.app / demo1234
│
├── .env.example              ← Copy to .env and fill in
└── package.json
```

**Request flow (example: login):**

```
Phone POST /api/auth/login
  → routes/auth.js
  → middleware/validate.js (check body)
  → controllers/authController.js
  → services/auth.service.js (check password, issue JWT)
  → models/User.js (read from MongoDB)
  → JSON response back to phone
```

### ML service (`ml-service/`)

```
ml-service/
├── app.py                    ← FastAPI entry
├── routes/inference.py       ← POST /inference/predict
├── preprocessing/            ← Prepare input
├── inference/engine.py       ← Stub AI (replace with real model later)
└── models/                   ← Where model files will live (empty now)
```

---

## 5. How the three parts connect

```
┌─────────────────┐
│   MOBILE APP    │  Expo / React Native on phone
│   (port: Expo)  │
└────────┬────────┘
         │  HTTPS / HTTP
         │  Only talks to backend!
         │  Header: Authorization: Bearer <token>
         ▼
┌─────────────────┐
│    BACKEND      │  Node.js Express (port 3000)
│  "The manager"  │
└────────┬────────┘
         │
    ┌────┴────┐
    ▼         ▼
┌────────┐ ┌──────────────┐
│ MongoDB│ │  ML SERVICE  │  Python FastAPI (port 8000)
│ (data) │ │  (internal)  │  NOT exposed to phone directly
└────────┘ └──────────────┘
```

**Environment variable on mobile:**  
`EXPO_PUBLIC_API_URL=http://localhost:3000` (use `10.0.2.2:3000` on Android emulator)

---

## 6. User journey through the app

```
1. Open app
      ↓
2. Splash onboarding (3 slides) — first time only
      ↓
3. Login or Sign up
      ↓
4. Dashboard (Home tab) — health score, quick actions, scans, insights
      ↓
5. Bottom tabs:
      • Home      — dashboard
      • Scan      — upload image → analyze → results
      • History   — past medical records
      • Profile   — settings, sign out
```

**Auth gate in code:** `mobile-app/app/index.tsx` checks:
- Finished onboarding? → if no, go to Splash
- Logged in? → if no, go to Login
- Else → go to Dashboard tabs

---

## 7. Authentication explained simply

1. User enters email + password on phone.
2. Phone sends `POST /api/auth/login` to backend.
3. Backend checks password against **hashed** password in MongoDB.
4. If OK, backend returns:
   - `token` (short-lived access token, ~15 min)
   - `refreshToken` (longer, ~7 days)
   - `user` object (name, email, role)
5. Phone saves tokens:
   - **SecureStore** → tokens (encrypted)
   - **AsyncStorage** → user JSON
6. Every protected API call adds header:  
   `Authorization: Bearer <token>`
7. **Logout** → clears tokens + bumps `tokenVersion` on server so old tokens die.

**Roles:** `patient` or `doctor` — selected at login; must match account role.

---

## 8. Database — what's stored

Database name: **`ai-mobile`** (from `MONGODB_URI`)

| Collection | Stores |
|------------|--------|
| `users` | Name, email, password hash, role, healthScore, plan |
| `scans` | Medical scans (type, status, confidence, date) |
| `healthmetrics` | Vitals (heart rate, steps, trends) |
| `aiinsights` | AI-generated insight messages |

**On register:** backend creates user + bootstrap starter data.  
**Demo seed:** `cd backend && npm run seed` → `demo@cura.app` / `demo1234`

Full schema: [`docs/database-schema.md`](database-schema.md)

---

## 9. API endpoints (cheat sheet)

### Public (no login)

| Method | URL | What it does |
|--------|-----|--------------|
| GET | `/health` | Server + database alive? |
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/refresh` | New access token |

### Protected (need Bearer token)

| Method | URL | What it does |
|--------|-----|--------------|
| GET | `/api/auth/me` | Current user profile |
| POST | `/api/auth/logout` | End session |
| GET | `/api/dashboard` | Home screen data (aggregated) |
| GET | `/api/scans` | List scans |
| POST | `/api/scans` | Create scan record |
| GET | `/api/scans/:id` | One scan |
| POST | `/api/ai/inference` | AI request (placeholder or ML proxy) |
| GET | `/api/users/:id` | Own profile only |

Full reference: [`docs/api.md`](api.md)

---

## 10. Design system (how the app looks)

**Source of truth:** Splash onboarding screens (`mobile-app/app/Splash/`)

**Brand colors:**
- Primary cyan: `#29C3F3`
- Dark text: `#2C3E50`
- Light text: `#95A5A6`
- White background: `#FFFFFF`
- Grey borders: `#E0E0E0`

**Dashboard adds** (from design pack): `#F5F8FA`, `#E8F9FE`, success green, warning orange.

**Reusable UI components:** `mobile-app/src/components/ui/`
- `Screen`, `Text`, `Button`, `Input`, `Logo`, `RoleToggle`, `FormSection`

**Rule:** Don't hardcode random colors in screens — use `src/theme/tokens/`.

Details: [`docs/design-system.md`](design-system.md)

---

## 11. Key architecture decisions (ADRs)

Short summaries — full docs in `docs/adr/`:

| ADR | Decision |
|-----|----------|
| **001** | Mobile → Backend only. ML is internal. Never put ML URL in the app. |
| **002** | Splash screens = design authority. Light white UI across app. |
| **003** | MongoDB + JWT now. Firebase deferred. |
| **004** | Backend skeleton: rate limits, refresh token rotation, structured logs. |

---

## 12. How to run the project locally

### Prerequisites
- Node.js 18+
- npm
- MongoDB (via Docker or local install)
- Python 3.12+ (only for ML service)
- Expo Go app on phone OR iOS Simulator / Android Emulator

### Step by step

```bash
# 1. MongoDB
docker compose up mongo -d
# OR install MongoDB locally

# 2. Backend
cd backend
cp .env.example .env
npm install
npm run seed          # optional demo user
npm run dev           # runs on http://localhost:3000

# 3. ML service (optional for now)
cd ml-service
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app:app --reload   # port 8000

# 4. Mobile app
cd mobile-app
cp .env.example .env       # EXPO_PUBLIC_API_URL=http://localhost:3000
npm install
npx expo start
```

Press `i` for iOS simulator, `a` for Android, or scan QR with Expo Go.

---

## 13. What is DONE vs NOT DONE

### ✅ Done

- [x] Monorepo structure (mobile + backend + ML + docs)
- [x] Splash onboarding (3 slides, CURA branding)
- [x] Design system tokens + UI components
- [x] Login / Signup / JWT auth (mobile + backend)
- [x] Dashboard UI with tabs (Home, Scan, History, Profile)
- [x] Custom bottom navigation (center Scan FAB)
- [x] Backend auth skeleton (JWT, refresh rotation, rate limits)
- [x] MongoDB models: User, Scan, HealthMetric, AiInsight
- [x] API: `/api/dashboard`, `/api/scans`, `/api/auth/*`
- [x] Seed script for demo data
- [x] ML placeholder service
- [x] Docker compose for Mongo + services

### ⏳ Not done yet (future work)

- [ ] **Wire dashboard to live API** — Home screen still uses hardcoded mock data in `DashboardScreen.tsx`; backend `/api/dashboard` exists but mobile doesn't fetch it yet
- [ ] **Wire Scan → real AI** — Scan tab uses timeout mock; should call `POST /api/ai/inference`
- [ ] **Real ML model** — `ml-service/inference/engine.py` is a stub
- [ ] **Image upload** — Scan screen doesn't pick real photos yet
- [ ] **Push notifications** — not implemented
- [ ] **Firebase** — deferred per ADR 003
- [ ] **Production deploy** — Railway / Render / AWS not configured
- [ ] **Tests** — no automated test suite yet

---

## 14. Important files (quick reference)

| If you need to… | Open this file |
|-----------------|----------------|
| Change a screen | `mobile-app/app/...` |
| Change API URL on phone | `mobile-app/.env` + `src/constants/api.ts` |
| Change login logic | `mobile-app/src/context/AuthContext.tsx` |
| Change colors/fonts | `mobile-app/src/theme/tokens/` |
| Add API endpoint | `backend/src/routes/` + controller + service |
| Change database schema | `backend/src/models/` |
| Change auth rules | `backend/src/middleware/authMiddleware.js` |
| Add env variable | `backend/.env` + `backend/src/config/env.js` |
| Demo database data | `backend/scripts/seed.js` |
| AI stub logic | `backend/src/services/ai.service.js` |
| Real Python AI | `ml-service/inference/engine.py` |

---

## 15. Mobile ↔ Backend integration status

| Feature | Mobile | Backend API | Connected? |
|---------|--------|-------------|------------|
| Register | ✅ | ✅ | ✅ Yes |
| Login | ✅ | ✅ | ✅ Yes |
| Logout | ✅ | ✅ | ✅ Yes |
| Dashboard data | ✅ UI | ✅ `/api/dashboard` | ❌ **Not wired** — UI uses static arrays |
| Scan list | ✅ UI | ✅ `/api/scans` | ❌ **Not wired** — UI uses static arrays |
| AI inference | Hook exists | ✅ `/api/ai/inference` | ❌ Scan uses fake timeout |

**Next logical task:** Create `dashboardService.ts` + `useDashboard` hook; replace mock arrays in `DashboardScreen.tsx`.

---

## 16. Glossary (quick terms)

| Term | Meaning |
|------|---------|
| API | Way for apps to request data over the internet |
| JSON | Text format for data: `{"name": "Sarah"}` |
| Token | Proof of login (like a wristband at a club) |
| Route | A URL path on the server |
| Model | Database table definition + helper methods |
| Component | Reusable UI piece (button, card, screen section) |
| Hook | React function that adds behavior (`useState`, `useAuth`) |
| Monorepo | Multiple related projects in one git repo |
| BFF | Backend For Frontend — one API tailored for the mobile app |
| Placeholder | Temporary fake implementation until real feature is built |

---

## 17. How to give context to another AI

Copy-paste this prompt when starting a new chat:

---

```
I'm working on the CURA project at [path to Cura-2].

Read these files first:
1. docs/PROJECT-HANDBOOK.md  (full project explanation)
2. docs/phases-status.md     (what's completed)
3. docs/api.md               (API reference)
4. docs/database-schema.md   (MongoDB collections)

Stack:
- mobile-app: Expo 52, React Native, TypeScript, Expo Router, Redux, JWT auth
- backend: Node.js, Express, MongoDB (Mongoose), JWT
- ml-service: Python FastAPI (stub)

Key rules:
- Mobile ONLY calls backend (never ML directly) — ADR 001
- Design tokens from Splash screens — ADR 002
- MongoDB + JWT auth — ADR 003

Current priority: [DESCRIBE YOUR TASK HERE]

Do not rebuild from scratch. Extend existing patterns.
```

---

## 18. Other docs in this repo

| File | Contents |
|------|----------|
| [`README.md`](../README.md) | Quick start |
| [`docs/architecture.md`](architecture.md) | System diagram |
| [`docs/backend-architecture.md`](backend-architecture.md) | Backend layers |
| [`docs/design-system.md`](design-system.md) | Colors, components |
| [`docs/database-schema.md`](database-schema.md) | MongoDB collections |
| [`docs/api.md`](api.md) | All endpoints |
| [`docs/adr/`](adr/) | Architecture decision records |

---

## 19. One paragraph summary (for README or pitches)

**CURA** is an AI-assisted health mobile platform built as a production-style monorepo: an Expo/React Native client for onboarding, authentication, and a tabbed dashboard (home, scan, history, profile); a Node.js/Express backend with JWT auth, MongoDB persistence, and REST APIs for users, scans, health metrics, and AI insights; and an internal Python/FastAPI ML service (currently stubbed) for future medical inference. The design follows a cyan-on-white CURA brand derived from custom splash screens, with architecture documented via ADRs emphasizing a single API gateway, scalable folder structure, and phased feature delivery.

---

*End of handbook. Keep this file updated when major features land.*
