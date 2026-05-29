# ADR 002: Design System — CURA Theme

**Status:** Accepted (implemented)  
**Date:** 2026-05-29

## Context

The product needs a consistent premium identity. An onboarding splash and token system already exist in the CURA frontend (`#29C3F3` primary, navy dark mode, glass surfaces).

## Decision

**Single source of truth:** Splash screens (`app/Splash/`, `splashLayout.ts`).

All app surfaces use the **same light palette** extracted into `src/theme/tokens/`:

- White background (`#FFFFFF`)
- Cyan primary (`#29C3F3`)
- Text hierarchy (`#2C3E50` / `#95A5A6`)
- No gradients, no dark navy theme, no glassmorphism

`splashLayout.ts` consumes tokens; UI primitives mirror splash styles.

## Consequences

- Auth, Dashboard, AI, Profile, Settings inherit splash identity
- New colors require splash design change first
- `GlassCard` deprecated → `FormSection` (flat layout)
