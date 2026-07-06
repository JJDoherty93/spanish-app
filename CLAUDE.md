# Aprende Español — project notes

A zero-build, installable **PWA** that teaches beginner Spanish. Plain HTML/CSS/JS, no
framework, no bundler. ES modules loaded via `<script type="module">`. `sw.js` is a classic
worker. Sibling project to `../workout-app` and shares its conventions.

## Run locally
```
node server.cjs        # or: npm start
```
Opens on http://localhost:3000 and prints your LAN IP so you can open it from your phone on
the same Wi-Fi (http://<LAN-IP>:3000).

## What it does
Three tabs:
- **Hoy** — daily streak, how many vocab cards are due, buttons to review / continue a lesson.
- **Aprender** — 8 progressive units. Each has a plain-English grammar note, a vocab list with
  🔊 (normal) and 🐢 (slow) pronunciation buttons, and tap-the-tiles sentence-builder drills.
  Opening a unit seeds its words into the spaced-repetition deck.
- **Repasar** — Leitner spaced-repetition flashcards over all words currently due.

Pronunciation uses the **Web Speech API** (`speechSynthesis`) with an `es-ES` voice — no audio
files, works offline once the OS has a Spanish voice. Progress (SRS state, streak, which units
you've started) lives in **localStorage**, per-device, no backend.

## Key files
- `js/data.js` — **source of truth**: the 8 units (grammar, vocab, sentence exercises). Derives
  `ALL_WORDS` / `wordById` / `unitById`. Add content here; every vocab item needs a unique `id`.
- `js/srs.js` — Leitner spaced-repetition, **pure functions** (state + grade + today → state).
- `js/storage.js` — localStorage: SRS cards (`srs:<wordId>`), started units, streak.
- `js/audio.js` — Web Speech wrapper: picks a Spanish voice, `say()` / `saySlow()`.
- `js/ui.js` — renders all screens + the sentence-builder and flashcard interactions.
- `js/app.js` — bootstrap, routing (tab id or `unit:<id>`), service-worker registration.
- `css/styles.css` — warm-dark palette via CSS variables (muted flag red/gold).
- `sw.js` — offline cache. **Bump `CACHE_VERSION`** whenever you change any app file.
- `scripts/make-icons.cjs` — regenerates the flag-band app icons (rarely needed).

## Adding lessons
Append a unit object (or add vocab/sentences) in `js/data.js` — that's the only place. Then bump
`CACHE_VERSION` in `sw.js`. New units auto-appear in Aprender and their words feed Repasar.

## iOS PWA quirks (important)
- **Service worker needs a secure context** — HTTPS or `http://localhost`. It will NOT register
  over a plain `http://<LAN-IP>`, so offline caching won't work during LAN testing (the app still
  runs, just online). For real offline install, deploy to HTTPS.
- **Speech needs a user gesture** — every pronunciation call here is behind a tap, so it's fine.
  If a device has no Spanish voice, the app shows a one-time toast and still reads with `lang=es-ES`.
- iOS uses the `apple-touch-icon` link tag for the home-screen icon (mostly ignores manifest icons).
- iOS caches the SW aggressively: to pick up an update, fully close the app from the app switcher,
  or bump `CACHE_VERSION`.

## Deploying for the real iPhone install (free HTTPS)
GitHub Pages is the easiest match (static, free):
1. `git init && git add . && git commit -m "Aprende Español PWA"`
2. Push to a GitHub repo, then Settings → Pages → deploy from `main` / root.
3. Open `https://<user>.github.io/spanish-app/` in Safari → Share → Add to Home Screen.
(The `.nojekyll` file is included so GitHub Pages serves all files as-is.)

## Data / privacy
All progress lives in this origin's localStorage. Per-device, no sync. Clearing Safari data wipes it.
