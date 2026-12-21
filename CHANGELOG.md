# Changelog

All notable changes to Cramagotchi. The format loosely follows
[Keep a Changelog](https://keepachangelog.com/) and the project follows
[Semantic Versioning](https://semver.org/). Releases reach `main` through
review-gated pull requests from `dev`; every release gets a `vX.Y.Z` tag.

## [3.5.0] — Install as an app on phones

### Added
- **Install on your phone** — the web app can be added to the home screen
  on Android ("Install app") and iOS ("Add to Home Screen"). It then opens
  like an app, without the address bar or browser toolbar, with its own
  egg icon and name. Android offers this only when the site is served over
  HTTPS. The installed app still needs a connection to load.

### Fixed
- Phones: tapping the navigation or a button no longer flashes a grey/blue
  highlight, and a long press no longer selects the button's text.
- Android `versionCode` 9, `versionName` 3.5.0.

## [3.4.0] — Accounts, sync, friends and a new phone layout

**Android may be unstable:** this version builds and passes its unit tests,
but has not been run on a device yet.

### Added
- **Accounts and sync (optional)** — sign in to keep progress the same on
  every device; changes made offline are sent on reconnect. If both the
  account and the device have progress, you choose which to keep.
- **Friends** — share your monster collection with a friend code.
- **Sync server** — Ktor with SQLite, rate limits, live updates and a health
  check. See `docs/DEPLOY-SERVER.md`. The app works locally without it.
- **Notices** when the server is unavailable or progress cannot be saved on
  the device.
- **Overdue deadlines** are highlighted and listed first.

### Changed
- A deadline finished after its day gives 5 XP instead of 25.
- Past exams are hidden from midnight, and days follow the device's local
  time instead of UTC.
- The countdown says "Today" when the next item is today, and shows the
  number of overdue deadlines when nothing else is coming.
- The account is a small header button that opens a popup.
- Phones: navigation stays at the bottom; colours and theme open from a
  Customize button.

### Fixed
- Phone pages were wider than the screen.
- Desktop and web share the same layout and fonts.
- Synced devices could give the same graduated monster a different colour or
  pose. Monsters that already differ stay that way.
- Android opened a page that is not in the app (not yet confirmed on a
  device).
- Android `versionCode` 8, `versionName` 3.4.0.

## [3.3.0] — Highlight colour picker

### Added
- **Highlight colour picker** — pick one base colour and the entire
  palette derives from it, in both themes: a six-preset row (the stock
  accent family) plus a labelled **Custom** chip (line-art pencil,
  filled with the picked colour) opening the native colour input. Sage
  doubles as "back to stock". The choice persists in `localStorage`.
- **Full-palette derivation** — `colour.ts` computes every token
  explicitly (backgrounds, surfaces, ink, muted text, six accents,
  semantic aliases, recessed surfaces, borders, shadows, tag pills,
  monster fills) in both theme rules — nothing depends on the browser
  re-resolving `color-mix()` chains, so the whole app recolours, not
  just the saturated highlights.
- **Hue-tinted neutrals** — light-mode neutrals take the base hue with
  the stock lightness/saturation structure; the ceiling is lowered
  (surface 0.965, background 0.95) so picks read as paper, not glow.
- **Dark mode stays dark** — dark neutrals keep fixed low lightness
  (background 0.13, surface 0.16, shadow anchor 0.10) regardless of how
  light the picked base is, so dark mode always keeps a high amount of
  dark in the mix. Monsters keep their daylight canvas and espresso ink.

## [3.2.0] — Dark mode

### Added
- **Dark mode** — a dark-roast coffee palette (strictly no blue) built as a
  token override in `_colours.css`: the four base neutrals flip and every
  derived token (subject tags, monster fills, borders) recomputes through
  the existing `color-mix` chain; shadows and recessed depth re-anchor to a
  new `--color-roast-deep` so the light ink never paints glows.
- **Theme toggle** — a System / Dark / Light three-segment toggle in the
  header, in the same sliding-thumb language as the page nav and the
  Deadline/Exam toggle (aria-pressed on each option).
- **System sync & zero-flash boot** — the preference persists in
  `localStorage`; "System" follows the OS `prefers-color-scheme` live via a
  matchMedia listener; `<html data-theme>`, `color-scheme` and the
  theme-color meta update imperatively, and an inline pre-paint script in
  `index.html` resolves the theme before first paint so there is no light
  flash on boot.
- **Dark readability** — Quicksand's thin strokes step up one weight in
  dark mode (`--weight-regular` 400→500, `--weight-medium` 500→600).

### Fixed
- Monsters keep their daylight colours when the theme flips: creature art
  paints on a fixed cream canvas (`--color-monster-canvas`) with its own
  espresso ink tokens (`--monster-ink` / `--monster-ink-soft`); all
  sanctuary SVG line art and the header egg mark reference them.
- The dark-mode stage reads as a lamp-lit night scene: a layered top-down
  glow (lamp core + warm wash + faint ochre rim) behind the creature; the
  floor under the monster stays untouched.

## [3.1.0] — Sliding nav, mobile dock & engine hardening

### Added
- **Sliding page nav** — the List/Add/Calendar tab bar adopts the
  Deadline/Exam toggle's pattern: one recessed pill track, one thumb
  gliding to the active column (shared `--duration-glide`, 220 ms).
- **Mobile dock bar** — on mobile the nav is permanently visible: a fixed
  full-width bottom bar in the page background with a subtle top edge and
  safe-area insets; content keeps clear via `--nav-dock-clearance`. On
  desktop (≥ 768px) the nav returns to the page flow.
- **Icon generator** — `tools/generate-icons.cjs` regenerates the egg
  `favicon.ico` and the Android launcher mipmaps (pure Node, no image
  dependencies; verified byte-identical against the committed assets).

### Fixed — engine (regression-tested first in `EngineRobustnessTest`)
- Completing a task during the 3 s EATING window banks XP and preserves
  the in-flight block — previously a snack could shorten an in-flight
  meal break from 20 minutes to 5.
- `evaluateTime` repairs corrupt/legacy states: an active status with a
  null deadline resolves onward instead of sticking forever; stale
  deadlines on an awake monster are cleared.
- `sleepBlockMs` clears when a break ends and is never inherited by a
  freshly-graduated egg.
- The graduation roster dedupe keys on species + hue + collectedAt, so
  two graduations rolling the same hue no longer drop a collectible.
- `addTask` sanitizes 0/negative/NaN time estimates like `updateTask`.

### Fixed — UI
- Real APG tabs semantics: tab ids, `aria-controls`, `tabpanel`/
  `aria-labelledby` panel wiring, roving tabindex, and Arrow/Home/End
  navigation with focus following the selection.
- `SlidingToggle` exposes its state via `aria-pressed`; its thumb is
  `aria-hidden`.
- The calendar drops its invalid `role="grid"` (no row wrappers) and
  re-derives "today" per tick, so the highlight rolls over at midnight
  on a page left open.
- Break timer: `role="timer"` and `role="progressbar"` with live values,
  and a degenerate-block guard (progress 100, never NaN).
- The fallback date dialog closes on Escape and declares `aria-modal`;
  deadline chips say "Remove deadline"; `--text-2xs` is a real token;
  the celebration timer cleans up via effect `onCleanup`.

### Changed
- `xpProgressFor` is now the single XP-bar implementation, shared by the
  store and the test mocks (progress measured within the current
  evolution window) — mock/real drift is impossible.
- The devoured-task retention sweep runs every 5 minutes instead of
  every second.
- The z-index ladder and the nav track width are tokenized
  (`--z-dock/backdrop/popup`, `--nav-track-max-width`).

### Technical
- Android `versionCode` 5, `versionName` 3.1.0.

### Verification
- 110 engine tests (10 new since 3.0.0), 103/103 Angular tests (10
  new), clean `ng build`, KMP JS bundle resynced, desktop resources and
  Android compile clean.

## [3.0.0] — View pages, calendar & weight-sized breaks

### Added
- **Three view pages behind a tab bar** — the single scrolling view is now
  separate **List**, **Add** and **Calendar** pages (`App.activePage` signal;
  List boots by default; the monster sanctuary stays visible on every page).
- **Calendar page** — new `CalendarViewComponent`: Monday-first month grid of
  deadlines and exams with prev/next navigation (crossing year boundaries),
  today highlighted, Exam vs Due colour coding, subject pills with the shared
  hue mapping, optional HH:mm times, empty state and muted adjacent-month
  filler cells. Display-only; editing stays on the List page.
- **Weight-sized break timers** — completing a task starts a break sized to
  what was eaten: **SNACK = 3 s eating + 5-minute break**, **MEAL = 3 s
  eating + 20-minute break** (previously a uniform 25 minutes). Early
  deadline finishes keep the meal-length break.
- **Break-timer card** — the sleep banner is now a proper break card: title,
  "step away, stretch, breathe" subtitle, big MM:SS countdown, progress bar
  and a "back at HH:MM" line.
- **Egg identity** — favicon and Android launcher icon are now the Cramagotchi
  egg (SVG favicon plus generated multi-resolution `.ico` and `mipmap` PNGs),
  replacing the Angular default and the system default app icon.
- **Deploy webhook** — a repository webhook notifies the hosting server
  (authenticated with a shared secret) whenever a new version reaches
  `main` or a `vX.Y.Z` tag is pushed, so the live site updates itself.

### Changed
- **Finish button** — deadline chips' Finish action restyled to match the
  neumorphic theme: borderless sage with a deep diffuse lift, contact shadow,
  top-light inset edge, hover rise and press states.

### Technical
- `MonsterState.sleepBlockMs` persists the break length (`null` on legacy
  saves — the break timer falls back to the old 25-minute span so existing
  sleep blocks render accurately).
- Anti-distraction rule unchanged: tasks finished while the monster is on
  break bank XP and preserve both `sleepUntil` and `sleepBlockMs`.
- Android `versionCode` 4, `versionName` 3.0.0.

### Verification
- 88 engine tests (incl. 7 new `BreakLengthTest` specs), 91/91 Angular tests
  (10 calendar-view specs, 8 view-page specs, 3 break-span specs), clean
  `ng build`, KMP JS bundle resynced, desktop resources and Android debug
  compile clean.
