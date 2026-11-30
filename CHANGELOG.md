# Changelog

All notable changes to Cramagotchi. The format loosely follows
[Keep a Changelog](https://keepachangelog.com/) and the project follows
[Semantic Versioning](https://semver.org/). Releases reach `main` through
review-gated pull requests from `dev`; every release gets a `vX.Y.Z` tag.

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
