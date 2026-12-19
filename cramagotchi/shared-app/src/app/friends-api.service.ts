import { Injectable, inject } from '@angular/core';
import { SERVER_URL } from './server-url';
import { readItem, removeItem, writeItem } from './shared/browser-storage';
import { sendRequest, type HttpResult } from './shared/send-request';
import { com } from '../assets/kmp/cramagotchi-shared-logic.js';
import type { CollectedMonster } from './services/monster-store.service';
import { MonsterStoreService } from './services/monster-store.service';

const Api = com.cramagotchi.network.FriendsApiRequests;
const Cache = com.cramagotchi.network.FriendCache;

/** KMP types from the generated declarations. */
type KmpKvStore = import('../assets/kmp/cramagotchi-shared-logic.js').com.cramagotchi.network.KvStore;
type KmpHttpRequestSpec = import('../assets/kmp/cramagotchi-shared-logic.js').com.cramagotchi.network.HttpRequestSpec;
type KmpPlayerSnapshot = import('../assets/kmp/cramagotchi-shared-logic.js').com.cramagotchi.sync.PlayerSnapshot;
type KmpHttpHeader = import('../assets/kmp/cramagotchi-shared-logic.js').com.cramagotchi.network.HttpHeader;

/** localStorage key holding the device's own identity (phase 2). */
export const REGISTRATION_KEY = 'cramagotchi_registration';

/** How long a silent server may take before it counts as unavailable. */
const HEALTH_TIMEOUT_MS = 5_000;

/** The device's own identity as minted by `POST /players`. */
export interface Registration {
  code: string;
  deviceToken: string;
}

/** A friend snapshot as the compare gallery consumes it. */
export interface FriendSnapshot {
  code: string;
  displayName: string;
  currentStage: string;
  currentHue: number;
  collection: CollectedMonster[];
  updatedAt: number;
}

/**
 * localStorage-backed KvStore for the KMP FriendCache. Kotlin interfaces
 * are erased at runtime on JS, so this plain object is cast to the KMP
 * interface type at the call boundary.
 */
const localStorageKv = { get: readItem, set: writeItem, remove: removeItem } as unknown as KmpKvStore;

/**
 * The web transport for the snapshot API (phase 2, docs/PHASE2-BACKEND.md).
 * Dumb on purpose: it executes the HttpRequestSpec the KMP module builds
 * (fetch), hands (status, body) back to the KMP parsers, and touches the
 * KMP FriendCache. Every failure is silent — callers get null/false and
 * the app keeps working offline.
 */
@Injectable({ providedIn: 'root' })
export class FriendsApiService {
  baseUrl = inject(SERVER_URL);

  constructor(private readonly store: MonsterStoreService) {}

  /** The persisted identity, or null when this device never registered. */
  loadRegistration(): Registration | null {
    const raw = readItem(REGISTRATION_KEY);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw) as Partial<Registration>;
      return parsed.code && parsed.deviceToken
        ? { code: parsed.code, deviceToken: parsed.deviceToken }
        : null;
    } catch {
      return null;
    }
  }

  /** Whether the sync server itself answers GET /health. Never throws. */
  async isAvailable(): Promise<boolean> {
    const abort = new AbortController();
    let timer: ReturnType<typeof setTimeout> | undefined;
    const timeout = new Promise<false>(resolve => {
      timer = setTimeout(() => {
        resolve(false);
        abort.abort();
      }, HEALTH_TIMEOUT_MS);
    });
    try {
      return await Promise.race([this.checkHealth(abort.signal), timeout]);
    } finally {
      clearTimeout(timer);
    }
  }

  /** The body counts too: a host or proxy may answer in the server's place. */
  private async checkHealth(signal: AbortSignal): Promise<boolean> {
    try {
      const response = await fetch(this.baseUrl + '/health', { signal, cache: 'no-store' });
      if (!response.ok) return false;
      const body = await response.json() as { status?: unknown } | null;
      return body?.status === 'ok';
    } catch {
      return false;
    }
  }

  /** POST /players; persists the minted identity. Null on any failure. */
  async register(): Promise<Registration | null> {
    const response = await this.execute(Api.registerRequest());
    if (!response) return null;

    const outcome = Api.parseRegister(response.status, response.body);
    const registration = outcome.registration;
    if (!registration) return null;

    const persisted: Registration = { code: registration.code, deviceToken: registration.deviceToken };
    writeItem(REGISTRATION_KEY, JSON.stringify(persisted));
    return persisted;
  }

  /**
   * Push the queued snapshot for the device's identity. On success clears
   * the store's pending flag; on any failure the pending flag survives for
   * the next sync point. Returns true only on 204.
   */
  async pushSnapshot(code: string, deviceToken: string): Promise<boolean> {
    const snapshot = this.store.buildSnapshot(code);
    const response = await this.execute(Api.pushSnapshotRequest(code, deviceToken, snapshot));
    if (!response) return false;

    if (Api.parsePush(response.status) !== null) return false;
    this.store.markSnapshotPushed();
    return true;
  }

  /**
   * Fetch a friend's snapshot; on any failure (unreachable, error status,
   * malformed) silently falls back to the offline FriendCache entry — null
   * when there is none.
   */
  async fetchFriend(code: string): Promise<FriendSnapshot | null> {
    const response = await this.execute(Api.fetchSnapshotRequest(code));
    if (response) {
      const outcome = Api.parseSnapshot(response.status, response.body);
      if (outcome.snapshot) {
        Cache.save(localStorageKv, outcome.snapshot);
        return toFriendSnapshot(outcome.snapshot);
      }
    }
    const cached = Cache.load(localStorageKv, code);
    return cached ? toFriendSnapshot(cached) : null;
  }

  /** PUT /players/{owner}/friends; true only on 200. */
  async addFriend(ownerCode: string, deviceToken: string, friendCode: string): Promise<boolean> {
    const response = await this.execute(Api.addFriendRequest(ownerCode, deviceToken, friendCode));
    if (!response) return false;
    return Api.parseAddFriend(response.status) === null;
  }

  /** Send a KMP-built request spec; null when the server is unreachable. */
  private execute(spec: KmpHttpRequestSpec): Promise<HttpResult | null> {
    const headers: Record<string, string> = {};
    const entries = spec.headerEntries().asJsReadonlyArrayView() as ReadonlyArray<KmpHttpHeader>;
    entries.forEach(h => { headers[h.name] = h.value; });
    return sendRequest(this.baseUrl + spec.path, {
      method: spec.method,
      headers,
      body: spec.body ?? undefined,
    });
  }
}

/** Map the KMP snapshot object onto the plain UI shape. */
function toFriendSnapshot(s: KmpPlayerSnapshot): FriendSnapshot {
  return {
    code: s.code,
    displayName: s.displayName,
    currentStage: s.currentStage,
    currentHue: s.currentHue,
    collection: (s.collection.asJsReadonlyArrayView() as ReadonlyArray<{
      speciesId: string; hue: number; collectedAt: number; sleeping: boolean;
    }>).map(c => ({
      speciesId: c.speciesId,
      hue: c.hue,
      collectedAt: c.collectedAt,
      sleeping: c.sleeping,
    })),
    updatedAt: s.updatedAt,
  };
}
