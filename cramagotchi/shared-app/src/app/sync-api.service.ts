import { Injectable, inject } from '@angular/core';
import { SERVER_URL } from './server-url';
import { sendRequest } from './shared/send-request';
import { toWireEnvelope } from './sync-protocol';

/** KMP types from the generated declarations. */
type KmpSyncEvent = import('../assets/kmp/cramagotchi-shared-logic.js').com.cramagotchi.sync.SyncEvent;

/** One server ack, in order: the pushed event id and its assigned sequence. */
export interface EventAck {
  eventId: string;
  seq: number;
}

/**
 * One catch-up batch from the server, ascending by seq. `stateJson` is the
 * serialized save; on the wire it travels as a JSON object.
 */
export interface CatchUp {
  events: ReadonlyArray<{ seq: number; event: unknown }>;
  checkpoint: { seq: number; stateJson: string } | null;
  /** Seq of the account's last full override; everything before it is void. */
  replacedSeq?: number;
}

/**
 * The web transport for the sync API (phase 3 milestone 4). Dumb on
 * purpose: plain fetch against the server contract, every failure silent
 * (null/false) so the sync loop can simply retry later — the same style as
 * FriendsApiService.
 */
@Injectable({ providedIn: 'root' })
export class SyncApiService {
  baseUrl = inject(SERVER_URL);

  /**
   * POST /sync/events — the pending outbox envelopes; 200 returns the acks
   * in order. Repeated eventIds keep their original seq (idempotent).
   * Null on any failure.
   */
  async postEvents(token: string, events: ReadonlyArray<KmpSyncEvent>): Promise<EventAck[] | null> {
    const response = await sendRequest(this.baseUrl + '/sync/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(events.map(toWireEnvelope)),
    });
    if (!response || response.status !== 200) return null;

    try {
      const parsed = JSON.parse(response.body) as unknown;
      if (!Array.isArray(parsed)) return null;
      return parsed
        .filter((a): a is { eventId: string; seq: number } =>
          !!a && typeof a === 'object' &&
          typeof (a as { eventId?: unknown }).eventId === 'string' &&
          typeof (a as { seq?: unknown }).seq === 'number')
        .map(a => ({ eventId: a.eventId, seq: a.seq }));
    } catch {
      return null;
    }
  }

  /**
   * GET /sync/events?since=<seq> — the catch-up batch (events ascending,
   * optional checkpoint). Null on any failure.
   */
  async getEvents(token: string, since: number): Promise<CatchUp | null> {
    const response = await sendRequest(
      `${this.baseUrl}/sync/events?since=${encodeURIComponent(String(since))}`,
      { method: 'GET', headers: { Authorization: `Bearer ${token}` } }
    );
    if (!response || response.status !== 200) return null;

    try {
      const parsed = JSON.parse(response.body) as {
        events?: unknown; checkpoint?: unknown; replacedSeq?: unknown;
      };
      if (!parsed || !Array.isArray(parsed.events)) return null;

      const events = parsed.events
        .filter((e): e is { seq: number; event: unknown } =>
          !!e && typeof e === 'object' && typeof (e as { seq?: unknown }).seq === 'number')
        .map(e => ({ seq: e.seq, event: e.event }))
        .sort((a, b) => a.seq - b.seq); // contract says ascending; belt and braces

      const raw = parsed.checkpoint as { seq?: unknown; stateJson?: unknown } | null;
      const checkpoint = raw && typeof raw.seq === 'number' && raw.stateJson && typeof raw.stateJson === 'object'
        ? { seq: raw.seq, stateJson: JSON.stringify(raw.stateJson) }
        : null;

      const replacedSeq = typeof parsed.replacedSeq === 'number' ? parsed.replacedSeq : undefined;

      return { events, checkpoint, replacedSeq };
    } catch {
      return null;
    }
  }

  /**
   * PUT /sync/state — wipes the account's progress and stores this save in
   * its place. Returns the override's seq, or null on any failure.
   */
  async replaceState(token: string, stateJson: string): Promise<number | null> {
    const response = await sendRequest(this.baseUrl + '/sync/state', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ stateJson: JSON.parse(stateJson) }),
    });
    if (!response || response.status !== 200) return null;

    try {
      const { seq } = JSON.parse(response.body) as { seq?: unknown };
      return typeof seq === 'number' ? seq : null;
    } catch {
      return null;
    }
  }

  /** PUT /sync/checkpoint — {seq, stateJson as an object}; true only on 204. */
  async putCheckpoint(token: string, seq: number, stateJson: string): Promise<boolean> {
    const response = await sendRequest(this.baseUrl + '/sync/checkpoint', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ seq, stateJson: JSON.parse(stateJson) }),
    });
    return response !== null && response.status === 204;
  }
}
