import { Injectable, signal, computed } from '@angular/core';
import { com } from '../../assets/kmp/cramagotchi-shared-logic.js';

const Engine = com.cramagotchi.engine.CramagotchiEngine;
const Model = com.cramagotchi.model;
const Storage = com.cramagotchi.storage.StorageRepository;
const SnapshotPushPolicy = com.cramagotchi.sync.SnapshotPushPolicy;
const SnapshotBuilder = com.cramagotchi.sync.SnapshotBuilder;

/** How long a devoured task is kept before it is purged from storage. */
export const DEVOURED_RETENTION_MS = 14 * 24 * 60 * 60 * 1000; // two weeks

/** localStorage key for the acked snapshot-push baseline (phase 2). */
export const SNAPSHOT_BASELINE_KEY = 'cramagotchi_snapshot_baseline';

/** KMP-side types (structurally compatible with the public TS unions below). */
type KmpAppState = import('../../assets/kmp/cramagotchi-shared-logic.js').com.cramagotchi.model.AppState;

export type TaskWeight = 'SNACK' | 'MEAL';
export type MonsterStatus = 'IDLE' | 'HUNGRY' | 'EATING' | 'SLEEPING';
export type EvolutionStage = 'EGG' | 'HATCHLING' | 'SCHOLAR' | 'GRADUATED_BEAST';
/** Every dated item is a DEADLINE by default; EXAM is the high-stakes upgrade. */
export type ExamKind = 'DEADLINE' | 'EXAM';

export interface StudyTask {
  id: string;
  title: string;
  subjectTag?: string;
  weight: TaskWeight;
  completed: boolean;
  createdAt: number;
  completedAt?: number;
  /** Optional user estimate (minutes) for the estimation-accuracy bonus. */
  estimatedMinutes?: number | null;
  /** Actual XP awarded — only set when the task completes (hidden before). */
  awardedXp?: number | null;
}

/** One upcoming exam or deadline, as exposed to the UI. */
export interface ExamRef {
  id: string;
  subjectTag?: string | null;
  dateIso: string;
  /** Optional time of day, `HH:mm` (24h). Null/absent = all-day item. */
  timeIso?: string | null;
  kind?: ExamKind;
}

export interface MonsterState {
  name: string;
  xp: number;
  stage: EvolutionStage;
  status: MonsterStatus;
  lastFedAt: number;
  eatingUntil?: number;
  sleepUntil?: number;
  /** The active creature's own tint (∈ 0..359); undefined on legacy saves until reconciled. */
  hue?: number;
  /**
   * Total length (eating + sleeping) of the current sleep block, in ms —
   * snack feeds buy a 5-minute break, meals a 20-minute one. Undefined on
   * legacy saves; the UI falls back to the old uniform 25-minute meal span.
   */
  sleepBlockMs?: number;
}

/** One retired monster in the collected gallery (fully evolved only). */
export interface CollectedMonster {
  speciesId: string;
  /** The unique tint the creature wore through all its evolutions. */
  hue: number;
  collectedAt: number;
  /** Roaming pose frozen at retirement: true = sleeping, false = idling. */
  sleeping: boolean;
}

export interface AppState {
  tasks: StudyTask[];
  monster: MonsterState;
  exams?: ExamRef[];
  collection?: CollectedMonster[];
}

/** One tier of the XP bar: progress within the current evolution window. */
export interface XpProgress {
  current: number;
  /** XP total at which the next stage begins (300 once maxed). */
  next: number;
  percent: number;
}

/** Evolution windows: [stageMinXp, nextStageXp) per tier. */
const XP_TIERS: ReadonlyArray<{ from: number; to: number }> = [
  { from: 0, to: 50 },
  { from: 50, to: 150 },
  { from: 150, to: 300 },
];

/**
 * XP-bar math, shared by the store and the test mocks — one implementation
 * so the two can never drift. Progress is measured *within* the current
 * tier (a 100-XP SCHOLAR is halfway to 150, not two-thirds to 300).
 */
export function xpProgressFor(xp: number): XpProgress {
  for (const tier of XP_TIERS) {
    if (xp < tier.to) {
      const span = tier.to - tier.from;
      const percent = Math.min(100, Math.max(0, ((xp - tier.from) / span) * 100));
      return { current: xp, next: tier.to, percent };
    }
  }
  return { current: xp, next: XP_TIERS[XP_TIERS.length - 1].to, percent: 100 };
}

/**
 * Thin UI store: all state transitions and business rules are delegated to
 * the compiled KMP engine (`shared-logic`). This service only owns Angular
 * Signals wiring and localStorage persistence through StorageRepository.
 */
@Injectable({ providedIn: 'root' })
export class MonsterStoreService {
  /** KMP state — single source of truth. */
  private readonly kmpState = signal<KmpAppState>(
    Engine.createInitialState('Munch', Date.now(), Math.random())
  );

  readonly monster = computed<MonsterState>(() =>
    toMonsterState(this.kmpState().monster)
  );

  readonly tasks = computed<StudyTask[]>(() =>
    this.kmpState().tasks.map(toStudyTask)
  );

  /** Ticks once per interval pass so date-derived computeds refresh when
   *  the calendar day changes. */
  readonly dayTick = signal(0);

  /** Exam portfolio — every exam the user tracks. */
  readonly exams = computed<ExamRef[]>(() =>
    this.kmpState().exams.asJsReadonlyArrayView().map(toExamRef)
  );

  /** Days until the nearest upcoming exam across the portfolio. */
  readonly nearestExamDays = computed<number | null>(() => {
    this.dayTick(); // re-evaluate when the interval ticks
    return Engine.nearestExamDays(this.kmpState(), Date.now()) ?? null;
  });

  /** Nearest upcoming exam/deadline entry (exam day >= today), or null. */
  readonly nearestUpcomingExam = computed<ExamRef | null>(() => {
    this.dayTick();
    const nearest = Engine.nearestUpcomingExam(this.kmpState(), Date.now());
    return nearest ? toExamRef(nearest) : null;
  });

  /** Collected gallery — one entry per fully-raised (retired) monster. */
  readonly collection = computed<CollectedMonster[]>(() =>
    this.kmpState().collection.asJsReadonlyArrayView().map(toCollectedMonster)
  );

  /**
   * Phase 2 (collection sharing): true while a snapshot push is queued —
   * set when a state mutation grows the gallery past everything already
   * pushed (and on boot when offline recovery grew it), cleared by
   * [markSnapshotPushed] once the server acknowledges the push.
   */
  readonly snapshotPushPending = signal(false);

  /** Gallery size covered by the last acknowledged snapshot push. */
  private lastPushedCollectionSize = 0;

  /** Server acknowledged the last queued snapshot push. */
  markSnapshotPushed(): void {
    this.lastPushedCollectionSize = this.kmpState().collection.asJsReadonlyArrayView().length;
    if (typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem(SNAPSHOT_BASELINE_KEY, String(this.lastPushedCollectionSize));
      } catch {
        // Ignore storage errors — a lost baseline only delays the next push.
      }
    }
    this.snapshotPushPending.set(false);
  }

  /**
   * Phase 2: the shareable PlayerSnapshot for `code`, built from the live
   * game state through the KMP SnapshotBuilder. The display name is the
   * monster's name — the only name the app holds.
   */
  buildSnapshot(code: string): import('../../assets/kmp/cramagotchi-shared-logic.js').com.cramagotchi.sync.PlayerSnapshot {
    const state = this.kmpState();
    return SnapshotBuilder.build(state, code, state.monster.name, Date.now());
  }


  /** Active (uncompleted) tasks */
  readonly activeTasks = computed(() => this.tasks().filter(t => !t.completed));

  /** Devoured (completed) tasks */
  readonly devouredTasks = computed(() => this.tasks().filter(t => t.completed));

  /** Computed XP progress toward next evolution */
  readonly xpProgress = computed(() => xpProgressFor(this.monster().xp));

  constructor() {
    this.loadPushBaseline();
    this.restoreFromStorage();

    // Two-week retention: sweep out expired devoured tasks on boot so a save
    // never carries more history than the window. Mid-session expiries wait
    // for the background sweep — a 5-minute-old corpse is harmless, so the
    // per-second tick stays light (one evaluate + one signal increment).
    this.purgeExpiredDevouredTasks();

    // Evaluate time every second for active timers
    const PURGE_EVERY_TICKS = 300; // 300 × 1 s sweeps
    if (typeof window !== 'undefined') {
      window.setInterval(() => {
        this.evaluateTime(Date.now());
        this.dayTick.update(t => t + 1);
        if (this.dayTick() % PURGE_EVERY_TICKS === 0) {
          this.purgeExpiredDevouredTasks();
        }
      }, 1000);
    }
  }

  addTask(
    title: string,
    weight: TaskWeight,
    subjectTag?: string,
    estimatedMinutes?: number | null
  ): void {
    const trimmed = title.trim();
    if (!trimmed) return;

    const kmpWeight = weight === 'SNACK' ? Model.TaskWeight.SNACK : Model.TaskWeight.MEAL;
    this.kmpState.set(
      Engine.addTask(
        this.kmpState(),
        trimmed,
        kmpWeight,
        Date.now(),
        subjectTag?.trim() || null,
        estimatedMinutes ?? null
      )
    );
    this.persistToStorage();
  }

  /**
   * Edit an uncompleted task: replaces title/weight/subject/estimate.
   * Delegates to the engine — completed tasks and unknown ids are no-ops.
   */
  updateTask(
    taskId: string,
    title: string,
    weight: TaskWeight,
    subjectTag?: string | null,
    estimatedMinutes?: number | null
  ): void {
    const trimmed = title.trim();
    if (!trimmed) return; // never push an empty title into the engine

    const kmpWeight = weight === 'SNACK' ? Model.TaskWeight.SNACK : Model.TaskWeight.MEAL;
    this.kmpState.set(
      Engine.updateTask(
        this.kmpState(),
        taskId,
        trimmed,
        kmpWeight,
        subjectTag?.trim() || null,
        estimatedMinutes ?? null
      )
    );
    this.persistToStorage();
  }

  completeTask(taskId: string): void {
    this.completeTaskWithTime(taskId, null);
  }

  /**
   * Complete a task, optionally recording how long it actually took so the
   * engine can grant the estimation-accuracy bonus. The awarded XP is
   * slightly variable and stays hidden inside the engine until completion.
   */
  completeTaskWithTime(taskId: string, actualMinutes: number | null): void {
    this.kmpState.set(
      Engine.completeTask(this.kmpState(), taskId, Date.now(), actualMinutes, Math.random(), Math.random())
    );
    this.persistToStorage();
  }

  /**
   * The "I'm done with this" action for a deadline/exam: removes the entry
   * and feeds the monster, with bonus XP the earlier it is finished
   * (engine-side tiers; nothing on/after the due day beyond the base).
   */
  finishExam(examId: string): void {
    this.kmpState.set(
      Engine.finishExam(this.kmpState(), examId, Date.now(), Math.random())
    );
    this.persistToStorage();
    // celebrate: the monster jumps when a deadline is finished in advance
    this.celebrateTick.update(t => t + 1);
  }

  /** Ticks whenever a dated item is finished early — the sanctuary plays the jump. */
  readonly celebrateTick = signal(0);

  /** Add an exam or deadline (subject label optional); deadline is the default kind. */
  addExam(subjectTag: string | null, dateIso: string, kind: ExamKind = 'DEADLINE', timeIso?: string | null): void {
    const kmpKind = kind === 'EXAM' ? Model.ExamKind.EXAM : Model.ExamKind.DEADLINE;
    this.kmpState.set(Engine.addExam(this.kmpState(), subjectTag, dateIso, Date.now(), kmpKind, timeIso ?? undefined));
    this.persistToStorage();
  }

  /** Edit an exam/deadline in place: subject, date, optional time and kind. */
  updateExam(examId: string, subjectTag: string | null, dateIso: string, kind: ExamKind = 'DEADLINE', timeIso?: string | null): void {
    if (!dateIso) return;
    const kmpKind = kind === 'EXAM' ? Model.ExamKind.EXAM : Model.ExamKind.DEADLINE;
    this.kmpState.set(Engine.updateExam(this.kmpState(), examId, subjectTag, dateIso, kmpKind, timeIso ?? undefined));
    this.persistToStorage();
  }

  /** Remove an exam from the portfolio by id. */
  removeExam(examId: string): void {
    this.kmpState.set(Engine.removeExam(this.kmpState(), examId));
    this.persistToStorage();
  }

  deleteTask(taskId: string): void {
    this.kmpState.set(Engine.deleteTask(this.kmpState(), taskId));
    this.persistToStorage();
  }

  /**
   * Two-week retention for devoured tasks: true once the task has aged out
   * of the retention window. Single source of truth shared by the UI filter
   * (don't show it) and the purge (delete it from storage).
   */
  isDevouredExpired(task: StudyTask, now = Date.now()): boolean {
    if (!task.completed) return false;
    const endedAt = task.completedAt ?? task.createdAt;
    return now - endedAt > DEVOURED_RETENTION_MS;
  }

  /**
   * Storage purge behind the two-week retention rule: calls the normal
   * delete (engine `deleteTask` + persist — the exact path the delete
   * button uses) on every devoured task past its retention. Granted XP is
   * never clawed back — it was earned when the task was completed.
   */
  purgeExpiredDevouredTasks(now = Date.now()): number {
    const expired = this.tasks().filter(t => this.isDevouredExpired(t, now));
    for (const task of expired) {
      this.deleteTask(task.id);
    }
    return expired.length;
  }

  evaluateTime(now: number): void {
    const before = this.kmpState();
    const after = Engine.evaluateTime(before, now);
    const beforeMonster = before.monster;
    const afterMonster = after.monster;

    const changed =
      beforeMonster.status !== afterMonster.status ||
      beforeMonster.eatingUntil !== afterMonster.eatingUntil ||
      beforeMonster.sleepUntil !== afterMonster.sleepUntil;

    if (changed) {
      this.kmpState.set(after);
      this.persistToStorage();
    }
  }

  private persistToStorage(): void {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(Storage.STORAGE_KEY, Storage.serialize(this.kmpState()));
    } catch {
      // Ignore localStorage errors (e.g., storage quota or security)
    }
    // Phase 2 push trigger: every mutation re-checks whether the gallery
    // grew past the acked baseline (SnapshotPushPolicy). Runs after the
    // boot save too, so offline-recovery graduations queue a push.
    this.snapshotPushPending.set(
      SnapshotPushPolicy.shouldPush(this.lastPushedCollectionSize, this.kmpState())
    );
  }

  private loadPushBaseline(): void {
    if (typeof localStorage === 'undefined') return;
    try {
      const raw = localStorage.getItem(SNAPSHOT_BASELINE_KEY);
      this.lastPushedCollectionSize = raw === null ? 0 : parseInt(raw, 10) || 0;
    } catch {
      this.lastPushedCollectionSize = 0;
    }
  }

  private restoreFromStorage(): void {
    if (typeof localStorage === 'undefined') return;
    try {
      const raw = localStorage.getItem(Storage.STORAGE_KEY);
      if (!raw) {
        // First run: persist immediately so the freshly rolled egg hue
        // and roster seed survive the next reload.
        this.persistToStorage();
        return;
      }
      const restored = Storage.deserialize(raw);
      if (restored) {
        // Legacy saves: backfill the roster (species at/below the monster's
        // stage) and the active monster's hue, then persist the backfill so
        // it sticks across reloads.
        this.kmpState.set(Engine.reconcileCollection(restored, Date.now(), Math.random()));
        this.persistToStorage();
        // Immediately evaluate offline elapsed time
        this.evaluateTime(Date.now());
      }
    } catch {
      // Keep defaults on parse failure
    }
  }
}

/** Map the KMP enums (objects) to the public string unions. */
function toMonsterState(m: KmpAppState['monster']): MonsterState {
  return {
    name: m.name,
    xp: m.xp,
    stage: m.stage.name as EvolutionStage,
    status: m.status.name as MonsterStatus,
    lastFedAt: m.lastFedAt,
    eatingUntil: m.eatingUntil ?? undefined,
    sleepUntil: m.sleepUntil ?? undefined,
    hue: m.hue ?? undefined,
    sleepBlockMs: m.sleepBlockMs ?? undefined,
  };
}

function toStudyTask(t: KmpAppState['tasks'][number]): StudyTask {
  return {
    id: t.id,
    title: t.title,
    subjectTag: t.subjectTag ?? undefined,
    weight: t.weight.name as TaskWeight,
    completed: t.completed,
    createdAt: t.createdAt,
    completedAt: t.completedAt ?? undefined,
    estimatedMinutes: t.estimatedMinutes ?? undefined,
    awardedXp: t.awardedXp ?? undefined,
  };
}

type KmpExam = {
  id: string;
  subjectTag?: string | null;
  dateIso: string;
  timeIso?: string | null;
  kind?: { name: string } | string;
};

function toExamRef(e: KmpExam): ExamRef {
  const kindName = typeof e.kind === 'string' ? e.kind : e.kind?.name;
  return {
    id: e.id,
    subjectTag: e.subjectTag ?? undefined,
    dateIso: e.dateIso,
    timeIso: e.timeIso ?? null,
    kind: (kindName === 'EXAM' ? 'EXAM' : 'DEADLINE') as ExamKind,
  };
}

type KmpCollectedMonster = {
  speciesId: string;
  hue: number;
  collectedAt: number;
  /** Roaming pose of the retired monster in the gallery (otherwise idling). */
  sleeping: boolean;
};

function toCollectedMonster(c: KmpCollectedMonster): CollectedMonster {
  return {
    speciesId: c.speciesId,
    hue: c.hue,
    collectedAt: c.collectedAt,
    sleeping: c.sleeping,
  };
}
