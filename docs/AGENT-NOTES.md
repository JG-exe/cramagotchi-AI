# Agent Notes — project state, caveats and environment quirks

Accumulated notes for any agent picking this project up. Read together with
`docs/PHASE2-BACKEND.md` and `docs/PHASE3-ACCOUNTS-SYNC.md`.

## Current state (end of phase 3)

- Phase 3 is implemented on feature branches; NOTHING is merged into `dev` yet.
  Merging is blocked until human review (see AGENTS.md gate).
- Branch chain (each stacked on the previous):
  - `feat/sync-domain` (off `dev`) — event types, SyncReducer, outbox codec
  - `feat/sync-client` — session store, sync service, outbox emission, WS client
  - `feat/account-ui` — account card, sync chip, adopt-state gate
  - `feat/backend-accounts` (off `dev`) — users/sessions, argon2id, auth routes
  - `feat/sync-server` — event log, sequencer, checkpoint store, WS hub
  - Integration: `feat/sync-server` merged into `feat/account-ui` (commit `f63353f`)
    — this branch contains everything.
- Test totals on the integrated branch: server 42, Kotlin desktop 160, Angular 216 — all green.
- Live smoke verified: register/login/logout, per-user sequencing, idempotent
  redelivery, catch-up slices, checkpoint upsert + fresh-device fetch,
  cross-user isolation, token revocation.

## Caveats / follow-ups

- **WebSocket auth uses a query parameter** (`/sync/ws?token=<sessionToken>`),
  because browsers cannot set headers on the WS handshake. Acceptable behind
  TLS; revisit if the backend is ever fronted by a proxy that logs query strings
  (nginx `proxy_set_header Upgrade/Connection` lines are also required for WS).
- **Real Postgres is unverified.** All server tests and the smoke test ran on
  H2 in PostgreSQL mode. Before deploying, set `JDBC_URL`/`DB_USER`/`DB_PASSWORD`
  and run the DDL against the real database once.
- **UI verification is jsdom-level only.** Header card layout, dark theme and
  mobile widths were never visually checked (Playwright/manual pass needed).
- No session TTL/expiry: tokens live until revoked (`revoked_at`). Fine for this
  phase; a freshness check on `last_seen_at` is an easy later hardening.
- The phase-2 friend-code identity (`players` + device token) is still
  independent of accounts; linking them (a `player.user_id` FK) was deliberately
  deferred.
- `docs/PHASE3-ACCOUNTS-SYNC.md` is not committed to the repo (kept in the
  owner's checkout); subagents worked from task briefs instead.

## Environment quirks (for agents)

- Branch names cannot nest (`feat/sync-domain` blocks `feat/sync-domain/x`);
  sub-agent branches use flat names (`feat/sync-<task>-tests`).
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
