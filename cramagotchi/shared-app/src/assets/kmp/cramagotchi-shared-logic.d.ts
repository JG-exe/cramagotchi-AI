type Nullable<T> = T | null | undefined
export declare namespace kotlin.collections {
    interface KtList<E> /* extends kotlin.collections.Collection<E> */ {
        asJsReadonlyArrayView(): ReadonlyArray<E>;
        readonly __doNotUseOrImplementIt: {
            readonly "kotlin.collections.KtList": unique symbol;
        };
    }
    const KtList: {
        fromJsArray<E>(array: ReadonlyArray<E>): kotlin.collections.KtList<E>;
    };
    interface KtMap<K, V> {
        asJsReadonlyMapView(): ReadonlyMap<K, V>;
        readonly __doNotUseOrImplementIt: {
            readonly "kotlin.collections.KtMap": unique symbol;
        };
    }
    const KtMap: {
        fromJsMap<K, V>(map: ReadonlyMap<K, V>): kotlin.collections.KtMap<K, V>;
    };
}
export declare namespace com.cramagotchi.engine {
    const CramagotchiEngine: {
        createInitialState(monsterName: string, now: number, seedHueRng?: number): com.cramagotchi.model.AppState;
        addTask(state: com.cramagotchi.model.AppState, title: string, weight: com.cramagotchi.model.TaskWeight, now: number, subjectTag?: Nullable<string>, estimatedMinutes?: Nullable<number>, id?: Nullable<string>): com.cramagotchi.model.AppState;
        updateTask(state: com.cramagotchi.model.AppState, taskId: string, title: string, weight: com.cramagotchi.model.TaskWeight, subjectTag?: Nullable<string>, estimatedMinutes?: Nullable<number>, editedAt?: Nullable<number>): com.cramagotchi.model.AppState;
        completeTask(state: com.cramagotchi.model.AppState, taskId: string, now: number, actualMinutes?: Nullable<number>, rng?: number, hueRng?: number): com.cramagotchi.model.AppState;
        completeTaskWithXp(state: com.cramagotchi.model.AppState, taskId: string, awardedXp: number, completedAt: number, hueRng?: number): com.cramagotchi.model.AppState;
        static feedMonster$default($this: typeof com.cramagotchi.engine.CramagotchiEngine, monster: com.cramagotchi.model.MonsterState, newXp: number, newStage: com.cramagotchi.model.EvolutionStage, now: number, feedCycleMs?: number): com.cramagotchi.model.MonsterState;
        deleteTask(state: com.cramagotchi.model.AppState, taskId: string): com.cramagotchi.model.AppState;
        evaluateTime(state: com.cramagotchi.model.AppState, now: number): com.cramagotchi.model.AppState;
        calculateEvolution(xp: number): com.cramagotchi.model.EvolutionStage;
        examCountdownDays(state: com.cramagotchi.model.AppState, now: number): Nullable<number>;
        nearestExamDays(state: com.cramagotchi.model.AppState, now: number): Nullable<number>;
        nearestUpcomingExam(state: com.cramagotchi.model.AppState, now: number): Nullable<com.cramagotchi.model.Exam>;
        addExam(state: com.cramagotchi.model.AppState, subjectTag: Nullable<string>, dateIso: string, now: number, kind?: com.cramagotchi.model.ExamKind, timeIso?: Nullable<string>, id?: Nullable<string>): com.cramagotchi.model.AppState;
        removeExam(state: com.cramagotchi.model.AppState, examId: string): com.cramagotchi.model.AppState;
        updateExam(state: com.cramagotchi.model.AppState, examId: string, subjectTag: Nullable<string>, dateIso: string, kind?: com.cramagotchi.model.ExamKind, timeIso?: Nullable<string>, editedAt?: Nullable<number>): com.cramagotchi.model.AppState;
        isPast(exam: com.cramagotchi.model.Exam, now: number): boolean;
        get BASE_FINISH_XP(): number;
        get LATE_FINISH_XP(): number;
        earlyFinishXp(daysRemaining: number): number;
        finishExam(state: com.cramagotchi.model.AppState, examId: string, now: number, hueRng?: number): com.cramagotchi.model.AppState;
        finishExamXp(state: com.cramagotchi.model.AppState, examId: string, now: number): Nullable<number>;
        finishExamWithXp(state: com.cramagotchi.model.AppState, examId: string, awardedXp: number, finishedAt: number, hueRng?: number): com.cramagotchi.model.AppState;
        reconcileCollection(state: com.cramagotchi.model.AppState, now: number, hueRng?: number): com.cramagotchi.model.AppState;
    };
}
export declare namespace com.cramagotchi.model {
    abstract class TaskWeight {
        private constructor();
        static get SNACK(): com.cramagotchi.model.TaskWeight & {
            get name(): "SNACK";
            get ordinal(): 0;
        };
        static get MEAL(): com.cramagotchi.model.TaskWeight & {
            get name(): "MEAL";
            get ordinal(): 1;
        };
        get name(): "SNACK" | "MEAL";
        get ordinal(): 0 | 1;
        get xpValue(): number;
        static values(): Array<com.cramagotchi.model.TaskWeight>;
        static valueOf(value: string): com.cramagotchi.model.TaskWeight;
    }
    abstract class MonsterStatus {
        private constructor();
        static get IDLE(): com.cramagotchi.model.MonsterStatus & {
            get name(): "IDLE";
            get ordinal(): 0;
        };
        static get HUNGRY(): com.cramagotchi.model.MonsterStatus & {
            get name(): "HUNGRY";
            get ordinal(): 1;
        };
        static get EATING(): com.cramagotchi.model.MonsterStatus & {
            get name(): "EATING";
            get ordinal(): 2;
        };
        static get SLEEPING(): com.cramagotchi.model.MonsterStatus & {
            get name(): "SLEEPING";
            get ordinal(): 3;
        };
        get name(): "IDLE" | "HUNGRY" | "EATING" | "SLEEPING";
        get ordinal(): 0 | 1 | 2 | 3;
        static values(): Array<com.cramagotchi.model.MonsterStatus>;
        static valueOf(value: string): com.cramagotchi.model.MonsterStatus;
    }
    abstract class EvolutionStage {
        private constructor();
        static get EGG(): com.cramagotchi.model.EvolutionStage & {
            get name(): "EGG";
            get ordinal(): 0;
        };
        static get HATCHLING(): com.cramagotchi.model.EvolutionStage & {
            get name(): "HATCHLING";
            get ordinal(): 1;
        };
        static get SCHOLAR(): com.cramagotchi.model.EvolutionStage & {
            get name(): "SCHOLAR";
            get ordinal(): 2;
        };
        static get GRADUATED_BEAST(): com.cramagotchi.model.EvolutionStage & {
            get name(): "GRADUATED_BEAST";
            get ordinal(): 3;
        };
        get name(): "EGG" | "HATCHLING" | "SCHOLAR" | "GRADUATED_BEAST";
        get ordinal(): 0 | 1 | 2 | 3;
        get level(): number;
        get minXp(): number;
        static values(): Array<com.cramagotchi.model.EvolutionStage>;
        static valueOf(value: string): com.cramagotchi.model.EvolutionStage;
    }
    abstract class ExamKind {
        private constructor();
        static get DEADLINE(): com.cramagotchi.model.ExamKind & {
            get name(): "DEADLINE";
            get ordinal(): 0;
        };
        static get EXAM(): com.cramagotchi.model.ExamKind & {
            get name(): "EXAM";
            get ordinal(): 1;
        };
        get name(): "DEADLINE" | "EXAM";
        get ordinal(): 0 | 1;
        static values(): Array<com.cramagotchi.model.ExamKind>;
        static valueOf(value: string): com.cramagotchi.model.ExamKind;
    }
    class StudyTask {
        constructor(id: string, title: string, subjectTag: Nullable<string> | undefined, weight: com.cramagotchi.model.TaskWeight, completed: boolean | undefined, createdAt: number, completedAt?: Nullable<number>, estimatedMinutes?: Nullable<number>, awardedXp?: Nullable<number>, editedAt?: Nullable<number>);
        get id(): string;
        get title(): string;
        get subjectTag(): Nullable<string>;
        get weight(): com.cramagotchi.model.TaskWeight;
        get completed(): boolean;
        get createdAt(): number;
        get completedAt(): Nullable<number>;
        get estimatedMinutes(): Nullable<number>;
        get awardedXp(): Nullable<number>;
        get editedAt(): Nullable<number>;
        copy(id?: string, title?: string, subjectTag?: Nullable<string>, weight?: com.cramagotchi.model.TaskWeight, completed?: boolean, createdAt?: number, completedAt?: Nullable<number>, estimatedMinutes?: Nullable<number>, awardedXp?: Nullable<number>, editedAt?: Nullable<number>): com.cramagotchi.model.StudyTask;
        toString(): string;
        hashCode(): number;
        equals(other: Nullable<any>): boolean;
        static get Companion(): {
        };
    }
    class Exam {
        constructor(id: string, subjectTag: Nullable<string> | undefined, dateIso: string, timeIso?: Nullable<string>, kind?: com.cramagotchi.model.ExamKind, editedAt?: Nullable<number>);
        get id(): string;
        get subjectTag(): Nullable<string>;
        get dateIso(): string;
        get timeIso(): Nullable<string>;
        get kind(): com.cramagotchi.model.ExamKind;
        get editedAt(): Nullable<number>;
        copy(id?: string, subjectTag?: Nullable<string>, dateIso?: string, timeIso?: Nullable<string>, kind?: com.cramagotchi.model.ExamKind, editedAt?: Nullable<number>): com.cramagotchi.model.Exam;
        toString(): string;
        hashCode(): number;
        equals(other: Nullable<any>): boolean;
        static get Companion(): {
        };
    }
    class MonsterState {
        constructor(name: string | undefined, xp: number | undefined, stage: com.cramagotchi.model.EvolutionStage | undefined, status: com.cramagotchi.model.MonsterStatus | undefined, lastFedAt: number, eatingUntil?: Nullable<number>, sleepUntil?: Nullable<number>, hue?: Nullable<number>, sleepBlockMs?: Nullable<number>, renamedAt?: Nullable<number>);
        get name(): string;
        get xp(): number;
        get stage(): com.cramagotchi.model.EvolutionStage;
        get status(): com.cramagotchi.model.MonsterStatus;
        get lastFedAt(): number;
        get eatingUntil(): Nullable<number>;
        get sleepUntil(): Nullable<number>;
        get hue(): Nullable<number>;
        get sleepBlockMs(): Nullable<number>;
        get renamedAt(): Nullable<number>;
        copy(name?: string, xp?: number, stage?: com.cramagotchi.model.EvolutionStage, status?: com.cramagotchi.model.MonsterStatus, lastFedAt?: number, eatingUntil?: Nullable<number>, sleepUntil?: Nullable<number>, hue?: Nullable<number>, sleepBlockMs?: Nullable<number>, renamedAt?: Nullable<number>): com.cramagotchi.model.MonsterState;
        toString(): string;
        hashCode(): number;
        equals(other: Nullable<any>): boolean;
        static get Companion(): {
        };
    }
    class CollectedMonster {
        constructor(speciesId: string, hue: number, collectedAt: number, sleeping?: boolean);
        get speciesId(): string;
        get hue(): number;
        get collectedAt(): number;
        get sleeping(): boolean;
        copy(speciesId?: string, hue?: number, collectedAt?: number, sleeping?: boolean): com.cramagotchi.model.CollectedMonster;
        toString(): string;
        hashCode(): number;
        equals(other: Nullable<any>): boolean;
        static get Companion(): {
        };
    }
    class AppState {
        constructor(schemaVersion: number | undefined, tasks: Array<com.cramagotchi.model.StudyTask> | undefined, monster: com.cramagotchi.model.MonsterState, examDateIso?: Nullable<string>, exams?: kotlin.collections.KtList<com.cramagotchi.model.Exam>, collection?: kotlin.collections.KtList<com.cramagotchi.model.CollectedMonster>);
        get schemaVersion(): number;
        get tasks(): Array<com.cramagotchi.model.StudyTask>;
        get monster(): com.cramagotchi.model.MonsterState;
        get examDateIso(): Nullable<string>;
        get exams(): kotlin.collections.KtList<com.cramagotchi.model.Exam>;
        get collection(): kotlin.collections.KtList<com.cramagotchi.model.CollectedMonster>;
        copy(schemaVersion?: number, tasks?: Array<com.cramagotchi.model.StudyTask>, monster?: com.cramagotchi.model.MonsterState, examDateIso?: Nullable<string>, exams?: kotlin.collections.KtList<com.cramagotchi.model.Exam>, collection?: kotlin.collections.KtList<com.cramagotchi.model.CollectedMonster>): com.cramagotchi.model.AppState;
        toString(): string;
        hashCode(): number;
        equals(other: Nullable<any>): boolean;
        static get Companion(): {
        };
    }
}
export declare namespace com.cramagotchi.network {
    interface KvStore {
        get(key: string): Nullable<string>;
        set(key: string, value: string): void;
        remove(key: string): void;
        readonly __doNotUseOrImplementIt: {
            readonly "com.cramagotchi.network.KvStore": unique symbol;
        };
    }
    const FriendCache: {
        key(code: string): string;
        save(store: com.cramagotchi.network.KvStore, snapshot: com.cramagotchi.sync.PlayerSnapshot): void;
        load(store: com.cramagotchi.network.KvStore, code: string): Nullable<com.cramagotchi.sync.PlayerSnapshot>;
        remove(store: com.cramagotchi.network.KvStore, code: string): void;
    };
}
export declare namespace com.cramagotchi.network {
    const FriendsApiRequests: {
        registerRequest(): com.cramagotchi.network.HttpRequestSpec;
        pushSnapshotRequest(code: string, deviceToken: string, snapshot: com.cramagotchi.sync.PlayerSnapshot): com.cramagotchi.network.HttpRequestSpec;
        fetchSnapshotRequest(code: string): com.cramagotchi.network.HttpRequestSpec;
        addFriendRequest(ownerCode: string, deviceToken: string, friendCode: string): com.cramagotchi.network.HttpRequestSpec;
        parseRegister(status: number, body: string): com.cramagotchi.network.RegisterOutcome;
        parsePush(status: number): Nullable<com.cramagotchi.network.NetworkFailure>;
        parseSnapshot(status: number, body: string): com.cramagotchi.network.SnapshotOutcome;
        parseAddFriend(status: number): Nullable<com.cramagotchi.network.NetworkFailure>;
    };
}
export declare namespace com.cramagotchi.network {
    abstract class NetworkErrorKind {
        private constructor();
        static get BAD_REQUEST(): com.cramagotchi.network.NetworkErrorKind & {
            get name(): "BAD_REQUEST";
            get ordinal(): 0;
        };
        static get UNAUTHORIZED(): com.cramagotchi.network.NetworkErrorKind & {
            get name(): "UNAUTHORIZED";
            get ordinal(): 1;
        };
        static get NOT_FOUND(): com.cramagotchi.network.NetworkErrorKind & {
            get name(): "NOT_FOUND";
            get ordinal(): 2;
        };
        static get SERVER_ERROR(): com.cramagotchi.network.NetworkErrorKind & {
            get name(): "SERVER_ERROR";
            get ordinal(): 3;
        };
        static get UNREACHABLE(): com.cramagotchi.network.NetworkErrorKind & {
            get name(): "UNREACHABLE";
            get ordinal(): 4;
        };
        static get MALFORMED(): com.cramagotchi.network.NetworkErrorKind & {
            get name(): "MALFORMED";
            get ordinal(): 5;
        };
        get name(): "BAD_REQUEST" | "UNAUTHORIZED" | "NOT_FOUND" | "SERVER_ERROR" | "UNREACHABLE" | "MALFORMED";
        get ordinal(): 0 | 1 | 2 | 3 | 4 | 5;
        static values(): Array<com.cramagotchi.network.NetworkErrorKind>;
        static valueOf(value: string): com.cramagotchi.network.NetworkErrorKind;
    }
    class NetworkFailure {
        constructor(kind: com.cramagotchi.network.NetworkErrorKind, status?: Nullable<number>);
        get kind(): com.cramagotchi.network.NetworkErrorKind;
        get status(): Nullable<number>;
        copy(kind?: com.cramagotchi.network.NetworkErrorKind, status?: Nullable<number>): com.cramagotchi.network.NetworkFailure;
        toString(): string;
        hashCode(): number;
        equals(other: Nullable<any>): boolean;
    }
    class Registration {
        constructor(code: string, deviceToken: string);
        get code(): string;
        get deviceToken(): string;
        copy(code?: string, deviceToken?: string): com.cramagotchi.network.Registration;
        toString(): string;
        hashCode(): number;
        equals(other: Nullable<any>): boolean;
    }
    class HttpHeader {
        constructor(name: string, value: string);
        get name(): string;
        get value(): string;
        copy(name?: string, value?: string): com.cramagotchi.network.HttpHeader;
        toString(): string;
        hashCode(): number;
        equals(other: Nullable<any>): boolean;
        static get Companion(): {
        };
    }
    class HttpRequestSpec {
        constructor(method: string, path: string, headers?: kotlin.collections.KtMap<string, string>, body?: Nullable<string>);
        get method(): string;
        get path(): string;
        get headers(): kotlin.collections.KtMap<string, string>;
        get body(): Nullable<string>;
        headerEntries(): kotlin.collections.KtList<com.cramagotchi.network.HttpHeader>;
        copy(method?: string, path?: string, headers?: kotlin.collections.KtMap<string, string>, body?: Nullable<string>): com.cramagotchi.network.HttpRequestSpec;
        toString(): string;
        hashCode(): number;
        equals(other: Nullable<any>): boolean;
        static get Companion(): {
        };
    }
    class RegisterOutcome {
        constructor(registration?: Nullable<com.cramagotchi.network.Registration>, failure?: Nullable<com.cramagotchi.network.NetworkFailure>);
        get registration(): Nullable<com.cramagotchi.network.Registration>;
        get failure(): Nullable<com.cramagotchi.network.NetworkFailure>;
        copy(registration?: Nullable<com.cramagotchi.network.Registration>, failure?: Nullable<com.cramagotchi.network.NetworkFailure>): com.cramagotchi.network.RegisterOutcome;
        toString(): string;
        hashCode(): number;
        equals(other: Nullable<any>): boolean;
    }
    class SnapshotOutcome {
        constructor(snapshot?: Nullable<com.cramagotchi.sync.PlayerSnapshot>, failure?: Nullable<com.cramagotchi.network.NetworkFailure>);
        get snapshot(): Nullable<com.cramagotchi.sync.PlayerSnapshot>;
        get failure(): Nullable<com.cramagotchi.network.NetworkFailure>;
        copy(snapshot?: Nullable<com.cramagotchi.sync.PlayerSnapshot>, failure?: Nullable<com.cramagotchi.network.NetworkFailure>): com.cramagotchi.network.SnapshotOutcome;
        toString(): string;
        hashCode(): number;
        equals(other: Nullable<any>): boolean;
    }
}
export declare namespace com.cramagotchi.storage {
    const StorageRepository: {
        get STORAGE_KEY(): string;
        serialize(state: com.cramagotchi.model.AppState): string;
        deserialize(jsonStr: string): Nullable<com.cramagotchi.model.AppState>;
    };
}
export declare namespace com.cramagotchi.sync {
    const EventRoll: {
        rollFor(eventId: string): number;
    };
}
export declare namespace com.cramagotchi.sync {
    const FriendCode: {
        get ALPHABET(): string;
        get MIN_LENGTH(): number;
        get MAX_LENGTH(): number;
        normalize(raw: string): string;
        isValid(raw: string): boolean;
    };
}
export declare namespace com.cramagotchi.sync {
    class PlayerSnapshot {
        constructor(code: string, displayName: string, currentStage: string, currentHue: number, collection: kotlin.collections.KtList<com.cramagotchi.model.CollectedMonster>, updatedAt: number);
        get code(): string;
        get displayName(): string;
        get currentStage(): string;
        get currentHue(): number;
        get collection(): kotlin.collections.KtList<com.cramagotchi.model.CollectedMonster>;
        get updatedAt(): number;
        copy(code?: string, displayName?: string, currentStage?: string, currentHue?: number, collection?: kotlin.collections.KtList<com.cramagotchi.model.CollectedMonster>, updatedAt?: number): com.cramagotchi.sync.PlayerSnapshot;
        toString(): string;
        hashCode(): number;
        equals(other: Nullable<any>): boolean;
        static get Companion(): {
        };
    }
}
export declare namespace com.cramagotchi.sync {
    const SnapshotBuilder: {
        build(state: com.cramagotchi.model.AppState, code: string, displayName: string, now: number): com.cramagotchi.sync.PlayerSnapshot;
    };
}
export declare namespace com.cramagotchi.sync {
    const SnapshotPushPolicy: {
        shouldPush(lastPushedCollectionSize: number, state: com.cramagotchi.model.AppState): boolean;
    };
}
export declare namespace com.cramagotchi.sync {
    class SyncEnvelope {
        constructor(seq: Nullable<any>/* Nullable<kotlin.Long> */ | undefined, event: com.cramagotchi.sync.SyncEvent);
        get seq(): Nullable<any>/* Nullable<kotlin.Long> */;
        get event(): com.cramagotchi.sync.SyncEvent;
        copy(seq?: Nullable<any>/* Nullable<kotlin.Long> */, event?: com.cramagotchi.sync.SyncEvent): com.cramagotchi.sync.SyncEnvelope;
        toString(): string;
        hashCode(): number;
        equals(other: Nullable<any>): boolean;
        static get Companion(): {
        };
    }
    class SyncAck {
        constructor(eventId: string, seq: any/* kotlin.Long */);
        get eventId(): string;
        get seq(): any/* kotlin.Long */;
        copy(eventId?: string, seq?: any/* kotlin.Long */): com.cramagotchi.sync.SyncAck;
        toString(): string;
        hashCode(): number;
        equals(other: Nullable<any>): boolean;
        static get Companion(): {
        };
    }
}
export declare namespace com.cramagotchi.sync {
    interface SyncEvent {
        readonly eventId: string;
        readonly clientTs: number;
        readonly __doNotUseOrImplementIt: {
            readonly "com.cramagotchi.sync.SyncEvent": unique symbol;
        };
    }
    const SyncEvent: {
    } & any/* kotlinx.serialization.internal.SerializerFactory */;
    class TaskAdded implements com.cramagotchi.sync.SyncEvent {
        constructor(eventId: string, clientTs: number, task: com.cramagotchi.model.StudyTask);
        get eventId(): string;
        get clientTs(): number;
        get task(): com.cramagotchi.model.StudyTask;
        copy(eventId?: string, clientTs?: number, task?: com.cramagotchi.model.StudyTask): com.cramagotchi.sync.TaskAdded;
        toString(): string;
        hashCode(): number;
        equals(other: Nullable<any>): boolean;
        readonly __doNotUseOrImplementIt: com.cramagotchi.sync.SyncEvent["__doNotUseOrImplementIt"];
        static get Companion(): {
        };
    }
    class TaskCompleted implements com.cramagotchi.sync.SyncEvent {
        constructor(eventId: string, clientTs: number, taskId: string, awardedXp: number, completedAt: number);
        get eventId(): string;
        get clientTs(): number;
        get taskId(): string;
        get awardedXp(): number;
        get completedAt(): number;
        copy(eventId?: string, clientTs?: number, taskId?: string, awardedXp?: number, completedAt?: number): com.cramagotchi.sync.TaskCompleted;
        toString(): string;
        hashCode(): number;
        equals(other: Nullable<any>): boolean;
        readonly __doNotUseOrImplementIt: com.cramagotchi.sync.SyncEvent["__doNotUseOrImplementIt"];
        static get Companion(): {
        };
    }
    class TaskEdited implements com.cramagotchi.sync.SyncEvent {
        constructor(eventId: string, clientTs: number, task: com.cramagotchi.model.StudyTask);
        get eventId(): string;
        get clientTs(): number;
        get task(): com.cramagotchi.model.StudyTask;
        copy(eventId?: string, clientTs?: number, task?: com.cramagotchi.model.StudyTask): com.cramagotchi.sync.TaskEdited;
        toString(): string;
        hashCode(): number;
        equals(other: Nullable<any>): boolean;
        readonly __doNotUseOrImplementIt: com.cramagotchi.sync.SyncEvent["__doNotUseOrImplementIt"];
        static get Companion(): {
        };
    }
    class TaskDeleted implements com.cramagotchi.sync.SyncEvent {
        constructor(eventId: string, clientTs: number, taskId: string);
        get eventId(): string;
        get clientTs(): number;
        get taskId(): string;
        copy(eventId?: string, clientTs?: number, taskId?: string): com.cramagotchi.sync.TaskDeleted;
        toString(): string;
        hashCode(): number;
        equals(other: Nullable<any>): boolean;
        readonly __doNotUseOrImplementIt: com.cramagotchi.sync.SyncEvent["__doNotUseOrImplementIt"];
        static get Companion(): {
        };
    }
    class ExamAdded implements com.cramagotchi.sync.SyncEvent {
        constructor(eventId: string, clientTs: number, exam: com.cramagotchi.model.Exam);
        get eventId(): string;
        get clientTs(): number;
        get exam(): com.cramagotchi.model.Exam;
        copy(eventId?: string, clientTs?: number, exam?: com.cramagotchi.model.Exam): com.cramagotchi.sync.ExamAdded;
        toString(): string;
        hashCode(): number;
        equals(other: Nullable<any>): boolean;
        readonly __doNotUseOrImplementIt: com.cramagotchi.sync.SyncEvent["__doNotUseOrImplementIt"];
        static get Companion(): {
        };
    }
    class ExamEdited implements com.cramagotchi.sync.SyncEvent {
        constructor(eventId: string, clientTs: number, exam: com.cramagotchi.model.Exam);
        get eventId(): string;
        get clientTs(): number;
        get exam(): com.cramagotchi.model.Exam;
        copy(eventId?: string, clientTs?: number, exam?: com.cramagotchi.model.Exam): com.cramagotchi.sync.ExamEdited;
        toString(): string;
        hashCode(): number;
        equals(other: Nullable<any>): boolean;
        readonly __doNotUseOrImplementIt: com.cramagotchi.sync.SyncEvent["__doNotUseOrImplementIt"];
        static get Companion(): {
        };
    }
    class ExamDeleted implements com.cramagotchi.sync.SyncEvent {
        constructor(eventId: string, clientTs: number, examId: string, awardedXp?: Nullable<number>, finishedAt?: Nullable<number>);
        get eventId(): string;
        get clientTs(): number;
        get examId(): string;
        get awardedXp(): Nullable<number>;
        get finishedAt(): Nullable<number>;
        copy(eventId?: string, clientTs?: number, examId?: string, awardedXp?: Nullable<number>, finishedAt?: Nullable<number>): com.cramagotchi.sync.ExamDeleted;
        toString(): string;
        hashCode(): number;
        equals(other: Nullable<any>): boolean;
        readonly __doNotUseOrImplementIt: com.cramagotchi.sync.SyncEvent["__doNotUseOrImplementIt"];
        static get Companion(): {
        };
    }
    class MonsterRenamed implements com.cramagotchi.sync.SyncEvent {
        constructor(eventId: string, clientTs: number, name: string);
        get eventId(): string;
        get clientTs(): number;
        get name(): string;
        copy(eventId?: string, clientTs?: number, name?: string): com.cramagotchi.sync.MonsterRenamed;
        toString(): string;
        hashCode(): number;
        equals(other: Nullable<any>): boolean;
        readonly __doNotUseOrImplementIt: com.cramagotchi.sync.SyncEvent["__doNotUseOrImplementIt"];
        static get Companion(): {
        };
    }
}
export declare namespace com.cramagotchi.sync {
    class OutboxEntry {
        constructor(seq: Nullable<any>/* Nullable<kotlin.Long> */ | undefined, envelope: com.cramagotchi.sync.SyncEnvelope);
        get seq(): Nullable<any>/* Nullable<kotlin.Long> */;
        get envelope(): com.cramagotchi.sync.SyncEnvelope;
        copy(seq?: Nullable<any>/* Nullable<kotlin.Long> */, envelope?: com.cramagotchi.sync.SyncEnvelope): com.cramagotchi.sync.OutboxEntry;
        toString(): string;
        hashCode(): number;
        equals(other: Nullable<any>): boolean;
        static get Companion(): {
        };
    }
    const SyncOutboxCodec: {
        serialize(entries: kotlin.collections.KtList<com.cramagotchi.sync.OutboxEntry>): string;
        deserialize(json: string): kotlin.collections.KtList<com.cramagotchi.sync.OutboxEntry>;
        serializeArray(entries: Array<com.cramagotchi.sync.OutboxEntry>): string;
        deserializeArray(json: string): Array<com.cramagotchi.sync.OutboxEntry>;
    };
}
export declare namespace com.cramagotchi.sync {
    const SyncReducer: {
        apply(state: com.cramagotchi.model.AppState, event: com.cramagotchi.sync.SyncEvent): com.cramagotchi.model.AppState;
    };
}
export as namespace cramagotchi_shared_logic;