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
| Candidate | any email (e.g. `aisha@gmail.com`) | `admin123` |
| Wali | any email (e.g. `wali.uncle@gmail.com`) | `admin123` |

Role is selected on the login page via radio toggle.

## Stack

- HTML5 (semantic, no templating engine)
- CSS3 (custom properties, no preprocessor, no Tailwind)
- Vanilla JavaScript ES2020 (no React, no Vue, no jQuery, no build)
- localStorage as a mock database
- Google Fonts (Plus Jakarta Sans + Inter + JetBrains Mono) via `<link>`

## Theme — Emerald Sanctum

Deep emerald + antique gold + cream/charcoal. Avoids "hookup app" colors per the product brief. Modern UI patterns applied — glassmorphism cards, bento grid, subtle Islamic 8-point geometric pattern, aurora hero gradient, animated SVG ring dial.

## Operational Flow

### Linear Onboarding (full-screen, no nav)
1. **Integrity Lock** — e-KYC mock + live selfie + marital status declaration. Dark mode mandatory.
2. **Engine Room** — 10 psychometric + 10 spiritual situational sliders. Building Your Resonance Profile.
3. **Sorting Desk** — Drag-drop 12 tiles into Δ Dealbreakers vs ε Preferences. High-friction warning above 5 dealbreakers.

### Role Dashboards (consistent left-sidebar shell + hash-routed panels)

**Candidate Dashboard** (`pages/candidate-match.html`)
- `#match` — SC dial + radar + Wali Anchor Badge (default)
- `#wali-status` — Anchor detail
- `#flags` — Green flags + interaction lock
- `#resonance` — Read-only Phase 2 answers
- `#tiles` — Read-only Phase 3 zones
- `#verification` — Integrity Lock status
- `#account` — Reset demo, sign out

**Wali Dashboard** (`pages/wali-dashboard.html`)
- `#pending` — Awaiting your anchor (default)
- `#reviewing` — Mid-review
- `#approved` — Done
- `#mentees` — Candidates you anchor
- `#anchors` — History of submitted ω
- `#consultations` — High-risk matches needing recorded consult

**Admin Console** (`pages/admin-dashboard.html`)
- `#overview` — Mission Control stats (default)
- `#activity` — Recent match feed
- `#candidates` / `#walis` / `#matches` — Read-only tables
- `#formula` — Compatibility scoring reference (IP-protected note)

## Demo Walk-through (two browser windows)

1. **Window A** — login as `aisha@gmail.com` (Candidate). Walk Integrity Lock → 20 sliders → Sorting Desk → Match Dashboard. Note Wali Anchor Badge is "Reviewing".
2. **Window B** — login as `wali.uncle@gmail.com` (Wali). Open the inbox, click match-001, drag the confidence slider, watch the mini-dial update live, click Submit Anchor.
3. **Window A** — within ~2.5s the dial re-animates to the new score and the badge flips to "Wali Verified" with the boost percentage.
4. **Window C (optional)** — login as `admin@gmail.com` to see the bento dashboard with all match states.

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
