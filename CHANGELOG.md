# Changelog

All notable changes to Cramagotchi. The format loosely follows
[Keep a Changelog](https://keepachangelog.com/) and the project follows
[Semantic Versioning](https://semver.org/). Releases reach `main` through
review-gated pull requests from `dev`; every release gets a `vX.Y.Z` tag.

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
