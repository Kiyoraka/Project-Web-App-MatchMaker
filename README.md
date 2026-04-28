# MyDeenMate

A click-through MVP demo of an Islamic Compatibility / Matchmaking platform leading to Nikah. Positioned as a **scientific decision-support tool** for Muslim marriage — not a swipe app — gated by Zero-Trust e-KYC and stabilized by a Wali (guardian) anchor.

This repo contains a **hardcoded vanilla web demo**. No frameworks. No build step. No backend. Open `index.html` in any modern browser and the full operational flow runs against `localStorage`.

## Run

```
1. Open index.html in Chrome / Edge / Firefox / Safari.
   (No npm install. No server. Just open the file.)
```

## Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | `admin@gmail.com` | `admin123` |
| Candidate | any email (e.g. `aisha@example.com`) | `admin123` |
| Wali | any email (e.g. `wali.uncle@example.com`) | `admin123` |

Role is selected on the login page via radio toggle.

## Stack

- HTML5 (semantic, no templating engine)
- CSS3 (custom properties, no preprocessor, no Tailwind)
- Vanilla JavaScript ES2020 (no React, no Vue, no jQuery, no build)
- localStorage as a mock database
- Google Fonts (Plus Jakarta Sans + Inter + JetBrains Mono) via `<link>`

## Theme — Emerald Sanctum

Deep emerald + antique gold + cream/charcoal. Avoids "hookup app" colors per the product brief. Modern UI patterns applied — glassmorphism cards, bento grid, subtle Islamic 8-point geometric pattern, aurora hero gradient, animated SVG ring dial.

## Operational Flow (5 phases)

1. **Integrity Lock** (Phase 1) — e-KYC mock + marital status declaration. Boolean `k` multiplier. Dark mode mandatory.
2. **Engine Room** (Phase 2) — 20 situational sliders for psychometric + spiritual alignment.
3. **Sorting Desk** (Phase 3) — Drag-drop tiles into Δ Dealbreakers vs ε Preferences.
4. **Match Dashboard** — Animated SC dial + radar chart + Wali Anchor Badge. Lead with score, not photos.
5. **Wali Portal** — Confidence slider injects ω into the formula. Live SC preview as Wali drags.

## Compatibility Scoring

The real Success Coefficient algorithm is **IP-protected** and lives in the production backend. This demo uses a **mock** implementation in `assets/js/formula.js` that returns plausible-looking scores from a simple weighted blend — it does NOT reproduce the production math.

## File Map

```
index.html              Login gate
pages/                  Candidate, Wali, Admin pages
assets/css/             tokens, base, components, pages
assets/js/              auth, store, mock-data, formula, dial, radar, drag-drop, router
assets/img/             logo, 8-point geometric pattern, 9 placeholder avatars
Project Resources/      Briefing material (gitignored — IP-sensitive)
```

## Out of Scope

- Real backend / Python formula engine
- Real e-KYC integration (mocked with fake camera frames)
- Real chat (the Interaction Lock is shown as a static notice)
- Photo uploads (initial-style avatar placeholders only)
- Push notifications, SMS
- Multi-language (English only)
- Database persistence beyond localStorage

These are deferred to the full Python/PostgreSQL build per the May 2026 guideline.
