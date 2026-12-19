# Phase 3 Plan — Accounts & Cross-Device Sync

Status: planning (out of current scope). Implementation happens in a later phase via
the normal `feat/*` workflow. Builds on top of Phase 2 (`docs/PHASE2-BACKEND.md`),
which stays unchanged: friend codes, the snapshot mirror, and the display-only server
all remain as locked there. This phase adds an account layer and live event sync on
top of the same Ktor + Postgres backend.

## Goal

A user signs in on any device and their progress (XP, monster, collection) and
deadlines (exams) are the same everywhere. Changes on one device reach all other
signed-in devices without those devices polling:

- **Sync on open:** on boot, a device catches up on everything it missed.
- **Sync on change:** a change is an event pushed from the device to the server;
  the server persists it and pushes it out to every other active instance of the
  same account, which listen over a persistent connection instead of requesting
  changes.

## Locked decisions

1. **Accounts are username + password.** No email is collected, so there is no
   email verification and no password recovery (a forgotten password is a lost
   account — accepted for this phase; see open questions).
2. **Sync scope: progress and deadlines.** Tasks, XP, monster state, collection,
   and exams sync. Transient view state (open panels, filters) does not.
3. **The event is the unit of sync.** Devices push domain events, not full state.
   The server is a sequencer and broadcaster: it assigns each event a per-user
   sequence number, stores it, and fans it out. It still runs no game logic.
4. **Local state stays the truth of play.** The engine keeps running client-side
   and offline play keeps working. The server log is the merge point, not a
   master copy the client waits on.
5. **Conflict resolution is deterministic and simple:** events are idempotent
   (UUIDs) and applied in server-assigned sequence order; concurrent edits to the
   same entity resolve last-write-wins by client timestamp. No CRDTs.
6. **Transport is WebSocket** (bidirectional: client pushes events, server
   broadcasts), with an HTTP catch-up endpoint for boot and reconnect. Ktor
   supports both; one language for server, DTOs, and clients.

## Architecture

```
Device A ──event──▶ ┌──────────────┐ ──broadcast──▶ Device B (WebSocket)
                    │ Ktor server  │ ──broadcast──▶ Device C (WebSocket)
Device A ◀───────── └──────────────┘
            catch-up: GET events since lastSyncedSeq (boot / reconnect)
```

### Event model (shared KMP)

The engine is already a pure state machine; its transitions map directly onto
sync events. New `shared-logic` (or `shared-network`) types:

```kotlin
@Serializable
sealed interface SyncEvent {
    val eventId: String      // UUID, generated on the originating device
    val clientTs: Double     // epoch ms, used for LWW
}

@Serializable data class TaskAdded(val eventId: String, val clientTs: Double, val task: StudyTask) : SyncEvent
@Serializable data class TaskCompleted(val eventId: String, val clientTs: Double, val taskId: String, val awardedXp: Int, val completedAt: Double) : SyncEvent
@Serializable data class TaskEdited(val eventId: String, val clientTs: Double, val task: StudyTask) : SyncEvent
@Serializable data class TaskDeleted(val eventId: String, val clientTs: Double, val taskId: String) : SyncEvent
@Serializable data class ExamAdded(val eventId: String, val clientTs: Double, val exam: Exam) : SyncEvent
@Serializable data class ExamEdited(val eventId: String, val clientTs: Double, val exam: Exam) : SyncEvent
@Serializable data class ExamDeleted(val eventId: String, val clientTs: Double, val examId: String) : SyncEvent
@Serializable data class MonsterRenamed(val eventId: String, val clientTs: Double, val name: String) : SyncEvent
```

Notes:

- `TaskCompleted` carries the awarded XP so every device awards the same amount
  (estimation-based XP is computed once on the completing device).
- Timer state (`EATING`/`SLEEPING`, `eatingUntil`, `sleepUntil`) is **not** an
  event. It is recomputed deterministically by `CramagotchiEngine.evaluateTime`
  from `lastFedAt`, which every device derives from the same `TaskCompleted`
  event — so all devices converge on the same sleep window for free.
- Adding `schemaVersion: Int = 1` to `AppState` (already flagged as phase-2
  cheap-proofing) happens first so local saves and synced payloads can diverge
  safely.

### Reducer & convergence (shared KMP)

New `SyncReducer` in `commonMain`: `apply(state, event) -> state`.

- `TaskAdded` with an existing id is a no-op (idempotency).
- `TaskCompleted` on an already-completed task is a no-op.
- `TaskEdited` / `ExamEdited` / `MonsterRenamed` apply only if the incoming
  `clientTs` is newer than the last recorded edit time for that entity
  (last-write-wins).
- XP is additive and event-derived: replaying the log on any device yields the
  identical `AppState`, which is the convergence guarantee the tests assert.

Every device keeps, in localStorage alongside the save:

- `lastSyncedSeq` — highest server sequence number applied.
- an **outbox** — events produced locally but not yet acknowledged by the server.

### Wire protocol

Envelope for both directions:

```kotlin
@Serializable
data class SyncEnvelope(
    val seq: Long? = null,        // assigned by server on delivery/broadcast
    val event: SyncEvent
)
```

- **Client → server:** envelope over WebSocket (fallback: `POST /sync/events`
  for flaky networks; identical server handling).
- **Server → client:** broadcast envelope to all WebSocket sessions of the
  account except the originating one (the originator already applied it and
  awaits its `ack`).
- **Ack:** server replies with `{eventId, seq}`; the device updates
  `lastSyncedSeq` and drains its outbox.

### Boot / reconnect flow

1. Authenticate (session token).
2. `GET /sync/events?since=<lastSyncedSeq>` — returns server events after that
   sequence (catch-up). For a fresh device this is preceded by a checkpoint.
3. Apply events through the reducer in seq order, interleaving (merging) any
   local outbox events by client timestamp.
4. Open the WebSocket and only then treat the session as live.

**Checkpoints.** Replaying a whole log onto a brand-new device is wasteful, and
the server cannot summarise it (it runs no game logic). Instead each client
uploads a full-state checkpoint after catching up: `PUT /sync/checkpoint` with
`{seq, stateJson}`. The server stores exactly one latest checkpoint per user;
a fresh device fetches the checkpoint and then replays events after its `seq`.
The server stores the blob opaquely — still no game semantics server-side.

## Backend (Ktor + Postgres, extends the phase 2 server)

> Superseded: the server uses a SQLite file instead of Postgres. See
> [DEPLOY-SERVER.md](DEPLOY-SERVER.md).

Tables (phase 2's `players` / `friend_links` unchanged):

- `users` — `id` (uuid PK), `username` (unique, case-insensitive),
  `password_hash` (argon2id via the JVM), `created_at`.
- `sessions` — `token_hash` (PK; random 256-bit opaque token, only its hash is
  stored), `user_id` FK, `created_at`, `last_seen_at`, `revoked_at`.
- `sync_events` — `user_id` FK, `seq` (per-user monotonic, `(user_id, seq)`
  unique), `event_id` (uuid, unique per user for idempotency), `type`,
  `payload_json`, `client_ts`, `server_ts`.
- `sync_checkpoints` — `user_id` PK, `seq`, `state_json`, `updated_at`.

API:

- `POST /auth/register` — username + password → creates user, returns session
  token. Username rules validated server-side (length/charset only).
- `POST /auth/login` — username + password → session token.
- `POST /auth/logout` — revokes the session.
- `GET /sync/events?since=` — auth: session token. Returns events after `since`
  plus the checkpoint if `since == 0` (or the checkpoint is newer).
  Also `replacedSeq`: the seq of the last full override, 0 if there was none.
- `PUT /sync/checkpoint` — auth: session token. Stores the opaque blob; 409
  when it is older than the last override.
- `PUT /sync/state` — auth: session token. Full override: wipes the event log,
  stores `{stateJson}` as the checkpoint, returns `{seq}` and announces it to
  connected devices as `{head}`.
- `GET /health` — no auth, `{"status":"ok"}`.
- `WS /sync/ws` — auth: session token at connect. Receives pushed envelopes;
  accepts client-pushed envelopes and acks.

Sequencing: a per-user insert into `sync_events` inside a transaction with
`seq = max(seq) + 1` (or a small per-user counter row) — the only server-side
ordering logic. Broadcast happens after commit; a missed broadcast is harmless
because the next reconnect catch-up covers it (at-least-once + idempotent
replay).

## Client changes

- **`MonsterStoreService` remains the single gateway.** Every mutation that
  today goes engine → localStorage additionally appends the corresponding
  `SyncEvent` to the outbox; the sync layer drains it.
- **`SyncService`** (new, per-platform transport behind a common interface):
  connect on boot after offline-recovery evaluation, catch up, apply remote
  events through `SyncReducer`, push local events, ack, expose a sync-status
  signal (`OFFLINE` / `SYNCING` / `LIVE`) for the UI.
- **Linking an existing device to an account** — the rule:
  - Registering/signing in on a device whose local save exists while the server
    has no checkpoint and no events: the local save is uploaded as the
    checkpoint baseline (that device seeds the account).
  - Signing in when the server already has state: the server state is adopted
    and the local save is overwritten (a confirmation prompt in the UI; no
    automatic merge of two divergent saves in this phase). Keeping the local
    save instead overwrites the account, after a second warning; declining
    that warning cancels the sign-in.
- **Angular UI:** account card (sign up / sign in / sign out, username display),
  sync-status chip, and the adopt-server-state confirmation dialog. Reuses the
  existing Material setup and consts tokens.
- **Offline-first unchanged:** signed-out users play exactly as today with
  localStorage only; every network failure is silent and retried (outbox
  survives restarts).

## Relationship to Phase 2

- Phase 2's friend-code identity (`players` + `device_token`) is untouched. A
  natural later step is a `player.user_id` FK so an account owns its friend
  code — deliberately **not** in this phase to keep the two plans independent.
- The `shared-network` DTO module planned in phase 2 is where `SyncEvent`,
  `SyncEnvelope`, and the auth DTOs land; whoever is implemented first creates
  the module.
- Deployment is the personal server via the existing GitHub webhook (see phase 2's
  deployment section). WebSockets are a plain HTTP upgrade; the only deployment-side
  requirement is that any reverse proxy in front of the backend forwards the
  `Upgrade`/`Connection` headers (default nginx `proxy_set_header` config needs the
  two standard WebSocket lines).

## Test plan (TDD — write and review before implementing)

### Kotlin `commonTest` (write first)

1. `testReducerAppliesTaskCompletedAndAwardsXpOnce` — replaying the same event
   twice is idempotent.
2. `testReplayConvergesToIdenticalState` — applying the same event log in seq
   order on two fresh engines yields identical `AppState` (incl. derived timers).
3. `testLastWriteWinsOnConcurrentTaskEdit` — older `clientTs` loses.
4. `testOutOfOrderDeliveryStillConverges` — reducer tolerates out-of-order
   arrival (applies when the missing gap arrives).
5. `testOutboxQueueDrainsAndSurvivesRestart` — serialize/deserialize the outbox
   with `StorageRepository`.
6. `testCatchUpMergeWithLocalEvents` — boot catch-up interleaved with a non-empty
   outbox produces the union of both histories.

### Server integration tests (Ktor `testApplication`, write first)

7. Register/login/logout round-trip; wrong password rejected; password hash is
   not reversible in the stored row.
8. `POST` event returns assigned seq; second identical `event_id` is a no-op
   returning the original seq.
9. Catch-up: events posted on "device A" are returned to "device B" with
   `since=<earlier seq>`.
10. WebSocket: two authenticated sessions on one account — an event pushed by
    one is broadcast to the other and acked to the sender; a session on another
    account receives nothing.
11. Checkpoint upload then fresh-device fetch returns checkpoint + newer events.

### Angular specs (write first)

12. Sign-in form calls the auth service and stores the session token.
13. Sync-status chip reflects `SyncService` state transitions.
14. Adopt-server-state confirmation dialog blocks overwrite until confirmed.
15. Signed-out app behaves exactly as today (no sync calls).

## Milestones (feature branches off `dev`, review-gated per agents.md)

1. `feat/sync-domain` — `schemaVersion` on `AppState`, `SyncEvent`/envelope
   types, `SyncReducer`, outbox in shared KMP. (`commonTest` first, human
   review pause before implementing.)
2. `feat/backend-accounts` — users/sessions tables, argon2, auth endpoints,
   integration tests. (Tests first.)
3. `feat/sync-server` — event log, sequencer, checkpoint store, WebSocket hub,
   integration tests. (Tests first.)
4. `feat/sync-client` — per-target transports (browser WebSocket service for
   the Angular app, Ktor client for Android/desktop), `SyncService`, catch-up
   and outbox drain. (Tests first.)
5. `feat/account-ui` — Angular account card, sync chip, adopt-state dialog.
   (Specs first.)

## Open questions (settle at implementation time)

- Session lifetime and renewal (sliding expiry vs. "until revoked").
- Username display vs. the phase 2 free-text `display_name` — one field or two?
- Rate limiting on register/login (needed before any public deployment).
- Whether friend codes eventually attach to accounts (see above — out of scope).
