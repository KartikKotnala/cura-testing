# Design System — Splash Authority

**Source of truth:** `mobile-app/app/Splash/*` and `mobile-app/src/theme/splashLayout.ts`

All screens (Auth, Dashboard, AI, Profile, Settings) must use tokens from `mobile-app/src/theme/tokens/` only.

---

## 1. Extraction summary

### Color palette (only these 5 hex values)

| Token | Hex | Splash usage |
|-------|-----|----------------|
| `primary` | `#29C3F3` | CTA, active dot, focus border |
| `textDark` | `#2C3E50` | Titles |
| `textLight` | `#95A5A6` | Subtitles |
| `white` | `#FFFFFF` | Background |
| `grey` | `#E0E0E0` | Inactive dots, borders |

**Gradients:** None on Splash — app uses **flat white** backgrounds.

### Typography

| Role | Size | Weight | Color | Line height |
|------|------|--------|-------|-------------|
| Title | 22 | 800 | textDark | 28 |
| Subtitle | 16 | 400 | textLight | 24 |
| Button | 18 | bold | white | — |

### Spacing (px)

`4, 8, 12, 16, 20, 24, 28, 32` — from header, slide, bottom, and text section padding/margins.

### Border radius (px)

`4` (dot), `5` (active dot), `30` (CTA pill).

### Shadows / glow

Only on primary CTA:

- `shadowColor: #29C3F3`
- `offset: {0, 4}`, `opacity: 0.3`, `radius: 8`, `elevation: 4`

### Motion

- Screen transition: `slide_from_right`, **300ms**
- Press: `activeOpacity: 0.8`
- Carousel: `scrollEventThrottle: 16`, paging enabled

### Layout

- Logo: **130×58**
- Button height: **56**
- Illustration width: **82%** of screen width
- Horizontal padding: **24** (screen), **28** (illustration), **32** (slide text)

---

## 2. Token modules

```
src/theme/tokens/
  colors.ts      palette + semantic colors
  typography.ts  title, subtitle, button, label, link
  spacing.ts     splash spacing scale
  radius.ts      dot, dotActive, button
  shadows.ts     primaryButton glow
  motion.ts      transitions + press
  layout.ts      logo, button, illustration
  index.ts       public exports + legacy aliases
```

---

## 3. UI primitives (consume tokens only)

| Component | Maps to splash |
|-----------|----------------|
| `Screen` | `container` — white, dark status bar |
| `Logo` | `header` + `logoImage` |
| `Text` | `title`, `subtitle`, `buttonText` |
| `Button` | `button` + `buttonText` + shadow |
| `Input` | grey border → primary focus |
| `RoleToggle` | pagination dot language |
| `FormSection` | `textSection` spacing rhythm |

---

## 4. Rules for future screens

1. Import from `src/theme/tokens` or `src/components/ui` — never hardcode hex.
2. Do not add colors outside `palette`.
3. Do not use dark navy / glass gradients (not in Splash).
4. Use `Logo` image header, not invented brand type.
5. Primary actions use `Button` variant `primary` (56px, radius 30, cyan glow).
6. Body copy uses `subtitle`; headings use `title`.

---

## 5. Usage

```tsx
import { Screen, Logo, Text, Button, Input, FormSection } from '@/components/ui';
import { palette, spacing } from '@/theme/tokens';

<Screen>
  <Logo />
  <Text variant="title">Dashboard</Text>
  <Text variant="subtitle">Your overview</Text>
  <Button title="Continue" onPress={...} />
</Screen>
```
