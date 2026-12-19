# Agent Notes — project state, caveats and environment quirks

Accumulated notes for any agent picking this project up. Read together with
`docs/PHASE2-BACKEND.md` and `docs/PHASE3-ACCOUNTS-SYNC.md`.

## Current state (December 2026)

- Phases 2 and 3 (friends, accounts, sync) are merged into `dev`, not into `main`.
  The old phase branches are fully merged and need no further work.
- So is `feat/sync-hardening`: sync QA fixes, the SQLite server, desktop layout
  and font fixes, and a cleanup. `main` only changes through a human-merged PR.

### How sync works, in short

- `lastSyncedSeq` only moves past events the device has applied. A gap, seen in
  the `{head}` greeting, a broadcast or an ack, is filled from the log first.
- An event still in the outbox is already applied locally; meeting it in the log
  acknowledges it and never applies it twice.
- Any failure goes OFFLINE and retries with backoff (1 s up to 30 s) until sign-out.
- A device is linked to one account (`cramagotchi_sync_owner`). Only an unlinked
  device adopts server state, and an unreadable checkpoint never replaces a save.
- The first device on an empty account uploads its whole save as the checkpoint
  and drops its queue. Progress from before sync existed has no events.
- "Keep local save" overwrites the account (`PUT /sync/state`): the log is wiped,
  seqs keep rising, and `replacedSeq` tells linked devices to take the new state
  and drop their queue. This is the only time a linked device adopts.
- Friends asks `GET /health` and checks the body, because the hosting panel
  answers with its own 404 while the server is down.
- `cramagotchi/contract/` holds wire-format fixtures read by both the server and
  the Angular tests. Change the format there first.

## Caveats / follow-ups

- **WebSocket auth uses a query parameter** (`/sync/ws?token=<sessionToken>`),
  because browsers cannot set headers on the WS handshake. Acceptable behind
  TLS; revisit if the backend is ever fronted by a proxy that logs query strings
  (nginx `proxy_set_header Upgrade/Connection` lines are also required for WS).
- **The server stores everything in one SQLite file** (`DB_PATH`); tests run on
  SQLite too. It replaced the Postgres planned in the phase 2/3 docs. Deployment
  and backups: `docs/DEPLOY-SERVER.md`. Not yet tried on the real host or behind
  Cloudflare.
- **The desktop app renders in JavaFX's older WebKit**, not Chromium: no `env()`
  (one unsupported value voids the whole declaration), no WOFF2, no
  `showPicker()`. jsdom tests cannot see any of this, so check layout changes in
  the desktop app too. The List page was compared at 320-1100 px; the Add,
  Calendar and Friends pages were not, and neither was the Android app.
- **The desktop port (41763) is part of the save's origin.** Changing it orphans
  every desktop save. If it is taken, the app opens on a random port with an
  empty-looking save.
- Event ids fall back to `evt-...` where `crypto.randomUUID` is missing (plain
  http on a non-localhost address). The server only accepts UUIDs, so those
  events would never sync.
- The Android shell builds and its unit tests pass, but it has not been run on a
  device since it was changed to serve the bundle at `/` and to keep the page
  clear of the system bars. Check that first on a phone.
- `renameMonster` (and its sync event) is implemented and tested, but currently
  unused: no screen calls it. Kept on purpose; ideas are at the end of `todo.md`.
- A graduation's egg colour and gallery pose come from the event id (`EventRoll`), so synced devices match.
- No session TTL/expiry: tokens live until revoked (`revoked_at`). Fine for this
  phase; a freshness check on `last_seen_at` is an easy later hardening.
- The phase-2 friend-code identity (`players` + device token) is still
  independent of accounts; linking them (a `player.user_id` FK) was deliberately
  deferred.

## Environment quirks (for agents)

- Branch names cannot nest (`feat/sync-domain` blocks `feat/sync-domain/x`);
  sub-agent branches use flat names (`feat/sync-<task>-tests`).
- Old worktrees may contain a `node_modules` junction to the main checkout.
  Remove the junction (`cmd //c rmdir <path>`) before deleting the worktree, or
  the delete can follow it into the real `node_modules`.
- Each git worktree needs `gradle.properties` and `local.properties` copied in;
  Angular work also needs a `node_modules` junction to the main checkout
  (`cmd //c mklink /J ...`) and a fresh `:shared-logic:syncJsToSharedApp` after
  any `commonMain` change.
- KMP → JS: exported object functions cannot be overloaded, and Kotlin `List`
  parameters throw `ClassCastException` when called with plain JS arrays —
  hence `SyncOutboxCodec.serializeArray/deserializeArray`.
- Kotlin `Array<StudyTask>` in `AppState` has reference-based `equals`; tests
  compare state field-by-field.
- Angular tests are Vitest (no Jasmine idioms); a 204 fetch mock needs a `null` body.
