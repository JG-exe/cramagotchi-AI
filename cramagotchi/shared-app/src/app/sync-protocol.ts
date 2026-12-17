import { com } from '../assets/kmp/cramagotchi-shared-logic.js';

const Sync = com.cramagotchi.sync;
const Model = com.cramagotchi.model;

/** KMP types from the generated declarations. */
type KmpSyncEvent = import('../assets/kmp/cramagotchi-shared-logic.js').com.cramagotchi.sync.SyncEvent;
type KmpStudyTask = import('../assets/kmp/cramagotchi-shared-logic.js').com.cramagotchi.model.StudyTask;
type KmpExam = import('../assets/kmp/cramagotchi-shared-logic.js').com.cramagotchi.model.Exam;
type KmpTaskWeight = import('../assets/kmp/cramagotchi-shared-logic.js').com.cramagotchi.model.TaskWeight;
type KmpExamKind = import('../assets/kmp/cramagotchi-shared-logic.js').com.cramagotchi.model.ExamKind;

/**
 * Wire encoding for the sync HTTP API (server contract, milestone 4):
 * - client → server: JSON arrays of {eventId, type, payload, clientTs};
 * - server → client: {seq, event} frames whose event is the SYNC EVENT as
 *   stored ({eventId, clientTs, ...domain fields}).
 *
 * Kotlin objects cross the JS boundary with prototype getters (no spread),
 * and the polymorphic discriminator is the Kotlin-internal
 * "com.cramagotchi.sync.X" name — so both directions are mapped by hand.
 */

/** Variant name as the wire `type`: 'TaskAdded', 'TaskCompleted', ... */
export function syncEventType(event: KmpSyncEvent): string {
  if (event instanceof Sync.TaskAdded) return 'TaskAdded';
  if (event instanceof Sync.TaskCompleted) return 'TaskCompleted';
  if (event instanceof Sync.TaskEdited) return 'TaskEdited';
  if (event instanceof Sync.TaskDeleted) return 'TaskDeleted';
  if (event instanceof Sync.ExamAdded) return 'ExamAdded';
  if (event instanceof Sync.ExamEdited) return 'ExamEdited';
  if (event instanceof Sync.ExamDeleted) return 'ExamDeleted';
  if (event instanceof Sync.MonsterRenamed) return 'MonsterRenamed';
  return 'Unknown';
}

/** The domain fields of one event, as the server's `payload` object. */
export function syncEventPayload(event: KmpSyncEvent): Record<string, unknown> {
  if (event instanceof Sync.TaskAdded || event instanceof Sync.TaskEdited) {
    return { task: taskToWire(event.task) };
  }
  if (event instanceof Sync.TaskCompleted) {
    return { taskId: event.taskId, awardedXp: event.awardedXp, completedAt: event.completedAt };
  }
  if (event instanceof Sync.TaskDeleted) return { taskId: event.taskId };
  if (event instanceof Sync.ExamAdded || event instanceof Sync.ExamEdited) {
    return { exam: examToWire(event.exam) };
  }
  if (event instanceof Sync.ExamDeleted) {
    return event.awardedXp == null
      ? { examId: event.examId }
      : { examId: event.examId, awardedXp: event.awardedXp, finishedAt: event.finishedAt };
  }
  if (event instanceof Sync.MonsterRenamed) return { name: event.name };
  return {};
}

/** One POST /sync/events body item. */
export function toWireEnvelope(event: KmpSyncEvent): {
  eventId: string; type: string; payload: Record<string, unknown>; clientTs: number;
} {
  return {
    eventId: event.eventId,
    type: syncEventType(event),
    payload: syncEventPayload(event),
    clientTs: event.clientTs,
  };
}

/**
 * Rebuild a KMP event from a wire frame. Accepts both shapes the backend
 * may hand back: `type` + nested `payload`, or the flattened stored event
 * ({eventId, clientTs, ...domain fields}). Returns null for anything it
 * cannot understand — a malformed frame must never break the sync loop.
 */
export function fromWireEvent(raw: unknown): KmpSyncEvent | null {
  if (!raw || typeof raw !== 'object') return null;
  const frame = raw as WireFrame;
  const payload = (frame.payload && typeof frame.payload === 'object'
    ? frame.payload
    : frame) as WirePayload;

  const eventId = typeof frame.eventId === 'string' ? frame.eventId : null;
  const clientTs = typeof frame.clientTs === 'number' ? frame.clientTs : 0;
  if (eventId === null) return null;

  const type = typeof frame.type === 'string' ? shortType(frame.type) : null;
  switch (type) {
    case 'TaskAdded': {
      const task = taskFromWire(payload.task);
      return task ? new Sync.TaskAdded(eventId, clientTs, task) : null;
    }
    case 'TaskCompleted': {
      if (typeof payload.taskId !== 'string') return null;
      return new Sync.TaskCompleted(
        eventId, clientTs, payload.taskId,
        typeof payload.awardedXp === 'number' ? payload.awardedXp : 0,
        typeof payload.completedAt === 'number' ? payload.completedAt : clientTs
      );
    }
    case 'TaskEdited': {
      const task = taskFromWire(payload.task);
      return task ? new Sync.TaskEdited(eventId, clientTs, task) : null;
    }
    case 'TaskDeleted':
      return typeof payload.taskId === 'string'
        ? new Sync.TaskDeleted(eventId, clientTs, payload.taskId)
        : null;
    case 'ExamAdded': {
      const exam = examFromWire(payload.exam);
      return exam ? new Sync.ExamAdded(eventId, clientTs, exam) : null;
    }
    case 'ExamEdited': {
      const exam = examFromWire(payload.exam);
      return exam ? new Sync.ExamEdited(eventId, clientTs, exam) : null;
    }
    case 'ExamDeleted':
      return typeof payload.examId === 'string'
        ? new Sync.ExamDeleted(eventId, clientTs, payload.examId, num(payload.awardedXp), num(payload.finishedAt))
        : null;
    case 'MonsterRenamed':
      return typeof payload.name === 'string'
        ? new Sync.MonsterRenamed(eventId, clientTs, payload.name)
        : null;
    default:
      return inferEvent(eventId, clientTs, payload);
  }
}

/** Fallback for frames without a usable `type`: infer from the shape. */
function inferEvent(eventId: string, clientTs: number, payload: WirePayload): KmpSyncEvent | null {
  if (payload.task && typeof payload.task === 'object') {
    const task = taskFromWire(payload.task);
    if (!task) return null;
    // LWW restamps on remote edits — an editedAt is the TaskEdited signature.
    return task.editedAt != null
      ? new Sync.TaskEdited(eventId, clientTs, task)
      : new Sync.TaskAdded(eventId, clientTs, task);
  }
  if (payload.exam && typeof payload.exam === 'object') {
    const exam = examFromWire(payload.exam);
    if (!exam) return null;
    return exam.editedAt != null
      ? new Sync.ExamEdited(eventId, clientTs, exam)
      : new Sync.ExamAdded(eventId, clientTs, exam);
  }
  if (typeof payload.awardedXp === 'number' && typeof payload.taskId === 'string') {
    return new Sync.TaskCompleted(
      eventId, clientTs, payload.taskId, payload.awardedXp,
      typeof payload.completedAt === 'number' ? payload.completedAt : clientTs
    );
  }
  if (typeof payload.taskId === 'string') {
    return new Sync.TaskDeleted(eventId, clientTs, payload.taskId);
  }
  if (typeof payload.examId === 'string') {
    return new Sync.ExamDeleted(eventId, clientTs, payload.examId, num(payload.awardedXp), num(payload.finishedAt));
  }
  if (typeof payload.name === 'string') {
    return new Sync.MonsterRenamed(eventId, clientTs, payload.name);
  }
  return null;
}

/** 'com.cramagotchi.sync.TaskAdded' | 'TaskAdded' → 'TaskAdded'. */
function shortType(type: string): string | null {
  const suffix = type.replace(/^com\.cramagotchi\.sync\./, '');
  return KNOWN_TYPES.has(suffix) ? suffix : null;
}

const KNOWN_TYPES = new Set([
  'TaskAdded', 'TaskCompleted', 'TaskEdited', 'TaskDeleted',
  'ExamAdded', 'ExamEdited', 'ExamDeleted', 'MonsterRenamed',
]);

/** Loose view of a wire frame (unknown JSON from the wire). */
interface WireFrame {
  eventId?: unknown;
  type?: unknown;
  clientTs?: unknown;
  payload?: unknown;
  task?: unknown;
  exam?: unknown;
  taskId?: unknown;
  awardedXp?: unknown;
  completedAt?: unknown;
  finishedAt?: unknown;
  examId?: unknown;
  name?: unknown;
}

/** Loose view of a payload/body item. */
type WirePayload = WireFrame;

/** Loose view of a wire task object. */
interface WireTask {
  id?: unknown;
  title?: unknown;
  subjectTag?: unknown;
  weight?: unknown;
  completed?: unknown;
  createdAt?: unknown;
  completedAt?: unknown;
  estimatedMinutes?: unknown;
  awardedXp?: unknown;
  editedAt?: unknown;
}

/** Loose view of a wire exam object. */
interface WireExam {
  id?: unknown;
  subjectTag?: unknown;
  dateIso?: unknown;
  timeIso?: unknown;
  kind?: unknown;
  editedAt?: unknown;
}

/** KMP enum or plain string → the KMP enum object (defaults to SNACK). */
function taskWeight(value: unknown): KmpTaskWeight {
  const name = typeof value === 'string' ? value : (value as { name?: string } | null)?.name;
  return name === 'MEAL' ? Model.TaskWeight.MEAL : Model.TaskWeight.SNACK;
}

function examKind(value: unknown): KmpExamKind {
  const name = typeof value === 'string' ? value : (value as { name?: string } | null)?.name;
  return name === 'EXAM' ? Model.ExamKind.EXAM : Model.ExamKind.DEADLINE;
}

function num(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

function taskFromWire(raw: unknown): KmpStudyTask | null {
  if (!raw || typeof raw !== 'object') return null;
  const t = raw as WireTask;
  if (typeof t.id !== 'string' || typeof t.title !== 'string') return null;
  return new Model.StudyTask(
    t.id,
    t.title,
    typeof t.subjectTag === 'string' ? t.subjectTag : null,
    taskWeight(t.weight),
    Boolean(t.completed),
    num(t.createdAt) ?? 0,
    num(t.completedAt ?? undefined),
    num(t.estimatedMinutes ?? undefined),
    num(t.awardedXp ?? undefined),
    num(t.editedAt ?? undefined)
  );
}

function examFromWire(raw: unknown): KmpExam | null {
  if (!raw || typeof raw !== 'object') return null;
  const e = raw as WireExam;
  if (typeof e.id !== 'string' || typeof e.dateIso !== 'string') return null;
  return new Model.Exam(
    e.id,
    typeof e.subjectTag === 'string' ? e.subjectTag : null,
    e.dateIso,
    typeof e.timeIso === 'string' ? e.timeIso : null,
    examKind(e.kind),
    num(e.editedAt ?? undefined)
  );
}

function taskToWire(task: KmpStudyTask): Record<string, unknown> {
  return {
    id: task.id,
    title: task.title,
    subjectTag: task.subjectTag ?? null,
    weight: task.weight.name,
    completed: task.completed,
    createdAt: task.createdAt,
    completedAt: task.completedAt ?? null,
    estimatedMinutes: task.estimatedMinutes ?? null,
    awardedXp: task.awardedXp ?? null,
    editedAt: task.editedAt ?? null,
  };
}

function examToWire(exam: KmpExam): Record<string, unknown> {
  return {
    id: exam.id,
    subjectTag: exam.subjectTag ?? null,
    dateIso: exam.dateIso,
    timeIso: exam.timeIso ?? null,
    kind: exam.kind.name,
    editedAt: exam.editedAt ?? null,
  };
}
