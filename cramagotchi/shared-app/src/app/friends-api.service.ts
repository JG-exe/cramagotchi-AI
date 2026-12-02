import { Injectable } from '@angular/core';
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
const localStorageKv = {
  get(key: string): string | null {
    return typeof localStorage === 'undefined' ? null : localStorage.getItem(key);
  },
  set(key: string, value: string): void {
    if (typeof localStorage !== 'undefined') localStorage.setItem(key, value);
  },
  remove(key: string): void {
    if (typeof localStorage !== 'undefined') localStorage.removeItem(key);
  },
} as unknown as KmpKvStore;

/** Outcome of executing a request spec: (status, body), or null offline. */
interface Executed {
  status: number;
  body: string;
}

/**
 * The web transport for the snapshot API (phase 2, docs/PHASE2-BACKEND.md).
 * Dumb on purpose: it executes the HttpRequestSpec the KMP module builds
 * (fetch), hands (status, body) back to the KMP parsers, and touches the
 * KMP FriendCache. Every failure is silent — callers get null/false and
 * the app keeps working offline.
 */
@Injectable({ providedIn: 'root' })
export class FriendsApiService {
  /** Override in tests; points at the snapshot server in every environment. */
  baseUrl = 'http://localhost:8080';

  constructor(private readonly store: MonsterStoreService) {}

  /** The persisted identity, or null when this device never registered. */
  loadRegistration(): Registration | null {
    if (typeof localStorage === 'undefined') return null;
    try {
      const raw = localStorage.getItem(REGISTRATION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as Partial<Registration>;
      return parsed.code && parsed.deviceToken
        ? { code: parsed.code, deviceToken: parsed.deviceToken }
        : null;
    } catch {
      return null;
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
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(REGISTRATION_KEY, JSON.stringify(persisted));
    }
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

  /**
   * Execute a KMP-built request spec. Never throws: an unreachable server
   * resolves to null so every caller's failure path is the same.
   */
  private async execute(spec: KmpHttpRequestSpec): Promise<Executed | null> {
    try {
      const headers: Record<string, string> = {};
      const entries = spec.headerEntries().asJsReadonlyArrayView() as ReadonlyArray<KmpHttpHeader>;
      entries.forEach(h => { headers[h.name] = h.value; });
      const response = await fetch(this.baseUrl + spec.path, {
        method: spec.method,
        headers,
        body: spec.body ?? undefined,
      });
      return { status: response.status, body: await response.text() };
    } catch {
      return null; // unreachable — every caller treats this as silent failure
    }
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
