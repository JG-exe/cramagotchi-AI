(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './kotlinx-serialization-kotlinx-serialization-core.js', './kotlinx-serialization-kotlinx-serialization-json.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./kotlinx-serialization-kotlinx-serialization-core.js'), require('./kotlinx-serialization-kotlinx-serialization-json.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'cramagotchi:shared-logic'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'cramagotchi:shared-logic'.");
    }
    if (typeof globalThis['kotlinx-serialization-kotlinx-serialization-core'] === 'undefined') {
      throw new Error("Error loading module 'cramagotchi:shared-logic'. Its dependency 'kotlinx-serialization-kotlinx-serialization-core' was not found. Please, check whether 'kotlinx-serialization-kotlinx-serialization-core' is loaded prior to 'cramagotchi:shared-logic'.");
    }
    if (typeof globalThis['kotlinx-serialization-kotlinx-serialization-json'] === 'undefined') {
      throw new Error("Error loading module 'cramagotchi:shared-logic'. Its dependency 'kotlinx-serialization-kotlinx-serialization-json' was not found. Please, check whether 'kotlinx-serialization-kotlinx-serialization-json' is loaded prior to 'cramagotchi:shared-logic'.");
    }
    globalThis['cramagotchi:shared-logic'] = factory(typeof globalThis['cramagotchi:shared-logic'] === 'undefined' ? {} : globalThis['cramagotchi:shared-logic'], globalThis['kotlin-kotlin-stdlib'], globalThis['kotlinx-serialization-kotlinx-serialization-core'], globalThis['kotlinx-serialization-kotlinx-serialization-json']);
  }
}(function (_, kotlin_kotlin, kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core, kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var ArrayList_init_$Create$ = kotlin_kotlin.$_$.f;
  var removePrefix = kotlin_kotlin.$_$.x7;
  var toIntOrNull = kotlin_kotlin.$_$.h8;
  var Unit_instance = kotlin_kotlin.$_$.f3;
  var maxOrNull = kotlin_kotlin.$_$.t4;
  var VOID = kotlin_kotlin.$_$.c;
  var numberToInt = kotlin_kotlin.$_$.x6;
  var coerceIn = kotlin_kotlin.$_$.j7;
  var Collection = kotlin_kotlin.$_$.h3;
  var isInterface = kotlin_kotlin.$_$.r6;
  var plus = kotlin_kotlin.$_$.x4;
  var _Char___init__impl__6a9atx = kotlin_kotlin.$_$.y;
  var charArrayOf = kotlin_kotlin.$_$.p5;
  var split = kotlin_kotlin.$_$.a8;
  var emptyList = kotlin_kotlin.$_$.d4;
  var protoOf = kotlin_kotlin.$_$.a7;
  var THROW_CCE = kotlin_kotlin.$_$.z8;
  var isCharSequence = kotlin_kotlin.$_$.n6;
  var trim = kotlin_kotlin.$_$.q8;
  var toString = kotlin_kotlin.$_$.e7;
  var charSequenceLength = kotlin_kotlin.$_$.s5;
  var roundToInt = kotlin_kotlin.$_$.f7;
  var copyToArray = kotlin_kotlin.$_$.c4;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.p3;
  var ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.e;
  var listOfNotNull = kotlin_kotlin.$_$.p4;
  var plus_0 = kotlin_kotlin.$_$.w4;
  var minOrNull = kotlin_kotlin.$_$.u4;
  var to = kotlin_kotlin.$_$.v9;
  var compareTo = kotlin_kotlin.$_$.u5;
  var toMutableList = kotlin_kotlin.$_$.g5;
  var initMetadataForObject = kotlin_kotlin.$_$.i6;
  var defineProp = kotlin_kotlin.$_$.v5;
  var THROW_IAE = kotlin_kotlin.$_$.a9;
  var Enum = kotlin_kotlin.$_$.v8;
  var initMetadataForClass = kotlin_kotlin.$_$.d6;
  var enumEntries = kotlin_kotlin.$_$.l5;
  var createSimpleEnumSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.z1;
  var initMetadataForCompanion = kotlin_kotlin.$_$.e6;
  var PluginGeneratedSerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.x1;
  var StringSerializer_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.q;
  var DoubleSerializer_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.n;
  var IntSerializer_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.o;
  var UnknownFieldException_init_$Create$ = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.d;
  var get_nullable = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.t;
  var BooleanSerializer_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.m;
  var typeParametersSerializers = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.s1;
  var GeneratedSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.t1;
  var throwMissingFieldException = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.b2;
  var objectCreate = kotlin_kotlin.$_$.z6;
  var getStringHashCode = kotlin_kotlin.$_$.b6;
  var getBooleanHashCode = kotlin_kotlin.$_$.y5;
  var getNumberHashCode = kotlin_kotlin.$_$.z5;
  var equals = kotlin_kotlin.$_$.w5;
  var getKClass = kotlin_kotlin.$_$.b;
  var ReferenceArraySerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.y1;
  var ArrayListSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.q1;
  var hashCode = kotlin_kotlin.$_$.c6;
  var initMetadataForInterface = kotlin_kotlin.$_$.g6;
  var Json = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.b;
  var Companion_instance = kotlin_kotlin.$_$.a3;
  var _Result___init__impl__xyqfz8 = kotlin_kotlin.$_$.c1;
  var createFailure = kotlin_kotlin.$_$.l9;
  var _Result___get_value__impl__bjfvqg = kotlin_kotlin.$_$.e1;
  var _Result___get_isFailure__impl__jpiriv = kotlin_kotlin.$_$.d1;
  var mapOf = kotlin_kotlin.$_$.s4;
  var Default_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.a;
  var get_jsonObject = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.c;
  var getValue = kotlin_kotlin.$_$.g4;
  var get_jsonPrimitive = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.d;
  var Exception = kotlin_kotlin.$_$.w8;
  var LinkedHashMapSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.v1;
  var emptyMap = kotlin_kotlin.$_$.e4;
  var toString_0 = kotlin_kotlin.$_$.u9;
  var listOf = kotlin_kotlin.$_$.q4;
  var charSequenceGet = kotlin_kotlin.$_$.r5;
  var Char__toInt_impl_vasixd = kotlin_kotlin.$_$.a1;
  var StringBuilder_init_$Create$ = kotlin_kotlin.$_$.p;
  var isLetterOrDigit = kotlin_kotlin.$_$.u7;
  var contains = kotlin_kotlin.$_$.q7;
  var toList = kotlin_kotlin.$_$.d5;
  var SealedClassSerializer_init_$Create$ = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.a;
  var LongSerializer_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.p;
  var Long = kotlin_kotlin.$_$.y8;
  var ListSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.r;
  var IllegalArgumentException = kotlin_kotlin.$_$.x8;
  var SerializationException = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.j2;
  var toList_0 = kotlin_kotlin.$_$.e5;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.s9;
  //endregion
  //region block: pre-declaration
  initMetadataForObject(CramagotchiEngine, 'CramagotchiEngine');
  initMetadataForClass(TaskWeight, 'TaskWeight', VOID, Enum);
  initMetadataForClass(MonsterStatus, 'MonsterStatus', VOID, Enum);
  initMetadataForClass(EvolutionStage, 'EvolutionStage', VOID, Enum);
  initMetadataForClass(ExamKind, 'ExamKind', VOID, Enum);
  initMetadataForCompanion(Companion);
  initMetadataForObject($serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(StudyTask, 'StudyTask', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance});
  initMetadataForCompanion(Companion_0);
  initMetadataForObject($serializer_0, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(Exam, 'Exam', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance_0});
  initMetadataForCompanion(Companion_1);
  initMetadataForObject($serializer_1, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(MonsterState, 'MonsterState', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance_1});
  initMetadataForCompanion(Companion_2);
  initMetadataForObject($serializer_2, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(CollectedMonster, 'CollectedMonster', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance_2});
  initMetadataForCompanion(Companion_3);
  initMetadataForObject($serializer_3, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(AppState, 'AppState', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance_3});
  initMetadataForInterface(KvStore, 'KvStore');
  initMetadataForObject(FriendCache, 'FriendCache');
  initMetadataForObject(FriendsApiRequests, 'FriendsApiRequests');
  initMetadataForClass(NetworkErrorKind, 'NetworkErrorKind', VOID, Enum);
  initMetadataForClass(NetworkFailure, 'NetworkFailure');
  initMetadataForClass(Registration, 'Registration');
  initMetadataForCompanion(Companion_4);
  initMetadataForObject($serializer_4, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(HttpHeader, 'HttpHeader', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance_4});
  initMetadataForCompanion(Companion_5);
  initMetadataForObject($serializer_5, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(HttpRequestSpec, 'HttpRequestSpec', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance_5});
  initMetadataForClass(RegisterOutcome, 'RegisterOutcome', RegisterOutcome);
  initMetadataForClass(SnapshotOutcome, 'SnapshotOutcome', SnapshotOutcome);
  initMetadataForObject(StorageRepository, 'StorageRepository');
  initMetadataForObject(EventRoll, 'EventRoll');
  initMetadataForObject(FriendCode, 'FriendCode');
  initMetadataForCompanion(Companion_6);
  initMetadataForObject($serializer_6, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(PlayerSnapshot, 'PlayerSnapshot', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance_6});
  initMetadataForObject(SnapshotBuilder, 'SnapshotBuilder');
  initMetadataForObject(SnapshotPushPolicy, 'SnapshotPushPolicy');
  initMetadataForCompanion(Companion_7);
  initMetadataForObject($serializer_7, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(SyncEnvelope, 'SyncEnvelope', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance_7});
  initMetadataForCompanion(Companion_8);
  initMetadataForObject($serializer_8, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(SyncAck, 'SyncAck', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance_8});
  initMetadataForCompanion(Companion_9);
  initMetadataForInterface(SyncEvent, 'SyncEvent', VOID, VOID, VOID, VOID, VOID, {0: Companion_getInstance_9});
  initMetadataForCompanion(Companion_10);
  initMetadataForObject($serializer_9, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(TaskAdded, 'TaskAdded', VOID, VOID, [SyncEvent], VOID, VOID, {0: $serializer_getInstance_9});
  initMetadataForCompanion(Companion_11);
  initMetadataForObject($serializer_10, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(TaskCompleted, 'TaskCompleted', VOID, VOID, [SyncEvent], VOID, VOID, {0: $serializer_getInstance_10});
  initMetadataForCompanion(Companion_12);
  initMetadataForObject($serializer_11, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(TaskEdited, 'TaskEdited', VOID, VOID, [SyncEvent], VOID, VOID, {0: $serializer_getInstance_11});
  initMetadataForCompanion(Companion_13);
  initMetadataForObject($serializer_12, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(TaskDeleted, 'TaskDeleted', VOID, VOID, [SyncEvent], VOID, VOID, {0: $serializer_getInstance_12});
  initMetadataForCompanion(Companion_14);
  initMetadataForObject($serializer_13, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(ExamAdded, 'ExamAdded', VOID, VOID, [SyncEvent], VOID, VOID, {0: $serializer_getInstance_13});
  initMetadataForCompanion(Companion_15);
  initMetadataForObject($serializer_14, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(ExamEdited, 'ExamEdited', VOID, VOID, [SyncEvent], VOID, VOID, {0: $serializer_getInstance_14});
  initMetadataForCompanion(Companion_16);
  initMetadataForObject($serializer_15, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(ExamDeleted, 'ExamDeleted', VOID, VOID, [SyncEvent], VOID, VOID, {0: $serializer_getInstance_15});
  initMetadataForCompanion(Companion_17);
  initMetadataForObject($serializer_16, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(MonsterRenamed, 'MonsterRenamed', VOID, VOID, [SyncEvent], VOID, VOID, {0: $serializer_getInstance_16});
  initMetadataForCompanion(Companion_18);
  initMetadataForObject($serializer_17, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(OutboxEntry, 'OutboxEntry', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance_17});
  initMetadataForObject(SyncOutboxCodec, 'SyncOutboxCodec');
  initMetadataForObject(SyncReducer, 'SyncReducer');
  //endregion
  function nextId($this, state) {
    // Inline function 'kotlin.collections.mapNotNull' call
    // Inline function 'kotlin.collections.mapNotNullTo' call
    var this_0 = state.tasks;
    var destination = ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEach' call
    var inductionVariable = 0;
    var last = this_0.length;
    while (inductionVariable < last) {
      var element = this_0[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.collections.mapNotNullTo.<anonymous>' call
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.nextId.<anonymous>' call
      var tmp0_safe_receiver = toIntOrNull(removePrefix(element.id, 'task-'));
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        // Inline function 'kotlin.contracts.contract' call
        destination.d(tmp0_safe_receiver);
      }
    }
    var tmp0_elvis_lhs = maxOrNull(destination);
    var highest = tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs;
    return 'task-' + (highest + 1 | 0);
  }
  function nextExamId($this, state) {
    // Inline function 'kotlin.collections.mapNotNull' call
    // Inline function 'kotlin.collections.mapNotNullTo' call
    var this_0 = state.exams;
    var destination = ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEach' call
    var tmp0_iterator = this_0.i();
    while (tmp0_iterator.j()) {
      var element = tmp0_iterator.k();
      // Inline function 'kotlin.collections.mapNotNullTo.<anonymous>' call
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.nextExamId.<anonymous>' call
      var tmp0_safe_receiver = toIntOrNull(removePrefix(element.id, 'exam-'));
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        // Inline function 'kotlin.contracts.contract' call
        destination.d(tmp0_safe_receiver);
      }
    }
    var tmp0_elvis_lhs = maxOrNull(destination);
    var highest = tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs;
    return 'exam-' + (highest + 1 | 0);
  }
  function feedMonster($this, monster, newXp, newStage, now, feedCycleMs) {
    var banking = monster.status.equals(MonsterStatus_SLEEPING_getInstance()) || monster.status.equals(MonsterStatus_EATING_getInstance());
    var tmp;
    if (banking) {
      tmp = monster.copy(VOID, newXp, newStage, VOID, now);
    } else {
      tmp = monster.copy(VOID, newXp, newStage, MonsterStatus_EATING_getInstance(), now, now + 3000.0, now + feedCycleMs, VOID, feedCycleMs);
    }
    return tmp;
  }
  function feedMonster$default($this, monster, newXp, newStage, now, feedCycleMs, $super) {
    feedCycleMs = feedCycleMs === VOID ? 1203000.0 : feedCycleMs;
    return feedMonster($this, monster, newXp, newStage, now, feedCycleMs);
  }
  function daysUntil($this, exam, now) {
    var tmp0_safe_receiver = isoDaysFromCivil($this, exam.dateIso);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.daysUntil.<anonymous>' call
      // Inline function 'kotlin.math.floor' call
      var x = now / 8.64E7;
      var tmp$ret$0 = Math.floor(x);
      tmp = numberToInt(tmp0_safe_receiver - tmp$ret$0);
    }
    return tmp;
  }
  function hueFrom($this, rng) {
    var unit = coerceIn(rng, 0.0, 0.999999);
    return numberToInt(unit * 360.0);
  }
  function graduateIfNeeded($this, state, now, hueRng) {
    if (!state.monster.stage.equals(EvolutionStage_GRADUATED_BEAST_getInstance()))
      return state;
    var tmp0_elvis_lhs = state.monster.hue;
    var retiredHue = tmp0_elvis_lhs == null ? hueFrom($this, (hueRng + 0.375) % 1.0) : tmp0_elvis_lhs;
    var entry = new CollectedMonster('GRADUATED_BEAST', retiredHue, now, (hueRng + 0.414213) % 1.0 < 0.5);
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var this_0 = state.collection;
      var tmp;
      if (isInterface(this_0, Collection)) {
        tmp = this_0.o();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var tmp0_iterator = this_0.i();
      while (tmp0_iterator.j()) {
        var element = tmp0_iterator.k();
        // Inline function 'com.cramagotchi.engine.CramagotchiEngine.graduateIfNeeded.<anonymous>' call
        if (element.speciesId === entry.speciesId && element.hue === entry.hue && element.collectedAt === entry.collectedAt) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    var alreadyRetired = tmp$ret$0;
    var tmp5_collection = alreadyRetired ? state.collection : plus(state.collection, entry);
    var tmp1_$this = state.monster;
    var tmp2_stage = EvolutionStage_EGG_getInstance();
    var tmp3_status = MonsterStatus_IDLE_getInstance();
    var tmp4_hue = hueFrom($this, (hueRng + 0.618034) % 1.0);
    var tmp6_monster = tmp1_$this.copy(VOID, 0, tmp2_stage, tmp3_status, now, null, null, tmp4_hue, null);
    return state.copy(VOID, VOID, tmp6_monster, VOID, VOID, tmp5_collection);
  }
  function isoDaysFromCivil($this, iso) {
    var parts = split(iso, charArrayOf([_Char___init__impl__6a9atx(45)]));
    if (!(parts.l() === 3))
      return null;
    var tmp0_elvis_lhs = toIntOrNull(parts.n(0));
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var year = tmp;
    var tmp1_elvis_lhs = toIntOrNull(parts.n(1));
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      return null;
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var month = tmp_0;
    var tmp2_elvis_lhs = toIntOrNull(parts.n(2));
    var tmp_1;
    if (tmp2_elvis_lhs == null) {
      return null;
    } else {
      tmp_1 = tmp2_elvis_lhs;
    }
    var day = tmp_1;
    if (!(1 <= month ? month <= 12 : false) || !(1 <= day ? day <= 31 : false))
      return null;
    var y = month <= 2 ? year - 1 | 0 : year;
    // Inline function 'kotlin.math.floor' call
    var x = y / 400.0;
    var era = Math.floor(x);
    var yoe = y - era * 400;
    var mp = (month + 9 | 0) % 12 | 0;
    // Inline function 'kotlin.math.floor' call
    var x_0 = (imul(153, mp) + 2 | 0) / 5.0;
    var doy = Math.floor(x_0) + day - 1;
    var tmp_2 = yoe * 365;
    // Inline function 'kotlin.math.floor' call
    var x_1 = yoe / 4.0;
    var tmp_3 = tmp_2 + Math.floor(x_1);
    // Inline function 'kotlin.math.floor' call
    var x_2 = yoe / 100.0;
    var doe = tmp_3 - Math.floor(x_2) + doy;
    return era * 146097 + doe - 719468;
  }
  function CramagotchiEngine() {
    this.p18_1 = 'task-';
    this.q18_1 = 'exam-';
    this.r18_1 = 0.618034;
    this.s18_1 = 0.414213;
    this.BASE_FINISH_XP = 25;
    this.LATE_FINISH_XP = 5;
    this.t18_1 = 8.64E7;
    this.u18_1 = 3000.0;
    this.v18_1 = 303000.0;
    this.w18_1 = 1203000.0;
  }
  protoOf(CramagotchiEngine).x18 = function (monsterName, now, seedHueRng) {
    // Inline function 'kotlin.emptyArray' call
    var tmp$ret$0 = [];
    return new AppState(VOID, tmp$ret$0, new MonsterState(monsterName, 0, EvolutionStage_EGG_getInstance(), MonsterStatus_IDLE_getInstance(), now, VOID, VOID, hueFrom(this, seedHueRng)), VOID, VOID, emptyList());
  };
  protoOf(CramagotchiEngine).createInitialState = function (monsterName, now, seedHueRng, $super) {
    seedHueRng = seedHueRng === VOID ? 0.5 : seedHueRng;
    return this.x18(monsterName, now, seedHueRng);
  };
  protoOf(CramagotchiEngine).y18 = function (state, title, weight, now, subjectTag, estimatedMinutes, id) {
    var tmp = id == null ? nextId(this, state) : id;
    var tmp_0;
    if (estimatedMinutes == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      // Inline function 'kotlin.contracts.contract' call
      var tmp_1;
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.addTask.<anonymous>' call
      if (estimatedMinutes > 0) {
        tmp_1 = estimatedMinutes;
      } else {
        tmp_1 = null;
      }
      tmp_0 = tmp_1;
    }
    var newTask = new StudyTask(tmp, title, subjectTag, weight, false, now, null, tmp_0);
    // Inline function 'kotlin.collections.plus' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$2 = state.tasks;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$5 = [newTask];
    var tmp$ret$6 = tmp$ret$2.concat(tmp$ret$5);
    return state.copy(VOID, tmp$ret$6);
  };
  protoOf(CramagotchiEngine).addTask = function (state, title, weight, now, subjectTag, estimatedMinutes, id, $super) {
    subjectTag = subjectTag === VOID ? null : subjectTag;
    estimatedMinutes = estimatedMinutes === VOID ? null : estimatedMinutes;
    id = id === VOID ? null : id;
    return this.y18(state, title, weight, now, subjectTag, estimatedMinutes, id);
  };
  protoOf(CramagotchiEngine).z18 = function (state, taskId, title, weight, subjectTag, estimatedMinutes, editedAt) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var this_0 = state.tasks;
      var inductionVariable = 0;
      var last = this_0.length - 1 | 0;
      if (inductionVariable <= last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          // Inline function 'com.cramagotchi.engine.CramagotchiEngine.updateTask.<anonymous>' call
          if (this_0[index].id === taskId) {
            tmp$ret$1 = index;
            break $l$block;
          }
        }
         while (inductionVariable <= last);
      tmp$ret$1 = -1;
    }
    var taskIndex = tmp$ret$1;
    if (taskIndex === -1)
      return state;
    var task = state.tasks[taskIndex];
    if (task.completed)
      return state;
    // Inline function 'kotlin.takeIf' call
    // Inline function 'kotlin.text.trim' call
    var this_1 = toString(trim(isCharSequence(title) ? title : THROW_CCE()));
    // Inline function 'kotlin.contracts.contract' call
    var tmp;
    // Inline function 'com.cramagotchi.engine.CramagotchiEngine.updateTask.<anonymous>' call
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(this_1) > 0) {
      tmp = this_1;
    } else {
      tmp = null;
    }
    var tmp0_elvis_lhs = tmp;
    var trimmedTitle = tmp0_elvis_lhs == null ? task.title : tmp0_elvis_lhs;
    var tmp_0;
    if (estimatedMinutes == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      // Inline function 'kotlin.contracts.contract' call
      var tmp_1;
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.updateTask.<anonymous>' call
      if (estimatedMinutes > 0) {
        tmp_1 = estimatedMinutes;
      } else {
        tmp_1 = null;
      }
      tmp_0 = tmp_1;
    }
    var safeEstimate = tmp_0;
    var tmp_2;
    if (subjectTag == null) {
      tmp_2 = null;
    } else {
      // Inline function 'kotlin.text.trim' call
      tmp_2 = toString(trim(isCharSequence(subjectTag) ? subjectTag : THROW_CCE()));
    }
    var tmp3_safe_receiver = tmp_2;
    var tmp_3;
    if (tmp3_safe_receiver == null) {
      tmp_3 = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      // Inline function 'kotlin.contracts.contract' call
      var tmp_4;
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.updateTask.<anonymous>' call
      // Inline function 'kotlin.text.isNotEmpty' call
      if (charSequenceLength(tmp3_safe_receiver) > 0) {
        tmp_4 = tmp3_safe_receiver;
      } else {
        tmp_4 = null;
      }
      tmp_3 = tmp_4;
    }
    var cleanTag = tmp_3;
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var updatedTasks = state.tasks.slice();
    var tmp5_editedAt = editedAt == null ? task.editedAt : editedAt;
    updatedTasks[taskIndex] = task.copy(VOID, trimmedTitle, cleanTag, weight, VOID, VOID, VOID, safeEstimate, VOID, tmp5_editedAt);
    return state.copy(VOID, updatedTasks);
  };
  protoOf(CramagotchiEngine).updateTask = function (state, taskId, title, weight, subjectTag, estimatedMinutes, editedAt, $super) {
    subjectTag = subjectTag === VOID ? null : subjectTag;
    estimatedMinutes = estimatedMinutes === VOID ? null : estimatedMinutes;
    editedAt = editedAt === VOID ? null : editedAt;
    return this.z18(state, taskId, title, weight, subjectTag, estimatedMinutes, editedAt);
  };
  protoOf(CramagotchiEngine).a19 = function (state, taskId, now, actualMinutes, rng, hueRng) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var this_0 = state.tasks;
      var inductionVariable = 0;
      var last = this_0.length - 1 | 0;
      if (inductionVariable <= last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          // Inline function 'com.cramagotchi.engine.CramagotchiEngine.completeTask.<anonymous>' call
          if (this_0[index].id === taskId) {
            tmp$ret$1 = index;
            break $l$block;
          }
        }
         while (inductionVariable <= last);
      tmp$ret$1 = -1;
    }
    var taskIndex = tmp$ret$1;
    if (taskIndex === -1)
      return state;
    var task = state.tasks[taskIndex];
    if (task.completed)
      return state;
    var variation = 0.85 + 0.3 * coerceIn(rng, 0.0, 1.0);
    var estimate = task.estimatedMinutes;
    var tmp;
    var tmp_0;
    if (!(estimate == null) && !(actualMinutes == null)) {
      // Inline function 'kotlin.math.abs' call
      var x = actualMinutes - estimate;
      tmp_0 = Math.abs(x) <= 0.25 * estimate;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = 1.5;
    } else {
      tmp = 1.0;
    }
    var accuracyBonus = tmp;
    var awardedXp = roundToInt(task.weight.xpValue * variation * accuracyBonus);
    return this.completeTaskWithXp(state, taskId, awardedXp, now, hueRng);
  };
  protoOf(CramagotchiEngine).completeTask = function (state, taskId, now, actualMinutes, rng, hueRng, $super) {
    actualMinutes = actualMinutes === VOID ? null : actualMinutes;
    rng = rng === VOID ? 0.5 : rng;
    hueRng = hueRng === VOID ? 0.5 : hueRng;
    return this.a19(state, taskId, now, actualMinutes, rng, hueRng);
  };
  protoOf(CramagotchiEngine).d19 = function (state, taskId, awardedXp, completedAt, hueRng) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var this_0 = state.tasks;
      var inductionVariable = 0;
      var last = this_0.length - 1 | 0;
      if (inductionVariable <= last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          // Inline function 'com.cramagotchi.engine.CramagotchiEngine.completeTaskWithXp.<anonymous>' call
          if (this_0[index].id === taskId) {
            tmp$ret$1 = index;
            break $l$block;
          }
        }
         while (inductionVariable <= last);
      tmp$ret$1 = -1;
    }
    var taskIndex = tmp$ret$1;
    if (taskIndex === -1)
      return state;
    var task = state.tasks[taskIndex];
    if (task.completed)
      return state;
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var updatedTasks = state.tasks.slice();
    updatedTasks[taskIndex] = task.copy(VOID, VOID, VOID, VOID, true, VOID, completedAt, VOID, awardedXp);
    var newXp = state.monster.xp + awardedXp | 0;
    var newStage = this.calculateEvolution(newXp);
    var next = state.copy(VOID, updatedTasks, feedMonster(this, state.monster, newXp, newStage, completedAt, task.weight.equals(TaskWeight_SNACK_getInstance()) ? 303000.0 : 1203000.0));
    return graduateIfNeeded(this, next, completedAt, hueRng);
  };
  protoOf(CramagotchiEngine).completeTaskWithXp = function (state, taskId, awardedXp, completedAt, hueRng, $super) {
    hueRng = hueRng === VOID ? 0.5 : hueRng;
    return this.d19(state, taskId, awardedXp, completedAt, hueRng);
  };
  protoOf(CramagotchiEngine).deleteTask = function (state, taskId) {
    // Inline function 'kotlin.collections.toTypedArray' call
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var this_0 = state.tasks;
    var destination = ArrayList_init_$Create$();
    var inductionVariable = 0;
    var last = this_0.length;
    while (inductionVariable < last) {
      var element = this_0[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.deleteTask.<anonymous>' call
      if (!(element.id === taskId)) {
        destination.d(element);
      }
    }
    var tmp$ret$3 = copyToArray(destination);
    return state.copy(VOID, tmp$ret$3);
  };
  protoOf(CramagotchiEngine).evaluateTime = function (state, now) {
    var monster = state.monster;
    var newStatus = monster.status;
    var newEatingUntil = monster.eatingUntil;
    var newSleepUntil = monster.sleepUntil;
    if (newStatus.equals(MonsterStatus_EATING_getInstance())) {
      var eatingEnd = monster.eatingUntil;
      if (eatingEnd == null || now > eatingEnd) {
        newStatus = MonsterStatus_SLEEPING_getInstance();
        newEatingUntil = null;
      }
    }
    if (newStatus.equals(MonsterStatus_SLEEPING_getInstance())) {
      var sleepEnd = monster.sleepUntil;
      if (sleepEnd == null || now > sleepEnd) {
        newStatus = MonsterStatus_IDLE_getInstance();
        newSleepUntil = null;
      }
    }
    if (newStatus.equals(MonsterStatus_IDLE_getInstance())) {
      if (now - monster.lastFedAt > 8.64E7) {
        newStatus = MonsterStatus_HUNGRY_getInstance();
      }
    }
    var liveEatingUntil = newStatus.equals(MonsterStatus_EATING_getInstance()) ? newEatingUntil : null;
    var liveSleepUntil = newStatus.equals(MonsterStatus_SLEEPING_getInstance()) ? newSleepUntil : null;
    var liveSleepBlockMs = newStatus.equals(MonsterStatus_SLEEPING_getInstance()) ? monster.sleepBlockMs : null;
    return state.copy(VOID, VOID, monster.copy(VOID, VOID, VOID, newStatus, VOID, liveEatingUntil, liveSleepUntil, VOID, liveSleepBlockMs));
  };
  protoOf(CramagotchiEngine).calculateEvolution = function (xp) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.lastOrNull' call
      var this_0 = get_entries();
      var iterator = this_0.s1(this_0.l());
      while (iterator.i4()) {
        var element = iterator.k4();
        // Inline function 'com.cramagotchi.engine.CramagotchiEngine.calculateEvolution.<anonymous>' call
        if (xp >= element.minXp) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    var tmp0_elvis_lhs = tmp$ret$1;
    return tmp0_elvis_lhs == null ? EvolutionStage_EGG_getInstance() : tmp0_elvis_lhs;
  };
  protoOf(CramagotchiEngine).examCountdownDays = function (state, now) {
    var tmp0_elvis_lhs = state.examDateIso;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var iso = tmp;
    var tmp1_elvis_lhs = isoDaysFromCivil(this, iso);
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      return null;
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var examDay = tmp_0;
    // Inline function 'kotlin.math.floor' call
    var x = now / 8.64E7;
    var todayDay = Math.floor(x);
    return numberToInt(examDay - todayDay);
  };
  protoOf(CramagotchiEngine).nearestExamDays = function (state, now) {
    // Inline function 'kotlin.math.floor' call
    var x = now / 8.64E7;
    var todayDay = Math.floor(x);
    // Inline function 'kotlin.collections.map' call
    var this_0 = state.exams;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var tmp0_iterator = this_0.i();
    while (tmp0_iterator.j()) {
      var item = tmp0_iterator.k();
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.nearestExamDays.<anonymous>' call
      var tmp$ret$1 = item.dateIso;
      destination.d(tmp$ret$1);
    }
    var dates = plus_0(destination, listOfNotNull(state.examDateIso));
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.mapNotNull' call
    // Inline function 'kotlin.collections.mapNotNullTo' call
    var destination_0 = ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEach' call
    var tmp0_iterator_0 = dates.i();
    while (tmp0_iterator_0.j()) {
      var element = tmp0_iterator_0.k();
      // Inline function 'kotlin.collections.mapNotNullTo.<anonymous>' call
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.nearestExamDays.<anonymous>' call
      var tmp0_safe_receiver = isoDaysFromCivil(CramagotchiEngine_instance, element);
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        // Inline function 'kotlin.contracts.contract' call
        // Inline function 'com.cramagotchi.engine.CramagotchiEngine.nearestExamDays.<anonymous>.<anonymous>' call
        tmp = numberToInt(tmp0_safe_receiver - todayDay);
      }
      var tmp0_safe_receiver_0 = tmp;
      if (tmp0_safe_receiver_0 == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        // Inline function 'kotlin.contracts.contract' call
        destination_0.d(tmp0_safe_receiver_0);
      }
    }
    // Inline function 'kotlin.collections.filterTo' call
    var destination_1 = ArrayList_init_$Create$();
    var tmp0_iterator_1 = destination_0.i();
    while (tmp0_iterator_1.j()) {
      var element_0 = tmp0_iterator_1.k();
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.nearestExamDays.<anonymous>' call
      if (element_0 >= 0) {
        destination_1.d(element_0);
      }
    }
    return minOrNull(destination_1);
  };
  protoOf(CramagotchiEngine).nearestUpcomingExam = function (state, now) {
    // Inline function 'kotlin.math.floor' call
    var x = now / 8.64E7;
    var todayDay = Math.floor(x);
    var tmp$ret$11;
    $l$block_0: {
      // Inline function 'kotlin.collections.minByOrNull' call
      // Inline function 'kotlin.collections.mapNotNull' call
      // Inline function 'kotlin.collections.mapNotNullTo' call
      var this_0 = state.exams;
      var destination = ArrayList_init_$Create$();
      // Inline function 'kotlin.collections.forEach' call
      var tmp0_iterator = this_0.i();
      while (tmp0_iterator.j()) {
        var element = tmp0_iterator.k();
        // Inline function 'kotlin.collections.mapNotNullTo.<anonymous>' call
        // Inline function 'com.cramagotchi.engine.CramagotchiEngine.nearestUpcomingExam.<anonymous>' call
        var tmp0_safe_receiver = isoDaysFromCivil(CramagotchiEngine_instance, element.dateIso);
        var tmp;
        if (tmp0_safe_receiver == null) {
          tmp = null;
        } else {
          // Inline function 'kotlin.let' call
          // Inline function 'kotlin.contracts.contract' call
          // Inline function 'com.cramagotchi.engine.CramagotchiEngine.nearestUpcomingExam.<anonymous>.<anonymous>' call
          tmp = numberToInt(tmp0_safe_receiver - todayDay);
        }
        var tmp1_safe_receiver = tmp;
        var tmp_0;
        if (tmp1_safe_receiver == null) {
          tmp_0 = null;
        } else {
          // Inline function 'kotlin.takeIf' call
          // Inline function 'kotlin.contracts.contract' call
          var tmp_1;
          // Inline function 'com.cramagotchi.engine.CramagotchiEngine.nearestUpcomingExam.<anonymous>.<anonymous>' call
          if (tmp1_safe_receiver >= 0) {
            tmp_1 = tmp1_safe_receiver;
          } else {
            tmp_1 = null;
          }
          tmp_0 = tmp_1;
        }
        var tmp2_safe_receiver = tmp_0;
        var tmp_2;
        if (tmp2_safe_receiver == null) {
          tmp_2 = null;
        } else {
          // Inline function 'kotlin.let' call
          // Inline function 'kotlin.contracts.contract' call
          // Inline function 'com.cramagotchi.engine.CramagotchiEngine.nearestUpcomingExam.<anonymous>.<anonymous>' call
          tmp_2 = to(element, tmp2_safe_receiver);
        }
        var tmp0_safe_receiver_0 = tmp_2;
        if (tmp0_safe_receiver_0 == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          // Inline function 'kotlin.contracts.contract' call
          destination.d(tmp0_safe_receiver_0);
        }
      }
      var iterator = destination.i();
      if (!iterator.j()) {
        tmp$ret$11 = null;
        break $l$block_0;
      }
      var minElem = iterator.k();
      if (!iterator.j()) {
        tmp$ret$11 = minElem;
        break $l$block_0;
      }
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.nearestUpcomingExam.<anonymous>' call
      var days = minElem.zb();
      var minValue = days;
      do {
        var e = iterator.k();
        // Inline function 'com.cramagotchi.engine.CramagotchiEngine.nearestUpcomingExam.<anonymous>' call
        var days_0 = e.zb();
        var v = days_0;
        if (compareTo(minValue, v) > 0) {
          minElem = e;
          minValue = v;
        }
      }
       while (iterator.j());
      tmp$ret$11 = minElem;
    }
    var tmp0_safe_receiver_1 = tmp$ret$11;
    return tmp0_safe_receiver_1 == null ? null : tmp0_safe_receiver_1.wb_1;
  };
  protoOf(CramagotchiEngine).g19 = function (state, subjectTag, dateIso, now, kind, timeIso, id) {
    var tmp = id == null ? nextExamId(this, state) : id;
    var tmp_0;
    if (subjectTag == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.text.trim' call
      tmp_0 = toString(trim(isCharSequence(subjectTag) ? subjectTag : THROW_CCE()));
    }
    var tmp2_safe_receiver = tmp_0;
    var tmp_1;
    if (tmp2_safe_receiver == null) {
      tmp_1 = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      // Inline function 'kotlin.contracts.contract' call
      var tmp_2;
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.addExam.<anonymous>' call
      // Inline function 'kotlin.text.isNotEmpty' call
      if (charSequenceLength(tmp2_safe_receiver) > 0) {
        tmp_2 = tmp2_safe_receiver;
      } else {
        tmp_2 = null;
      }
      tmp_1 = tmp_2;
    }
    var tmp_3 = tmp_1;
    var tmp_4;
    if (timeIso == null) {
      tmp_4 = null;
    } else {
      // Inline function 'kotlin.text.trim' call
      tmp_4 = toString(trim(isCharSequence(timeIso) ? timeIso : THROW_CCE()));
    }
    var tmp4_safe_receiver = tmp_4;
    var tmp_5;
    if (tmp4_safe_receiver == null) {
      tmp_5 = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      // Inline function 'kotlin.contracts.contract' call
      var tmp_6;
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.addExam.<anonymous>' call
      // Inline function 'kotlin.text.isNotEmpty' call
      if (charSequenceLength(tmp4_safe_receiver) > 0) {
        tmp_6 = tmp4_safe_receiver;
      } else {
        tmp_6 = null;
      }
      tmp_5 = tmp_6;
    }
    var exam = new Exam(tmp, tmp_3, dateIso, tmp_5, kind);
    return state.copy(VOID, VOID, VOID, VOID, plus(state.exams, exam));
  };
  protoOf(CramagotchiEngine).addExam = function (state, subjectTag, dateIso, now, kind, timeIso, id, $super) {
    kind = kind === VOID ? ExamKind_DEADLINE_getInstance() : kind;
    timeIso = timeIso === VOID ? null : timeIso;
    id = id === VOID ? null : id;
    return this.g19(state, subjectTag, dateIso, now, kind, timeIso, id);
  };
  protoOf(CramagotchiEngine).removeExam = function (state, examId) {
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var this_0 = state.exams;
    var destination = ArrayList_init_$Create$();
    var tmp0_iterator = this_0.i();
    while (tmp0_iterator.j()) {
      var element = tmp0_iterator.k();
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.removeExam.<anonymous>' call
      if (!(element.id === examId)) {
        destination.d(element);
      }
    }
    return state.copy(VOID, VOID, VOID, VOID, destination);
  };
  protoOf(CramagotchiEngine).h19 = function (state, examId, subjectTag, dateIso, kind, timeIso, editedAt) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var index = 0;
      var tmp0_iterator = state.exams.i();
      while (tmp0_iterator.j()) {
        var item = tmp0_iterator.k();
        // Inline function 'com.cramagotchi.engine.CramagotchiEngine.updateExam.<anonymous>' call
        if (item.id === examId) {
          tmp$ret$1 = index;
          break $l$block;
        }
        index = index + 1 | 0;
      }
      tmp$ret$1 = -1;
    }
    var index_0 = tmp$ret$1;
    if (index_0 === -1)
      return state;
    var updated = toMutableList(state.exams);
    var tmp = updated.n(index_0);
    var tmp_0;
    if (subjectTag == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.text.trim' call
      tmp_0 = toString(trim(isCharSequence(subjectTag) ? subjectTag : THROW_CCE()));
    }
    var tmp1_safe_receiver = tmp_0;
    var tmp_1;
    if (tmp1_safe_receiver == null) {
      tmp_1 = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      // Inline function 'kotlin.contracts.contract' call
      var tmp_2;
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.updateExam.<anonymous>' call
      // Inline function 'kotlin.text.isNotEmpty' call
      if (charSequenceLength(tmp1_safe_receiver) > 0) {
        tmp_2 = tmp1_safe_receiver;
      } else {
        tmp_2 = null;
      }
      tmp_1 = tmp_2;
    }
    var tmp_3 = tmp_1;
    var tmp_4;
    if (timeIso == null) {
      tmp_4 = null;
    } else {
      // Inline function 'kotlin.text.trim' call
      tmp_4 = toString(trim(isCharSequence(timeIso) ? timeIso : THROW_CCE()));
    }
    var tmp3_safe_receiver = tmp_4;
    var tmp_5;
    if (tmp3_safe_receiver == null) {
      tmp_5 = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      // Inline function 'kotlin.contracts.contract' call
      var tmp_6;
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.updateExam.<anonymous>' call
      // Inline function 'kotlin.text.isNotEmpty' call
      if (charSequenceLength(tmp3_safe_receiver) > 0) {
        tmp_6 = tmp3_safe_receiver;
      } else {
        tmp_6 = null;
      }
      tmp_5 = tmp_6;
    }
    var tmp_7 = tmp_5;
    updated.u4(index_0, tmp.copy(VOID, tmp_3, dateIso, tmp_7, kind, editedAt == null ? updated.n(index_0).editedAt : editedAt));
    return state.copy(VOID, VOID, VOID, VOID, updated);
  };
  protoOf(CramagotchiEngine).updateExam = function (state, examId, subjectTag, dateIso, kind, timeIso, editedAt, $super) {
    kind = kind === VOID ? ExamKind_DEADLINE_getInstance() : kind;
    timeIso = timeIso === VOID ? null : timeIso;
    editedAt = editedAt === VOID ? null : editedAt;
    return this.h19(state, examId, subjectTag, dateIso, kind, timeIso, editedAt);
  };
  protoOf(CramagotchiEngine).isPast = function (exam, now) {
    var tmp0_elvis_lhs = daysUntil(this, exam, now);
    return (tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs) < 0;
  };
  protoOf(CramagotchiEngine).i19 = function () {
    return this.BASE_FINISH_XP;
  };
  protoOf(CramagotchiEngine).j19 = function () {
    return this.LATE_FINISH_XP;
  };
  protoOf(CramagotchiEngine).earlyFinishXp = function (daysRemaining) {
    if (daysRemaining < 0)
      return 5;
    var bonus = daysRemaining === 0 ? 0 : daysRemaining <= 2 ? 10 : daysRemaining <= 6 ? 20 : 35;
    return 25 + bonus | 0;
  };
  protoOf(CramagotchiEngine).k19 = function (state, examId, now, hueRng) {
    var tmp0_elvis_lhs = this.finishExamXp(state, examId, now);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return state;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var awardedXp = tmp;
    return this.finishExamWithXp(state, examId, awardedXp, now, hueRng);
  };
  protoOf(CramagotchiEngine).finishExam = function (state, examId, now, hueRng, $super) {
    hueRng = hueRng === VOID ? 0.5 : hueRng;
    return this.k19(state, examId, now, hueRng);
  };
  protoOf(CramagotchiEngine).finishExamXp = function (state, examId, now) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var tmp0_iterator = state.exams.i();
      while (tmp0_iterator.j()) {
        var element = tmp0_iterator.k();
        // Inline function 'com.cramagotchi.engine.CramagotchiEngine.finishExamXp.<anonymous>' call
        if (element.id === examId) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    var tmp0_elvis_lhs = tmp$ret$1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var exam = tmp;
    if (exam.kind.equals(ExamKind_EXAM_getInstance()))
      return null;
    var tmp1_elvis_lhs = daysUntil(this, exam, now);
    return this.earlyFinishXp(tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs);
  };
  protoOf(CramagotchiEngine).l19 = function (state, examId, awardedXp, finishedAt, hueRng) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.none' call
      var this_0 = state.exams;
      var tmp;
      if (isInterface(this_0, Collection)) {
        tmp = this_0.o();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var tmp0_iterator = this_0.i();
      while (tmp0_iterator.j()) {
        var element = tmp0_iterator.k();
        // Inline function 'com.cramagotchi.engine.CramagotchiEngine.finishExamWithXp.<anonymous>' call
        if (element.id === examId) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    if (tmp$ret$0)
      return state;
    var newXp = state.monster.xp + awardedXp | 0;
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var this_1 = state.exams;
    var destination = ArrayList_init_$Create$();
    var tmp0_iterator_0 = this_1.i();
    while (tmp0_iterator_0.j()) {
      var element_0 = tmp0_iterator_0.k();
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.finishExamWithXp.<anonymous>' call
      if (!(element_0.id === examId)) {
        destination.d(element_0);
      }
    }
    var tmp1_monster = feedMonster$default(this, state.monster, newXp, this.calculateEvolution(newXp), finishedAt);
    var next = state.copy(VOID, VOID, tmp1_monster, VOID, destination);
    return graduateIfNeeded(this, next, finishedAt, hueRng);
  };
  protoOf(CramagotchiEngine).finishExamWithXp = function (state, examId, awardedXp, finishedAt, hueRng, $super) {
    hueRng = hueRng === VOID ? 0.5 : hueRng;
    return this.l19(state, examId, awardedXp, finishedAt, hueRng);
  };
  protoOf(CramagotchiEngine).m19 = function (state, now, hueRng) {
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var this_0 = state.collection;
    var destination = ArrayList_init_$Create$();
    var tmp0_iterator = this_0.i();
    while (tmp0_iterator.j()) {
      var element = tmp0_iterator.k();
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.reconcileCollection.<anonymous>' call
      if (element.speciesId === 'GRADUATED_BEAST') {
        destination.d(element);
      }
    }
    var filtered = state.copy(VOID, VOID, VOID, VOID, VOID, destination);
    var tinted = filtered.monster.hue == null ? filtered.copy(VOID, VOID, filtered.monster.copy(VOID, VOID, VOID, VOID, VOID, VOID, VOID, hueFrom(this, hueRng))) : filtered;
    return graduateIfNeeded(this, tinted, now, hueRng);
  };
  protoOf(CramagotchiEngine).reconcileCollection = function (state, now, hueRng, $super) {
    hueRng = hueRng === VOID ? 0.5 : hueRng;
    return this.m19(state, now, hueRng);
  };
  var CramagotchiEngine_instance;
  function CramagotchiEngine_getInstance() {
    return CramagotchiEngine_instance;
  }
  var TaskWeight_SNACK_instance;
  var TaskWeight_MEAL_instance;
  function values() {
    return [TaskWeight_SNACK_getInstance(), TaskWeight_MEAL_getInstance()];
  }
  function valueOf(value) {
    switch (value) {
      case 'SNACK':
        return TaskWeight_SNACK_getInstance();
      case 'MEAL':
        return TaskWeight_MEAL_getInstance();
      default:
        TaskWeight_initEntries();
        THROW_IAE('No enum constant value.');
        break;
    }
  }
  var TaskWeight_entriesInitialized;
  function TaskWeight_initEntries() {
    if (TaskWeight_entriesInitialized)
      return Unit_instance;
    TaskWeight_entriesInitialized = true;
    TaskWeight_SNACK_instance = new TaskWeight('SNACK', 0, 10);
    TaskWeight_MEAL_instance = new TaskWeight('MEAL', 1, 25);
  }
  function TaskWeight(name, ordinal, xpValue) {
    Enum.call(this, name, ordinal);
    this.xpValue = xpValue;
  }
  protoOf(TaskWeight).n19 = function () {
    return this.xpValue;
  };
  var MonsterStatus_IDLE_instance;
  var MonsterStatus_HUNGRY_instance;
  var MonsterStatus_EATING_instance;
  var MonsterStatus_SLEEPING_instance;
  function values_0() {
    return [MonsterStatus_IDLE_getInstance(), MonsterStatus_HUNGRY_getInstance(), MonsterStatus_EATING_getInstance(), MonsterStatus_SLEEPING_getInstance()];
  }
  function valueOf_0(value) {
    switch (value) {
      case 'IDLE':
        return MonsterStatus_IDLE_getInstance();
      case 'HUNGRY':
        return MonsterStatus_HUNGRY_getInstance();
      case 'EATING':
        return MonsterStatus_EATING_getInstance();
      case 'SLEEPING':
        return MonsterStatus_SLEEPING_getInstance();
      default:
        MonsterStatus_initEntries();
        THROW_IAE('No enum constant value.');
        break;
    }
  }
  var MonsterStatus_entriesInitialized;
  function MonsterStatus_initEntries() {
    if (MonsterStatus_entriesInitialized)
      return Unit_instance;
    MonsterStatus_entriesInitialized = true;
    MonsterStatus_IDLE_instance = new MonsterStatus('IDLE', 0);
    MonsterStatus_HUNGRY_instance = new MonsterStatus('HUNGRY', 1);
    MonsterStatus_EATING_instance = new MonsterStatus('EATING', 2);
    MonsterStatus_SLEEPING_instance = new MonsterStatus('SLEEPING', 3);
  }
  function MonsterStatus(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var EvolutionStage_EGG_instance;
  var EvolutionStage_HATCHLING_instance;
  var EvolutionStage_SCHOLAR_instance;
  var EvolutionStage_GRADUATED_BEAST_instance;
  function values_1() {
    return [EvolutionStage_EGG_getInstance(), EvolutionStage_HATCHLING_getInstance(), EvolutionStage_SCHOLAR_getInstance(), EvolutionStage_GRADUATED_BEAST_getInstance()];
  }
  function valueOf_1(value) {
    switch (value) {
      case 'EGG':
        return EvolutionStage_EGG_getInstance();
      case 'HATCHLING':
        return EvolutionStage_HATCHLING_getInstance();
      case 'SCHOLAR':
        return EvolutionStage_SCHOLAR_getInstance();
      case 'GRADUATED_BEAST':
        return EvolutionStage_GRADUATED_BEAST_getInstance();
      default:
        EvolutionStage_initEntries();
        THROW_IAE('No enum constant value.');
        break;
    }
  }
  function get_entries() {
    if ($ENTRIES == null)
      $ENTRIES = enumEntries(values_1());
    return $ENTRIES;
  }
  var EvolutionStage_entriesInitialized;
  function EvolutionStage_initEntries() {
    if (EvolutionStage_entriesInitialized)
      return Unit_instance;
    EvolutionStage_entriesInitialized = true;
    EvolutionStage_EGG_instance = new EvolutionStage('EGG', 0, 1, 0);
    EvolutionStage_HATCHLING_instance = new EvolutionStage('HATCHLING', 1, 2, 50);
    EvolutionStage_SCHOLAR_instance = new EvolutionStage('SCHOLAR', 2, 3, 150);
    EvolutionStage_GRADUATED_BEAST_instance = new EvolutionStage('GRADUATED_BEAST', 3, 4, 300);
  }
  var $ENTRIES;
  function EvolutionStage(name, ordinal, level, minXp) {
    Enum.call(this, name, ordinal);
    this.level = level;
    this.minXp = minXp;
  }
  protoOf(EvolutionStage).q19 = function () {
    return this.level;
  };
  protoOf(EvolutionStage).r19 = function () {
    return this.minXp;
  };
  var ExamKind_DEADLINE_instance;
  var ExamKind_EXAM_instance;
  function values_2() {
    return [ExamKind_DEADLINE_getInstance(), ExamKind_EXAM_getInstance()];
  }
  function valueOf_2(value) {
    switch (value) {
      case 'DEADLINE':
        return ExamKind_DEADLINE_getInstance();
      case 'EXAM':
        return ExamKind_EXAM_getInstance();
      default:
        ExamKind_initEntries();
        THROW_IAE('No enum constant value.');
        break;
    }
  }
  var ExamKind_entriesInitialized;
  function ExamKind_initEntries() {
    if (ExamKind_entriesInitialized)
      return Unit_instance;
    ExamKind_entriesInitialized = true;
    ExamKind_DEADLINE_instance = new ExamKind('DEADLINE', 0);
    ExamKind_EXAM_instance = new ExamKind('EXAM', 1);
  }
  function ExamKind(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function Companion() {
    Companion_instance_0 = this;
    var tmp = this;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.u19_1 = [null, null, null, createSimpleEnumSerializer('com.cramagotchi.model.TaskWeight', values()), null, null, null, null, null, null];
  }
  protoOf(Companion).v19 = function () {
    return $serializer_getInstance();
  };
  var Companion_instance_0;
  function Companion_getInstance() {
    if (Companion_instance_0 == null)
      new Companion();
    return Companion_instance_0;
  }
  function $serializer() {
    $serializer_instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.model.StudyTask', this, 10);
    tmp0_serialDesc.fp('id', false);
    tmp0_serialDesc.fp('title', false);
    tmp0_serialDesc.fp('subjectTag', true);
    tmp0_serialDesc.fp('weight', false);
    tmp0_serialDesc.fp('completed', true);
    tmp0_serialDesc.fp('createdAt', false);
    tmp0_serialDesc.fp('completedAt', true);
    tmp0_serialDesc.fp('estimatedMinutes', true);
    tmp0_serialDesc.fp('awardedXp', true);
    tmp0_serialDesc.fp('editedAt', true);
    this.w19_1 = tmp0_serialDesc;
  }
  protoOf($serializer).x19 = function (encoder, value) {
    var tmp0_desc = this.w19_1;
    var tmp1_output = encoder.qi(tmp0_desc);
    var tmp2_cached = Companion_getInstance().u19_1;
    tmp1_output.fk(tmp0_desc, 0, value.id);
    tmp1_output.fk(tmp0_desc, 1, value.title);
    if (tmp1_output.nk(tmp0_desc, 2) ? true : !(value.subjectTag == null)) {
      tmp1_output.jk(tmp0_desc, 2, StringSerializer_getInstance(), value.subjectTag);
    }
    tmp1_output.hk(tmp0_desc, 3, tmp2_cached[3], value.weight);
    if (tmp1_output.nk(tmp0_desc, 4) ? true : !(value.completed === false)) {
      tmp1_output.xj(tmp0_desc, 4, value.completed);
    }
    tmp1_output.dk(tmp0_desc, 5, value.createdAt);
    if (tmp1_output.nk(tmp0_desc, 6) ? true : !(value.completedAt == null)) {
      tmp1_output.jk(tmp0_desc, 6, DoubleSerializer_getInstance(), value.completedAt);
    }
    if (tmp1_output.nk(tmp0_desc, 7) ? true : !(value.estimatedMinutes == null)) {
      tmp1_output.jk(tmp0_desc, 7, DoubleSerializer_getInstance(), value.estimatedMinutes);
    }
    if (tmp1_output.nk(tmp0_desc, 8) ? true : !(value.awardedXp == null)) {
      tmp1_output.jk(tmp0_desc, 8, IntSerializer_getInstance(), value.awardedXp);
    }
    if (tmp1_output.nk(tmp0_desc, 9) ? true : !(value.editedAt == null)) {
      tmp1_output.jk(tmp0_desc, 9, DoubleSerializer_getInstance(), value.editedAt);
    }
    tmp1_output.ri(tmp0_desc);
  };
  protoOf($serializer).rf = function (encoder, value) {
    return this.x19(encoder, value instanceof StudyTask ? value : THROW_CCE());
  };
  protoOf($serializer).sf = function (decoder) {
    var tmp0_desc = this.w19_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = false;
    var tmp9_local5 = 0.0;
    var tmp10_local6 = null;
    var tmp11_local7 = null;
    var tmp12_local8 = null;
    var tmp13_local9 = null;
    var tmp14_input = decoder.qi(tmp0_desc);
    var tmp15_cached = Companion_getInstance().u19_1;
    if (tmp14_input.gj()) {
      tmp4_local0 = tmp14_input.aj(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp14_input.aj(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp14_input.ej(tmp0_desc, 2, StringSerializer_getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp14_input.cj(tmp0_desc, 3, tmp15_cached[3], tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp14_input.si(tmp0_desc, 4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp14_input.yi(tmp0_desc, 5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
      tmp10_local6 = tmp14_input.ej(tmp0_desc, 6, DoubleSerializer_getInstance(), tmp10_local6);
      tmp3_bitMask0 = tmp3_bitMask0 | 64;
      tmp11_local7 = tmp14_input.ej(tmp0_desc, 7, DoubleSerializer_getInstance(), tmp11_local7);
      tmp3_bitMask0 = tmp3_bitMask0 | 128;
      tmp12_local8 = tmp14_input.ej(tmp0_desc, 8, IntSerializer_getInstance(), tmp12_local8);
      tmp3_bitMask0 = tmp3_bitMask0 | 256;
      tmp13_local9 = tmp14_input.ej(tmp0_desc, 9, DoubleSerializer_getInstance(), tmp13_local9);
      tmp3_bitMask0 = tmp3_bitMask0 | 512;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp14_input.hj(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp14_input.aj(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp14_input.aj(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp14_input.ej(tmp0_desc, 2, StringSerializer_getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp14_input.cj(tmp0_desc, 3, tmp15_cached[3], tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp14_input.si(tmp0_desc, 4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp14_input.yi(tmp0_desc, 5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          case 6:
            tmp10_local6 = tmp14_input.ej(tmp0_desc, 6, DoubleSerializer_getInstance(), tmp10_local6);
            tmp3_bitMask0 = tmp3_bitMask0 | 64;
            break;
          case 7:
            tmp11_local7 = tmp14_input.ej(tmp0_desc, 7, DoubleSerializer_getInstance(), tmp11_local7);
            tmp3_bitMask0 = tmp3_bitMask0 | 128;
            break;
          case 8:
            tmp12_local8 = tmp14_input.ej(tmp0_desc, 8, IntSerializer_getInstance(), tmp12_local8);
            tmp3_bitMask0 = tmp3_bitMask0 | 256;
            break;
          case 9:
            tmp13_local9 = tmp14_input.ej(tmp0_desc, 9, DoubleSerializer_getInstance(), tmp13_local9);
            tmp3_bitMask0 = tmp3_bitMask0 | 512;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp14_input.ri(tmp0_desc);
    return StudyTask_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, tmp10_local6, tmp11_local7, tmp12_local8, tmp13_local9, null);
  };
  protoOf($serializer).qf = function () {
    return this.w19_1;
  };
  protoOf($serializer).up = function () {
    var tmp0_cached = Companion_getInstance().u19_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer_getInstance(), StringSerializer_getInstance(), get_nullable(StringSerializer_getInstance()), tmp0_cached[3], BooleanSerializer_getInstance(), DoubleSerializer_getInstance(), get_nullable(DoubleSerializer_getInstance()), get_nullable(DoubleSerializer_getInstance()), get_nullable(IntSerializer_getInstance()), get_nullable(DoubleSerializer_getInstance())];
  };
  var $serializer_instance;
  function $serializer_getInstance() {
    if ($serializer_instance == null)
      new $serializer();
    return $serializer_instance;
  }
  function StudyTask_init_$Init$(seen0, id, title, subjectTag, weight, completed, createdAt, completedAt, estimatedMinutes, awardedXp, editedAt, serializationConstructorMarker, $this) {
    if (!(43 === (43 & seen0))) {
      throwMissingFieldException(seen0, 43, $serializer_getInstance().w19_1);
    }
    $this.id = id;
    $this.title = title;
    if (0 === (seen0 & 4))
      $this.subjectTag = null;
    else
      $this.subjectTag = subjectTag;
    $this.weight = weight;
    if (0 === (seen0 & 16))
      $this.completed = false;
    else
      $this.completed = completed;
    $this.createdAt = createdAt;
    if (0 === (seen0 & 64))
      $this.completedAt = null;
    else
      $this.completedAt = completedAt;
    if (0 === (seen0 & 128))
      $this.estimatedMinutes = null;
    else
      $this.estimatedMinutes = estimatedMinutes;
    if (0 === (seen0 & 256))
      $this.awardedXp = null;
    else
      $this.awardedXp = awardedXp;
    if (0 === (seen0 & 512))
      $this.editedAt = null;
    else
      $this.editedAt = editedAt;
    return $this;
  }
  function StudyTask_init_$Create$(seen0, id, title, subjectTag, weight, completed, createdAt, completedAt, estimatedMinutes, awardedXp, editedAt, serializationConstructorMarker) {
    return StudyTask_init_$Init$(seen0, id, title, subjectTag, weight, completed, createdAt, completedAt, estimatedMinutes, awardedXp, editedAt, serializationConstructorMarker, objectCreate(protoOf(StudyTask)));
  }
  function StudyTask(id, title, subjectTag, weight, completed, createdAt, completedAt, estimatedMinutes, awardedXp, editedAt) {
    Companion_getInstance();
    subjectTag = subjectTag === VOID ? null : subjectTag;
    completed = completed === VOID ? false : completed;
    completedAt = completedAt === VOID ? null : completedAt;
    estimatedMinutes = estimatedMinutes === VOID ? null : estimatedMinutes;
    awardedXp = awardedXp === VOID ? null : awardedXp;
    editedAt = editedAt === VOID ? null : editedAt;
    this.id = id;
    this.title = title;
    this.subjectTag = subjectTag;
    this.weight = weight;
    this.completed = completed;
    this.createdAt = createdAt;
    this.completedAt = completedAt;
    this.estimatedMinutes = estimatedMinutes;
    this.awardedXp = awardedXp;
    this.editedAt = editedAt;
  }
  protoOf(StudyTask).y19 = function () {
    return this.id;
  };
  protoOf(StudyTask).z19 = function () {
    return this.title;
  };
  protoOf(StudyTask).a1a = function () {
    return this.subjectTag;
  };
  protoOf(StudyTask).b1a = function () {
    return this.weight;
  };
  protoOf(StudyTask).c1a = function () {
    return this.completed;
  };
  protoOf(StudyTask).d1a = function () {
    return this.createdAt;
  };
  protoOf(StudyTask).e1a = function () {
    return this.completedAt;
  };
  protoOf(StudyTask).f1a = function () {
    return this.estimatedMinutes;
  };
  protoOf(StudyTask).g1a = function () {
    return this.awardedXp;
  };
  protoOf(StudyTask).h1a = function () {
    return this.editedAt;
  };
  protoOf(StudyTask).yb = function () {
    return this.id;
  };
  protoOf(StudyTask).zb = function () {
    return this.title;
  };
  protoOf(StudyTask).i1a = function () {
    return this.subjectTag;
  };
  protoOf(StudyTask).j1a = function () {
    return this.weight;
  };
  protoOf(StudyTask).k1a = function () {
    return this.completed;
  };
  protoOf(StudyTask).l1a = function () {
    return this.createdAt;
  };
  protoOf(StudyTask).m1a = function () {
    return this.completedAt;
  };
  protoOf(StudyTask).n1a = function () {
    return this.estimatedMinutes;
  };
  protoOf(StudyTask).o1a = function () {
    return this.awardedXp;
  };
  protoOf(StudyTask).p1a = function () {
    return this.editedAt;
  };
  protoOf(StudyTask).q1a = function (id, title, subjectTag, weight, completed, createdAt, completedAt, estimatedMinutes, awardedXp, editedAt) {
    return new StudyTask(id, title, subjectTag, weight, completed, createdAt, completedAt, estimatedMinutes, awardedXp, editedAt);
  };
  protoOf(StudyTask).copy = function (id, title, subjectTag, weight, completed, createdAt, completedAt, estimatedMinutes, awardedXp, editedAt, $super) {
    id = id === VOID ? this.id : id;
    title = title === VOID ? this.title : title;
    subjectTag = subjectTag === VOID ? this.subjectTag : subjectTag;
    weight = weight === VOID ? this.weight : weight;
    completed = completed === VOID ? this.completed : completed;
    createdAt = createdAt === VOID ? this.createdAt : createdAt;
    completedAt = completedAt === VOID ? this.completedAt : completedAt;
    estimatedMinutes = estimatedMinutes === VOID ? this.estimatedMinutes : estimatedMinutes;
    awardedXp = awardedXp === VOID ? this.awardedXp : awardedXp;
    editedAt = editedAt === VOID ? this.editedAt : editedAt;
    return this.q1a(id, title, subjectTag, weight, completed, createdAt, completedAt, estimatedMinutes, awardedXp, editedAt);
  };
  protoOf(StudyTask).toString = function () {
    return 'StudyTask(id=' + this.id + ', title=' + this.title + ', subjectTag=' + this.subjectTag + ', weight=' + this.weight.toString() + ', completed=' + this.completed + ', createdAt=' + this.createdAt + ', completedAt=' + this.completedAt + ', estimatedMinutes=' + this.estimatedMinutes + ', awardedXp=' + this.awardedXp + ', editedAt=' + this.editedAt + ')';
  };
  protoOf(StudyTask).hashCode = function () {
    var result = getStringHashCode(this.id);
    result = imul(result, 31) + getStringHashCode(this.title) | 0;
    result = imul(result, 31) + (this.subjectTag == null ? 0 : getStringHashCode(this.subjectTag)) | 0;
    result = imul(result, 31) + this.weight.hashCode() | 0;
    result = imul(result, 31) + getBooleanHashCode(this.completed) | 0;
    result = imul(result, 31) + getNumberHashCode(this.createdAt) | 0;
    result = imul(result, 31) + (this.completedAt == null ? 0 : getNumberHashCode(this.completedAt)) | 0;
    result = imul(result, 31) + (this.estimatedMinutes == null ? 0 : getNumberHashCode(this.estimatedMinutes)) | 0;
    result = imul(result, 31) + (this.awardedXp == null ? 0 : this.awardedXp) | 0;
    result = imul(result, 31) + (this.editedAt == null ? 0 : getNumberHashCode(this.editedAt)) | 0;
    return result;
  };
  protoOf(StudyTask).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof StudyTask))
      return false;
    var tmp0_other_with_cast = other instanceof StudyTask ? other : THROW_CCE();
    if (!(this.id === tmp0_other_with_cast.id))
      return false;
    if (!(this.title === tmp0_other_with_cast.title))
      return false;
    if (!(this.subjectTag == tmp0_other_with_cast.subjectTag))
      return false;
    if (!this.weight.equals(tmp0_other_with_cast.weight))
      return false;
    if (!(this.completed === tmp0_other_with_cast.completed))
      return false;
    if (!equals(this.createdAt, tmp0_other_with_cast.createdAt))
      return false;
    if (!equals(this.completedAt, tmp0_other_with_cast.completedAt))
      return false;
    if (!equals(this.estimatedMinutes, tmp0_other_with_cast.estimatedMinutes))
      return false;
    if (!(this.awardedXp == tmp0_other_with_cast.awardedXp))
      return false;
    if (!equals(this.editedAt, tmp0_other_with_cast.editedAt))
      return false;
    return true;
  };
  function Companion_0() {
    Companion_instance_1 = this;
    var tmp = this;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.r1a_1 = [null, null, null, null, createSimpleEnumSerializer('com.cramagotchi.model.ExamKind', values_2()), null];
  }
  protoOf(Companion_0).v19 = function () {
    return $serializer_getInstance_0();
  };
  var Companion_instance_1;
  function Companion_getInstance_0() {
    if (Companion_instance_1 == null)
      new Companion_0();
    return Companion_instance_1;
  }
  function $serializer_0() {
    $serializer_instance_0 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.model.Exam', this, 6);
    tmp0_serialDesc.fp('id', false);
    tmp0_serialDesc.fp('subjectTag', true);
    tmp0_serialDesc.fp('dateIso', false);
    tmp0_serialDesc.fp('timeIso', true);
    tmp0_serialDesc.fp('kind', true);
    tmp0_serialDesc.fp('editedAt', true);
    this.s1a_1 = tmp0_serialDesc;
  }
  protoOf($serializer_0).t1a = function (encoder, value) {
    var tmp0_desc = this.s1a_1;
    var tmp1_output = encoder.qi(tmp0_desc);
    var tmp2_cached = Companion_getInstance_0().r1a_1;
    tmp1_output.fk(tmp0_desc, 0, value.id);
    if (tmp1_output.nk(tmp0_desc, 1) ? true : !(value.subjectTag == null)) {
      tmp1_output.jk(tmp0_desc, 1, StringSerializer_getInstance(), value.subjectTag);
    }
    tmp1_output.fk(tmp0_desc, 2, value.dateIso);
    if (tmp1_output.nk(tmp0_desc, 3) ? true : !(value.timeIso == null)) {
      tmp1_output.jk(tmp0_desc, 3, StringSerializer_getInstance(), value.timeIso);
    }
    if (tmp1_output.nk(tmp0_desc, 4) ? true : !value.kind.equals(ExamKind_DEADLINE_getInstance())) {
      tmp1_output.hk(tmp0_desc, 4, tmp2_cached[4], value.kind);
    }
    if (tmp1_output.nk(tmp0_desc, 5) ? true : !(value.editedAt == null)) {
      tmp1_output.jk(tmp0_desc, 5, DoubleSerializer_getInstance(), value.editedAt);
    }
    tmp1_output.ri(tmp0_desc);
  };
  protoOf($serializer_0).rf = function (encoder, value) {
    return this.t1a(encoder, value instanceof Exam ? value : THROW_CCE());
  };
  protoOf($serializer_0).sf = function (decoder) {
    var tmp0_desc = this.s1a_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_local5 = null;
    var tmp10_input = decoder.qi(tmp0_desc);
    var tmp11_cached = Companion_getInstance_0().r1a_1;
    if (tmp10_input.gj()) {
      tmp4_local0 = tmp10_input.aj(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp10_input.ej(tmp0_desc, 1, StringSerializer_getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp10_input.aj(tmp0_desc, 2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp10_input.ej(tmp0_desc, 3, StringSerializer_getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp10_input.cj(tmp0_desc, 4, tmp11_cached[4], tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp10_input.ej(tmp0_desc, 5, DoubleSerializer_getInstance(), tmp9_local5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp10_input.hj(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp10_input.aj(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp10_input.ej(tmp0_desc, 1, StringSerializer_getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp10_input.aj(tmp0_desc, 2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp10_input.ej(tmp0_desc, 3, StringSerializer_getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp10_input.cj(tmp0_desc, 4, tmp11_cached[4], tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp10_input.ej(tmp0_desc, 5, DoubleSerializer_getInstance(), tmp9_local5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp10_input.ri(tmp0_desc);
    return Exam_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, null);
  };
  protoOf($serializer_0).qf = function () {
    return this.s1a_1;
  };
  protoOf($serializer_0).up = function () {
    var tmp0_cached = Companion_getInstance_0().r1a_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer_getInstance(), get_nullable(StringSerializer_getInstance()), StringSerializer_getInstance(), get_nullable(StringSerializer_getInstance()), tmp0_cached[4], get_nullable(DoubleSerializer_getInstance())];
  };
  var $serializer_instance_0;
  function $serializer_getInstance_0() {
    if ($serializer_instance_0 == null)
      new $serializer_0();
    return $serializer_instance_0;
  }
  function Exam_init_$Init$(seen0, id, subjectTag, dateIso, timeIso, kind, editedAt, serializationConstructorMarker, $this) {
    if (!(5 === (5 & seen0))) {
      throwMissingFieldException(seen0, 5, $serializer_getInstance_0().s1a_1);
    }
    $this.id = id;
    if (0 === (seen0 & 2))
      $this.subjectTag = null;
    else
      $this.subjectTag = subjectTag;
    $this.dateIso = dateIso;
    if (0 === (seen0 & 8))
      $this.timeIso = null;
    else
      $this.timeIso = timeIso;
    if (0 === (seen0 & 16))
      $this.kind = ExamKind_DEADLINE_getInstance();
    else
      $this.kind = kind;
    if (0 === (seen0 & 32))
      $this.editedAt = null;
    else
      $this.editedAt = editedAt;
    return $this;
  }
  function Exam_init_$Create$(seen0, id, subjectTag, dateIso, timeIso, kind, editedAt, serializationConstructorMarker) {
    return Exam_init_$Init$(seen0, id, subjectTag, dateIso, timeIso, kind, editedAt, serializationConstructorMarker, objectCreate(protoOf(Exam)));
  }
  function Exam(id, subjectTag, dateIso, timeIso, kind, editedAt) {
    Companion_getInstance_0();
    subjectTag = subjectTag === VOID ? null : subjectTag;
    timeIso = timeIso === VOID ? null : timeIso;
    kind = kind === VOID ? ExamKind_DEADLINE_getInstance() : kind;
    editedAt = editedAt === VOID ? null : editedAt;
    this.id = id;
    this.subjectTag = subjectTag;
    this.dateIso = dateIso;
    this.timeIso = timeIso;
    this.kind = kind;
    this.editedAt = editedAt;
  }
  protoOf(Exam).y19 = function () {
    return this.id;
  };
  protoOf(Exam).a1a = function () {
    return this.subjectTag;
  };
  protoOf(Exam).u1a = function () {
    return this.dateIso;
  };
  protoOf(Exam).v1a = function () {
    return this.timeIso;
  };
  protoOf(Exam).xg = function () {
    return this.kind;
  };
  protoOf(Exam).h1a = function () {
    return this.editedAt;
  };
  protoOf(Exam).yb = function () {
    return this.id;
  };
  protoOf(Exam).zb = function () {
    return this.subjectTag;
  };
  protoOf(Exam).i1a = function () {
    return this.dateIso;
  };
  protoOf(Exam).j1a = function () {
    return this.timeIso;
  };
  protoOf(Exam).k1a = function () {
    return this.kind;
  };
  protoOf(Exam).l1a = function () {
    return this.editedAt;
  };
  protoOf(Exam).w1a = function (id, subjectTag, dateIso, timeIso, kind, editedAt) {
    return new Exam(id, subjectTag, dateIso, timeIso, kind, editedAt);
  };
  protoOf(Exam).copy = function (id, subjectTag, dateIso, timeIso, kind, editedAt, $super) {
    id = id === VOID ? this.id : id;
    subjectTag = subjectTag === VOID ? this.subjectTag : subjectTag;
    dateIso = dateIso === VOID ? this.dateIso : dateIso;
    timeIso = timeIso === VOID ? this.timeIso : timeIso;
    kind = kind === VOID ? this.kind : kind;
    editedAt = editedAt === VOID ? this.editedAt : editedAt;
    return this.w1a(id, subjectTag, dateIso, timeIso, kind, editedAt);
  };
  protoOf(Exam).toString = function () {
    return 'Exam(id=' + this.id + ', subjectTag=' + this.subjectTag + ', dateIso=' + this.dateIso + ', timeIso=' + this.timeIso + ', kind=' + this.kind.toString() + ', editedAt=' + this.editedAt + ')';
  };
  protoOf(Exam).hashCode = function () {
    var result = getStringHashCode(this.id);
    result = imul(result, 31) + (this.subjectTag == null ? 0 : getStringHashCode(this.subjectTag)) | 0;
    result = imul(result, 31) + getStringHashCode(this.dateIso) | 0;
    result = imul(result, 31) + (this.timeIso == null ? 0 : getStringHashCode(this.timeIso)) | 0;
    result = imul(result, 31) + this.kind.hashCode() | 0;
    result = imul(result, 31) + (this.editedAt == null ? 0 : getNumberHashCode(this.editedAt)) | 0;
    return result;
  };
  protoOf(Exam).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Exam))
      return false;
    var tmp0_other_with_cast = other instanceof Exam ? other : THROW_CCE();
    if (!(this.id === tmp0_other_with_cast.id))
      return false;
    if (!(this.subjectTag == tmp0_other_with_cast.subjectTag))
      return false;
    if (!(this.dateIso === tmp0_other_with_cast.dateIso))
      return false;
    if (!(this.timeIso == tmp0_other_with_cast.timeIso))
      return false;
    if (!this.kind.equals(tmp0_other_with_cast.kind))
      return false;
    if (!equals(this.editedAt, tmp0_other_with_cast.editedAt))
      return false;
    return true;
  };
  function Companion_1() {
    Companion_instance_2 = this;
    var tmp = this;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.x1a_1 = [null, null, createSimpleEnumSerializer('com.cramagotchi.model.EvolutionStage', values_1()), createSimpleEnumSerializer('com.cramagotchi.model.MonsterStatus', values_0()), null, null, null, null, null, null];
  }
  protoOf(Companion_1).v19 = function () {
    return $serializer_getInstance_1();
  };
  var Companion_instance_2;
  function Companion_getInstance_1() {
    if (Companion_instance_2 == null)
      new Companion_1();
    return Companion_instance_2;
  }
  function $serializer_1() {
    $serializer_instance_1 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.model.MonsterState', this, 10);
    tmp0_serialDesc.fp('name', true);
    tmp0_serialDesc.fp('xp', true);
    tmp0_serialDesc.fp('stage', true);
    tmp0_serialDesc.fp('status', true);
    tmp0_serialDesc.fp('lastFedAt', false);
    tmp0_serialDesc.fp('eatingUntil', true);
    tmp0_serialDesc.fp('sleepUntil', true);
    tmp0_serialDesc.fp('hue', true);
    tmp0_serialDesc.fp('sleepBlockMs', true);
    tmp0_serialDesc.fp('renamedAt', true);
    this.y1a_1 = tmp0_serialDesc;
  }
  protoOf($serializer_1).z1a = function (encoder, value) {
    var tmp0_desc = this.y1a_1;
    var tmp1_output = encoder.qi(tmp0_desc);
    var tmp2_cached = Companion_getInstance_1().x1a_1;
    if (tmp1_output.nk(tmp0_desc, 0) ? true : !(value.name === 'Munch')) {
      tmp1_output.fk(tmp0_desc, 0, value.name);
    }
    if (tmp1_output.nk(tmp0_desc, 1) ? true : !(value.xp === 0)) {
      tmp1_output.ak(tmp0_desc, 1, value.xp);
    }
    if (tmp1_output.nk(tmp0_desc, 2) ? true : !value.stage.equals(EvolutionStage_EGG_getInstance())) {
      tmp1_output.hk(tmp0_desc, 2, tmp2_cached[2], value.stage);
    }
    if (tmp1_output.nk(tmp0_desc, 3) ? true : !value.status.equals(MonsterStatus_IDLE_getInstance())) {
      tmp1_output.hk(tmp0_desc, 3, tmp2_cached[3], value.status);
    }
    tmp1_output.dk(tmp0_desc, 4, value.lastFedAt);
    if (tmp1_output.nk(tmp0_desc, 5) ? true : !(value.eatingUntil == null)) {
      tmp1_output.jk(tmp0_desc, 5, DoubleSerializer_getInstance(), value.eatingUntil);
    }
    if (tmp1_output.nk(tmp0_desc, 6) ? true : !(value.sleepUntil == null)) {
      tmp1_output.jk(tmp0_desc, 6, DoubleSerializer_getInstance(), value.sleepUntil);
    }
    if (tmp1_output.nk(tmp0_desc, 7) ? true : !(value.hue == null)) {
      tmp1_output.jk(tmp0_desc, 7, IntSerializer_getInstance(), value.hue);
    }
    if (tmp1_output.nk(tmp0_desc, 8) ? true : !(value.sleepBlockMs == null)) {
      tmp1_output.jk(tmp0_desc, 8, DoubleSerializer_getInstance(), value.sleepBlockMs);
    }
    if (tmp1_output.nk(tmp0_desc, 9) ? true : !(value.renamedAt == null)) {
      tmp1_output.jk(tmp0_desc, 9, DoubleSerializer_getInstance(), value.renamedAt);
    }
    tmp1_output.ri(tmp0_desc);
  };
  protoOf($serializer_1).rf = function (encoder, value) {
    return this.z1a(encoder, value instanceof MonsterState ? value : THROW_CCE());
  };
  protoOf($serializer_1).sf = function (decoder) {
    var tmp0_desc = this.y1a_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = 0;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = 0.0;
    var tmp9_local5 = null;
    var tmp10_local6 = null;
    var tmp11_local7 = null;
    var tmp12_local8 = null;
    var tmp13_local9 = null;
    var tmp14_input = decoder.qi(tmp0_desc);
    var tmp15_cached = Companion_getInstance_1().x1a_1;
    if (tmp14_input.gj()) {
      tmp4_local0 = tmp14_input.aj(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp14_input.vi(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp14_input.cj(tmp0_desc, 2, tmp15_cached[2], tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp14_input.cj(tmp0_desc, 3, tmp15_cached[3], tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp14_input.yi(tmp0_desc, 4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp14_input.ej(tmp0_desc, 5, DoubleSerializer_getInstance(), tmp9_local5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
      tmp10_local6 = tmp14_input.ej(tmp0_desc, 6, DoubleSerializer_getInstance(), tmp10_local6);
      tmp3_bitMask0 = tmp3_bitMask0 | 64;
      tmp11_local7 = tmp14_input.ej(tmp0_desc, 7, IntSerializer_getInstance(), tmp11_local7);
      tmp3_bitMask0 = tmp3_bitMask0 | 128;
      tmp12_local8 = tmp14_input.ej(tmp0_desc, 8, DoubleSerializer_getInstance(), tmp12_local8);
      tmp3_bitMask0 = tmp3_bitMask0 | 256;
      tmp13_local9 = tmp14_input.ej(tmp0_desc, 9, DoubleSerializer_getInstance(), tmp13_local9);
      tmp3_bitMask0 = tmp3_bitMask0 | 512;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp14_input.hj(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp14_input.aj(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp14_input.vi(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp14_input.cj(tmp0_desc, 2, tmp15_cached[2], tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp14_input.cj(tmp0_desc, 3, tmp15_cached[3], tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp14_input.yi(tmp0_desc, 4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp14_input.ej(tmp0_desc, 5, DoubleSerializer_getInstance(), tmp9_local5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          case 6:
            tmp10_local6 = tmp14_input.ej(tmp0_desc, 6, DoubleSerializer_getInstance(), tmp10_local6);
            tmp3_bitMask0 = tmp3_bitMask0 | 64;
            break;
          case 7:
            tmp11_local7 = tmp14_input.ej(tmp0_desc, 7, IntSerializer_getInstance(), tmp11_local7);
            tmp3_bitMask0 = tmp3_bitMask0 | 128;
            break;
          case 8:
            tmp12_local8 = tmp14_input.ej(tmp0_desc, 8, DoubleSerializer_getInstance(), tmp12_local8);
            tmp3_bitMask0 = tmp3_bitMask0 | 256;
            break;
          case 9:
            tmp13_local9 = tmp14_input.ej(tmp0_desc, 9, DoubleSerializer_getInstance(), tmp13_local9);
            tmp3_bitMask0 = tmp3_bitMask0 | 512;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp14_input.ri(tmp0_desc);
    return MonsterState_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, tmp10_local6, tmp11_local7, tmp12_local8, tmp13_local9, null);
  };
  protoOf($serializer_1).qf = function () {
    return this.y1a_1;
  };
  protoOf($serializer_1).up = function () {
    var tmp0_cached = Companion_getInstance_1().x1a_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer_getInstance(), IntSerializer_getInstance(), tmp0_cached[2], tmp0_cached[3], DoubleSerializer_getInstance(), get_nullable(DoubleSerializer_getInstance()), get_nullable(DoubleSerializer_getInstance()), get_nullable(IntSerializer_getInstance()), get_nullable(DoubleSerializer_getInstance()), get_nullable(DoubleSerializer_getInstance())];
  };
  var $serializer_instance_1;
  function $serializer_getInstance_1() {
    if ($serializer_instance_1 == null)
      new $serializer_1();
    return $serializer_instance_1;
  }
  function MonsterState_init_$Init$(seen0, name, xp, stage, status, lastFedAt, eatingUntil, sleepUntil, hue, sleepBlockMs, renamedAt, serializationConstructorMarker, $this) {
    if (!(16 === (16 & seen0))) {
      throwMissingFieldException(seen0, 16, $serializer_getInstance_1().y1a_1);
    }
    if (0 === (seen0 & 1))
      $this.name = 'Munch';
    else
      $this.name = name;
    if (0 === (seen0 & 2))
      $this.xp = 0;
    else
      $this.xp = xp;
    if (0 === (seen0 & 4))
      $this.stage = EvolutionStage_EGG_getInstance();
    else
      $this.stage = stage;
    if (0 === (seen0 & 8))
      $this.status = MonsterStatus_IDLE_getInstance();
    else
      $this.status = status;
    $this.lastFedAt = lastFedAt;
    if (0 === (seen0 & 32))
      $this.eatingUntil = null;
    else
      $this.eatingUntil = eatingUntil;
    if (0 === (seen0 & 64))
      $this.sleepUntil = null;
    else
      $this.sleepUntil = sleepUntil;
    if (0 === (seen0 & 128))
      $this.hue = null;
    else
      $this.hue = hue;
    if (0 === (seen0 & 256))
      $this.sleepBlockMs = null;
    else
      $this.sleepBlockMs = sleepBlockMs;
    if (0 === (seen0 & 512))
      $this.renamedAt = null;
    else
      $this.renamedAt = renamedAt;
    return $this;
  }
  function MonsterState_init_$Create$(seen0, name, xp, stage, status, lastFedAt, eatingUntil, sleepUntil, hue, sleepBlockMs, renamedAt, serializationConstructorMarker) {
    return MonsterState_init_$Init$(seen0, name, xp, stage, status, lastFedAt, eatingUntil, sleepUntil, hue, sleepBlockMs, renamedAt, serializationConstructorMarker, objectCreate(protoOf(MonsterState)));
  }
  function MonsterState(name, xp, stage, status, lastFedAt, eatingUntil, sleepUntil, hue, sleepBlockMs, renamedAt) {
    Companion_getInstance_1();
    name = name === VOID ? 'Munch' : name;
    xp = xp === VOID ? 0 : xp;
    stage = stage === VOID ? EvolutionStage_EGG_getInstance() : stage;
    status = status === VOID ? MonsterStatus_IDLE_getInstance() : status;
    eatingUntil = eatingUntil === VOID ? null : eatingUntil;
    sleepUntil = sleepUntil === VOID ? null : sleepUntil;
    hue = hue === VOID ? null : hue;
    sleepBlockMs = sleepBlockMs === VOID ? null : sleepBlockMs;
    renamedAt = renamedAt === VOID ? null : renamedAt;
    this.name = name;
    this.xp = xp;
    this.stage = stage;
    this.status = status;
    this.lastFedAt = lastFedAt;
    this.eatingUntil = eatingUntil;
    this.sleepUntil = sleepUntil;
    this.hue = hue;
    this.sleepBlockMs = sleepBlockMs;
    this.renamedAt = renamedAt;
  }
  protoOf(MonsterState).f2 = function () {
    return this.name;
  };
  protoOf(MonsterState).a1b = function () {
    return this.xp;
  };
  protoOf(MonsterState).b1b = function () {
    return this.stage;
  };
  protoOf(MonsterState).c1b = function () {
    return this.status;
  };
  protoOf(MonsterState).d1b = function () {
    return this.lastFedAt;
  };
  protoOf(MonsterState).e1b = function () {
    return this.eatingUntil;
  };
  protoOf(MonsterState).f1b = function () {
    return this.sleepUntil;
  };
  protoOf(MonsterState).g1b = function () {
    return this.hue;
  };
  protoOf(MonsterState).h1b = function () {
    return this.sleepBlockMs;
  };
  protoOf(MonsterState).i1b = function () {
    return this.renamedAt;
  };
  protoOf(MonsterState).yb = function () {
    return this.name;
  };
  protoOf(MonsterState).zb = function () {
    return this.xp;
  };
  protoOf(MonsterState).i1a = function () {
    return this.stage;
  };
  protoOf(MonsterState).j1a = function () {
    return this.status;
  };
  protoOf(MonsterState).k1a = function () {
    return this.lastFedAt;
  };
  protoOf(MonsterState).l1a = function () {
    return this.eatingUntil;
  };
  protoOf(MonsterState).m1a = function () {
    return this.sleepUntil;
  };
  protoOf(MonsterState).n1a = function () {
    return this.hue;
  };
  protoOf(MonsterState).o1a = function () {
    return this.sleepBlockMs;
  };
  protoOf(MonsterState).p1a = function () {
    return this.renamedAt;
  };
  protoOf(MonsterState).j1b = function (name, xp, stage, status, lastFedAt, eatingUntil, sleepUntil, hue, sleepBlockMs, renamedAt) {
    return new MonsterState(name, xp, stage, status, lastFedAt, eatingUntil, sleepUntil, hue, sleepBlockMs, renamedAt);
  };
  protoOf(MonsterState).copy = function (name, xp, stage, status, lastFedAt, eatingUntil, sleepUntil, hue, sleepBlockMs, renamedAt, $super) {
    name = name === VOID ? this.name : name;
    xp = xp === VOID ? this.xp : xp;
    stage = stage === VOID ? this.stage : stage;
    status = status === VOID ? this.status : status;
    lastFedAt = lastFedAt === VOID ? this.lastFedAt : lastFedAt;
    eatingUntil = eatingUntil === VOID ? this.eatingUntil : eatingUntil;
    sleepUntil = sleepUntil === VOID ? this.sleepUntil : sleepUntil;
    hue = hue === VOID ? this.hue : hue;
    sleepBlockMs = sleepBlockMs === VOID ? this.sleepBlockMs : sleepBlockMs;
    renamedAt = renamedAt === VOID ? this.renamedAt : renamedAt;
    return this.j1b(name, xp, stage, status, lastFedAt, eatingUntil, sleepUntil, hue, sleepBlockMs, renamedAt);
  };
  protoOf(MonsterState).toString = function () {
    return 'MonsterState(name=' + this.name + ', xp=' + this.xp + ', stage=' + this.stage.toString() + ', status=' + this.status.toString() + ', lastFedAt=' + this.lastFedAt + ', eatingUntil=' + this.eatingUntil + ', sleepUntil=' + this.sleepUntil + ', hue=' + this.hue + ', sleepBlockMs=' + this.sleepBlockMs + ', renamedAt=' + this.renamedAt + ')';
  };
  protoOf(MonsterState).hashCode = function () {
    var result = getStringHashCode(this.name);
    result = imul(result, 31) + this.xp | 0;
    result = imul(result, 31) + this.stage.hashCode() | 0;
    result = imul(result, 31) + this.status.hashCode() | 0;
    result = imul(result, 31) + getNumberHashCode(this.lastFedAt) | 0;
    result = imul(result, 31) + (this.eatingUntil == null ? 0 : getNumberHashCode(this.eatingUntil)) | 0;
    result = imul(result, 31) + (this.sleepUntil == null ? 0 : getNumberHashCode(this.sleepUntil)) | 0;
    result = imul(result, 31) + (this.hue == null ? 0 : this.hue) | 0;
    result = imul(result, 31) + (this.sleepBlockMs == null ? 0 : getNumberHashCode(this.sleepBlockMs)) | 0;
    result = imul(result, 31) + (this.renamedAt == null ? 0 : getNumberHashCode(this.renamedAt)) | 0;
    return result;
  };
  protoOf(MonsterState).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof MonsterState))
      return false;
    var tmp0_other_with_cast = other instanceof MonsterState ? other : THROW_CCE();
    if (!(this.name === tmp0_other_with_cast.name))
      return false;
    if (!(this.xp === tmp0_other_with_cast.xp))
      return false;
    if (!this.stage.equals(tmp0_other_with_cast.stage))
      return false;
    if (!this.status.equals(tmp0_other_with_cast.status))
      return false;
    if (!equals(this.lastFedAt, tmp0_other_with_cast.lastFedAt))
      return false;
    if (!equals(this.eatingUntil, tmp0_other_with_cast.eatingUntil))
      return false;
    if (!equals(this.sleepUntil, tmp0_other_with_cast.sleepUntil))
      return false;
    if (!(this.hue == tmp0_other_with_cast.hue))
      return false;
    if (!equals(this.sleepBlockMs, tmp0_other_with_cast.sleepBlockMs))
      return false;
    if (!equals(this.renamedAt, tmp0_other_with_cast.renamedAt))
      return false;
    return true;
  };
  function Companion_2() {
  }
  protoOf(Companion_2).v19 = function () {
    return $serializer_getInstance_2();
  };
  var Companion_instance_3;
  function Companion_getInstance_2() {
    return Companion_instance_3;
  }
  function $serializer_2() {
    $serializer_instance_2 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.model.CollectedMonster', this, 4);
    tmp0_serialDesc.fp('speciesId', false);
    tmp0_serialDesc.fp('hue', false);
    tmp0_serialDesc.fp('collectedAt', false);
    tmp0_serialDesc.fp('sleeping', true);
    this.k1b_1 = tmp0_serialDesc;
  }
  protoOf($serializer_2).l1b = function (encoder, value) {
    var tmp0_desc = this.k1b_1;
    var tmp1_output = encoder.qi(tmp0_desc);
    tmp1_output.fk(tmp0_desc, 0, value.speciesId);
    tmp1_output.ak(tmp0_desc, 1, value.hue);
    tmp1_output.dk(tmp0_desc, 2, value.collectedAt);
    if (tmp1_output.nk(tmp0_desc, 3) ? true : !(value.sleeping === false)) {
      tmp1_output.xj(tmp0_desc, 3, value.sleeping);
    }
    tmp1_output.ri(tmp0_desc);
  };
  protoOf($serializer_2).rf = function (encoder, value) {
    return this.l1b(encoder, value instanceof CollectedMonster ? value : THROW_CCE());
  };
  protoOf($serializer_2).sf = function (decoder) {
    var tmp0_desc = this.k1b_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = 0;
    var tmp6_local2 = 0.0;
    var tmp7_local3 = false;
    var tmp8_input = decoder.qi(tmp0_desc);
    if (tmp8_input.gj()) {
      tmp4_local0 = tmp8_input.aj(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp8_input.vi(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp8_input.yi(tmp0_desc, 2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp8_input.si(tmp0_desc, 3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp8_input.hj(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp8_input.aj(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp8_input.vi(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp8_input.yi(tmp0_desc, 2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp8_input.si(tmp0_desc, 3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp8_input.ri(tmp0_desc);
    return CollectedMonster_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, null);
  };
  protoOf($serializer_2).qf = function () {
    return this.k1b_1;
  };
  protoOf($serializer_2).up = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer_getInstance(), IntSerializer_getInstance(), DoubleSerializer_getInstance(), BooleanSerializer_getInstance()];
  };
  var $serializer_instance_2;
  function $serializer_getInstance_2() {
    if ($serializer_instance_2 == null)
      new $serializer_2();
    return $serializer_instance_2;
  }
  function CollectedMonster_init_$Init$(seen0, speciesId, hue, collectedAt, sleeping, serializationConstructorMarker, $this) {
    if (!(7 === (7 & seen0))) {
      throwMissingFieldException(seen0, 7, $serializer_getInstance_2().k1b_1);
    }
    $this.speciesId = speciesId;
    $this.hue = hue;
    $this.collectedAt = collectedAt;
    if (0 === (seen0 & 8))
      $this.sleeping = false;
    else
      $this.sleeping = sleeping;
    return $this;
  }
  function CollectedMonster_init_$Create$(seen0, speciesId, hue, collectedAt, sleeping, serializationConstructorMarker) {
    return CollectedMonster_init_$Init$(seen0, speciesId, hue, collectedAt, sleeping, serializationConstructorMarker, objectCreate(protoOf(CollectedMonster)));
  }
  function CollectedMonster(speciesId, hue, collectedAt, sleeping) {
    sleeping = sleeping === VOID ? false : sleeping;
    this.speciesId = speciesId;
    this.hue = hue;
    this.collectedAt = collectedAt;
    this.sleeping = sleeping;
  }
  protoOf(CollectedMonster).m1b = function () {
    return this.speciesId;
  };
  protoOf(CollectedMonster).g1b = function () {
    return this.hue;
  };
  protoOf(CollectedMonster).n1b = function () {
    return this.collectedAt;
  };
  protoOf(CollectedMonster).o1b = function () {
    return this.sleeping;
  };
  protoOf(CollectedMonster).yb = function () {
    return this.speciesId;
  };
  protoOf(CollectedMonster).zb = function () {
    return this.hue;
  };
  protoOf(CollectedMonster).i1a = function () {
    return this.collectedAt;
  };
  protoOf(CollectedMonster).j1a = function () {
    return this.sleeping;
  };
  protoOf(CollectedMonster).p1b = function (speciesId, hue, collectedAt, sleeping) {
    return new CollectedMonster(speciesId, hue, collectedAt, sleeping);
  };
  protoOf(CollectedMonster).copy = function (speciesId, hue, collectedAt, sleeping, $super) {
    speciesId = speciesId === VOID ? this.speciesId : speciesId;
    hue = hue === VOID ? this.hue : hue;
    collectedAt = collectedAt === VOID ? this.collectedAt : collectedAt;
    sleeping = sleeping === VOID ? this.sleeping : sleeping;
    return this.p1b(speciesId, hue, collectedAt, sleeping);
  };
  protoOf(CollectedMonster).toString = function () {
    return 'CollectedMonster(speciesId=' + this.speciesId + ', hue=' + this.hue + ', collectedAt=' + this.collectedAt + ', sleeping=' + this.sleeping + ')';
  };
  protoOf(CollectedMonster).hashCode = function () {
    var result = getStringHashCode(this.speciesId);
    result = imul(result, 31) + this.hue | 0;
    result = imul(result, 31) + getNumberHashCode(this.collectedAt) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.sleeping) | 0;
    return result;
  };
  protoOf(CollectedMonster).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof CollectedMonster))
      return false;
    var tmp0_other_with_cast = other instanceof CollectedMonster ? other : THROW_CCE();
    if (!(this.speciesId === tmp0_other_with_cast.speciesId))
      return false;
    if (!(this.hue === tmp0_other_with_cast.hue))
      return false;
    if (!equals(this.collectedAt, tmp0_other_with_cast.collectedAt))
      return false;
    if (!(this.sleeping === tmp0_other_with_cast.sleeping))
      return false;
    return true;
  };
  function Companion_3() {
    Companion_instance_4 = this;
    var tmp = this;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.q1b_1 = [null, new ReferenceArraySerializer(getKClass(StudyTask), $serializer_getInstance()), null, null, new ArrayListSerializer($serializer_getInstance_0()), new ArrayListSerializer($serializer_getInstance_2())];
  }
  protoOf(Companion_3).v19 = function () {
    return $serializer_getInstance_3();
  };
  var Companion_instance_4;
  function Companion_getInstance_3() {
    if (Companion_instance_4 == null)
      new Companion_3();
    return Companion_instance_4;
  }
  function $serializer_3() {
    $serializer_instance_3 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.model.AppState', this, 6);
    tmp0_serialDesc.fp('schemaVersion', true);
    tmp0_serialDesc.fp('tasks', true);
    tmp0_serialDesc.fp('monster', false);
    tmp0_serialDesc.fp('examDateIso', true);
    tmp0_serialDesc.fp('exams', true);
    tmp0_serialDesc.fp('collection', true);
    this.r1b_1 = tmp0_serialDesc;
  }
  protoOf($serializer_3).s1b = function (encoder, value) {
    var tmp0_desc = this.r1b_1;
    var tmp1_output = encoder.qi(tmp0_desc);
    var tmp2_cached = Companion_getInstance_3().q1b_1;
    if (tmp1_output.nk(tmp0_desc, 0) ? true : !(value.schemaVersion === 1)) {
      tmp1_output.ak(tmp0_desc, 0, value.schemaVersion);
    }
    var tmp;
    if (tmp1_output.nk(tmp0_desc, 1)) {
      tmp = true;
    } else {
      // Inline function 'kotlin.emptyArray' call
      var tmp$ret$0 = [];
      tmp = !equals(value.tasks, tmp$ret$0);
    }
    if (tmp) {
      tmp1_output.hk(tmp0_desc, 1, tmp2_cached[1], value.tasks);
    }
    tmp1_output.hk(tmp0_desc, 2, $serializer_getInstance_1(), value.monster);
    if (tmp1_output.nk(tmp0_desc, 3) ? true : !(value.examDateIso == null)) {
      tmp1_output.jk(tmp0_desc, 3, StringSerializer_getInstance(), value.examDateIso);
    }
    if (tmp1_output.nk(tmp0_desc, 4) ? true : !equals(value.exams, emptyList())) {
      tmp1_output.hk(tmp0_desc, 4, tmp2_cached[4], value.exams);
    }
    if (tmp1_output.nk(tmp0_desc, 5) ? true : !equals(value.collection, emptyList())) {
      tmp1_output.hk(tmp0_desc, 5, tmp2_cached[5], value.collection);
    }
    tmp1_output.ri(tmp0_desc);
  };
  protoOf($serializer_3).rf = function (encoder, value) {
    return this.s1b(encoder, value instanceof AppState ? value : THROW_CCE());
  };
  protoOf($serializer_3).sf = function (decoder) {
    var tmp0_desc = this.r1b_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = 0;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_local5 = null;
    var tmp10_input = decoder.qi(tmp0_desc);
    var tmp11_cached = Companion_getInstance_3().q1b_1;
    if (tmp10_input.gj()) {
      tmp4_local0 = tmp10_input.vi(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp10_input.cj(tmp0_desc, 1, tmp11_cached[1], tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp10_input.cj(tmp0_desc, 2, $serializer_getInstance_1(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp10_input.ej(tmp0_desc, 3, StringSerializer_getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp10_input.cj(tmp0_desc, 4, tmp11_cached[4], tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp10_input.cj(tmp0_desc, 5, tmp11_cached[5], tmp9_local5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp10_input.hj(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp10_input.vi(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp10_input.cj(tmp0_desc, 1, tmp11_cached[1], tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp10_input.cj(tmp0_desc, 2, $serializer_getInstance_1(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp10_input.ej(tmp0_desc, 3, StringSerializer_getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp10_input.cj(tmp0_desc, 4, tmp11_cached[4], tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp10_input.cj(tmp0_desc, 5, tmp11_cached[5], tmp9_local5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp10_input.ri(tmp0_desc);
    return AppState_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, null);
  };
  protoOf($serializer_3).qf = function () {
    return this.r1b_1;
  };
  protoOf($serializer_3).up = function () {
    var tmp0_cached = Companion_getInstance_3().q1b_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [IntSerializer_getInstance(), tmp0_cached[1], $serializer_getInstance_1(), get_nullable(StringSerializer_getInstance()), tmp0_cached[4], tmp0_cached[5]];
  };
  var $serializer_instance_3;
  function $serializer_getInstance_3() {
    if ($serializer_instance_3 == null)
      new $serializer_3();
    return $serializer_instance_3;
  }
  function AppState_init_$Init$(seen0, schemaVersion, tasks, monster, examDateIso, exams, collection, serializationConstructorMarker, $this) {
    if (!(4 === (4 & seen0))) {
      throwMissingFieldException(seen0, 4, $serializer_getInstance_3().r1b_1);
    }
    if (0 === (seen0 & 1))
      $this.schemaVersion = 1;
    else
      $this.schemaVersion = schemaVersion;
    if (0 === (seen0 & 2)) {
      var tmp = $this;
      // Inline function 'kotlin.emptyArray' call
      tmp.tasks = [];
    } else
      $this.tasks = tasks;
    $this.monster = monster;
    if (0 === (seen0 & 8))
      $this.examDateIso = null;
    else
      $this.examDateIso = examDateIso;
    if (0 === (seen0 & 16))
      $this.exams = emptyList();
    else
      $this.exams = exams;
    if (0 === (seen0 & 32))
      $this.collection = emptyList();
    else
      $this.collection = collection;
    return $this;
  }
  function AppState_init_$Create$(seen0, schemaVersion, tasks, monster, examDateIso, exams, collection, serializationConstructorMarker) {
    return AppState_init_$Init$(seen0, schemaVersion, tasks, monster, examDateIso, exams, collection, serializationConstructorMarker, objectCreate(protoOf(AppState)));
  }
  function AppState(schemaVersion, tasks, monster, examDateIso, exams, collection) {
    Companion_getInstance_3();
    schemaVersion = schemaVersion === VOID ? 1 : schemaVersion;
    var tmp;
    if (tasks === VOID) {
      // Inline function 'kotlin.emptyArray' call
      tmp = [];
    } else {
      tmp = tasks;
    }
    tasks = tmp;
    examDateIso = examDateIso === VOID ? null : examDateIso;
    exams = exams === VOID ? emptyList() : exams;
    collection = collection === VOID ? emptyList() : collection;
    this.schemaVersion = schemaVersion;
    this.tasks = tasks;
    this.monster = monster;
    this.examDateIso = examDateIso;
    this.exams = exams;
    this.collection = collection;
  }
  protoOf(AppState).t1b = function () {
    return this.schemaVersion;
  };
  protoOf(AppState).u1b = function () {
    return this.tasks;
  };
  protoOf(AppState).v1b = function () {
    return this.monster;
  };
  protoOf(AppState).w1b = function () {
    return this.examDateIso;
  };
  protoOf(AppState).x1b = function () {
    return this.exams;
  };
  protoOf(AppState).y1b = function () {
    return this.collection;
  };
  protoOf(AppState).yb = function () {
    return this.schemaVersion;
  };
  protoOf(AppState).zb = function () {
    return this.tasks;
  };
  protoOf(AppState).i1a = function () {
    return this.monster;
  };
  protoOf(AppState).j1a = function () {
    return this.examDateIso;
  };
  protoOf(AppState).k1a = function () {
    return this.exams;
  };
  protoOf(AppState).l1a = function () {
    return this.collection;
  };
  protoOf(AppState).z1b = function (schemaVersion, tasks, monster, examDateIso, exams, collection) {
    return new AppState(schemaVersion, tasks, monster, examDateIso, exams, collection);
  };
  protoOf(AppState).copy = function (schemaVersion, tasks, monster, examDateIso, exams, collection, $super) {
    schemaVersion = schemaVersion === VOID ? this.schemaVersion : schemaVersion;
    tasks = tasks === VOID ? this.tasks : tasks;
    monster = monster === VOID ? this.monster : monster;
    examDateIso = examDateIso === VOID ? this.examDateIso : examDateIso;
    exams = exams === VOID ? this.exams : exams;
    collection = collection === VOID ? this.collection : collection;
    return this.z1b(schemaVersion, tasks, monster, examDateIso, exams, collection);
  };
  protoOf(AppState).toString = function () {
    return 'AppState(schemaVersion=' + this.schemaVersion + ', tasks=' + toString(this.tasks) + ', monster=' + this.monster.toString() + ', examDateIso=' + this.examDateIso + ', exams=' + toString(this.exams) + ', collection=' + toString(this.collection) + ')';
  };
  protoOf(AppState).hashCode = function () {
    var result = this.schemaVersion;
    result = imul(result, 31) + hashCode(this.tasks) | 0;
    result = imul(result, 31) + this.monster.hashCode() | 0;
    result = imul(result, 31) + (this.examDateIso == null ? 0 : getStringHashCode(this.examDateIso)) | 0;
    result = imul(result, 31) + hashCode(this.exams) | 0;
    result = imul(result, 31) + hashCode(this.collection) | 0;
    return result;
  };
  protoOf(AppState).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof AppState))
      return false;
    var tmp0_other_with_cast = other instanceof AppState ? other : THROW_CCE();
    if (!(this.schemaVersion === tmp0_other_with_cast.schemaVersion))
      return false;
    if (!equals(this.tasks, tmp0_other_with_cast.tasks))
      return false;
    if (!this.monster.equals(tmp0_other_with_cast.monster))
      return false;
    if (!(this.examDateIso == tmp0_other_with_cast.examDateIso))
      return false;
    if (!equals(this.exams, tmp0_other_with_cast.exams))
      return false;
    if (!equals(this.collection, tmp0_other_with_cast.collection))
      return false;
    return true;
  };
  function TaskWeight_SNACK_getInstance() {
    TaskWeight_initEntries();
    return TaskWeight_SNACK_instance;
  }
  function TaskWeight_MEAL_getInstance() {
    TaskWeight_initEntries();
    return TaskWeight_MEAL_instance;
  }
  function MonsterStatus_IDLE_getInstance() {
    MonsterStatus_initEntries();
    return MonsterStatus_IDLE_instance;
  }
  function MonsterStatus_HUNGRY_getInstance() {
    MonsterStatus_initEntries();
    return MonsterStatus_HUNGRY_instance;
  }
  function MonsterStatus_EATING_getInstance() {
    MonsterStatus_initEntries();
    return MonsterStatus_EATING_instance;
  }
  function MonsterStatus_SLEEPING_getInstance() {
    MonsterStatus_initEntries();
    return MonsterStatus_SLEEPING_instance;
  }
  function EvolutionStage_EGG_getInstance() {
    EvolutionStage_initEntries();
    return EvolutionStage_EGG_instance;
  }
  function EvolutionStage_HATCHLING_getInstance() {
    EvolutionStage_initEntries();
    return EvolutionStage_HATCHLING_instance;
  }
  function EvolutionStage_SCHOLAR_getInstance() {
    EvolutionStage_initEntries();
    return EvolutionStage_SCHOLAR_instance;
  }
  function EvolutionStage_GRADUATED_BEAST_getInstance() {
    EvolutionStage_initEntries();
    return EvolutionStage_GRADUATED_BEAST_instance;
  }
  function ExamKind_DEADLINE_getInstance() {
    ExamKind_initEntries();
    return ExamKind_DEADLINE_instance;
  }
  function ExamKind_EXAM_getInstance() {
    ExamKind_initEntries();
    return ExamKind_EXAM_instance;
  }
  function KvStore() {
  }
  function FriendCache$json$lambda($this$Json) {
    $this$Json.jy_1 = true;
    $this$Json.ly_1 = true;
    return Unit_instance;
  }
  function FriendCache() {
    FriendCache_instance = this;
    var tmp = this;
    tmp.a1c_1 = Json(VOID, FriendCache$json$lambda);
  }
  protoOf(FriendCache).key = function (code) {
    return 'cramagotchi_friend_' + FriendCode_instance.normalize(code);
  };
  protoOf(FriendCache).save = function (store, snapshot) {
    store.set(this.key(snapshot.code), this.a1c_1.rx(Companion_getInstance_6().v19(), snapshot));
  };
  protoOf(FriendCache).load = function (store, code) {
    var tmp0_elvis_lhs = store.get(this.key(code));
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var raw = tmp;
    // Inline function 'kotlin.Result.getOrNull' call
    // Inline function 'kotlin.runCatching' call
    var tmp_0;
    try {
      // Inline function 'kotlin.Companion.success' call
      // Inline function 'com.cramagotchi.network.FriendCache.load.<anonymous>' call
      var value = this.a1c_1.sx(Companion_getInstance_6().v19(), raw);
      tmp_0 = _Result___init__impl__xyqfz8(value);
    } catch ($p) {
      var tmp_1;
      if ($p instanceof Error) {
        var e = $p;
        // Inline function 'kotlin.Companion.failure' call
        tmp_1 = _Result___init__impl__xyqfz8(createFailure(e));
      } else {
        throw $p;
      }
      tmp_0 = tmp_1;
    }
    var this_0 = tmp_0;
    var tmp_2;
    if (_Result___get_isFailure__impl__jpiriv(this_0)) {
      tmp_2 = null;
    } else {
      var tmp_3 = _Result___get_value__impl__bjfvqg(this_0);
      tmp_2 = (tmp_3 == null ? true : !(tmp_3 == null)) ? tmp_3 : THROW_CCE();
    }
    return tmp_2;
  };
  protoOf(FriendCache).remove = function (store, code) {
    store.remove(this.key(code));
  };
  var FriendCache_instance;
  function FriendCache_getInstance() {
    if (FriendCache_instance == null)
      new FriendCache();
    return FriendCache_instance;
  }
  function get_json() {
    _init_properties_FriendsApiRequests_kt__ixaix();
    return json;
  }
  var json;
  function failureFor($this, status) {
    return new NetworkFailure(status === 400 ? NetworkErrorKind_BAD_REQUEST_getInstance() : status === 401 ? NetworkErrorKind_UNAUTHORIZED_getInstance() : status === 404 ? NetworkErrorKind_NOT_FOUND_getInstance() : NetworkErrorKind_SERVER_ERROR_getInstance(), status);
  }
  function FriendsApiRequests() {
  }
  protoOf(FriendsApiRequests).registerRequest = function () {
    return new HttpRequestSpec('POST', '/players');
  };
  protoOf(FriendsApiRequests).pushSnapshotRequest = function (code, deviceToken, snapshot) {
    return new HttpRequestSpec('PUT', '/players/' + code, mapOf([to('X-Device-Token', deviceToken), to('Content-Type', 'application/json')]), get_json().rx(Companion_getInstance_6().v19(), snapshot));
  };
  protoOf(FriendsApiRequests).fetchSnapshotRequest = function (code) {
    return new HttpRequestSpec('GET', '/players/' + code);
  };
  protoOf(FriendsApiRequests).addFriendRequest = function (ownerCode, deviceToken, friendCode) {
    return new HttpRequestSpec('PUT', '/players/' + ownerCode + '/friends', mapOf([to('X-Device-Token', deviceToken), to('Content-Type', 'application/json')]), '{"code":"' + friendCode + '"}');
  };
  protoOf(FriendsApiRequests).parseRegister = function (status, body) {
    if (!(status === 201))
      return new RegisterOutcome(VOID, failureFor(this, status));
    var tmp;
    try {
      var obj = get_jsonObject(Default_getInstance().tx(body));
      tmp = new RegisterOutcome(new Registration(get_jsonPrimitive(getValue(obj, 'code')).xz(), get_jsonPrimitive(getValue(obj, 'deviceToken')).xz()));
    } catch ($p) {
      var tmp_0;
      if ($p instanceof Exception) {
        var _unused_var__etf5q3 = $p;
        tmp_0 = new RegisterOutcome(VOID, new NetworkFailure(NetworkErrorKind_MALFORMED_getInstance(), status));
      } else {
        throw $p;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(FriendsApiRequests).parsePush = function (status) {
    return (200 <= status ? status <= 299 : false) ? null : failureFor(this, status);
  };
  protoOf(FriendsApiRequests).parseSnapshot = function (status, body) {
    if (!(status === 200))
      return new SnapshotOutcome(VOID, failureFor(this, status));
    var tmp;
    try {
      tmp = new SnapshotOutcome(get_json().sx(Companion_getInstance_6().v19(), body));
    } catch ($p) {
      var tmp_0;
      if ($p instanceof Exception) {
        var _unused_var__etf5q3 = $p;
        tmp_0 = new SnapshotOutcome(VOID, new NetworkFailure(NetworkErrorKind_MALFORMED_getInstance(), status));
      } else {
        throw $p;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(FriendsApiRequests).parseAddFriend = function (status) {
    return this.parsePush(status);
  };
  var FriendsApiRequests_instance;
  function FriendsApiRequests_getInstance() {
    return FriendsApiRequests_instance;
  }
  function json$lambda($this$Json) {
    _init_properties_FriendsApiRequests_kt__ixaix();
    $this$Json.jy_1 = true;
    $this$Json.ly_1 = true;
    return Unit_instance;
  }
  var properties_initialized_FriendsApiRequests_kt_pflf05;
  function _init_properties_FriendsApiRequests_kt__ixaix() {
    if (!properties_initialized_FriendsApiRequests_kt_pflf05) {
      properties_initialized_FriendsApiRequests_kt_pflf05 = true;
      json = Json(VOID, json$lambda);
    }
  }
  var NetworkErrorKind_BAD_REQUEST_instance;
  var NetworkErrorKind_UNAUTHORIZED_instance;
  var NetworkErrorKind_NOT_FOUND_instance;
  var NetworkErrorKind_SERVER_ERROR_instance;
  var NetworkErrorKind_UNREACHABLE_instance;
  var NetworkErrorKind_MALFORMED_instance;
  function values_3() {
    return [NetworkErrorKind_BAD_REQUEST_getInstance(), NetworkErrorKind_UNAUTHORIZED_getInstance(), NetworkErrorKind_NOT_FOUND_getInstance(), NetworkErrorKind_SERVER_ERROR_getInstance(), NetworkErrorKind_UNREACHABLE_getInstance(), NetworkErrorKind_MALFORMED_getInstance()];
  }
  function valueOf_3(value) {
    switch (value) {
      case 'BAD_REQUEST':
        return NetworkErrorKind_BAD_REQUEST_getInstance();
      case 'UNAUTHORIZED':
        return NetworkErrorKind_UNAUTHORIZED_getInstance();
      case 'NOT_FOUND':
        return NetworkErrorKind_NOT_FOUND_getInstance();
      case 'SERVER_ERROR':
        return NetworkErrorKind_SERVER_ERROR_getInstance();
      case 'UNREACHABLE':
        return NetworkErrorKind_UNREACHABLE_getInstance();
      case 'MALFORMED':
        return NetworkErrorKind_MALFORMED_getInstance();
      default:
        NetworkErrorKind_initEntries();
        THROW_IAE('No enum constant value.');
        break;
    }
  }
  var NetworkErrorKind_entriesInitialized;
  function NetworkErrorKind_initEntries() {
    if (NetworkErrorKind_entriesInitialized)
      return Unit_instance;
    NetworkErrorKind_entriesInitialized = true;
    NetworkErrorKind_BAD_REQUEST_instance = new NetworkErrorKind('BAD_REQUEST', 0);
    NetworkErrorKind_UNAUTHORIZED_instance = new NetworkErrorKind('UNAUTHORIZED', 1);
    NetworkErrorKind_NOT_FOUND_instance = new NetworkErrorKind('NOT_FOUND', 2);
    NetworkErrorKind_SERVER_ERROR_instance = new NetworkErrorKind('SERVER_ERROR', 3);
    NetworkErrorKind_UNREACHABLE_instance = new NetworkErrorKind('UNREACHABLE', 4);
    NetworkErrorKind_MALFORMED_instance = new NetworkErrorKind('MALFORMED', 5);
  }
  function NetworkErrorKind(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function NetworkFailure(kind, status) {
    status = status === VOID ? null : status;
    this.kind = kind;
    this.status = status;
  }
  protoOf(NetworkFailure).xg = function () {
    return this.kind;
  };
  protoOf(NetworkFailure).c1b = function () {
    return this.status;
  };
  protoOf(NetworkFailure).yb = function () {
    return this.kind;
  };
  protoOf(NetworkFailure).zb = function () {
    return this.status;
  };
  protoOf(NetworkFailure).e1c = function (kind, status) {
    return new NetworkFailure(kind, status);
  };
  protoOf(NetworkFailure).copy = function (kind, status, $super) {
    kind = kind === VOID ? this.kind : kind;
    status = status === VOID ? this.status : status;
    return this.e1c(kind, status);
  };
  protoOf(NetworkFailure).toString = function () {
    return 'NetworkFailure(kind=' + this.kind.toString() + ', status=' + this.status + ')';
  };
  protoOf(NetworkFailure).hashCode = function () {
    var result = this.kind.hashCode();
    result = imul(result, 31) + (this.status == null ? 0 : this.status) | 0;
    return result;
  };
  protoOf(NetworkFailure).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof NetworkFailure))
      return false;
    var tmp0_other_with_cast = other instanceof NetworkFailure ? other : THROW_CCE();
    if (!this.kind.equals(tmp0_other_with_cast.kind))
      return false;
    if (!(this.status == tmp0_other_with_cast.status))
      return false;
    return true;
  };
  function Registration(code, deviceToken) {
    this.code = code;
    this.deviceToken = deviceToken;
  }
  protoOf(Registration).f1c = function () {
    return this.code;
  };
  protoOf(Registration).g1c = function () {
    return this.deviceToken;
  };
  protoOf(Registration).yb = function () {
    return this.code;
  };
  protoOf(Registration).zb = function () {
    return this.deviceToken;
  };
  protoOf(Registration).h1c = function (code, deviceToken) {
    return new Registration(code, deviceToken);
  };
  protoOf(Registration).copy = function (code, deviceToken, $super) {
    code = code === VOID ? this.code : code;
    deviceToken = deviceToken === VOID ? this.deviceToken : deviceToken;
    return this.h1c(code, deviceToken);
  };
  protoOf(Registration).toString = function () {
    return 'Registration(code=' + this.code + ', deviceToken=' + this.deviceToken + ')';
  };
  protoOf(Registration).hashCode = function () {
    var result = getStringHashCode(this.code);
    result = imul(result, 31) + getStringHashCode(this.deviceToken) | 0;
    return result;
  };
  protoOf(Registration).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Registration))
      return false;
    var tmp0_other_with_cast = other instanceof Registration ? other : THROW_CCE();
    if (!(this.code === tmp0_other_with_cast.code))
      return false;
    if (!(this.deviceToken === tmp0_other_with_cast.deviceToken))
      return false;
    return true;
  };
  function Companion_4() {
  }
  protoOf(Companion_4).v19 = function () {
    return $serializer_getInstance_4();
  };
  var Companion_instance_5;
  function Companion_getInstance_4() {
    return Companion_instance_5;
  }
  function $serializer_4() {
    $serializer_instance_4 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.network.HttpHeader', this, 2);
    tmp0_serialDesc.fp('name', false);
    tmp0_serialDesc.fp('value', false);
    this.i1c_1 = tmp0_serialDesc;
  }
  protoOf($serializer_4).j1c = function (encoder, value) {
    var tmp0_desc = this.i1c_1;
    var tmp1_output = encoder.qi(tmp0_desc);
    tmp1_output.fk(tmp0_desc, 0, value.name);
    tmp1_output.fk(tmp0_desc, 1, value.value);
    tmp1_output.ri(tmp0_desc);
  };
  protoOf($serializer_4).rf = function (encoder, value) {
    return this.j1c(encoder, value instanceof HttpHeader ? value : THROW_CCE());
  };
  protoOf($serializer_4).sf = function (decoder) {
    var tmp0_desc = this.i1c_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_input = decoder.qi(tmp0_desc);
    if (tmp6_input.gj()) {
      tmp4_local0 = tmp6_input.aj(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp6_input.aj(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp6_input.hj(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp6_input.aj(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp6_input.aj(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp6_input.ri(tmp0_desc);
    return HttpHeader_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, null);
  };
  protoOf($serializer_4).qf = function () {
    return this.i1c_1;
  };
  protoOf($serializer_4).up = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer_getInstance(), StringSerializer_getInstance()];
  };
  var $serializer_instance_4;
  function $serializer_getInstance_4() {
    if ($serializer_instance_4 == null)
      new $serializer_4();
    return $serializer_instance_4;
  }
  function HttpHeader_init_$Init$(seen0, name, value, serializationConstructorMarker, $this) {
    if (!(3 === (3 & seen0))) {
      throwMissingFieldException(seen0, 3, $serializer_getInstance_4().i1c_1);
    }
    $this.name = name;
    $this.value = value;
    return $this;
  }
  function HttpHeader_init_$Create$(seen0, name, value, serializationConstructorMarker) {
    return HttpHeader_init_$Init$(seen0, name, value, serializationConstructorMarker, objectCreate(protoOf(HttpHeader)));
  }
  function HttpHeader(name, value) {
    this.name = name;
    this.value = value;
  }
  protoOf(HttpHeader).f2 = function () {
    return this.name;
  };
  protoOf(HttpHeader).v1 = function () {
    return this.value;
  };
  protoOf(HttpHeader).yb = function () {
    return this.name;
  };
  protoOf(HttpHeader).zb = function () {
    return this.value;
  };
  protoOf(HttpHeader).h1c = function (name, value) {
    return new HttpHeader(name, value);
  };
  protoOf(HttpHeader).copy = function (name, value, $super) {
    name = name === VOID ? this.name : name;
    value = value === VOID ? this.value : value;
    return this.h1c(name, value);
  };
  protoOf(HttpHeader).toString = function () {
    return 'HttpHeader(name=' + this.name + ', value=' + this.value + ')';
  };
  protoOf(HttpHeader).hashCode = function () {
    var result = getStringHashCode(this.name);
    result = imul(result, 31) + getStringHashCode(this.value) | 0;
    return result;
  };
  protoOf(HttpHeader).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof HttpHeader))
      return false;
    var tmp0_other_with_cast = other instanceof HttpHeader ? other : THROW_CCE();
    if (!(this.name === tmp0_other_with_cast.name))
      return false;
    if (!(this.value === tmp0_other_with_cast.value))
      return false;
    return true;
  };
  function Companion_5() {
    Companion_instance_6 = this;
    var tmp = this;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.k1c_1 = [null, null, new LinkedHashMapSerializer(StringSerializer_getInstance(), StringSerializer_getInstance()), null];
  }
  protoOf(Companion_5).v19 = function () {
    return $serializer_getInstance_5();
  };
  var Companion_instance_6;
  function Companion_getInstance_5() {
    if (Companion_instance_6 == null)
      new Companion_5();
    return Companion_instance_6;
  }
  function $serializer_5() {
    $serializer_instance_5 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.network.HttpRequestSpec', this, 4);
    tmp0_serialDesc.fp('method', false);
    tmp0_serialDesc.fp('path', false);
    tmp0_serialDesc.fp('headers', true);
    tmp0_serialDesc.fp('body', true);
    this.l1c_1 = tmp0_serialDesc;
  }
  protoOf($serializer_5).m1c = function (encoder, value) {
    var tmp0_desc = this.l1c_1;
    var tmp1_output = encoder.qi(tmp0_desc);
    var tmp2_cached = Companion_getInstance_5().k1c_1;
    tmp1_output.fk(tmp0_desc, 0, value.method);
    tmp1_output.fk(tmp0_desc, 1, value.path);
    if (tmp1_output.nk(tmp0_desc, 2) ? true : !equals(value.headers, emptyMap())) {
      tmp1_output.hk(tmp0_desc, 2, tmp2_cached[2], value.headers);
    }
    if (tmp1_output.nk(tmp0_desc, 3) ? true : !(value.body == null)) {
      tmp1_output.jk(tmp0_desc, 3, StringSerializer_getInstance(), value.body);
    }
    tmp1_output.ri(tmp0_desc);
  };
  protoOf($serializer_5).rf = function (encoder, value) {
    return this.m1c(encoder, value instanceof HttpRequestSpec ? value : THROW_CCE());
  };
  protoOf($serializer_5).sf = function (decoder) {
    var tmp0_desc = this.l1c_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_input = decoder.qi(tmp0_desc);
    var tmp9_cached = Companion_getInstance_5().k1c_1;
    if (tmp8_input.gj()) {
      tmp4_local0 = tmp8_input.aj(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp8_input.aj(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp8_input.cj(tmp0_desc, 2, tmp9_cached[2], tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp8_input.ej(tmp0_desc, 3, StringSerializer_getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp8_input.hj(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp8_input.aj(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp8_input.aj(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp8_input.cj(tmp0_desc, 2, tmp9_cached[2], tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp8_input.ej(tmp0_desc, 3, StringSerializer_getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp8_input.ri(tmp0_desc);
    return HttpRequestSpec_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, null);
  };
  protoOf($serializer_5).qf = function () {
    return this.l1c_1;
  };
  protoOf($serializer_5).up = function () {
    var tmp0_cached = Companion_getInstance_5().k1c_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer_getInstance(), StringSerializer_getInstance(), tmp0_cached[2], get_nullable(StringSerializer_getInstance())];
  };
  var $serializer_instance_5;
  function $serializer_getInstance_5() {
    if ($serializer_instance_5 == null)
      new $serializer_5();
    return $serializer_instance_5;
  }
  function HttpRequestSpec_init_$Init$(seen0, method, path, headers, body, serializationConstructorMarker, $this) {
    if (!(3 === (3 & seen0))) {
      throwMissingFieldException(seen0, 3, $serializer_getInstance_5().l1c_1);
    }
    $this.method = method;
    $this.path = path;
    if (0 === (seen0 & 4))
      $this.headers = emptyMap();
    else
      $this.headers = headers;
    if (0 === (seen0 & 8))
      $this.body = null;
    else
      $this.body = body;
    return $this;
  }
  function HttpRequestSpec_init_$Create$(seen0, method, path, headers, body, serializationConstructorMarker) {
    return HttpRequestSpec_init_$Init$(seen0, method, path, headers, body, serializationConstructorMarker, objectCreate(protoOf(HttpRequestSpec)));
  }
  function HttpRequestSpec(method, path, headers, body) {
    Companion_getInstance_5();
    headers = headers === VOID ? emptyMap() : headers;
    body = body === VOID ? null : body;
    this.method = method;
    this.path = path;
    this.headers = headers;
    this.body = body;
  }
  protoOf(HttpRequestSpec).n1c = function () {
    return this.method;
  };
  protoOf(HttpRequestSpec).o1c = function () {
    return this.path;
  };
  protoOf(HttpRequestSpec).p1c = function () {
    return this.headers;
  };
  protoOf(HttpRequestSpec).q1c = function () {
    return this.body;
  };
  protoOf(HttpRequestSpec).headerEntries = function () {
    // Inline function 'kotlin.collections.map' call
    var this_0 = this.headers;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(this_0.l());
    // Inline function 'kotlin.collections.iterator' call
    var tmp0_iterator = this_0.b2().i();
    while (tmp0_iterator.j()) {
      var item = tmp0_iterator.k();
      // Inline function 'com.cramagotchi.network.HttpRequestSpec.headerEntries.<anonymous>' call
      var tmp$ret$1 = new HttpHeader(item.u1(), item.v1());
      destination.d(tmp$ret$1);
    }
    return destination;
  };
  protoOf(HttpRequestSpec).yb = function () {
    return this.method;
  };
  protoOf(HttpRequestSpec).zb = function () {
    return this.path;
  };
  protoOf(HttpRequestSpec).i1a = function () {
    return this.headers;
  };
  protoOf(HttpRequestSpec).j1a = function () {
    return this.body;
  };
  protoOf(HttpRequestSpec).r1c = function (method, path, headers, body) {
    return new HttpRequestSpec(method, path, headers, body);
  };
  protoOf(HttpRequestSpec).copy = function (method, path, headers, body, $super) {
    method = method === VOID ? this.method : method;
    path = path === VOID ? this.path : path;
    headers = headers === VOID ? this.headers : headers;
    body = body === VOID ? this.body : body;
    return this.r1c(method, path, headers, body);
  };
  protoOf(HttpRequestSpec).toString = function () {
    return 'HttpRequestSpec(method=' + this.method + ', path=' + this.path + ', headers=' + toString(this.headers) + ', body=' + this.body + ')';
  };
  protoOf(HttpRequestSpec).hashCode = function () {
    var result = getStringHashCode(this.method);
    result = imul(result, 31) + getStringHashCode(this.path) | 0;
    result = imul(result, 31) + hashCode(this.headers) | 0;
    result = imul(result, 31) + (this.body == null ? 0 : getStringHashCode(this.body)) | 0;
    return result;
  };
  protoOf(HttpRequestSpec).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof HttpRequestSpec))
      return false;
    var tmp0_other_with_cast = other instanceof HttpRequestSpec ? other : THROW_CCE();
    if (!(this.method === tmp0_other_with_cast.method))
      return false;
    if (!(this.path === tmp0_other_with_cast.path))
      return false;
    if (!equals(this.headers, tmp0_other_with_cast.headers))
      return false;
    if (!(this.body == tmp0_other_with_cast.body))
      return false;
    return true;
  };
  function RegisterOutcome(registration, failure) {
    registration = registration === VOID ? null : registration;
    failure = failure === VOID ? null : failure;
    this.registration = registration;
    this.failure = failure;
  }
  protoOf(RegisterOutcome).s1c = function () {
    return this.registration;
  };
  protoOf(RegisterOutcome).t1c = function () {
    return this.failure;
  };
  protoOf(RegisterOutcome).yb = function () {
    return this.registration;
  };
  protoOf(RegisterOutcome).zb = function () {
    return this.failure;
  };
  protoOf(RegisterOutcome).u1c = function (registration, failure) {
    return new RegisterOutcome(registration, failure);
  };
  protoOf(RegisterOutcome).copy = function (registration, failure, $super) {
    registration = registration === VOID ? this.registration : registration;
    failure = failure === VOID ? this.failure : failure;
    return this.u1c(registration, failure);
  };
  protoOf(RegisterOutcome).toString = function () {
    return 'RegisterOutcome(registration=' + toString_0(this.registration) + ', failure=' + toString_0(this.failure) + ')';
  };
  protoOf(RegisterOutcome).hashCode = function () {
    var result = this.registration == null ? 0 : this.registration.hashCode();
    result = imul(result, 31) + (this.failure == null ? 0 : this.failure.hashCode()) | 0;
    return result;
  };
  protoOf(RegisterOutcome).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof RegisterOutcome))
      return false;
    var tmp0_other_with_cast = other instanceof RegisterOutcome ? other : THROW_CCE();
    if (!equals(this.registration, tmp0_other_with_cast.registration))
      return false;
    if (!equals(this.failure, tmp0_other_with_cast.failure))
      return false;
    return true;
  };
  function SnapshotOutcome(snapshot, failure) {
    snapshot = snapshot === VOID ? null : snapshot;
    failure = failure === VOID ? null : failure;
    this.snapshot = snapshot;
    this.failure = failure;
  }
  protoOf(SnapshotOutcome).v1c = function () {
    return this.snapshot;
  };
  protoOf(SnapshotOutcome).t1c = function () {
    return this.failure;
  };
  protoOf(SnapshotOutcome).yb = function () {
    return this.snapshot;
  };
  protoOf(SnapshotOutcome).zb = function () {
    return this.failure;
  };
  protoOf(SnapshotOutcome).w1c = function (snapshot, failure) {
    return new SnapshotOutcome(snapshot, failure);
  };
  protoOf(SnapshotOutcome).copy = function (snapshot, failure, $super) {
    snapshot = snapshot === VOID ? this.snapshot : snapshot;
    failure = failure === VOID ? this.failure : failure;
    return this.w1c(snapshot, failure);
  };
  protoOf(SnapshotOutcome).toString = function () {
    return 'SnapshotOutcome(snapshot=' + toString_0(this.snapshot) + ', failure=' + toString_0(this.failure) + ')';
  };
  protoOf(SnapshotOutcome).hashCode = function () {
    var result = this.snapshot == null ? 0 : this.snapshot.hashCode();
    result = imul(result, 31) + (this.failure == null ? 0 : this.failure.hashCode()) | 0;
    return result;
  };
  protoOf(SnapshotOutcome).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof SnapshotOutcome))
      return false;
    var tmp0_other_with_cast = other instanceof SnapshotOutcome ? other : THROW_CCE();
    if (!equals(this.snapshot, tmp0_other_with_cast.snapshot))
      return false;
    if (!equals(this.failure, tmp0_other_with_cast.failure))
      return false;
    return true;
  };
  function NetworkErrorKind_BAD_REQUEST_getInstance() {
    NetworkErrorKind_initEntries();
    return NetworkErrorKind_BAD_REQUEST_instance;
  }
  function NetworkErrorKind_UNAUTHORIZED_getInstance() {
    NetworkErrorKind_initEntries();
    return NetworkErrorKind_UNAUTHORIZED_instance;
  }
  function NetworkErrorKind_NOT_FOUND_getInstance() {
    NetworkErrorKind_initEntries();
    return NetworkErrorKind_NOT_FOUND_instance;
  }
  function NetworkErrorKind_SERVER_ERROR_getInstance() {
    NetworkErrorKind_initEntries();
    return NetworkErrorKind_SERVER_ERROR_instance;
  }
  function NetworkErrorKind_UNREACHABLE_getInstance() {
    NetworkErrorKind_initEntries();
    return NetworkErrorKind_UNREACHABLE_instance;
  }
  function NetworkErrorKind_MALFORMED_getInstance() {
    NetworkErrorKind_initEntries();
    return NetworkErrorKind_MALFORMED_instance;
  }
  function StorageRepository$json$lambda($this$Json) {
    $this$Json.ly_1 = true;
    $this$Json.jy_1 = true;
    return Unit_instance;
  }
  function StorageRepository() {
    StorageRepository_instance = this;
    this.STORAGE_KEY = 'cramagotchi_state';
    var tmp = this;
    tmp.x1c_1 = Json(VOID, StorageRepository$json$lambda);
  }
  protoOf(StorageRepository).y1c = function () {
    return this.STORAGE_KEY;
  };
  protoOf(StorageRepository).serialize = function (state) {
    return this.x1c_1.rx(Companion_getInstance_3().v19(), state);
  };
  protoOf(StorageRepository).deserialize = function (jsonStr) {
    var tmp;
    try {
      tmp = this.x1c_1.sx(Companion_getInstance_3().v19(), jsonStr);
    } catch ($p) {
      var tmp_0;
      if ($p instanceof Exception) {
        var _unused_var__etf5q3 = $p;
        return null;
      } else {
        throw $p;
      }
    }
    var decoded = tmp;
    if (decoded.exams.o() && !(decoded.examDateIso == null)) {
      return decoded.copy(VOID, VOID, VOID, VOID, listOf(new Exam('exam-1', null, decoded.examDateIso)));
    }
    return decoded;
  };
  var StorageRepository_instance;
  function StorageRepository_getInstance() {
    if (StorageRepository_instance == null)
      new StorageRepository();
    return StorageRepository_instance;
  }
  function EventRoll() {
  }
  protoOf(EventRoll).rollFor = function (eventId) {
    var hash = -2128831035;
    var inductionVariable = 0;
    var last = eventId.length;
    while (inductionVariable < last) {
      var char = charSequenceGet(eventId, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      var tmp = hash;
      // Inline function 'kotlin.code' call
      var tmp$ret$0 = Char__toInt_impl_vasixd(char);
      hash = imul(tmp ^ tmp$ret$0, 16777619);
    }
    hash = imul(hash ^ (hash >>> 16 | 0), -2048144789);
    hash = imul(hash ^ (hash >>> 13 | 0), -1028477387);
    hash = hash ^ (hash >>> 16 | 0);
    return (hash >>> 1 | 0) / 2.147483648E9;
  };
  var EventRoll_instance;
  function EventRoll_getInstance() {
    return EventRoll_instance;
  }
  function FriendCode() {
    this.ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
    this.MIN_LENGTH = 6;
    this.MAX_LENGTH = 8;
  }
  protoOf(FriendCode).z1c = function () {
    return this.ALPHABET;
  };
  protoOf(FriendCode).a1d = function () {
    return this.MIN_LENGTH;
  };
  protoOf(FriendCode).b1d = function () {
    return this.MAX_LENGTH;
  };
  protoOf(FriendCode).normalize = function (raw) {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder_init_$Create$();
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'com.cramagotchi.sync.FriendCode.normalize.<anonymous>' call
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var indexedObject = raw.toUpperCase();
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var c = charSequenceGet(indexedObject, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      if (c === _Char___init__impl__6a9atx(73) || c === _Char___init__impl__6a9atx(76)) {
        this_0.a8(_Char___init__impl__6a9atx(49));
      } else if (c === _Char___init__impl__6a9atx(79)) {
        this_0.a8(_Char___init__impl__6a9atx(48));
      } else if (isLetterOrDigit(c)) {
        this_0.a8(c);
      }
    }
    return this_0.toString();
  };
  protoOf(FriendCode).isValid = function (raw) {
    var normalized = this.normalize(raw);
    var tmp;
    var containsArg = normalized.length;
    if (6 <= containsArg ? containsArg <= 8 : false) {
      var tmp$ret$1;
      $l$block: {
        // Inline function 'kotlin.text.all' call
        var inductionVariable = 0;
        while (inductionVariable < charSequenceLength(normalized)) {
          var element = charSequenceGet(normalized, inductionVariable);
          inductionVariable = inductionVariable + 1 | 0;
          // Inline function 'com.cramagotchi.sync.FriendCode.isValid.<anonymous>' call
          if (!contains('0123456789ABCDEFGHJKMNPQRSTVWXYZ', element)) {
            tmp$ret$1 = false;
            break $l$block;
          }
        }
        tmp$ret$1 = true;
      }
      tmp = tmp$ret$1;
    } else {
      tmp = false;
    }
    return tmp;
  };
  var FriendCode_instance;
  function FriendCode_getInstance() {
    return FriendCode_instance;
  }
  function Companion_6() {
    Companion_instance_7 = this;
    var tmp = this;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.b1c_1 = [null, null, null, null, new ArrayListSerializer($serializer_getInstance_2()), null];
  }
  protoOf(Companion_6).v19 = function () {
    return $serializer_getInstance_6();
  };
  var Companion_instance_7;
  function Companion_getInstance_6() {
    if (Companion_instance_7 == null)
      new Companion_6();
    return Companion_instance_7;
  }
  function $serializer_6() {
    $serializer_instance_6 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.sync.PlayerSnapshot', this, 6);
    tmp0_serialDesc.fp('code', false);
    tmp0_serialDesc.fp('displayName', false);
    tmp0_serialDesc.fp('currentStage', false);
    tmp0_serialDesc.fp('currentHue', false);
    tmp0_serialDesc.fp('collection', false);
    tmp0_serialDesc.fp('updatedAt', false);
    this.c1d_1 = tmp0_serialDesc;
  }
  protoOf($serializer_6).d1d = function (encoder, value) {
    var tmp0_desc = this.c1d_1;
    var tmp1_output = encoder.qi(tmp0_desc);
    var tmp2_cached = Companion_getInstance_6().b1c_1;
    tmp1_output.fk(tmp0_desc, 0, value.code);
    tmp1_output.fk(tmp0_desc, 1, value.displayName);
    tmp1_output.fk(tmp0_desc, 2, value.currentStage);
    tmp1_output.ak(tmp0_desc, 3, value.currentHue);
    tmp1_output.hk(tmp0_desc, 4, tmp2_cached[4], value.collection);
    tmp1_output.dk(tmp0_desc, 5, value.updatedAt);
    tmp1_output.ri(tmp0_desc);
  };
  protoOf($serializer_6).rf = function (encoder, value) {
    return this.d1d(encoder, value instanceof PlayerSnapshot ? value : THROW_CCE());
  };
  protoOf($serializer_6).sf = function (decoder) {
    var tmp0_desc = this.c1d_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = 0;
    var tmp8_local4 = null;
    var tmp9_local5 = 0.0;
    var tmp10_input = decoder.qi(tmp0_desc);
    var tmp11_cached = Companion_getInstance_6().b1c_1;
    if (tmp10_input.gj()) {
      tmp4_local0 = tmp10_input.aj(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp10_input.aj(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp10_input.aj(tmp0_desc, 2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp10_input.vi(tmp0_desc, 3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp10_input.cj(tmp0_desc, 4, tmp11_cached[4], tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp10_input.yi(tmp0_desc, 5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp10_input.hj(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp10_input.aj(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp10_input.aj(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp10_input.aj(tmp0_desc, 2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp10_input.vi(tmp0_desc, 3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp10_input.cj(tmp0_desc, 4, tmp11_cached[4], tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp10_input.yi(tmp0_desc, 5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp10_input.ri(tmp0_desc);
    return PlayerSnapshot_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, null);
  };
  protoOf($serializer_6).qf = function () {
    return this.c1d_1;
  };
  protoOf($serializer_6).up = function () {
    var tmp0_cached = Companion_getInstance_6().b1c_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer_getInstance(), StringSerializer_getInstance(), StringSerializer_getInstance(), IntSerializer_getInstance(), tmp0_cached[4], DoubleSerializer_getInstance()];
  };
  var $serializer_instance_6;
  function $serializer_getInstance_6() {
    if ($serializer_instance_6 == null)
      new $serializer_6();
    return $serializer_instance_6;
  }
  function PlayerSnapshot_init_$Init$(seen0, code, displayName, currentStage, currentHue, collection, updatedAt, serializationConstructorMarker, $this) {
    if (!(63 === (63 & seen0))) {
      throwMissingFieldException(seen0, 63, $serializer_getInstance_6().c1d_1);
    }
    $this.code = code;
    $this.displayName = displayName;
    $this.currentStage = currentStage;
    $this.currentHue = currentHue;
    $this.collection = collection;
    $this.updatedAt = updatedAt;
    return $this;
  }
  function PlayerSnapshot_init_$Create$(seen0, code, displayName, currentStage, currentHue, collection, updatedAt, serializationConstructorMarker) {
    return PlayerSnapshot_init_$Init$(seen0, code, displayName, currentStage, currentHue, collection, updatedAt, serializationConstructorMarker, objectCreate(protoOf(PlayerSnapshot)));
  }
  function PlayerSnapshot(code, displayName, currentStage, currentHue, collection, updatedAt) {
    Companion_getInstance_6();
    this.code = code;
    this.displayName = displayName;
    this.currentStage = currentStage;
    this.currentHue = currentHue;
    this.collection = collection;
    this.updatedAt = updatedAt;
  }
  protoOf(PlayerSnapshot).f1c = function () {
    return this.code;
  };
  protoOf(PlayerSnapshot).e1d = function () {
    return this.displayName;
  };
  protoOf(PlayerSnapshot).f1d = function () {
    return this.currentStage;
  };
  protoOf(PlayerSnapshot).g1d = function () {
    return this.currentHue;
  };
  protoOf(PlayerSnapshot).y1b = function () {
    return this.collection;
  };
  protoOf(PlayerSnapshot).h1d = function () {
    return this.updatedAt;
  };
  protoOf(PlayerSnapshot).yb = function () {
    return this.code;
  };
  protoOf(PlayerSnapshot).zb = function () {
    return this.displayName;
  };
  protoOf(PlayerSnapshot).i1a = function () {
    return this.currentStage;
  };
  protoOf(PlayerSnapshot).j1a = function () {
    return this.currentHue;
  };
  protoOf(PlayerSnapshot).k1a = function () {
    return this.collection;
  };
  protoOf(PlayerSnapshot).l1a = function () {
    return this.updatedAt;
  };
  protoOf(PlayerSnapshot).i1d = function (code, displayName, currentStage, currentHue, collection, updatedAt) {
    return new PlayerSnapshot(code, displayName, currentStage, currentHue, collection, updatedAt);
  };
  protoOf(PlayerSnapshot).copy = function (code, displayName, currentStage, currentHue, collection, updatedAt, $super) {
    code = code === VOID ? this.code : code;
    displayName = displayName === VOID ? this.displayName : displayName;
    currentStage = currentStage === VOID ? this.currentStage : currentStage;
    currentHue = currentHue === VOID ? this.currentHue : currentHue;
    collection = collection === VOID ? this.collection : collection;
    updatedAt = updatedAt === VOID ? this.updatedAt : updatedAt;
    return this.i1d(code, displayName, currentStage, currentHue, collection, updatedAt);
  };
  protoOf(PlayerSnapshot).toString = function () {
    return 'PlayerSnapshot(code=' + this.code + ', displayName=' + this.displayName + ', currentStage=' + this.currentStage + ', currentHue=' + this.currentHue + ', collection=' + toString(this.collection) + ', updatedAt=' + this.updatedAt + ')';
  };
  protoOf(PlayerSnapshot).hashCode = function () {
    var result = getStringHashCode(this.code);
    result = imul(result, 31) + getStringHashCode(this.displayName) | 0;
    result = imul(result, 31) + getStringHashCode(this.currentStage) | 0;
    result = imul(result, 31) + this.currentHue | 0;
    result = imul(result, 31) + hashCode(this.collection) | 0;
    result = imul(result, 31) + getNumberHashCode(this.updatedAt) | 0;
    return result;
  };
  protoOf(PlayerSnapshot).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof PlayerSnapshot))
      return false;
    var tmp0_other_with_cast = other instanceof PlayerSnapshot ? other : THROW_CCE();
    if (!(this.code === tmp0_other_with_cast.code))
      return false;
    if (!(this.displayName === tmp0_other_with_cast.displayName))
      return false;
    if (!(this.currentStage === tmp0_other_with_cast.currentStage))
      return false;
    if (!(this.currentHue === tmp0_other_with_cast.currentHue))
      return false;
    if (!equals(this.collection, tmp0_other_with_cast.collection))
      return false;
    if (!equals(this.updatedAt, tmp0_other_with_cast.updatedAt))
      return false;
    return true;
  };
  function SnapshotBuilder() {
  }
  protoOf(SnapshotBuilder).build = function (state, code, displayName, now) {
    var tmp0_elvis_lhs = state.monster.hue;
    return new PlayerSnapshot(code, displayName, state.monster.stage.d2_1, tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs, toList(state.collection), now);
  };
  var SnapshotBuilder_instance;
  function SnapshotBuilder_getInstance() {
    return SnapshotBuilder_instance;
  }
  function SnapshotPushPolicy() {
  }
  protoOf(SnapshotPushPolicy).shouldPush = function (lastPushedCollectionSize, state) {
    return state.collection.l() > lastPushedCollectionSize;
  };
  var SnapshotPushPolicy_instance;
  function SnapshotPushPolicy_getInstance() {
    return SnapshotPushPolicy_instance;
  }
  function Companion_7() {
    Companion_instance_8 = this;
    var tmp = this;
    // Inline function 'kotlin.arrayOf' call
    var tmp_0 = getKClass(SyncEvent);
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_1 = [getKClass(ExamAdded), getKClass(ExamDeleted), getKClass(ExamEdited), getKClass(MonsterRenamed), getKClass(TaskAdded), getKClass(TaskCompleted), getKClass(TaskDeleted), getKClass(TaskEdited)];
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_2 = [$serializer_getInstance_13(), $serializer_getInstance_15(), $serializer_getInstance_14(), $serializer_getInstance_16(), $serializer_getInstance_9(), $serializer_getInstance_10(), $serializer_getInstance_12(), $serializer_getInstance_11()];
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$8 = [];
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.j1d_1 = [null, SealedClassSerializer_init_$Create$('com.cramagotchi.sync.SyncEvent', tmp_0, tmp_1, tmp_2, tmp$ret$8)];
  }
  protoOf(Companion_7).v19 = function () {
    return $serializer_getInstance_7();
  };
  var Companion_instance_8;
  function Companion_getInstance_7() {
    if (Companion_instance_8 == null)
      new Companion_7();
    return Companion_instance_8;
  }
  function $serializer_7() {
    $serializer_instance_7 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.sync.SyncEnvelope', this, 2);
    tmp0_serialDesc.fp('seq', true);
    tmp0_serialDesc.fp('event', false);
    this.k1d_1 = tmp0_serialDesc;
  }
  protoOf($serializer_7).l1d = function (encoder, value) {
    var tmp0_desc = this.k1d_1;
    var tmp1_output = encoder.qi(tmp0_desc);
    var tmp2_cached = Companion_getInstance_7().j1d_1;
    if (tmp1_output.nk(tmp0_desc, 0) ? true : !(value.seq == null)) {
      tmp1_output.jk(tmp0_desc, 0, LongSerializer_getInstance(), value.seq);
    }
    tmp1_output.hk(tmp0_desc, 1, tmp2_cached[1], value.event);
    tmp1_output.ri(tmp0_desc);
  };
  protoOf($serializer_7).rf = function (encoder, value) {
    return this.l1d(encoder, value instanceof SyncEnvelope ? value : THROW_CCE());
  };
  protoOf($serializer_7).sf = function (decoder) {
    var tmp0_desc = this.k1d_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_input = decoder.qi(tmp0_desc);
    var tmp7_cached = Companion_getInstance_7().j1d_1;
    if (tmp6_input.gj()) {
      tmp4_local0 = tmp6_input.ej(tmp0_desc, 0, LongSerializer_getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp6_input.cj(tmp0_desc, 1, tmp7_cached[1], tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp6_input.hj(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp6_input.ej(tmp0_desc, 0, LongSerializer_getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp6_input.cj(tmp0_desc, 1, tmp7_cached[1], tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp6_input.ri(tmp0_desc);
    return SyncEnvelope_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, null);
  };
  protoOf($serializer_7).qf = function () {
    return this.k1d_1;
  };
  protoOf($serializer_7).up = function () {
    var tmp0_cached = Companion_getInstance_7().j1d_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(LongSerializer_getInstance()), tmp0_cached[1]];
  };
  var $serializer_instance_7;
  function $serializer_getInstance_7() {
    if ($serializer_instance_7 == null)
      new $serializer_7();
    return $serializer_instance_7;
  }
  function SyncEnvelope_init_$Init$(seen0, seq, event, serializationConstructorMarker, $this) {
    if (!(2 === (2 & seen0))) {
      throwMissingFieldException(seen0, 2, $serializer_getInstance_7().k1d_1);
    }
    if (0 === (seen0 & 1))
      $this.seq = null;
    else
      $this.seq = seq;
    $this.event = event;
    return $this;
  }
  function SyncEnvelope_init_$Create$(seen0, seq, event, serializationConstructorMarker) {
    return SyncEnvelope_init_$Init$(seen0, seq, event, serializationConstructorMarker, objectCreate(protoOf(SyncEnvelope)));
  }
  function SyncEnvelope(seq, event) {
    Companion_getInstance_7();
    seq = seq === VOID ? null : seq;
    this.seq = seq;
    this.event = event;
  }
  protoOf(SyncEnvelope).m1d = function () {
    return this.seq;
  };
  protoOf(SyncEnvelope).n1d = function () {
    return this.event;
  };
  protoOf(SyncEnvelope).yb = function () {
    return this.seq;
  };
  protoOf(SyncEnvelope).zb = function () {
    return this.event;
  };
  protoOf(SyncEnvelope).o1d = function (seq, event) {
    return new SyncEnvelope(seq, event);
  };
  protoOf(SyncEnvelope).copy = function (seq, event, $super) {
    seq = seq === VOID ? this.seq : seq;
    event = event === VOID ? this.event : event;
    return this.o1d(seq, event);
  };
  protoOf(SyncEnvelope).toString = function () {
    return 'SyncEnvelope(seq=' + toString_0(this.seq) + ', event=' + toString(this.event) + ')';
  };
  protoOf(SyncEnvelope).hashCode = function () {
    var result = this.seq == null ? 0 : this.seq.hashCode();
    result = imul(result, 31) + hashCode(this.event) | 0;
    return result;
  };
  protoOf(SyncEnvelope).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof SyncEnvelope))
      return false;
    var tmp0_other_with_cast = other instanceof SyncEnvelope ? other : THROW_CCE();
    if (!equals(this.seq, tmp0_other_with_cast.seq))
      return false;
    if (!equals(this.event, tmp0_other_with_cast.event))
      return false;
    return true;
  };
  function Companion_8() {
  }
  protoOf(Companion_8).v19 = function () {
    return $serializer_getInstance_8();
  };
  var Companion_instance_9;
  function Companion_getInstance_8() {
    return Companion_instance_9;
  }
  function $serializer_8() {
    $serializer_instance_8 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.sync.SyncAck', this, 2);
    tmp0_serialDesc.fp('eventId', false);
    tmp0_serialDesc.fp('seq', false);
    this.p1d_1 = tmp0_serialDesc;
  }
  protoOf($serializer_8).q1d = function (encoder, value) {
    var tmp0_desc = this.p1d_1;
    var tmp1_output = encoder.qi(tmp0_desc);
    tmp1_output.fk(tmp0_desc, 0, value.eventId);
    tmp1_output.bk(tmp0_desc, 1, value.seq);
    tmp1_output.ri(tmp0_desc);
  };
  protoOf($serializer_8).rf = function (encoder, value) {
    return this.q1d(encoder, value instanceof SyncAck ? value : THROW_CCE());
  };
  protoOf($serializer_8).sf = function (decoder) {
    var tmp0_desc = this.p1d_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = new Long(0, 0);
    var tmp6_input = decoder.qi(tmp0_desc);
    if (tmp6_input.gj()) {
      tmp4_local0 = tmp6_input.aj(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp6_input.wi(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp6_input.hj(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp6_input.aj(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp6_input.wi(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp6_input.ri(tmp0_desc);
    return SyncAck_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, null);
  };
  protoOf($serializer_8).qf = function () {
    return this.p1d_1;
  };
  protoOf($serializer_8).up = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer_getInstance(), LongSerializer_getInstance()];
  };
  var $serializer_instance_8;
  function $serializer_getInstance_8() {
    if ($serializer_instance_8 == null)
      new $serializer_8();
    return $serializer_instance_8;
  }
  function SyncAck_init_$Init$(seen0, eventId, seq, serializationConstructorMarker, $this) {
    if (!(3 === (3 & seen0))) {
      throwMissingFieldException(seen0, 3, $serializer_getInstance_8().p1d_1);
    }
    $this.eventId = eventId;
    $this.seq = seq;
    return $this;
  }
  function SyncAck_init_$Create$(seen0, eventId, seq, serializationConstructorMarker) {
    return SyncAck_init_$Init$(seen0, eventId, seq, serializationConstructorMarker, objectCreate(protoOf(SyncAck)));
  }
  function SyncAck(eventId, seq) {
    this.eventId = eventId;
    this.seq = seq;
  }
  protoOf(SyncAck).r1d = function () {
    return this.eventId;
  };
  protoOf(SyncAck).m1d = function () {
    return this.seq;
  };
  protoOf(SyncAck).yb = function () {
    return this.eventId;
  };
  protoOf(SyncAck).zb = function () {
    return this.seq;
  };
  protoOf(SyncAck).s1d = function (eventId, seq) {
    return new SyncAck(eventId, seq);
  };
  protoOf(SyncAck).copy = function (eventId, seq, $super) {
    eventId = eventId === VOID ? this.eventId : eventId;
    seq = seq === VOID ? this.seq : seq;
    return this.s1d(eventId, seq);
  };
  protoOf(SyncAck).toString = function () {
    return 'SyncAck(eventId=' + this.eventId + ', seq=' + this.seq.toString() + ')';
  };
  protoOf(SyncAck).hashCode = function () {
    var result = getStringHashCode(this.eventId);
    result = imul(result, 31) + this.seq.hashCode() | 0;
    return result;
  };
  protoOf(SyncAck).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof SyncAck))
      return false;
    var tmp0_other_with_cast = other instanceof SyncAck ? other : THROW_CCE();
    if (!(this.eventId === tmp0_other_with_cast.eventId))
      return false;
    if (!this.seq.equals(tmp0_other_with_cast.seq))
      return false;
    return true;
  };
  function Companion_9() {
  }
  protoOf(Companion_9).v19 = function () {
    var tmp = getKClass(SyncEvent);
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_0 = [getKClass(ExamAdded), getKClass(ExamDeleted), getKClass(ExamEdited), getKClass(MonsterRenamed), getKClass(TaskAdded), getKClass(TaskCompleted), getKClass(TaskDeleted), getKClass(TaskEdited)];
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_1 = [$serializer_getInstance_13(), $serializer_getInstance_15(), $serializer_getInstance_14(), $serializer_getInstance_16(), $serializer_getInstance_9(), $serializer_getInstance_10(), $serializer_getInstance_12(), $serializer_getInstance_11()];
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$8 = [];
    return SealedClassSerializer_init_$Create$('com.cramagotchi.sync.SyncEvent', tmp, tmp_0, tmp_1, tmp$ret$8);
  };
  protoOf(Companion_9).t1d = function (typeParamsSerializers) {
    return this.v19();
  };
  var Companion_instance_10;
  function Companion_getInstance_9() {
    return Companion_instance_10;
  }
  function SyncEvent() {
  }
  function Companion_10() {
  }
  protoOf(Companion_10).v19 = function () {
    return $serializer_getInstance_9();
  };
  var Companion_instance_11;
  function Companion_getInstance_10() {
    return Companion_instance_11;
  }
  function $serializer_9() {
    $serializer_instance_9 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.sync.TaskAdded', this, 3);
    tmp0_serialDesc.fp('eventId', false);
    tmp0_serialDesc.fp('clientTs', false);
    tmp0_serialDesc.fp('task', false);
    this.v1d_1 = tmp0_serialDesc;
  }
  protoOf($serializer_9).w1d = function (encoder, value) {
    var tmp0_desc = this.v1d_1;
    var tmp1_output = encoder.qi(tmp0_desc);
    tmp1_output.fk(tmp0_desc, 0, value.x1d_1);
    tmp1_output.dk(tmp0_desc, 1, value.y1d_1);
    tmp1_output.hk(tmp0_desc, 2, $serializer_getInstance(), value.task);
    tmp1_output.ri(tmp0_desc);
  };
  protoOf($serializer_9).rf = function (encoder, value) {
    return this.w1d(encoder, value instanceof TaskAdded ? value : THROW_CCE());
  };
  protoOf($serializer_9).sf = function (decoder) {
    var tmp0_desc = this.v1d_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = 0.0;
    var tmp6_local2 = null;
    var tmp7_input = decoder.qi(tmp0_desc);
    if (tmp7_input.gj()) {
      tmp4_local0 = tmp7_input.aj(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp7_input.yi(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp7_input.cj(tmp0_desc, 2, $serializer_getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp7_input.hj(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp7_input.aj(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp7_input.yi(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp7_input.cj(tmp0_desc, 2, $serializer_getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp7_input.ri(tmp0_desc);
    return TaskAdded_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, null);
  };
  protoOf($serializer_9).qf = function () {
    return this.v1d_1;
  };
  protoOf($serializer_9).up = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer_getInstance(), DoubleSerializer_getInstance(), $serializer_getInstance()];
  };
  var $serializer_instance_9;
  function $serializer_getInstance_9() {
    if ($serializer_instance_9 == null)
      new $serializer_9();
    return $serializer_instance_9;
  }
  function TaskAdded_init_$Init$(seen0, eventId, clientTs, task, serializationConstructorMarker, $this) {
    if (!(7 === (7 & seen0))) {
      throwMissingFieldException(seen0, 7, $serializer_getInstance_9().v1d_1);
    }
    $this.x1d_1 = eventId;
    $this.y1d_1 = clientTs;
    $this.task = task;
    return $this;
  }
  function TaskAdded_init_$Create$(seen0, eventId, clientTs, task, serializationConstructorMarker) {
    return TaskAdded_init_$Init$(seen0, eventId, clientTs, task, serializationConstructorMarker, objectCreate(protoOf(TaskAdded)));
  }
  function TaskAdded(eventId, clientTs, task) {
    this.x1d_1 = eventId;
    this.y1d_1 = clientTs;
    this.task = task;
  }
  protoOf(TaskAdded).r1d = function () {
    return this.x1d_1;
  };
  protoOf(TaskAdded).u1d = function () {
    return this.y1d_1;
  };
  protoOf(TaskAdded).z1d = function () {
    return this.task;
  };
  protoOf(TaskAdded).yb = function () {
    return this.x1d_1;
  };
  protoOf(TaskAdded).zb = function () {
    return this.y1d_1;
  };
  protoOf(TaskAdded).i1a = function () {
    return this.task;
  };
  protoOf(TaskAdded).a1e = function (eventId, clientTs, task) {
    return new TaskAdded(eventId, clientTs, task);
  };
  protoOf(TaskAdded).copy = function (eventId, clientTs, task, $super) {
    eventId = eventId === VOID ? this.x1d_1 : eventId;
    clientTs = clientTs === VOID ? this.y1d_1 : clientTs;
    task = task === VOID ? this.task : task;
    return this.a1e(eventId, clientTs, task);
  };
  protoOf(TaskAdded).toString = function () {
    return 'TaskAdded(eventId=' + this.x1d_1 + ', clientTs=' + this.y1d_1 + ', task=' + this.task.toString() + ')';
  };
  protoOf(TaskAdded).hashCode = function () {
    var result = getStringHashCode(this.x1d_1);
    result = imul(result, 31) + getNumberHashCode(this.y1d_1) | 0;
    result = imul(result, 31) + this.task.hashCode() | 0;
    return result;
  };
  protoOf(TaskAdded).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof TaskAdded))
      return false;
    var tmp0_other_with_cast = other instanceof TaskAdded ? other : THROW_CCE();
    if (!(this.x1d_1 === tmp0_other_with_cast.x1d_1))
      return false;
    if (!equals(this.y1d_1, tmp0_other_with_cast.y1d_1))
      return false;
    if (!this.task.equals(tmp0_other_with_cast.task))
      return false;
    return true;
  };
  function Companion_11() {
  }
  protoOf(Companion_11).v19 = function () {
    return $serializer_getInstance_10();
  };
  var Companion_instance_12;
  function Companion_getInstance_11() {
    return Companion_instance_12;
  }
  function $serializer_10() {
    $serializer_instance_10 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.sync.TaskCompleted', this, 5);
    tmp0_serialDesc.fp('eventId', false);
    tmp0_serialDesc.fp('clientTs', false);
    tmp0_serialDesc.fp('taskId', false);
    tmp0_serialDesc.fp('awardedXp', false);
    tmp0_serialDesc.fp('completedAt', false);
    this.b1e_1 = tmp0_serialDesc;
  }
  protoOf($serializer_10).c1e = function (encoder, value) {
    var tmp0_desc = this.b1e_1;
    var tmp1_output = encoder.qi(tmp0_desc);
    tmp1_output.fk(tmp0_desc, 0, value.d1e_1);
    tmp1_output.dk(tmp0_desc, 1, value.e1e_1);
    tmp1_output.fk(tmp0_desc, 2, value.taskId);
    tmp1_output.ak(tmp0_desc, 3, value.awardedXp);
    tmp1_output.dk(tmp0_desc, 4, value.completedAt);
    tmp1_output.ri(tmp0_desc);
  };
  protoOf($serializer_10).rf = function (encoder, value) {
    return this.c1e(encoder, value instanceof TaskCompleted ? value : THROW_CCE());
  };
  protoOf($serializer_10).sf = function (decoder) {
    var tmp0_desc = this.b1e_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = 0.0;
    var tmp6_local2 = null;
    var tmp7_local3 = 0;
    var tmp8_local4 = 0.0;
    var tmp9_input = decoder.qi(tmp0_desc);
    if (tmp9_input.gj()) {
      tmp4_local0 = tmp9_input.aj(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp9_input.yi(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp9_input.aj(tmp0_desc, 2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp9_input.vi(tmp0_desc, 3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp9_input.yi(tmp0_desc, 4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp9_input.hj(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp9_input.aj(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp9_input.yi(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp9_input.aj(tmp0_desc, 2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp9_input.vi(tmp0_desc, 3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp9_input.yi(tmp0_desc, 4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp9_input.ri(tmp0_desc);
    return TaskCompleted_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, null);
  };
  protoOf($serializer_10).qf = function () {
    return this.b1e_1;
  };
  protoOf($serializer_10).up = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer_getInstance(), DoubleSerializer_getInstance(), StringSerializer_getInstance(), IntSerializer_getInstance(), DoubleSerializer_getInstance()];
  };
  var $serializer_instance_10;
  function $serializer_getInstance_10() {
    if ($serializer_instance_10 == null)
      new $serializer_10();
    return $serializer_instance_10;
  }
  function TaskCompleted_init_$Init$(seen0, eventId, clientTs, taskId, awardedXp, completedAt, serializationConstructorMarker, $this) {
    if (!(31 === (31 & seen0))) {
      throwMissingFieldException(seen0, 31, $serializer_getInstance_10().b1e_1);
    }
    $this.d1e_1 = eventId;
    $this.e1e_1 = clientTs;
    $this.taskId = taskId;
    $this.awardedXp = awardedXp;
    $this.completedAt = completedAt;
    return $this;
  }
  function TaskCompleted_init_$Create$(seen0, eventId, clientTs, taskId, awardedXp, completedAt, serializationConstructorMarker) {
    return TaskCompleted_init_$Init$(seen0, eventId, clientTs, taskId, awardedXp, completedAt, serializationConstructorMarker, objectCreate(protoOf(TaskCompleted)));
  }
  function TaskCompleted(eventId, clientTs, taskId, awardedXp, completedAt) {
    this.d1e_1 = eventId;
    this.e1e_1 = clientTs;
    this.taskId = taskId;
    this.awardedXp = awardedXp;
    this.completedAt = completedAt;
  }
  protoOf(TaskCompleted).r1d = function () {
    return this.d1e_1;
  };
  protoOf(TaskCompleted).u1d = function () {
    return this.e1e_1;
  };
  protoOf(TaskCompleted).f1e = function () {
    return this.taskId;
  };
  protoOf(TaskCompleted).g1a = function () {
    return this.awardedXp;
  };
  protoOf(TaskCompleted).e1a = function () {
    return this.completedAt;
  };
  protoOf(TaskCompleted).yb = function () {
    return this.d1e_1;
  };
  protoOf(TaskCompleted).zb = function () {
    return this.e1e_1;
  };
  protoOf(TaskCompleted).i1a = function () {
    return this.taskId;
  };
  protoOf(TaskCompleted).j1a = function () {
    return this.awardedXp;
  };
  protoOf(TaskCompleted).k1a = function () {
    return this.completedAt;
  };
  protoOf(TaskCompleted).g1e = function (eventId, clientTs, taskId, awardedXp, completedAt) {
    return new TaskCompleted(eventId, clientTs, taskId, awardedXp, completedAt);
  };
  protoOf(TaskCompleted).copy = function (eventId, clientTs, taskId, awardedXp, completedAt, $super) {
    eventId = eventId === VOID ? this.d1e_1 : eventId;
    clientTs = clientTs === VOID ? this.e1e_1 : clientTs;
    taskId = taskId === VOID ? this.taskId : taskId;
    awardedXp = awardedXp === VOID ? this.awardedXp : awardedXp;
    completedAt = completedAt === VOID ? this.completedAt : completedAt;
    return this.g1e(eventId, clientTs, taskId, awardedXp, completedAt);
  };
  protoOf(TaskCompleted).toString = function () {
    return 'TaskCompleted(eventId=' + this.d1e_1 + ', clientTs=' + this.e1e_1 + ', taskId=' + this.taskId + ', awardedXp=' + this.awardedXp + ', completedAt=' + this.completedAt + ')';
  };
  protoOf(TaskCompleted).hashCode = function () {
    var result = getStringHashCode(this.d1e_1);
    result = imul(result, 31) + getNumberHashCode(this.e1e_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.taskId) | 0;
    result = imul(result, 31) + this.awardedXp | 0;
    result = imul(result, 31) + getNumberHashCode(this.completedAt) | 0;
    return result;
  };
  protoOf(TaskCompleted).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof TaskCompleted))
      return false;
    var tmp0_other_with_cast = other instanceof TaskCompleted ? other : THROW_CCE();
    if (!(this.d1e_1 === tmp0_other_with_cast.d1e_1))
      return false;
    if (!equals(this.e1e_1, tmp0_other_with_cast.e1e_1))
      return false;
    if (!(this.taskId === tmp0_other_with_cast.taskId))
      return false;
    if (!(this.awardedXp === tmp0_other_with_cast.awardedXp))
      return false;
    if (!equals(this.completedAt, tmp0_other_with_cast.completedAt))
      return false;
    return true;
  };
  function Companion_12() {
  }
  protoOf(Companion_12).v19 = function () {
    return $serializer_getInstance_11();
  };
  var Companion_instance_13;
  function Companion_getInstance_12() {
    return Companion_instance_13;
  }
  function $serializer_11() {
    $serializer_instance_11 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.sync.TaskEdited', this, 3);
    tmp0_serialDesc.fp('eventId', false);
    tmp0_serialDesc.fp('clientTs', false);
    tmp0_serialDesc.fp('task', false);
    this.h1e_1 = tmp0_serialDesc;
  }
  protoOf($serializer_11).i1e = function (encoder, value) {
    var tmp0_desc = this.h1e_1;
    var tmp1_output = encoder.qi(tmp0_desc);
    tmp1_output.fk(tmp0_desc, 0, value.j1e_1);
    tmp1_output.dk(tmp0_desc, 1, value.k1e_1);
    tmp1_output.hk(tmp0_desc, 2, $serializer_getInstance(), value.task);
    tmp1_output.ri(tmp0_desc);
  };
  protoOf($serializer_11).rf = function (encoder, value) {
    return this.i1e(encoder, value instanceof TaskEdited ? value : THROW_CCE());
  };
  protoOf($serializer_11).sf = function (decoder) {
    var tmp0_desc = this.h1e_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = 0.0;
    var tmp6_local2 = null;
    var tmp7_input = decoder.qi(tmp0_desc);
    if (tmp7_input.gj()) {
      tmp4_local0 = tmp7_input.aj(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp7_input.yi(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp7_input.cj(tmp0_desc, 2, $serializer_getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp7_input.hj(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp7_input.aj(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp7_input.yi(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp7_input.cj(tmp0_desc, 2, $serializer_getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp7_input.ri(tmp0_desc);
    return TaskEdited_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, null);
  };
  protoOf($serializer_11).qf = function () {
    return this.h1e_1;
  };
  protoOf($serializer_11).up = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer_getInstance(), DoubleSerializer_getInstance(), $serializer_getInstance()];
  };
  var $serializer_instance_11;
  function $serializer_getInstance_11() {
    if ($serializer_instance_11 == null)
      new $serializer_11();
    return $serializer_instance_11;
  }
  function TaskEdited_init_$Init$(seen0, eventId, clientTs, task, serializationConstructorMarker, $this) {
    if (!(7 === (7 & seen0))) {
      throwMissingFieldException(seen0, 7, $serializer_getInstance_11().h1e_1);
    }
    $this.j1e_1 = eventId;
    $this.k1e_1 = clientTs;
    $this.task = task;
    return $this;
  }
  function TaskEdited_init_$Create$(seen0, eventId, clientTs, task, serializationConstructorMarker) {
    return TaskEdited_init_$Init$(seen0, eventId, clientTs, task, serializationConstructorMarker, objectCreate(protoOf(TaskEdited)));
  }
  function TaskEdited(eventId, clientTs, task) {
    this.j1e_1 = eventId;
    this.k1e_1 = clientTs;
    this.task = task;
  }
  protoOf(TaskEdited).r1d = function () {
    return this.j1e_1;
  };
  protoOf(TaskEdited).u1d = function () {
    return this.k1e_1;
  };
  protoOf(TaskEdited).z1d = function () {
    return this.task;
  };
  protoOf(TaskEdited).yb = function () {
    return this.j1e_1;
  };
  protoOf(TaskEdited).zb = function () {
    return this.k1e_1;
  };
  protoOf(TaskEdited).i1a = function () {
    return this.task;
  };
  protoOf(TaskEdited).a1e = function (eventId, clientTs, task) {
    return new TaskEdited(eventId, clientTs, task);
  };
  protoOf(TaskEdited).copy = function (eventId, clientTs, task, $super) {
    eventId = eventId === VOID ? this.j1e_1 : eventId;
    clientTs = clientTs === VOID ? this.k1e_1 : clientTs;
    task = task === VOID ? this.task : task;
    return this.a1e(eventId, clientTs, task);
  };
  protoOf(TaskEdited).toString = function () {
    return 'TaskEdited(eventId=' + this.j1e_1 + ', clientTs=' + this.k1e_1 + ', task=' + this.task.toString() + ')';
  };
  protoOf(TaskEdited).hashCode = function () {
    var result = getStringHashCode(this.j1e_1);
    result = imul(result, 31) + getNumberHashCode(this.k1e_1) | 0;
    result = imul(result, 31) + this.task.hashCode() | 0;
    return result;
  };
  protoOf(TaskEdited).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof TaskEdited))
      return false;
    var tmp0_other_with_cast = other instanceof TaskEdited ? other : THROW_CCE();
    if (!(this.j1e_1 === tmp0_other_with_cast.j1e_1))
      return false;
    if (!equals(this.k1e_1, tmp0_other_with_cast.k1e_1))
      return false;
    if (!this.task.equals(tmp0_other_with_cast.task))
      return false;
    return true;
  };
  function Companion_13() {
  }
  protoOf(Companion_13).v19 = function () {
    return $serializer_getInstance_12();
  };
  var Companion_instance_14;
  function Companion_getInstance_13() {
    return Companion_instance_14;
  }
  function $serializer_12() {
    $serializer_instance_12 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.sync.TaskDeleted', this, 3);
    tmp0_serialDesc.fp('eventId', false);
    tmp0_serialDesc.fp('clientTs', false);
    tmp0_serialDesc.fp('taskId', false);
    this.l1e_1 = tmp0_serialDesc;
  }
  protoOf($serializer_12).m1e = function (encoder, value) {
    var tmp0_desc = this.l1e_1;
    var tmp1_output = encoder.qi(tmp0_desc);
    tmp1_output.fk(tmp0_desc, 0, value.n1e_1);
    tmp1_output.dk(tmp0_desc, 1, value.o1e_1);
    tmp1_output.fk(tmp0_desc, 2, value.taskId);
    tmp1_output.ri(tmp0_desc);
  };
  protoOf($serializer_12).rf = function (encoder, value) {
    return this.m1e(encoder, value instanceof TaskDeleted ? value : THROW_CCE());
  };
  protoOf($serializer_12).sf = function (decoder) {
    var tmp0_desc = this.l1e_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = 0.0;
    var tmp6_local2 = null;
    var tmp7_input = decoder.qi(tmp0_desc);
    if (tmp7_input.gj()) {
      tmp4_local0 = tmp7_input.aj(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp7_input.yi(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp7_input.aj(tmp0_desc, 2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp7_input.hj(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp7_input.aj(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp7_input.yi(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp7_input.aj(tmp0_desc, 2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp7_input.ri(tmp0_desc);
    return TaskDeleted_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, null);
  };
  protoOf($serializer_12).qf = function () {
    return this.l1e_1;
  };
  protoOf($serializer_12).up = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer_getInstance(), DoubleSerializer_getInstance(), StringSerializer_getInstance()];
  };
  var $serializer_instance_12;
  function $serializer_getInstance_12() {
    if ($serializer_instance_12 == null)
      new $serializer_12();
    return $serializer_instance_12;
  }
  function TaskDeleted_init_$Init$(seen0, eventId, clientTs, taskId, serializationConstructorMarker, $this) {
    if (!(7 === (7 & seen0))) {
      throwMissingFieldException(seen0, 7, $serializer_getInstance_12().l1e_1);
    }
    $this.n1e_1 = eventId;
    $this.o1e_1 = clientTs;
    $this.taskId = taskId;
    return $this;
  }
  function TaskDeleted_init_$Create$(seen0, eventId, clientTs, taskId, serializationConstructorMarker) {
    return TaskDeleted_init_$Init$(seen0, eventId, clientTs, taskId, serializationConstructorMarker, objectCreate(protoOf(TaskDeleted)));
  }
  function TaskDeleted(eventId, clientTs, taskId) {
    this.n1e_1 = eventId;
    this.o1e_1 = clientTs;
    this.taskId = taskId;
  }
  protoOf(TaskDeleted).r1d = function () {
    return this.n1e_1;
  };
  protoOf(TaskDeleted).u1d = function () {
    return this.o1e_1;
  };
  protoOf(TaskDeleted).f1e = function () {
    return this.taskId;
  };
  protoOf(TaskDeleted).yb = function () {
    return this.n1e_1;
  };
  protoOf(TaskDeleted).zb = function () {
    return this.o1e_1;
  };
  protoOf(TaskDeleted).i1a = function () {
    return this.taskId;
  };
  protoOf(TaskDeleted).p1e = function (eventId, clientTs, taskId) {
    return new TaskDeleted(eventId, clientTs, taskId);
  };
  protoOf(TaskDeleted).copy = function (eventId, clientTs, taskId, $super) {
    eventId = eventId === VOID ? this.n1e_1 : eventId;
    clientTs = clientTs === VOID ? this.o1e_1 : clientTs;
    taskId = taskId === VOID ? this.taskId : taskId;
    return this.p1e(eventId, clientTs, taskId);
  };
  protoOf(TaskDeleted).toString = function () {
    return 'TaskDeleted(eventId=' + this.n1e_1 + ', clientTs=' + this.o1e_1 + ', taskId=' + this.taskId + ')';
  };
  protoOf(TaskDeleted).hashCode = function () {
    var result = getStringHashCode(this.n1e_1);
    result = imul(result, 31) + getNumberHashCode(this.o1e_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.taskId) | 0;
    return result;
  };
  protoOf(TaskDeleted).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof TaskDeleted))
      return false;
    var tmp0_other_with_cast = other instanceof TaskDeleted ? other : THROW_CCE();
    if (!(this.n1e_1 === tmp0_other_with_cast.n1e_1))
      return false;
    if (!equals(this.o1e_1, tmp0_other_with_cast.o1e_1))
      return false;
    if (!(this.taskId === tmp0_other_with_cast.taskId))
      return false;
    return true;
  };
  function Companion_14() {
  }
  protoOf(Companion_14).v19 = function () {
    return $serializer_getInstance_13();
  };
  var Companion_instance_15;
  function Companion_getInstance_14() {
    return Companion_instance_15;
  }
  function $serializer_13() {
    $serializer_instance_13 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.sync.ExamAdded', this, 3);
    tmp0_serialDesc.fp('eventId', false);
    tmp0_serialDesc.fp('clientTs', false);
    tmp0_serialDesc.fp('exam', false);
    this.q1e_1 = tmp0_serialDesc;
  }
  protoOf($serializer_13).r1e = function (encoder, value) {
    var tmp0_desc = this.q1e_1;
    var tmp1_output = encoder.qi(tmp0_desc);
    tmp1_output.fk(tmp0_desc, 0, value.s1e_1);
    tmp1_output.dk(tmp0_desc, 1, value.t1e_1);
    tmp1_output.hk(tmp0_desc, 2, $serializer_getInstance_0(), value.exam);
    tmp1_output.ri(tmp0_desc);
  };
  protoOf($serializer_13).rf = function (encoder, value) {
    return this.r1e(encoder, value instanceof ExamAdded ? value : THROW_CCE());
  };
  protoOf($serializer_13).sf = function (decoder) {
    var tmp0_desc = this.q1e_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = 0.0;
    var tmp6_local2 = null;
    var tmp7_input = decoder.qi(tmp0_desc);
    if (tmp7_input.gj()) {
      tmp4_local0 = tmp7_input.aj(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp7_input.yi(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp7_input.cj(tmp0_desc, 2, $serializer_getInstance_0(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp7_input.hj(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp7_input.aj(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp7_input.yi(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp7_input.cj(tmp0_desc, 2, $serializer_getInstance_0(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp7_input.ri(tmp0_desc);
    return ExamAdded_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, null);
  };
  protoOf($serializer_13).qf = function () {
    return this.q1e_1;
  };
  protoOf($serializer_13).up = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer_getInstance(), DoubleSerializer_getInstance(), $serializer_getInstance_0()];
  };
  var $serializer_instance_13;
  function $serializer_getInstance_13() {
    if ($serializer_instance_13 == null)
      new $serializer_13();
    return $serializer_instance_13;
  }
  function ExamAdded_init_$Init$(seen0, eventId, clientTs, exam, serializationConstructorMarker, $this) {
    if (!(7 === (7 & seen0))) {
      throwMissingFieldException(seen0, 7, $serializer_getInstance_13().q1e_1);
    }
    $this.s1e_1 = eventId;
    $this.t1e_1 = clientTs;
    $this.exam = exam;
    return $this;
  }
  function ExamAdded_init_$Create$(seen0, eventId, clientTs, exam, serializationConstructorMarker) {
    return ExamAdded_init_$Init$(seen0, eventId, clientTs, exam, serializationConstructorMarker, objectCreate(protoOf(ExamAdded)));
  }
  function ExamAdded(eventId, clientTs, exam) {
    this.s1e_1 = eventId;
    this.t1e_1 = clientTs;
    this.exam = exam;
  }
  protoOf(ExamAdded).r1d = function () {
    return this.s1e_1;
  };
  protoOf(ExamAdded).u1d = function () {
    return this.t1e_1;
  };
  protoOf(ExamAdded).u1e = function () {
    return this.exam;
  };
  protoOf(ExamAdded).yb = function () {
    return this.s1e_1;
  };
  protoOf(ExamAdded).zb = function () {
    return this.t1e_1;
  };
  protoOf(ExamAdded).i1a = function () {
    return this.exam;
  };
  protoOf(ExamAdded).v1e = function (eventId, clientTs, exam) {
    return new ExamAdded(eventId, clientTs, exam);
  };
  protoOf(ExamAdded).copy = function (eventId, clientTs, exam, $super) {
    eventId = eventId === VOID ? this.s1e_1 : eventId;
    clientTs = clientTs === VOID ? this.t1e_1 : clientTs;
    exam = exam === VOID ? this.exam : exam;
    return this.v1e(eventId, clientTs, exam);
  };
  protoOf(ExamAdded).toString = function () {
    return 'ExamAdded(eventId=' + this.s1e_1 + ', clientTs=' + this.t1e_1 + ', exam=' + this.exam.toString() + ')';
  };
  protoOf(ExamAdded).hashCode = function () {
    var result = getStringHashCode(this.s1e_1);
    result = imul(result, 31) + getNumberHashCode(this.t1e_1) | 0;
    result = imul(result, 31) + this.exam.hashCode() | 0;
    return result;
  };
  protoOf(ExamAdded).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ExamAdded))
      return false;
    var tmp0_other_with_cast = other instanceof ExamAdded ? other : THROW_CCE();
    if (!(this.s1e_1 === tmp0_other_with_cast.s1e_1))
      return false;
    if (!equals(this.t1e_1, tmp0_other_with_cast.t1e_1))
      return false;
    if (!this.exam.equals(tmp0_other_with_cast.exam))
      return false;
    return true;
  };
  function Companion_15() {
  }
  protoOf(Companion_15).v19 = function () {
    return $serializer_getInstance_14();
  };
  var Companion_instance_16;
  function Companion_getInstance_15() {
    return Companion_instance_16;
  }
  function $serializer_14() {
    $serializer_instance_14 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.sync.ExamEdited', this, 3);
    tmp0_serialDesc.fp('eventId', false);
    tmp0_serialDesc.fp('clientTs', false);
    tmp0_serialDesc.fp('exam', false);
    this.w1e_1 = tmp0_serialDesc;
  }
  protoOf($serializer_14).x1e = function (encoder, value) {
    var tmp0_desc = this.w1e_1;
    var tmp1_output = encoder.qi(tmp0_desc);
    tmp1_output.fk(tmp0_desc, 0, value.y1e_1);
    tmp1_output.dk(tmp0_desc, 1, value.z1e_1);
    tmp1_output.hk(tmp0_desc, 2, $serializer_getInstance_0(), value.exam);
    tmp1_output.ri(tmp0_desc);
  };
  protoOf($serializer_14).rf = function (encoder, value) {
    return this.x1e(encoder, value instanceof ExamEdited ? value : THROW_CCE());
  };
  protoOf($serializer_14).sf = function (decoder) {
    var tmp0_desc = this.w1e_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = 0.0;
    var tmp6_local2 = null;
    var tmp7_input = decoder.qi(tmp0_desc);
    if (tmp7_input.gj()) {
      tmp4_local0 = tmp7_input.aj(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp7_input.yi(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp7_input.cj(tmp0_desc, 2, $serializer_getInstance_0(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp7_input.hj(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp7_input.aj(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp7_input.yi(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp7_input.cj(tmp0_desc, 2, $serializer_getInstance_0(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp7_input.ri(tmp0_desc);
    return ExamEdited_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, null);
  };
  protoOf($serializer_14).qf = function () {
    return this.w1e_1;
  };
  protoOf($serializer_14).up = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer_getInstance(), DoubleSerializer_getInstance(), $serializer_getInstance_0()];
  };
  var $serializer_instance_14;
  function $serializer_getInstance_14() {
    if ($serializer_instance_14 == null)
      new $serializer_14();
    return $serializer_instance_14;
  }
  function ExamEdited_init_$Init$(seen0, eventId, clientTs, exam, serializationConstructorMarker, $this) {
    if (!(7 === (7 & seen0))) {
      throwMissingFieldException(seen0, 7, $serializer_getInstance_14().w1e_1);
    }
    $this.y1e_1 = eventId;
    $this.z1e_1 = clientTs;
    $this.exam = exam;
    return $this;
  }
  function ExamEdited_init_$Create$(seen0, eventId, clientTs, exam, serializationConstructorMarker) {
    return ExamEdited_init_$Init$(seen0, eventId, clientTs, exam, serializationConstructorMarker, objectCreate(protoOf(ExamEdited)));
  }
  function ExamEdited(eventId, clientTs, exam) {
    this.y1e_1 = eventId;
    this.z1e_1 = clientTs;
    this.exam = exam;
  }
  protoOf(ExamEdited).r1d = function () {
    return this.y1e_1;
  };
  protoOf(ExamEdited).u1d = function () {
    return this.z1e_1;
  };
  protoOf(ExamEdited).u1e = function () {
    return this.exam;
  };
  protoOf(ExamEdited).yb = function () {
    return this.y1e_1;
  };
  protoOf(ExamEdited).zb = function () {
    return this.z1e_1;
  };
  protoOf(ExamEdited).i1a = function () {
    return this.exam;
  };
  protoOf(ExamEdited).v1e = function (eventId, clientTs, exam) {
    return new ExamEdited(eventId, clientTs, exam);
  };
  protoOf(ExamEdited).copy = function (eventId, clientTs, exam, $super) {
    eventId = eventId === VOID ? this.y1e_1 : eventId;
    clientTs = clientTs === VOID ? this.z1e_1 : clientTs;
    exam = exam === VOID ? this.exam : exam;
    return this.v1e(eventId, clientTs, exam);
  };
  protoOf(ExamEdited).toString = function () {
    return 'ExamEdited(eventId=' + this.y1e_1 + ', clientTs=' + this.z1e_1 + ', exam=' + this.exam.toString() + ')';
  };
  protoOf(ExamEdited).hashCode = function () {
    var result = getStringHashCode(this.y1e_1);
    result = imul(result, 31) + getNumberHashCode(this.z1e_1) | 0;
    result = imul(result, 31) + this.exam.hashCode() | 0;
    return result;
  };
  protoOf(ExamEdited).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ExamEdited))
      return false;
    var tmp0_other_with_cast = other instanceof ExamEdited ? other : THROW_CCE();
    if (!(this.y1e_1 === tmp0_other_with_cast.y1e_1))
      return false;
    if (!equals(this.z1e_1, tmp0_other_with_cast.z1e_1))
      return false;
    if (!this.exam.equals(tmp0_other_with_cast.exam))
      return false;
    return true;
  };
  function Companion_16() {
  }
  protoOf(Companion_16).v19 = function () {
    return $serializer_getInstance_15();
  };
  var Companion_instance_17;
  function Companion_getInstance_16() {
    return Companion_instance_17;
  }
  function $serializer_15() {
    $serializer_instance_15 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.sync.ExamDeleted', this, 5);
    tmp0_serialDesc.fp('eventId', false);
    tmp0_serialDesc.fp('clientTs', false);
    tmp0_serialDesc.fp('examId', false);
    tmp0_serialDesc.fp('awardedXp', true);
    tmp0_serialDesc.fp('finishedAt', true);
    this.a1f_1 = tmp0_serialDesc;
  }
  protoOf($serializer_15).b1f = function (encoder, value) {
    var tmp0_desc = this.a1f_1;
    var tmp1_output = encoder.qi(tmp0_desc);
    tmp1_output.fk(tmp0_desc, 0, value.c1f_1);
    tmp1_output.dk(tmp0_desc, 1, value.d1f_1);
    tmp1_output.fk(tmp0_desc, 2, value.examId);
    if (tmp1_output.nk(tmp0_desc, 3) ? true : !(value.awardedXp == null)) {
      tmp1_output.jk(tmp0_desc, 3, IntSerializer_getInstance(), value.awardedXp);
    }
    if (tmp1_output.nk(tmp0_desc, 4) ? true : !(value.finishedAt == null)) {
      tmp1_output.jk(tmp0_desc, 4, DoubleSerializer_getInstance(), value.finishedAt);
    }
    tmp1_output.ri(tmp0_desc);
  };
  protoOf($serializer_15).rf = function (encoder, value) {
    return this.b1f(encoder, value instanceof ExamDeleted ? value : THROW_CCE());
  };
  protoOf($serializer_15).sf = function (decoder) {
    var tmp0_desc = this.a1f_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = 0.0;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_input = decoder.qi(tmp0_desc);
    if (tmp9_input.gj()) {
      tmp4_local0 = tmp9_input.aj(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp9_input.yi(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp9_input.aj(tmp0_desc, 2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp9_input.ej(tmp0_desc, 3, IntSerializer_getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp9_input.ej(tmp0_desc, 4, DoubleSerializer_getInstance(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp9_input.hj(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp9_input.aj(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp9_input.yi(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp9_input.aj(tmp0_desc, 2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp9_input.ej(tmp0_desc, 3, IntSerializer_getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp9_input.ej(tmp0_desc, 4, DoubleSerializer_getInstance(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp9_input.ri(tmp0_desc);
    return ExamDeleted_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, null);
  };
  protoOf($serializer_15).qf = function () {
    return this.a1f_1;
  };
  protoOf($serializer_15).up = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer_getInstance(), DoubleSerializer_getInstance(), StringSerializer_getInstance(), get_nullable(IntSerializer_getInstance()), get_nullable(DoubleSerializer_getInstance())];
  };
  var $serializer_instance_15;
  function $serializer_getInstance_15() {
    if ($serializer_instance_15 == null)
      new $serializer_15();
    return $serializer_instance_15;
  }
  function ExamDeleted_init_$Init$(seen0, eventId, clientTs, examId, awardedXp, finishedAt, serializationConstructorMarker, $this) {
    if (!(7 === (7 & seen0))) {
      throwMissingFieldException(seen0, 7, $serializer_getInstance_15().a1f_1);
    }
    $this.c1f_1 = eventId;
    $this.d1f_1 = clientTs;
    $this.examId = examId;
    if (0 === (seen0 & 8))
      $this.awardedXp = null;
    else
      $this.awardedXp = awardedXp;
    if (0 === (seen0 & 16))
      $this.finishedAt = null;
    else
      $this.finishedAt = finishedAt;
    return $this;
  }
  function ExamDeleted_init_$Create$(seen0, eventId, clientTs, examId, awardedXp, finishedAt, serializationConstructorMarker) {
    return ExamDeleted_init_$Init$(seen0, eventId, clientTs, examId, awardedXp, finishedAt, serializationConstructorMarker, objectCreate(protoOf(ExamDeleted)));
  }
  function ExamDeleted(eventId, clientTs, examId, awardedXp, finishedAt) {
    awardedXp = awardedXp === VOID ? null : awardedXp;
    finishedAt = finishedAt === VOID ? null : finishedAt;
    this.c1f_1 = eventId;
    this.d1f_1 = clientTs;
    this.examId = examId;
    this.awardedXp = awardedXp;
    this.finishedAt = finishedAt;
  }
  protoOf(ExamDeleted).r1d = function () {
    return this.c1f_1;
  };
  protoOf(ExamDeleted).u1d = function () {
    return this.d1f_1;
  };
  protoOf(ExamDeleted).e1f = function () {
    return this.examId;
  };
  protoOf(ExamDeleted).g1a = function () {
    return this.awardedXp;
  };
  protoOf(ExamDeleted).f1f = function () {
    return this.finishedAt;
  };
  protoOf(ExamDeleted).yb = function () {
    return this.c1f_1;
  };
  protoOf(ExamDeleted).zb = function () {
    return this.d1f_1;
  };
  protoOf(ExamDeleted).i1a = function () {
    return this.examId;
  };
  protoOf(ExamDeleted).j1a = function () {
    return this.awardedXp;
  };
  protoOf(ExamDeleted).k1a = function () {
    return this.finishedAt;
  };
  protoOf(ExamDeleted).g1f = function (eventId, clientTs, examId, awardedXp, finishedAt) {
    return new ExamDeleted(eventId, clientTs, examId, awardedXp, finishedAt);
  };
  protoOf(ExamDeleted).copy = function (eventId, clientTs, examId, awardedXp, finishedAt, $super) {
    eventId = eventId === VOID ? this.c1f_1 : eventId;
    clientTs = clientTs === VOID ? this.d1f_1 : clientTs;
    examId = examId === VOID ? this.examId : examId;
    awardedXp = awardedXp === VOID ? this.awardedXp : awardedXp;
    finishedAt = finishedAt === VOID ? this.finishedAt : finishedAt;
    return this.g1f(eventId, clientTs, examId, awardedXp, finishedAt);
  };
  protoOf(ExamDeleted).toString = function () {
    return 'ExamDeleted(eventId=' + this.c1f_1 + ', clientTs=' + this.d1f_1 + ', examId=' + this.examId + ', awardedXp=' + this.awardedXp + ', finishedAt=' + this.finishedAt + ')';
  };
  protoOf(ExamDeleted).hashCode = function () {
    var result = getStringHashCode(this.c1f_1);
    result = imul(result, 31) + getNumberHashCode(this.d1f_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.examId) | 0;
    result = imul(result, 31) + (this.awardedXp == null ? 0 : this.awardedXp) | 0;
    result = imul(result, 31) + (this.finishedAt == null ? 0 : getNumberHashCode(this.finishedAt)) | 0;
    return result;
  };
  protoOf(ExamDeleted).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ExamDeleted))
      return false;
    var tmp0_other_with_cast = other instanceof ExamDeleted ? other : THROW_CCE();
    if (!(this.c1f_1 === tmp0_other_with_cast.c1f_1))
      return false;
    if (!equals(this.d1f_1, tmp0_other_with_cast.d1f_1))
      return false;
    if (!(this.examId === tmp0_other_with_cast.examId))
      return false;
    if (!(this.awardedXp == tmp0_other_with_cast.awardedXp))
      return false;
    if (!equals(this.finishedAt, tmp0_other_with_cast.finishedAt))
      return false;
    return true;
  };
  function Companion_17() {
  }
  protoOf(Companion_17).v19 = function () {
    return $serializer_getInstance_16();
  };
  var Companion_instance_18;
  function Companion_getInstance_17() {
    return Companion_instance_18;
  }
  function $serializer_16() {
    $serializer_instance_16 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.sync.MonsterRenamed', this, 3);
    tmp0_serialDesc.fp('eventId', false);
    tmp0_serialDesc.fp('clientTs', false);
    tmp0_serialDesc.fp('name', false);
    this.h1f_1 = tmp0_serialDesc;
  }
  protoOf($serializer_16).i1f = function (encoder, value) {
    var tmp0_desc = this.h1f_1;
    var tmp1_output = encoder.qi(tmp0_desc);
    tmp1_output.fk(tmp0_desc, 0, value.j1f_1);
    tmp1_output.dk(tmp0_desc, 1, value.k1f_1);
    tmp1_output.fk(tmp0_desc, 2, value.name);
    tmp1_output.ri(tmp0_desc);
  };
  protoOf($serializer_16).rf = function (encoder, value) {
    return this.i1f(encoder, value instanceof MonsterRenamed ? value : THROW_CCE());
  };
  protoOf($serializer_16).sf = function (decoder) {
    var tmp0_desc = this.h1f_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = 0.0;
    var tmp6_local2 = null;
    var tmp7_input = decoder.qi(tmp0_desc);
    if (tmp7_input.gj()) {
      tmp4_local0 = tmp7_input.aj(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp7_input.yi(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp7_input.aj(tmp0_desc, 2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp7_input.hj(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp7_input.aj(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp7_input.yi(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp7_input.aj(tmp0_desc, 2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp7_input.ri(tmp0_desc);
    return MonsterRenamed_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, null);
  };
  protoOf($serializer_16).qf = function () {
    return this.h1f_1;
  };
  protoOf($serializer_16).up = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer_getInstance(), DoubleSerializer_getInstance(), StringSerializer_getInstance()];
  };
  var $serializer_instance_16;
  function $serializer_getInstance_16() {
    if ($serializer_instance_16 == null)
      new $serializer_16();
    return $serializer_instance_16;
  }
  function MonsterRenamed_init_$Init$(seen0, eventId, clientTs, name, serializationConstructorMarker, $this) {
    if (!(7 === (7 & seen0))) {
      throwMissingFieldException(seen0, 7, $serializer_getInstance_16().h1f_1);
    }
    $this.j1f_1 = eventId;
    $this.k1f_1 = clientTs;
    $this.name = name;
    return $this;
  }
  function MonsterRenamed_init_$Create$(seen0, eventId, clientTs, name, serializationConstructorMarker) {
    return MonsterRenamed_init_$Init$(seen0, eventId, clientTs, name, serializationConstructorMarker, objectCreate(protoOf(MonsterRenamed)));
  }
  function MonsterRenamed(eventId, clientTs, name) {
    this.j1f_1 = eventId;
    this.k1f_1 = clientTs;
    this.name = name;
  }
  protoOf(MonsterRenamed).r1d = function () {
    return this.j1f_1;
  };
  protoOf(MonsterRenamed).u1d = function () {
    return this.k1f_1;
  };
  protoOf(MonsterRenamed).f2 = function () {
    return this.name;
  };
  protoOf(MonsterRenamed).yb = function () {
    return this.j1f_1;
  };
  protoOf(MonsterRenamed).zb = function () {
    return this.k1f_1;
  };
  protoOf(MonsterRenamed).i1a = function () {
    return this.name;
  };
  protoOf(MonsterRenamed).p1e = function (eventId, clientTs, name) {
    return new MonsterRenamed(eventId, clientTs, name);
  };
  protoOf(MonsterRenamed).copy = function (eventId, clientTs, name, $super) {
    eventId = eventId === VOID ? this.j1f_1 : eventId;
    clientTs = clientTs === VOID ? this.k1f_1 : clientTs;
    name = name === VOID ? this.name : name;
    return this.p1e(eventId, clientTs, name);
  };
  protoOf(MonsterRenamed).toString = function () {
    return 'MonsterRenamed(eventId=' + this.j1f_1 + ', clientTs=' + this.k1f_1 + ', name=' + this.name + ')';
  };
  protoOf(MonsterRenamed).hashCode = function () {
    var result = getStringHashCode(this.j1f_1);
    result = imul(result, 31) + getNumberHashCode(this.k1f_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.name) | 0;
    return result;
  };
  protoOf(MonsterRenamed).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof MonsterRenamed))
      return false;
    var tmp0_other_with_cast = other instanceof MonsterRenamed ? other : THROW_CCE();
    if (!(this.j1f_1 === tmp0_other_with_cast.j1f_1))
      return false;
    if (!equals(this.k1f_1, tmp0_other_with_cast.k1f_1))
      return false;
    if (!(this.name === tmp0_other_with_cast.name))
      return false;
    return true;
  };
  function Companion_18() {
  }
  protoOf(Companion_18).v19 = function () {
    return $serializer_getInstance_17();
  };
  var Companion_instance_19;
  function Companion_getInstance_18() {
    return Companion_instance_19;
  }
  function $serializer_17() {
    $serializer_instance_17 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.sync.OutboxEntry', this, 2);
    tmp0_serialDesc.fp('seq', true);
    tmp0_serialDesc.fp('envelope', false);
    this.l1f_1 = tmp0_serialDesc;
  }
  protoOf($serializer_17).m1f = function (encoder, value) {
    var tmp0_desc = this.l1f_1;
    var tmp1_output = encoder.qi(tmp0_desc);
    if (tmp1_output.nk(tmp0_desc, 0) ? true : !(value.seq == null)) {
      tmp1_output.jk(tmp0_desc, 0, LongSerializer_getInstance(), value.seq);
    }
    tmp1_output.hk(tmp0_desc, 1, $serializer_getInstance_7(), value.envelope);
    tmp1_output.ri(tmp0_desc);
  };
  protoOf($serializer_17).rf = function (encoder, value) {
    return this.m1f(encoder, value instanceof OutboxEntry ? value : THROW_CCE());
  };
  protoOf($serializer_17).sf = function (decoder) {
    var tmp0_desc = this.l1f_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_input = decoder.qi(tmp0_desc);
    if (tmp6_input.gj()) {
      tmp4_local0 = tmp6_input.ej(tmp0_desc, 0, LongSerializer_getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp6_input.cj(tmp0_desc, 1, $serializer_getInstance_7(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp6_input.hj(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp6_input.ej(tmp0_desc, 0, LongSerializer_getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp6_input.cj(tmp0_desc, 1, $serializer_getInstance_7(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp6_input.ri(tmp0_desc);
    return OutboxEntry_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, null);
  };
  protoOf($serializer_17).qf = function () {
    return this.l1f_1;
  };
  protoOf($serializer_17).up = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(LongSerializer_getInstance()), $serializer_getInstance_7()];
  };
  var $serializer_instance_17;
  function $serializer_getInstance_17() {
    if ($serializer_instance_17 == null)
      new $serializer_17();
    return $serializer_instance_17;
  }
  function OutboxEntry_init_$Init$(seen0, seq, envelope, serializationConstructorMarker, $this) {
    if (!(2 === (2 & seen0))) {
      throwMissingFieldException(seen0, 2, $serializer_getInstance_17().l1f_1);
    }
    if (0 === (seen0 & 1))
      $this.seq = null;
    else
      $this.seq = seq;
    $this.envelope = envelope;
    return $this;
  }
  function OutboxEntry_init_$Create$(seen0, seq, envelope, serializationConstructorMarker) {
    return OutboxEntry_init_$Init$(seen0, seq, envelope, serializationConstructorMarker, objectCreate(protoOf(OutboxEntry)));
  }
  function OutboxEntry(seq, envelope) {
    seq = seq === VOID ? null : seq;
    this.seq = seq;
    this.envelope = envelope;
  }
  protoOf(OutboxEntry).m1d = function () {
    return this.seq;
  };
  protoOf(OutboxEntry).n1f = function () {
    return this.envelope;
  };
  protoOf(OutboxEntry).yb = function () {
    return this.seq;
  };
  protoOf(OutboxEntry).zb = function () {
    return this.envelope;
  };
  protoOf(OutboxEntry).o1f = function (seq, envelope) {
    return new OutboxEntry(seq, envelope);
  };
  protoOf(OutboxEntry).copy = function (seq, envelope, $super) {
    seq = seq === VOID ? this.seq : seq;
    envelope = envelope === VOID ? this.envelope : envelope;
    return this.o1f(seq, envelope);
  };
  protoOf(OutboxEntry).toString = function () {
    return 'OutboxEntry(seq=' + toString_0(this.seq) + ', envelope=' + this.envelope.toString() + ')';
  };
  protoOf(OutboxEntry).hashCode = function () {
    var result = this.seq == null ? 0 : this.seq.hashCode();
    result = imul(result, 31) + this.envelope.hashCode() | 0;
    return result;
  };
  protoOf(OutboxEntry).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof OutboxEntry))
      return false;
    var tmp0_other_with_cast = other instanceof OutboxEntry ? other : THROW_CCE();
    if (!equals(this.seq, tmp0_other_with_cast.seq))
      return false;
    if (!this.envelope.equals(tmp0_other_with_cast.envelope))
      return false;
    return true;
  };
  function SyncOutboxCodec$json$lambda($this$Json) {
    $this$Json.ly_1 = true;
    return Unit_instance;
  }
  function SyncOutboxCodec() {
    SyncOutboxCodec_instance = this;
    var tmp = this;
    tmp.p1f_1 = Json(VOID, SyncOutboxCodec$json$lambda);
    this.q1f_1 = ListSerializer(Companion_instance_19.v19());
  }
  protoOf(SyncOutboxCodec).serialize = function (entries) {
    return this.p1f_1.rx(this.q1f_1, entries);
  };
  protoOf(SyncOutboxCodec).deserialize = function (json) {
    var tmp;
    try {
      tmp = this.p1f_1.sx(this.q1f_1, json);
    } catch ($p) {
      var tmp_0;
      if ($p instanceof SerializationException) {
        var _unused_var__etf5q3 = $p;
        tmp_0 = emptyList();
      } else {
        if ($p instanceof IllegalArgumentException) {
          var _unused_var__etf5q3_0 = $p;
          tmp_0 = emptyList();
        } else {
          throw $p;
        }
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(SyncOutboxCodec).serializeArray = function (entries) {
    return this.serialize(toList_0(entries));
  };
  protoOf(SyncOutboxCodec).deserializeArray = function (json) {
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_0 = this.deserialize(json);
    return copyToArray(this_0);
  };
  var SyncOutboxCodec_instance;
  function SyncOutboxCodec_getInstance() {
    if (SyncOutboxCodec_instance == null)
      new SyncOutboxCodec();
    return SyncOutboxCodec_instance;
  }
  function applyTaskAdded($this, state, event) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.any' call
      var indexedObject = state.tasks;
      var inductionVariable = 0;
      var last = indexedObject.length;
      while (inductionVariable < last) {
        var element = indexedObject[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'com.cramagotchi.sync.SyncReducer.applyTaskAdded.<anonymous>' call
        if (element.id === event.task.id) {
          tmp$ret$1 = true;
          break $l$block;
        }
      }
      tmp$ret$1 = false;
    }
    if (tmp$ret$1)
      return state;
    // Inline function 'kotlin.collections.plus' call
    var this_0 = state.tasks;
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$5 = [event.task];
    var tmp$ret$6 = this_0.concat(tmp$ret$5);
    return state.copy(VOID, tmp$ret$6);
  }
  function applyTaskEdited($this, state, event) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var this_0 = state.tasks;
      var inductionVariable = 0;
      var last = this_0.length - 1 | 0;
      if (inductionVariable <= last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          // Inline function 'com.cramagotchi.sync.SyncReducer.applyTaskEdited.<anonymous>' call
          if (this_0[index].id === event.task.id) {
            tmp$ret$1 = index;
            break $l$block;
          }
        }
         while (inductionVariable <= last);
      tmp$ret$1 = -1;
    }
    var index_0 = tmp$ret$1;
    if (index_0 === -1)
      return state;
    var current = state.tasks[index_0];
    var tmp0_elvis_lhs = current.editedAt;
    if (event.k1e_1 <= (tmp0_elvis_lhs == null ? current.createdAt : tmp0_elvis_lhs))
      return state;
    var edited = event.task.copy(current.id, VOID, VOID, VOID, current.completed, VOID, current.completedAt, VOID, current.awardedXp, event.k1e_1);
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var tasks = state.tasks.slice();
    tasks[index_0] = edited;
    return state.copy(VOID, tasks);
  }
  function applyExamEdited($this, state, event) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var index = 0;
      var tmp0_iterator = state.exams.i();
      while (tmp0_iterator.j()) {
        var item = tmp0_iterator.k();
        // Inline function 'com.cramagotchi.sync.SyncReducer.applyExamEdited.<anonymous>' call
        if (item.id === event.exam.id) {
          tmp$ret$1 = index;
          break $l$block;
        }
        index = index + 1 | 0;
      }
      tmp$ret$1 = -1;
    }
    var index_0 = tmp$ret$1;
    if (index_0 === -1)
      return state;
    var current = state.exams.n(index_0);
    var tmp0_elvis_lhs = current.editedAt;
    if (event.z1e_1 <= (tmp0_elvis_lhs == null ? 0.0 : tmp0_elvis_lhs))
      return state;
    var edited = event.exam.copy(current.id, VOID, VOID, VOID, VOID, event.z1e_1);
    // Inline function 'kotlin.also' call
    var this_0 = toMutableList(state.exams);
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'com.cramagotchi.sync.SyncReducer.applyExamEdited.<anonymous>' call
    this_0.u4(index_0, edited);
    return state.copy(VOID, VOID, VOID, VOID, this_0);
  }
  function applyMonsterRenamed($this, state, event) {
    var monster = state.monster;
    var tmp0_elvis_lhs = monster.renamedAt;
    if (event.k1f_1 <= (tmp0_elvis_lhs == null ? 0.0 : tmp0_elvis_lhs))
      return state;
    return state.copy(VOID, VOID, monster.copy(event.name, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, event.k1f_1));
  }
  function SyncReducer() {
  }
  protoOf(SyncReducer).apply = function (state, event) {
    var tmp;
    if (event instanceof TaskAdded) {
      tmp = applyTaskAdded(this, state, event);
    } else {
      if (event instanceof TaskCompleted) {
        tmp = CramagotchiEngine_instance.completeTaskWithXp(state, event.taskId, event.awardedXp, event.completedAt, EventRoll_instance.rollFor(event.d1e_1));
      } else {
        if (event instanceof TaskEdited) {
          tmp = applyTaskEdited(this, state, event);
        } else {
          if (event instanceof TaskDeleted) {
            // Inline function 'kotlin.collections.toTypedArray' call
            // Inline function 'kotlin.collections.filter' call
            // Inline function 'kotlin.collections.filterTo' call
            var this_0 = state.tasks;
            var destination = ArrayList_init_$Create$();
            var inductionVariable = 0;
            var last = this_0.length;
            while (inductionVariable < last) {
              var element = this_0[inductionVariable];
              inductionVariable = inductionVariable + 1 | 0;
              // Inline function 'com.cramagotchi.sync.SyncReducer.apply.<anonymous>' call
              if (!(element.id === event.taskId)) {
                destination.d(element);
              }
            }
            var tmp$ret$3 = copyToArray(destination);
            tmp = state.copy(VOID, tmp$ret$3);
          } else {
            if (event instanceof ExamAdded) {
              var tmp_0;
              var tmp$ret$4;
              $l$block_0: {
                // Inline function 'kotlin.collections.any' call
                var this_1 = state.exams;
                var tmp_1;
                if (isInterface(this_1, Collection)) {
                  tmp_1 = this_1.o();
                } else {
                  tmp_1 = false;
                }
                if (tmp_1) {
                  tmp$ret$4 = false;
                  break $l$block_0;
                }
                var tmp0_iterator = this_1.i();
                while (tmp0_iterator.j()) {
                  var element_0 = tmp0_iterator.k();
                  // Inline function 'com.cramagotchi.sync.SyncReducer.apply.<anonymous>' call
                  if (element_0.id === event.exam.id) {
                    tmp$ret$4 = true;
                    break $l$block_0;
                  }
                }
                tmp$ret$4 = false;
              }
              if (tmp$ret$4) {
                tmp_0 = state;
              } else {
                tmp_0 = state.copy(VOID, VOID, VOID, VOID, plus(state.exams, event.exam));
              }
              tmp = tmp_0;
            } else {
              if (event instanceof ExamEdited) {
                tmp = applyExamEdited(this, state, event);
              } else {
                if (event instanceof ExamDeleted) {
                  var tmp1_safe_receiver = event.awardedXp;
                  var tmp_2;
                  if (tmp1_safe_receiver == null) {
                    tmp_2 = null;
                  } else {
                    // Inline function 'kotlin.let' call
                    // Inline function 'kotlin.contracts.contract' call
                    // Inline function 'com.cramagotchi.sync.SyncReducer.apply.<anonymous>' call
                    var tmp_3 = CramagotchiEngine_instance;
                    var tmp0_elvis_lhs = event.finishedAt;
                    tmp_2 = tmp_3.finishExamWithXp(state, event.examId, tmp1_safe_receiver, tmp0_elvis_lhs == null ? event.d1f_1 : tmp0_elvis_lhs, EventRoll_instance.rollFor(event.c1f_1));
                  }
                  var tmp2_elvis_lhs = tmp_2;
                  tmp = tmp2_elvis_lhs == null ? CramagotchiEngine_instance.removeExam(state, event.examId) : tmp2_elvis_lhs;
                } else {
                  if (event instanceof MonsterRenamed) {
                    tmp = applyMonsterRenamed(this, state, event);
                  } else {
                    noWhenBranchMatchedException();
                  }
                }
              }
            }
          }
        }
      }
    }
    return tmp;
  };
  var SyncReducer_instance;
  function SyncReducer_getInstance() {
    return SyncReducer_instance;
  }
  //region block: post-declaration
  defineProp(protoOf(TaskWeight), 'name', protoOf(TaskWeight).f2);
  defineProp(protoOf(TaskWeight), 'ordinal', protoOf(TaskWeight).g2);
  defineProp(protoOf(MonsterStatus), 'name', protoOf(MonsterStatus).f2);
  defineProp(protoOf(MonsterStatus), 'ordinal', protoOf(MonsterStatus).g2);
  defineProp(protoOf(EvolutionStage), 'name', protoOf(EvolutionStage).f2);
  defineProp(protoOf(EvolutionStage), 'ordinal', protoOf(EvolutionStage).g2);
  defineProp(protoOf(ExamKind), 'name', protoOf(ExamKind).f2);
  defineProp(protoOf(ExamKind), 'ordinal', protoOf(ExamKind).g2);
  protoOf($serializer).vp = typeParametersSerializers;
  protoOf($serializer_0).vp = typeParametersSerializers;
  protoOf($serializer_1).vp = typeParametersSerializers;
  protoOf($serializer_2).vp = typeParametersSerializers;
  protoOf($serializer_3).vp = typeParametersSerializers;
  defineProp(protoOf(NetworkErrorKind), 'name', protoOf(NetworkErrorKind).f2);
  defineProp(protoOf(NetworkErrorKind), 'ordinal', protoOf(NetworkErrorKind).g2);
  protoOf($serializer_4).vp = typeParametersSerializers;
  protoOf($serializer_5).vp = typeParametersSerializers;
  protoOf($serializer_6).vp = typeParametersSerializers;
  protoOf($serializer_7).vp = typeParametersSerializers;
  protoOf($serializer_8).vp = typeParametersSerializers;
  protoOf($serializer_9).vp = typeParametersSerializers;
  defineProp(protoOf(TaskAdded), 'eventId', function () {
    return this.r1d();
  });
  defineProp(protoOf(TaskAdded), 'clientTs', function () {
    return this.u1d();
  });
  protoOf($serializer_10).vp = typeParametersSerializers;
  defineProp(protoOf(TaskCompleted), 'eventId', function () {
    return this.r1d();
  });
  defineProp(protoOf(TaskCompleted), 'clientTs', function () {
    return this.u1d();
  });
  protoOf($serializer_11).vp = typeParametersSerializers;
  defineProp(protoOf(TaskEdited), 'eventId', function () {
    return this.r1d();
  });
  defineProp(protoOf(TaskEdited), 'clientTs', function () {
    return this.u1d();
  });
  protoOf($serializer_12).vp = typeParametersSerializers;
  defineProp(protoOf(TaskDeleted), 'eventId', function () {
    return this.r1d();
  });
  defineProp(protoOf(TaskDeleted), 'clientTs', function () {
    return this.u1d();
  });
  protoOf($serializer_13).vp = typeParametersSerializers;
  defineProp(protoOf(ExamAdded), 'eventId', function () {
    return this.r1d();
  });
  defineProp(protoOf(ExamAdded), 'clientTs', function () {
    return this.u1d();
  });
  protoOf($serializer_14).vp = typeParametersSerializers;
  defineProp(protoOf(ExamEdited), 'eventId', function () {
    return this.r1d();
  });
  defineProp(protoOf(ExamEdited), 'clientTs', function () {
    return this.u1d();
  });
  protoOf($serializer_15).vp = typeParametersSerializers;
  defineProp(protoOf(ExamDeleted), 'eventId', function () {
    return this.r1d();
  });
  defineProp(protoOf(ExamDeleted), 'clientTs', function () {
    return this.u1d();
  });
  protoOf($serializer_16).vp = typeParametersSerializers;
  defineProp(protoOf(MonsterRenamed), 'eventId', function () {
    return this.r1d();
  });
  defineProp(protoOf(MonsterRenamed), 'clientTs', function () {
    return this.u1d();
  });
  protoOf($serializer_17).vp = typeParametersSerializers;
  //endregion
  //region block: init
  CramagotchiEngine_instance = new CramagotchiEngine();
  Companion_instance_3 = new Companion_2();
  FriendsApiRequests_instance = new FriendsApiRequests();
  Companion_instance_5 = new Companion_4();
  EventRoll_instance = new EventRoll();
  FriendCode_instance = new FriendCode();
  SnapshotBuilder_instance = new SnapshotBuilder();
  SnapshotPushPolicy_instance = new SnapshotPushPolicy();
  Companion_instance_9 = new Companion_8();
  Companion_instance_10 = new Companion_9();
  Companion_instance_11 = new Companion_10();
  Companion_instance_12 = new Companion_11();
  Companion_instance_13 = new Companion_12();
  Companion_instance_14 = new Companion_13();
  Companion_instance_15 = new Companion_14();
  Companion_instance_16 = new Companion_15();
  Companion_instance_17 = new Companion_16();
  Companion_instance_18 = new Companion_17();
  Companion_instance_19 = new Companion_18();
  SyncReducer_instance = new SyncReducer();
  //endregion
  //region block: exports
  function $jsExportAll$(_) {
    var $com = _.com || (_.com = {});
    var $com$cramagotchi = $com.cramagotchi || ($com.cramagotchi = {});
    var $com$cramagotchi$engine = $com$cramagotchi.engine || ($com$cramagotchi.engine = {});
    defineProp($com$cramagotchi$engine, 'CramagotchiEngine', CramagotchiEngine_getInstance);
    var $com = _.com || (_.com = {});
    var $com$cramagotchi = $com.cramagotchi || ($com.cramagotchi = {});
    var $com$cramagotchi$model = $com$cramagotchi.model || ($com$cramagotchi.model = {});
    $com$cramagotchi$model.TaskWeight = TaskWeight;
    $com$cramagotchi$model.TaskWeight.values = values;
    $com$cramagotchi$model.TaskWeight.valueOf = valueOf;
    defineProp($com$cramagotchi$model.TaskWeight, 'SNACK', TaskWeight_SNACK_getInstance);
    defineProp($com$cramagotchi$model.TaskWeight, 'MEAL', TaskWeight_MEAL_getInstance);
    $com$cramagotchi$model.MonsterStatus = MonsterStatus;
    $com$cramagotchi$model.MonsterStatus.values = values_0;
    $com$cramagotchi$model.MonsterStatus.valueOf = valueOf_0;
    defineProp($com$cramagotchi$model.MonsterStatus, 'IDLE', MonsterStatus_IDLE_getInstance);
    defineProp($com$cramagotchi$model.MonsterStatus, 'HUNGRY', MonsterStatus_HUNGRY_getInstance);
    defineProp($com$cramagotchi$model.MonsterStatus, 'EATING', MonsterStatus_EATING_getInstance);
    defineProp($com$cramagotchi$model.MonsterStatus, 'SLEEPING', MonsterStatus_SLEEPING_getInstance);
    $com$cramagotchi$model.EvolutionStage = EvolutionStage;
    $com$cramagotchi$model.EvolutionStage.values = values_1;
    $com$cramagotchi$model.EvolutionStage.valueOf = valueOf_1;
    defineProp($com$cramagotchi$model.EvolutionStage, 'EGG', EvolutionStage_EGG_getInstance);
    defineProp($com$cramagotchi$model.EvolutionStage, 'HATCHLING', EvolutionStage_HATCHLING_getInstance);
    defineProp($com$cramagotchi$model.EvolutionStage, 'SCHOLAR', EvolutionStage_SCHOLAR_getInstance);
    defineProp($com$cramagotchi$model.EvolutionStage, 'GRADUATED_BEAST', EvolutionStage_GRADUATED_BEAST_getInstance);
    $com$cramagotchi$model.ExamKind = ExamKind;
    $com$cramagotchi$model.ExamKind.values = values_2;
    $com$cramagotchi$model.ExamKind.valueOf = valueOf_2;
    defineProp($com$cramagotchi$model.ExamKind, 'DEADLINE', ExamKind_DEADLINE_getInstance);
    defineProp($com$cramagotchi$model.ExamKind, 'EXAM', ExamKind_EXAM_getInstance);
    $com$cramagotchi$model.StudyTask = StudyTask;
    defineProp($com$cramagotchi$model.StudyTask, 'Companion', Companion_getInstance);
    $com$cramagotchi$model.Exam = Exam;
    defineProp($com$cramagotchi$model.Exam, 'Companion', Companion_getInstance_0);
    $com$cramagotchi$model.MonsterState = MonsterState;
    defineProp($com$cramagotchi$model.MonsterState, 'Companion', Companion_getInstance_1);
    $com$cramagotchi$model.CollectedMonster = CollectedMonster;
    defineProp($com$cramagotchi$model.CollectedMonster, 'Companion', Companion_getInstance_2);
    $com$cramagotchi$model.AppState = AppState;
    defineProp($com$cramagotchi$model.AppState, 'Companion', Companion_getInstance_3);
    var $com = _.com || (_.com = {});
    var $com$cramagotchi = $com.cramagotchi || ($com.cramagotchi = {});
    var $com$cramagotchi$network = $com$cramagotchi.network || ($com$cramagotchi.network = {});
    defineProp($com$cramagotchi$network, 'FriendCache', FriendCache_getInstance);
    var $com = _.com || (_.com = {});
    var $com$cramagotchi = $com.cramagotchi || ($com.cramagotchi = {});
    var $com$cramagotchi$network = $com$cramagotchi.network || ($com$cramagotchi.network = {});
    defineProp($com$cramagotchi$network, 'FriendsApiRequests', FriendsApiRequests_getInstance);
    var $com = _.com || (_.com = {});
    var $com$cramagotchi = $com.cramagotchi || ($com.cramagotchi = {});
    var $com$cramagotchi$network = $com$cramagotchi.network || ($com$cramagotchi.network = {});
    $com$cramagotchi$network.NetworkErrorKind = NetworkErrorKind;
    $com$cramagotchi$network.NetworkErrorKind.values = values_3;
    $com$cramagotchi$network.NetworkErrorKind.valueOf = valueOf_3;
    defineProp($com$cramagotchi$network.NetworkErrorKind, 'BAD_REQUEST', NetworkErrorKind_BAD_REQUEST_getInstance);
    defineProp($com$cramagotchi$network.NetworkErrorKind, 'UNAUTHORIZED', NetworkErrorKind_UNAUTHORIZED_getInstance);
    defineProp($com$cramagotchi$network.NetworkErrorKind, 'NOT_FOUND', NetworkErrorKind_NOT_FOUND_getInstance);
    defineProp($com$cramagotchi$network.NetworkErrorKind, 'SERVER_ERROR', NetworkErrorKind_SERVER_ERROR_getInstance);
    defineProp($com$cramagotchi$network.NetworkErrorKind, 'UNREACHABLE', NetworkErrorKind_UNREACHABLE_getInstance);
    defineProp($com$cramagotchi$network.NetworkErrorKind, 'MALFORMED', NetworkErrorKind_MALFORMED_getInstance);
    $com$cramagotchi$network.NetworkFailure = NetworkFailure;
    $com$cramagotchi$network.Registration = Registration;
    $com$cramagotchi$network.HttpHeader = HttpHeader;
    defineProp($com$cramagotchi$network.HttpHeader, 'Companion', Companion_getInstance_4);
    $com$cramagotchi$network.HttpRequestSpec = HttpRequestSpec;
    defineProp($com$cramagotchi$network.HttpRequestSpec, 'Companion', Companion_getInstance_5);
    $com$cramagotchi$network.RegisterOutcome = RegisterOutcome;
    $com$cramagotchi$network.SnapshotOutcome = SnapshotOutcome;
    var $com = _.com || (_.com = {});
    var $com$cramagotchi = $com.cramagotchi || ($com.cramagotchi = {});
    var $com$cramagotchi$storage = $com$cramagotchi.storage || ($com$cramagotchi.storage = {});
    defineProp($com$cramagotchi$storage, 'StorageRepository', StorageRepository_getInstance);
    var $com = _.com || (_.com = {});
    var $com$cramagotchi = $com.cramagotchi || ($com.cramagotchi = {});
    var $com$cramagotchi$sync = $com$cramagotchi.sync || ($com$cramagotchi.sync = {});
    defineProp($com$cramagotchi$sync, 'EventRoll', EventRoll_getInstance);
    var $com = _.com || (_.com = {});
    var $com$cramagotchi = $com.cramagotchi || ($com.cramagotchi = {});
    var $com$cramagotchi$sync = $com$cramagotchi.sync || ($com$cramagotchi.sync = {});
    defineProp($com$cramagotchi$sync, 'FriendCode', FriendCode_getInstance);
    var $com = _.com || (_.com = {});
    var $com$cramagotchi = $com.cramagotchi || ($com.cramagotchi = {});
    var $com$cramagotchi$sync = $com$cramagotchi.sync || ($com$cramagotchi.sync = {});
    $com$cramagotchi$sync.PlayerSnapshot = PlayerSnapshot;
    defineProp($com$cramagotchi$sync.PlayerSnapshot, 'Companion', Companion_getInstance_6);
    var $com = _.com || (_.com = {});
    var $com$cramagotchi = $com.cramagotchi || ($com.cramagotchi = {});
    var $com$cramagotchi$sync = $com$cramagotchi.sync || ($com$cramagotchi.sync = {});
    defineProp($com$cramagotchi$sync, 'SnapshotBuilder', SnapshotBuilder_getInstance);
    var $com = _.com || (_.com = {});
    var $com$cramagotchi = $com.cramagotchi || ($com.cramagotchi = {});
    var $com$cramagotchi$sync = $com$cramagotchi.sync || ($com$cramagotchi.sync = {});
    defineProp($com$cramagotchi$sync, 'SnapshotPushPolicy', SnapshotPushPolicy_getInstance);
    var $com = _.com || (_.com = {});
    var $com$cramagotchi = $com.cramagotchi || ($com.cramagotchi = {});
    var $com$cramagotchi$sync = $com$cramagotchi.sync || ($com$cramagotchi.sync = {});
    $com$cramagotchi$sync.SyncEnvelope = SyncEnvelope;
    defineProp($com$cramagotchi$sync.SyncEnvelope, 'Companion', Companion_getInstance_7);
    $com$cramagotchi$sync.SyncAck = SyncAck;
    defineProp($com$cramagotchi$sync.SyncAck, 'Companion', Companion_getInstance_8);
    var $com = _.com || (_.com = {});
    var $com$cramagotchi = $com.cramagotchi || ($com.cramagotchi = {});
    var $com$cramagotchi$sync = $com$cramagotchi.sync || ($com$cramagotchi.sync = {});
    defineProp($com$cramagotchi$sync, 'SyncEvent', Companion_getInstance_9);
    $com$cramagotchi$sync.TaskAdded = TaskAdded;
    defineProp($com$cramagotchi$sync.TaskAdded, 'Companion', Companion_getInstance_10);
    $com$cramagotchi$sync.TaskCompleted = TaskCompleted;
    defineProp($com$cramagotchi$sync.TaskCompleted, 'Companion', Companion_getInstance_11);
    $com$cramagotchi$sync.TaskEdited = TaskEdited;
    defineProp($com$cramagotchi$sync.TaskEdited, 'Companion', Companion_getInstance_12);
    $com$cramagotchi$sync.TaskDeleted = TaskDeleted;
    defineProp($com$cramagotchi$sync.TaskDeleted, 'Companion', Companion_getInstance_13);
    $com$cramagotchi$sync.ExamAdded = ExamAdded;
    defineProp($com$cramagotchi$sync.ExamAdded, 'Companion', Companion_getInstance_14);
    $com$cramagotchi$sync.ExamEdited = ExamEdited;
    defineProp($com$cramagotchi$sync.ExamEdited, 'Companion', Companion_getInstance_15);
    $com$cramagotchi$sync.ExamDeleted = ExamDeleted;
    defineProp($com$cramagotchi$sync.ExamDeleted, 'Companion', Companion_getInstance_16);
    $com$cramagotchi$sync.MonsterRenamed = MonsterRenamed;
    defineProp($com$cramagotchi$sync.MonsterRenamed, 'Companion', Companion_getInstance_17);
    var $com = _.com || (_.com = {});
    var $com$cramagotchi = $com.cramagotchi || ($com.cramagotchi = {});
    var $com$cramagotchi$sync = $com$cramagotchi.sync || ($com$cramagotchi.sync = {});
    $com$cramagotchi$sync.OutboxEntry = OutboxEntry;
    defineProp($com$cramagotchi$sync.OutboxEntry, 'Companion', Companion_getInstance_18);
    defineProp($com$cramagotchi$sync, 'SyncOutboxCodec', SyncOutboxCodec_getInstance);
    var $com = _.com || (_.com = {});
    var $com$cramagotchi = $com.cramagotchi || ($com.cramagotchi = {});
    var $com$cramagotchi$sync = $com$cramagotchi.sync || ($com$cramagotchi.sync = {});
    defineProp($com$cramagotchi$sync, 'SyncReducer', SyncReducer_getInstance);
  }
  $jsExportAll$(_);
  kotlin_kotlin.$jsExportAll$(_);
  //endregion
  return _;
}));

//# sourceMappingURL=cramagotchi-shared-logic.js.map
