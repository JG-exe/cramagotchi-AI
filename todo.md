# Cramagotchi — Progress

Workflow: worked on `feat/monster-motion-and-redesign` (from `dev`, per `agents.md`),
human-review approved, merged into `dev` (`5b738f9`), shipped as PR
https://github.com/JG-exe/cramagotchi-AI/pull/3 (`dev` → `main`, awaiting merge).

Legend: **X** = not done · **V** = done

---

## Release status

- V All implementation + verification items below complete (no X remaining).
- V Feature branch merged into `dev` with changelog merge commit.
- V PR #3 merged on `personal` (865ea0a); `dev` fully merged into `main`
  (eb6f4a4, human-approved) via PR #4 (2d42f47) — Gradescope/backup repo current.
- V **v2.0.0** tagged on `main` and published:
  https://github.com/JG-exe/cramagotchi-AI/releases/tag/v2.0.0
- V **v2.1.0** — minor bump via PR #5 (2401244, human-merged): Android release
  build runs R8 minify + resource shrinking (release APK 6.23 MB → 1.44 MB);
  version alignment (Android 2.1.0/code 2, package.json 2.1.0). Tagged and
  published: https://github.com/JG-exe/cramagotchi-AI/releases/tag/v2.1.0.
  Release APK still unsigned (keystore deferred by decision).
- V Stray PR on `origin` (EHB-MCT) closed; note: a leftover `dev` branch remains
  pushed on `origin` and can be deleted there via the GitHub UI.

---

## 1. Monster replacement & motion (`monster.md` + `monster.svg`)

- V Replace the current hardcoded stage SVGs (blue scholar, purple graduate) with the
  `monster.svg` line-art style: single inline `<svg>`, warm token fills
  (`--monster-fill-*`), constant espresso stroke (`--stroke-monster` style, 2.75px).
- V Derive sibling variants for **EGG**, **HATCHLING**, **GRADUATED_BEAST** in the same
  style (decision: derivation approved by user — monster.svg only ships SCHOLAR).
- V Each stage body + each status face is defined once as an SVG `<symbol>` and combined
  with `<use>` inside a single `<g class="monster-body">` — keyframes target the parent
  group, so all stages inherit identical motion (no duplicated animation definitions).
- V All body transforms pivot from the bottom-centre ground contact point
  (`transform-box: fill-box; transform-origin: 50% 100%`) — grounded on the ambient shadow.
- V `MonsterStatus` → root container class (`is-idle`, `is-eating`, `is-sleeping`,
  `is-hungry`) via Angular signal bindings — CSS-only, no DOM teardown.
- V **IDLE:** `breathe` keyframes, 4.2s cycle, subtle rise + uniform scale (1.0 → 1.025),
  soft cubic-bezier easing.
- V **EATING:** `chomp` squash-and-stretch, 360ms loop, `scaleY(0.92)` + `scaleX(1.04)`,
  happy curved eyes + open mouth (expression swap).
- V **SLEEPING:** breath slowed 1.4× (5.9s), group opacity 0.9, dimmed silhouette,
  staggered `floatZzz` keyframes on two `z` glyphs drifting up-right and fading
  (0 → 0.85 → 0), closed sleepy eyes.
- V **HUNGRY:** `rumble`, 180ms loop, ±2px horizontal quiver, worried brows + wavy mouth.
- V Facial vector paths swap per status inside the SVG (symbol per face — idle, eating,
  sleeping, hungry), not pixel-overlay hacks.
- V Fill tint transitions interpolate (~360ms `transition` on the stage art) while the
  espresso line-art stroke stays constant.

## 2. User stories gap audit (`USER_STORIES.md`)

- V Epic 1 verified: add task (title required, weight, optional subject), complete →
  EATING + XP + devoured history, delete only uncompleted, collapsible archive, active
  count in header. No gaps found.
- V Epic 2 verified: 3s eat → 25m sleep timestamps, 1s-tick auto transitions,
  SLEEPING completion keeps XP without resetting `sleepUntil`, "Digesting peacefully..."
  banner, 24h zero-punishment HUNGRY, rumble cue + HUNGRY status pill. No gaps found.
- V Epic 3 verified: thresholds 50/150/300, stage updates automatically, XP progress bar
  with percent + "Maximum Evolution Achieved!" at cap.
- V US-3.3: distinct stage visuals (egg / hatchling / scholar w/ glasses+book / mortarboard
  beast) with status-matched animations — implemented in section 1.
- V Epic 4 verified: optional `estimatedMinutes`, ±15% variable XP with 85% floor,
  +50% accuracy bonus (inclusive 1.25× boundary), awarded XP hidden until completion and
  revealed in devoured history; active tasks show "≈" approximate wording only.
- V Epic 5 verified: multi-exam add/remove chips, nearest-upcoming countdown, 0 on the day,
  negative after, legacy `examDateIso` migration in `StorageRepository`.
- V Epic 6 verified: auto-save on every mutation to `cramagotchi_state`, restore on boot
  + immediate `evaluateTime`, unique-ID derivation from highest existing suffix.
- V Epic 7: subject pills map deterministically to a hue (0–359) via `--subject-hue`, now
  tonally mixed into the warm gamut (still deterministic per tag — no default blue).
- V Epic 8: mobile-first single column below 768px (monster header card first), two-pane
  split ≥768px (sanctuary 1fr / tasks 1.45fr); web + desktop + Android wiring untouched.

## 3. Full visual redesign (`design.md`)

- V Colour system: cool blue-gray neutrals fully replaced by the cream/espresso palette;
  all `color-mix()` computed borders, diffuse shadows, tag pills, monster fills and
  Material M3 `--mat-sys` overrides implemented (zero blue / cool slate / cyan).
- V Typography: **Quicksand** loaded in `index.html` (preconnect + stylesheet, faster than
  CSS `@import`), full size/weight/leading scale in `_typography.css`.
- V Distances: spacing scale, radii 8/16/24/pill, `--layout-max-width: 1080px`,
  `--stroke-monster: 2.75px`.
- V Breakpoints: `--bp-desktop: 768px`, pane ratios `--pane-ratio-tasks: 1.45fr` /
  `--pane-ratio-sanctuary: 1fr`.
- V Animations: duration tokens, soft cubic-bezier easings, warm diffuse hover/press
  shadows, plus a global `prefers-reduced-motion` fallback that stills all loops.
- V Redesigned **monster-sanctuary**: no harsh borders anywhere — soft diffused elevation
  only; token-based status pill with a calm semantic dot (emoji palette removed); refined
  exam chips/form; polished XP bar on recessed surface.
- V Redesigned **task-queue**: calm card form, warm Snack/Meal badges from tag tokens,
  warm subject pills, borderless recessed devoured-history toggle.
- V App shell: professional header (app title + calm tagline), consistent gutters,
  ground-aligned layout; all experimental dead CSS removed.

## Verification

- V `ng test` — 24/24 Angular UI tests pass (12 original contracts + 12 invalid-input
  probes in `input-validation.spec.ts`: empty/malformed/impossible exam dates rejected,
  negative/zero/non-numeric estimates and actual-minutes rejected, empty title rejected).
- V Frontend boundary hardened: `isValidIsoDate()` (strict `YYYY-MM-DD` + real calendar
  check incl. leap days) now guards `onAddExam` — the engine stores `dateIso` verbatim,
  so garbage may never reach it; engine side already survives garbage via
  `isoDaysFromCivil → null` (`nearestExamDays` skips it, never crashes).
- V `ng build` — production build clean (web / desktop / android all consume this output).
- V Desktop/web parity: desktop serves the Angular bundle copied into classpath resources
  at build time (`:desktopApp:bundleWebApp` → `/webapp/**`), so a stale desktop jar shows
  an old UI. After any frontend change, rebuild with `./gradlew :desktopApp:processResources`
  (bundled extras: literal CSS fallbacks added before every `color-mix()` / `min()` /
  `aspect-ratio()` declaration and in every SVG fill, so the older JavaFX WebView
  (WebKit) degrades gracefully instead of dropping declarations).

## Decisions log

- V **No shrinking on desktop** (v2.1.0 era): investigated R8/desktop analogs —
  measured `installDist` 44 MB of which 32 MB is the JavaFX WebKit bridge and
  only 228 KB is our bytecode (nothing to shrink); a jlink self-contained
  image measures 87 MB on disk (70 MB compressed) — *larger* than the jar
  folder, only paying off for targets with no JDK. Desktop stays a plain
  fat distribution; revisit jlink/jpackage only if "no-JDK installers"
  become a goal.
- V monster.svg only contains the SCHOLAR stage → user chose to **derive 3 sibling
  variants** (EGG, HATCHLING, GRADUATED_BEAST) in the same art style (satisfies US-3.3).
- V Noted & fixed: old scholar (blue) / graduate (violet) SVGs and subject-pill fallback
  violated design.md's zero-blue rule — resolved by the token rewrite.
- V Scholar's original "book-as-mouth" repositioned to a small held book so status
  expressions (eat/sleep/hungry faces) can swap freely in the mouth area, per monster.md.

---

# Style finalization (vs `cramagotchi_live_style_preview.ts` reference)

- V **Decision:** adopt preview's task-first two-pane layout (Study Queue left 1.45fr,
  sanctuary right 1fr, sticky monster column on desktop); keep `monster.md`-exact motion
  timings (breathe 4.2s / chomp 360ms / rumble 180ms / sleep 5.9s), `transform-box:
  fill-box` anchoring, Material form fields, all testids, `prefers-reduced-motion`, and
  "≈ XP" wording — preview's 520ms chomp, stage/status switchers and swatch footer skipped.

Branch: `feat/style-finalization` (from `dev`). Reference archived at
`design/cramagotchi_live_style_preview.reference.ts`.
- V Refined monster art symbols into sanctuary: egg with speckles + crack line, hatchling
  with double sprout, graduated beast with bear ears + tilted mortarboard + ochre tassel.
- V Hand-drawn stroked Zzz glyphs (path-based, font-independent for old JavaFX WebKit)
  floating up-and-right, outside the monster-body group.
- V Stage meta: Lv. + label + one-line description caption under the arena
  ("Warm & speckled…" etc.).
- V Playful status pills, enum word first ("IDLE · Calm", "EATING · Nomming…",
  "SLEEPING · Sleeping", "HUNGRY · Peckish") — contains-checks in tests still pass.
- V Live MM:SS sleep countdown ("pomodoro-timer" chip) in the sleep banner.
- V "Study Nourishment" XP section label; "Calm, zero-punishment study sanctuary" tagline.
- V Study Queue header ("Study Queue" / "N remaining") and warmer empty-state copy
  ("All queued study tasks devoured! Add another small step whenever you're ready.").
- V Verification: 24/24 `ng test` pass; `ng build` clean; desktop bundle rebuilt via
  `./gradlew :desktopApp:processResources`.

---

# Editable tasks & deadline/exam migration

Branch: `feat/edit-and-deadlines` (from `dev`).

Metric: **V** = done

- V **Decision:** every dated item gains a *kind* — `DEADLINE` (default) or `EXAM`
  (the high-stakes upgrade). Legacy stored exams (written before kinds existed)
  deserialise as plain deadlines via the field default; no manual migration.
- V Engine (`CramagotchiEngine.kt`): `ExamKind` enum; `Exam.kind` field;
  `addExam(…, kind = DEADLINE)`; new pure `updateTask` (uncompleted tasks only —
  completed ones stay immutable for history consistency; blank title keeps the old
  title, non-positive/absent estimate clears it) and `updateExam` (subject/date/kind,
  unknown id = no-op); `nearestUpcomingExam` helper so the countdown banner can name
  the right item ("days until next deadline" vs "next exam").
- V Store (`monster-store.service.ts`): `ExamKind` type + `kind` on `ExamRef`;
  `nearestUpcomingExam` computed; `updateTask` / `updateExam` delegating to the engine;
  `addExam` passes the chosen kind.
- V Sanctuary UI: Deadline/Exam segmented toggle in the add form (deadline preselected);
  chips show a `Due` vs a stronger espresso `Exam` kind tag; per-chip pencil button
  opens an inline edit form (subject / date / kind + Save/Cancel) — invalid dates
  never reach the engine (same `isValidIsoDate` gate).
- V Task queue UI: pencil button per active task opens an inline edit form
  (title / subject / estimate / Snack-Meal segmented control); save disabled on blank
  title; garbage estimate passes null (cleared), never a raw string.
- V Task add form weight selector (and edit form) moved off Material radio-group
  (whose initial `[ngModel]` writeValue renders checked too late in some harnesses)
  onto deterministic signal-driven segmented buttons.
- V Tests: Kotlin `EditFeatureTest` (12 cases) + deadline/kind cases in
  `ExamPortfolioTest`; Angular suites grow 24 → 32 (kind toggle, chip kind tags,
  banner wording, task & exam edit flows, edit-form invalid-input probes).
- V Verification: `:shared-logic:allTests` green (JVM/JS/wasm), JS assets re-synced,
  32/32 `ng test`, `ng build` clean, desktop bundle + android unit tests green.

---

# Persistent storage on desktop (+ Android audit)

Branch: `fix/platform-persistent-storage` (from `dev`).

Metric: **V** = done

- V **Diagnosis:** the Angular store saves to `localStorage` on every mutation on all
  three platforms, but JavaFX 21's `WebEngine` kept DOM storage in memory only —
  desktop saves evaporated on app exit (browser + Android were unaffected).
- V `WebEngine.userDataDirectory` (added in JavaFX 23) now points at a per-user
  profile dir: `%APPDATA%\Cramagotchi\webview` on Windows, `~/.cramagotchi/webview`
  elsewhere (macOS/Linux). Set before the engine loads content; created on demand.
- V JavaFX bump: `21.0.4 → 23.0.1` (first version with `userDataDirectory`;
  verified present in the resolved `javafx-web-23.0.1-win.jar`).
- V Desktop JDK: `jvmToolchain(17 → 21)` — matches the Gradle daemon JVM
  (`org.gradle.java.home=jdk-21.0.10`), JavaFX 23's runtime baseline.
- V Guarded fallback: if the profile dir cannot be created (read-only home,
  safety software), the engine silently falls back to the previous session-only
  behaviour with a warning — startup never crashes.
- V Android audit: **no change needed** — `MainActivity` already sets
  `domStorageEnabled = true` and Android WebView persists localStorage per app
  install; the `WebViewAssetLoader` origin (`https://appassets.androidplatform.net`)
  is stable across restarts; `allowBackup="true"` is already set.
- V Verification: desktop compiles + bundles, `:androidApp:compileDebugKotlin`,
  `:shared-logic:allTests`, 32/32 `ng test`, desktop `processResources` green.

## Risk register (what the Java/JavaFX bump might break)

- **New WebKit inside JavaFX 23** may render the redesigned UI slightly
  differently. The bundled literal CSS fallbacks (`color-mix`/`min`/
  `aspect-ratio` predecessors) stay in place and are ignored harmlessly —
  newer WebKit supports the real properties. → Smoke-test the desktop app
  once on your machine.
- **Toolchain 21 on desktop only** — `shared-logic` and `androidApp` stay on
  17 (bytecode target), so the Android/AGP build path is untouched; desktop
  consumes `shared-logic`'s `desktopJar` (jvmTarget 17) fine from Java 21.
- **First desktop launch after the bump** starts with an empty profile (the
  old data was never persisted anyway), i.e. a fresh EGG monster once.
- **Profile-lock:** if the desktop app is launched twice, the second instance
  may fail to open the same profile dir → the guarded fallback returns null
  and session-only storage kicks in instead of crashing.
- **CRAMAGOTCHI_DEV_SERVER_URL dev path** uses the same profile dir; deleting
  `%APPDATA%\Cramagotchi\webview` resets desktop state.
- Nothing else references JavaFX or the desktop toolchain (verified by grep),
  so the blast radius is limited to `desktopApp`.

---

# Layout coherence pass (deadlines card + emoji-free chrome)

Branch: `fix/layout-deadlines-card` (from `dev`).

Metric: **V** = done

- V **Header tofu fixed:** the 🥚 emoji behind/next to the brand name rendered as a
  hollow rectangle on the desktop WebView (no emoji font in JavaFX's WebKit).
  Replaced by an inline line-art egg SVG (same path family as the EGG stage),
  so the logo is font-independent everywhere. All other emoji/glyphs (⏳ 🌿 🎓
  ✎ ✕ ✓ 🍿 🍱 🍽️) replaced with inline SVGs or plain text for the same reason.
- V **New `exam-portfolio` component:** the deadlines/exams banner + chips + add
  form moved out of `monster-sanctuary` into a dedicated card styled like the
  task maker (same surface/radius/diffuse shadow), with a "Deadlines & Exams"
  section header echoing "Study Queue".
- V **Left pane order (all platforms — one shared bundle):** Deadlines & Exams
  card → task maker form → task list. Monster card stays in its sticky right
  panel; mobile stacks tasks first, sanctuary last.
- V `monster-sanctuary` keeps only the monster: card, avatar symbols, motion,
  sleep banner, XP bar (exam logic/markup/CSS fully extracted).
- V Verified: 32/32 `ng test`, `ng build` clean, JS re-synced, desktop bundle
  rebuilt, android + engine tests green. Desktop shows this structure on the
  user's next launch (new WebKit renders the card same as web).

- V **Form polish (follow-up):** Deadline/Exam toggle and Snack/Meal toggle now
  match the Material buttons' 40px control height; exam Add button switched
  from a washed-out stroked style to the flat sage treatment (readable rest &
  disabled states). Due/exam date fields: `DateMaskDirective` formats digits
  as you type into `YYYY-MM-DD` (placeholder shows the expected shape) while a
  calendar suffix button + click open the native date picker (`showPicker()`,
  ideal on Android/mobile; engines without it fall back to typed input).
  Separator garbage (e.g. `2026/02/10`) is never healed by the mask — the
  validity guard still rejects it. Verified: 34/34 `ng test`, build clean.
- V **Proper sliding toggle:** the segmented buttons (which had a fake sliding
  white background) are replaced by a shared `SlidingToggleComponent` — one
  track, one thumb gliding between the two halves via a 220ms transform.
  Used for Deadline/Exam (add + edit forms) and Snack/Meal (add + task edit).
  Labels stay real buttons; testids unchanged; active-class contract updated
  to `toggle-option-active`. Verified: 34/34 `ng test`, build clean, bundles
  rebuilt.
- V **Empty-name rejection:** a deadline/exam without a (non-whitespace) name is
  now rejected in both the add form and the inline edit form; blank task titles
  already were — all three surface a calm inline flag (`exam-form-error`,
  `exam-edit-error`, `task-form-error`) that clears as soon as typing resumes.
  Engine still never sees a blank name from the UI (chips may still render
  legacy subject-less exams). Verified: 36/36 `ng test`, build clean.
- V **Warnings under their own fields:** every form flag now renders directly
  beneath the input it belongs to, replacing the single bottom-of-form error
  paragraph. The exam/task structures split their form-level signals into
  per-field ones (`examNameError`/`examDateError`, `editNameError`/
  `editDateError`; `taskFormError` moves under the title field). Fields are
  wrapped in `.field-*-wrap` column wrappers that carry the old flex sizing;
  testids preserved (`exam-form-error`, `exam-edit-error`, `exam-date-error`,
  `exam-edit-date-error`, `task-form-error`). Native-pick + edit-start clear
  the matching flag. Verified: 36/36 `ng test`, build clean, bundles synced.

---

## Backlog (planned — not started)

- V **Deadline "finish in advance" bonus XP (done):** deadlines/exams currently only have
  edit + remove. Add a third chip action — *finish* — for completing the item
  before (or on) its date. Completing strictly before the deadline grants bonus
  XP on top of the normal reward; the earlier the finish, the bigger the bonus
  (tiered by days remaining — e.g. same-day = small, ≥ several days out = most).
  Finishing on the due date gives no bonus; after it, 20% of the base (changed
  2026-12-19, was the full base). Finishing removes the chip like remove does, but feeds XP and
  the monster. Pure logic (days-between, bonus tiers) should live in shared-logic
  KMP so all three platforms share it; UI button per chip in `exam-portfolio`.
  **Shipped:** engine `finishExam()` + `earlyFinishXp()` tiers (base 25; +10 at
  1–2 days, +20 at 3–6, +35 at ≥7; none on/after the day) in shared-logic,
  tested in `FinishExamTest.kt`; store `finishExam()`; labeled sage "Finish"
  pill on DEADLINE chips only (`exam-chip-finish`) — EXAM chips never offer it
  (the exam day is its own milestone, and the engine refuses EXAM kind anyway).
  Feeding mirrors task completion (SLEEPING banks XP without resetting the
  timer) and evolution crossings auto-collect.

- V **Collectible monsters with random hue (done):** make monsters collectible — a
  collection of distinct monsters the user can unlock (e.g. by levelling /
  milestones), each one a different species variant. Every collected monster
  gets a random hue applied on acquisition (persisted with the save so the hue
  sticks — same creature never re-rolls). Builds on the SVG symbol system:
  hue via CSS custom property / fill token override so no per-hue asset is
  needed. Needs: collection model + persistence in shared-logic/KMP store,
  collection UI ( roster/gallery view), hue assignment + storage.
  **Shipped:** `CollectedMonster` in Models.kt + `collection` on AppState
  (persisted; old saves deserialize to empty); engine seeds the EGG species at
  creation and auto-collects each newly reached stage on task completion or
  deadline finish (`unlockCollectible`, multi-stage jumps handled), tested in
  `MonsterCollectionTest.kt`. Store exposes `collection`; the sanctuary card
  gains a "Collected Monsters" roster — mini stage-symbol tiles, each tinted
  by its rolled hue via a per-instance `--stage-fill` override (first roll
  sticks forever).
- V **Hotfix — desktop date picker:** the calendar button was dead on desktop
  (JavaFX WebView's older WebKit has no `showPicker()`). When the native
  picker is unavailable the button now opens a component-rendered fallback
  calendar (Monday-first month grid, prev/next navigation, backdrop click to
  close, picked day highlighted). Native `showPicker` stays preferred on
  Android/browser; a bare click on the text input opens the native picker but
  never the fallback, so masked typing keeps working. New testids:
  `date-fallback-calendar`, `date-calendar-prev/-next/-day`,
  `date-calendar-backdrop`. Verified: 40/40 `ng test`, build clean, bundles
  synced (desktop packages straight from `dist/web-app/browser`).
- V **Chip pill date format:** deadline/exam chips now render their stored
  `YYYY-MM-DD` as `DD Mon YYYY` (e.g. `2026-11-30` → `30 Nov 2026`) via
  `formatExamDateDisplay()` — parse-from-parts (no timezone drift), raw-string
  fallback for unparsable legacy values. Storage stays ISO everywhere; only
  the pill display changes. Verified: 43/43 `ng test`, build clean, bundles
  synced.
- V **Graduation → new monster:** reaching max stage (GRADUATED_BEAST, 300 XP)
  via a task completion or an early deadline finish now collects the
  fully-grown monster into the roster (species Pokédex rules unchanged — 4
  cards, first hue sticks) and immediately spawns a BRAND-NEW monster: fresh
  EGG, XP reset to 0, IDLE with cleared timers, and a new random hue
  (golden-ratio stir of the caller's rng) that tints the main monster card
  (`MonsterState.hue`, nullable → default token fill). Legacy saves are
  reconciled on load: `reconcileCollection()` backfills every species at or
  below the monster's stage (existing hues preserved) and tints a hue-less
  monster from its stage's roster entry; the store persists the backfill
  right after restore. Re-birth cycles keep the roster at 4 (unlock no-ops).

  Verified: 77 engine tests (10 new in `GraduationTest.kt`), 48/48 `ng test`
  (restore-reconciliation spec `monster-store-restore.spec.ts`), build clean,
  bundles synced, desktop resources + android debug compile clean.
- V **Gallery rework — only fully evolved monsters collect:** in the collected
  monsters tab, intermediate species cards are gone. Every monster is minted
  a hue at creation that sticks through all its evolutions (`MonsterState.hue`,
  persisted → reloading returns the same coloured growing monster). When the
  XP bar fills completely (max stage), the creature retires into the gallery
  permanently — keeping its unique hue and a randomly frozen ambient pose
  (sleeping or idling, `CollectedMonster.sleeping`, rolled per capture with a
  √2−1 stir) — and a brand-new monster spawns with its own forever-fixed new
  hue (golden-ratio stir). Legacy saves migrate on load
  (`reconcileCollection(state, now, hueRng)`): pre-2.2 species cards drop, a
  hue-less monster is minted a hue, and a save stuck at max graduates
  immediately. Roster seeds empty; `unlockCollectible`/
  `unlockSpeciesForEvolution` removed.

  Verified: 81 engine tests (rewritten `MonsterCollectionTest`,
  `GraduationTest`; migration incl. duplicate-guard), 60/60 `ng test`
  (gallery tile pose assertions, restore-reconciliation specs), `ng build`,
  desktop resources + android debug compile clean.
- V **View pages + calendar + Finish button (feat/view-pages-calendar):**
  the single scrolling view is now three pages behind a List / Add /
  Calendar tab bar (`App.activePage` signal; List on boot; monster
  sanctuary stays visible on every page). List page: deadline chips +
  countdown, study queue, devoured history — no forms. Add page: task
  form + deadline/exam form — no lists. Calendar page: new
  `CalendarViewComponent`, a Monday-first month grid of deadlines and
  exams (prev/next navigation crossing year boundaries, today highlighted,
  Exam vs Due colour coding, subject pills with the shared hue mapping,
  optional HH:mm, empty state, muted adjacent-month filler cells;
  display-only — editing stays on the List page chips). Deadline chips'
  Finish action restyled as an unmistakable button: espresso border, hard
  bottom shadow, uppercase label with a check glyph, hover lift + press
  states. `ExamPortfolioComponent`/`TaskQueueComponent` gained a
  `view: 'full' | 'list' | 'add'` input ('full' = previous behaviour, so
  existing usages stay valid).

  Verified: 81/81 `ng test` (10 new calendar-view specs, 8 new
  'App (view pages)' specs, ~19 existing form specs retargeted to click
  the Add tab first), `ng build` clean.
- V **Finish button neumorphic rework:** the hard-bordered espresso
  button clashed with the soft theme, so it is now borderless sage
  with a diffuse neumorphic shadow, then pushed further to pop: deeper
  32% diffuse shadow plus a contact shadow and a top-light inset edge,
  hover rise, `--space-md` padding.

  Verified: `ng test`, `ng build` clean.
- V **Break timer, weight-sized (feat/view-pages-calendar):** the sleep
  banner is now a break-timer card ("Break time", stretch/breathe
  subtitle, big MM:SS countdown, progress bar, "back at HH:MM"; testid
  `break-timer`). The block length follows the food: SNACK feeds start
  a 3s eating + 5-minute break, MEAL feeds a 3s eating + 20-minute
  break (was a uniform 25 min); early deadline finishes keep the
  meal-length break. `MonsterState.sleepBlockMs` persists the block
  length (null on legacy saves — the timer falls back to the old
  25-minute span). Anti-distraction rule unchanged: tasks finished
  while on break bank XP and preserve `sleepUntil`/`sleepBlockMs`.

  Verified: 88 engine tests incl. 7 new `BreakLengthTest` specs,
  91/91 `ng test` (3 new break-span specs), `ng build` clean, KMP JS
  bundle resynced, desktop resources + android debug compile clean.
- V **Sliding page nav, docked on mobile (feat/sliding-nav):** the
  List/Add/Calendar tab bar now uses the same sliding pattern as the
  Deadline/Exam toggle: one recessed pill track, one thumb that glides
  between the three columns (transform driven by the active page index,
  360ms standard ease). On mobile the nav is permanently visible, docked
  to the bottom of the viewport with safe-area support; content keeps
  clear via `--nav-dock-clearance`. On desktop (>= 768px) it returns to
  the page flow above the layout. Tabs stay real buttons; the thumb is
  decorative (`aria-hidden`, `pointer-events: none`).

  Verified: 93/93 `ng test` (2 new nav specs: thumb glide + real-button
  structure), `ng build` clean.
- V **Nav dock bar on mobile (feat/sliding-nav):** the docked page nav no
  longer floats: it rides in a fixed full-width bottom bar with the page
  background, a subtle top border and a soft upward shadow; the pill
  track sits centred inside it. On desktop the dock chrome disappears
  and the nav returns to the page flow.
- V **Adversarial review pass — engine holes + a11y wiring (dev):**
  two independent reviews (engine, UI) and a full verification sweep.
  Engine fixes, all regression-tested first (new `EngineRobustnessTest`,
  9 specs): completing a task during the 3 s EATING window no longer
  restarts the cycle (it could shorten an in-flight meal break to 5
  minutes — now it banks XP exactly like SLEEPING); `evaluateTime`
  repairs corrupt/legacy states (EATING/SLEEPING with a null deadline
  resolve onward instead of sticking forever; stale deadlines on an
  awake monster are cleared); `sleepBlockMs` is cleared when a break
  ends and never inherited by a graduated egg; the graduation roster
  dedupe keys on species+hue+collectedAt, so a same-hue graduation no
  longer silently drops a collectible; `addTask` sanitizes estimates
  like `updateTask` (0/negative/NaN → null). UI: real APG tabs wiring
  (tab ids, aria-controls, tabpanel/aria-labelledby panels, roving
  tabindex, Arrow/Home/End navigation with focus following the
  selection); SlidingToggle options expose aria-pressed and its thumb
  is aria-hidden; calendar drops its invalid role=grid/columnheader/
  gridcell (no row wrappers) and re-derives "today" per tick so the
  highlight rolls over at midnight on an open page; break timer gains
  role=timer/progressbar with live aria values and a degenerate-block
  guard (progress 100, never NaN); the fallback date dialog closes on
  Escape and declares aria-modal; deadline chips say "Remove deadline"
  instead of "Remove exam"; --text-2xs tokenized; celebration timer
  cleans up via effect onCleanup. Deliberately left: XP-bar tests
  still exercise the mock's formula (mock/real drift documented), the
  px-scale component dimensions, and the app-lifetime store interval.

  Verified: 109 engine tests (9 new), 99/99 `ng test` (6 new UI
  specs incl. a dedicated SlidingToggleComponent suite), `ng build`
  clean, KMP JS bundle resynced, bundleWebApp sync + desktop/android
  compiles clean.
- V **Ledger follow-ups (dev):** from the leave/fix ledger — (1) XP-bar
  math is now one shared pure helper (`xpProgressFor` in
  monster-store.service.ts) used by the real store AND the test mocks,
  so the suite exercises the real tiered formula and mock drift is
  impossible; pinned by a dedicated 4-spec tier suite. (2) The
  devoured-task retention sweep runs every 5 minutes (300 ticks)
  instead of every second — a mid-session expiry can wait, so the
  per-second tick is just one evaluate + one signal increment. (5)
  Banking XP during a block refreshes `lastFedAt` — now documented in
  the engine and pinned by a spec. (10) The nav thumb and the
  Deadline/Exam toggle share one `--duration-glide` token (220 ms) —
  same glide speed everywhere. (11) The z-index ladder is tokenized
  (`--z-dock/backdrop/popup`) with the rule commented: nothing
  hardcodes above the dock. (12) The nav track is one width everywhere
  (`--nav-track-max-width: 420px`).

  Verified: 110 engine tests (1 new), 103/103 `ng test` (4 new), `ng
  build` clean, bundleWebApp sync + desktop/android compiles clean.

- V **Dark mode with system/dark/light toggle** — Dark-roast coffee
  palette (no blue) implemented as a token override: the four base
  neutrals flip and every derived token (tags, monster fills, borders)
  recomputes via the existing `color-mix` chain; shadows and recessed
  depth re-anchor to a new `--color-roast-deep` so the light "ink" never
  paints glows. Quicksand thins out on dark backgrounds, so
  `--weight-regular`/`--weight-medium` step up one weight in dark mode.
  A `ThemeService` persists the three-state preference
  (`cramagotchi.theme` in localStorage), resolves "system" live via a
  matchMedia listener, and writes `<html data-theme>`, `color-scheme`
  and the theme-color meta imperatively; an inline pre-paint script in
  `index.html` (same storage key + rule) prevents a light flash on boot.
  The header gains a three-segment `ThemeToggle` in the sliding-toggle
  language (one gliding thumb, aria-pressed on each option).

  Verified: 112/112 `ng test` (9 new: 6 service, 3 toggle), `ng build`
  clean, `:shared-logic:desktopTest` green, desktop/android compiles +
  resources clean.

- V **Monsters keep their colours in dark mode + stage spotlight** —
  Creature art now paints on a fixed cream canvas
  (`--color-monster-canvas`) with its own espresso ink
  (`--monster-ink` / `--monster-ink-soft`) that never flips with the
  theme: the monster fills derive from the canvas token and every SVG
  stroke/fill in the sanctuary and the header egg mark references the
  ink tokens, so bodies, line art and grad caps stay daylight in dark
  mode. In dark the stage gains a soft top-down radial spotlight (warm
  lamp glow, café-at-night) so the daylight creature reads as lit
  rather than pasted on.

  Verified: 112/112 `ng test`, `ng build` clean.

- V **Spotlight restyled to match the monster art** — The dark-mode
  stage light is now a layered lamp scene: a bright core above the
  creature, a broad warm wash from the top edge, and a faint ochre rim
  tying it into the accent family. A blurred, irregular light pool
  (organic border radii) collects under the creature, and the SVG's own
  ground-shadow ellipse flips from dark espresso to a warm ochre glow
  in dark mode so it stays part of the scene. Glow layers sit behind
  the art via z-index -1 with `isolation: isolate` on the stage.

  Verified: 112/112 `ng test`, `ng build` clean.

- V **Highlight colour picker — one base colour drives the palette** —
  Pure colour math (`shared/colour.ts`): the picked base seeds the
  primary highlight; the other five accents (ochre, terracotta, moss,
  rose, plum) derive from it by replaying each role's stock hue offset,
  saturation ratio and lightness delta — measured against the default
  sage anchor, so the stock palette reproduces exactly at default and
  any pick keeps role character (muted stays muted). Dark mode applies
  each role's stock light→dark lift on top. `HighlightService` persists
  the hex (`cramagotchi.highlight`), and writes a dynamically injected
  `<style>` carrying both a `:root` and a `[data-theme="dark"]` rule —
  appended last it wins by stylesheet order without touching inline
  styles (which would defeat the dark block). Everything downstream
  (tag pills, monster fills, XP bar, status colours, focus rings) already
  color-mix()es from the six accent tokens, so it all follows
  automatically. The header gains a `HighlightPicker`: six preset
  swatches + a native colour input (visually a swatch, keyboard
  reachable); sage = stock palette (reset).

  Verified: 127/127 `ng test` (15 new: 6 colour math, 6 service, 3
  picker), `ng build` clean, desktop/android compiles + resources clean.

- V **Highlight picker: full-palette derivation + presets/custom split** —
  The derived palette now covers EVERY token explicitly (neutrals,
  accents, semantic aliases, recessed surfaces, borders, shadows, tag
  pills, monster fills) in both theme rules — nothing relies on the
  browser re-resolving color-mix() chains, which is why only the XP bar
  (direct saturated var) had visibly moved before. Neutrals take the
  base hue with stock lightness/saturation structure; dark mode keeps
  fixed low lightness (l ≤ 0.11 bg) regardless of base — pinned by a
  spec. The picker separates the six preset dots from the custom
  control: a divider, then a labelled "Custom" chip (line-art pencil)
  filled with the currently picked colour.

  Verified: 131/131 `ng test` (4 new), `ng build` clean.

---

# Renaming the monster (built, currently unused)

`renameMonster()` in `monster-store.service.ts` is finished and tested, and
its `MonsterRenamed` event already syncs between devices (the latest rename
wins). No screen calls it, so every monster is called "Munch". Kept on purpose.

What could be done with it, roughly from small to large:

- X **Rename in place:** a pencil next to the name in the monster card, with the
  same Save/Cancel as the task and deadline edit forms. Only needs UI, plus a
  maximum name length.
- X **Tell friends apart:** the friends view shows the monster's name as the
  friend's name, so everyone is "Munch" there now. Renaming fixes that without
  a separate profile name. The name would then be visible to friends, which the
  form should say. Snapshots are only pushed on start and graduation, so a
  rename would also have to queue one.
- X **Name the new egg:** offer an optional name when a monster graduates and a
  new egg appears. Skippable and shown once, to stay out of the way of studying.
  Today the new egg simply keeps the old name.
- X **Names in the gallery:** remember what each retired monster was called.
  Needs a name field on the collected monster in shared-logic, with old saves
  reading as "no name".
