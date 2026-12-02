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
  var removePrefix = kotlin_kotlin.$_$.u7;
  var toIntOrNull = kotlin_kotlin.$_$.e8;
  var Unit_instance = kotlin_kotlin.$_$.e3;
  var maxOrNull = kotlin_kotlin.$_$.r4;
  var VOID = kotlin_kotlin.$_$.c;
  var coerceIn = kotlin_kotlin.$_$.g7;
  var numberToInt = kotlin_kotlin.$_$.u6;
  var Collection = kotlin_kotlin.$_$.g3;
  var isInterface = kotlin_kotlin.$_$.o6;
  var plus = kotlin_kotlin.$_$.v4;
  var _Char___init__impl__6a9atx = kotlin_kotlin.$_$.x;
  var charArrayOf = kotlin_kotlin.$_$.m5;
  var split = kotlin_kotlin.$_$.x7;
  var emptyList = kotlin_kotlin.$_$.c4;
  var protoOf = kotlin_kotlin.$_$.x6;
  var THROW_CCE = kotlin_kotlin.$_$.w8;
  var isCharSequence = kotlin_kotlin.$_$.k6;
  var trim = kotlin_kotlin.$_$.n8;
  var toString = kotlin_kotlin.$_$.b7;
  var charSequenceLength = kotlin_kotlin.$_$.p5;
  var roundToInt = kotlin_kotlin.$_$.c7;
  var copyToArray = kotlin_kotlin.$_$.b4;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.o3;
  var ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.e;
  var listOfNotNull = kotlin_kotlin.$_$.o4;
  var plus_0 = kotlin_kotlin.$_$.u4;
  var minOrNull = kotlin_kotlin.$_$.s4;
  var to = kotlin_kotlin.$_$.s9;
  var compareTo = kotlin_kotlin.$_$.r5;
  var toMutableList = kotlin_kotlin.$_$.e5;
  var initMetadataForObject = kotlin_kotlin.$_$.f6;
  var defineProp = kotlin_kotlin.$_$.s5;
  var THROW_IAE = kotlin_kotlin.$_$.x8;
  var Enum = kotlin_kotlin.$_$.s8;
  var initMetadataForClass = kotlin_kotlin.$_$.a6;
  var createSimpleEnumSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.x1;
  var initMetadataForCompanion = kotlin_kotlin.$_$.b6;
  var PluginGeneratedSerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.v1;
  var StringSerializer_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.o;
  var DoubleSerializer_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.m;
  var IntSerializer_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.n;
  var UnknownFieldException_init_$Create$ = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.c;
  var get_nullable = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.r;
  var BooleanSerializer_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.l;
  var typeParametersSerializers = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.q1;
  var GeneratedSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.r1;
  var throwMissingFieldException = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.z1;
  var objectCreate = kotlin_kotlin.$_$.w6;
  var getStringHashCode = kotlin_kotlin.$_$.y5;
  var getBooleanHashCode = kotlin_kotlin.$_$.v5;
  var getNumberHashCode = kotlin_kotlin.$_$.w5;
  var equals = kotlin_kotlin.$_$.t5;
  var getKClass = kotlin_kotlin.$_$.b;
  var ReferenceArraySerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.w1;
  var ArrayListSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.o1;
  var hashCode = kotlin_kotlin.$_$.z5;
  var initMetadataForInterface = kotlin_kotlin.$_$.d6;
  var Json = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.b;
  var Companion_instance = kotlin_kotlin.$_$.z2;
  var _Result___init__impl__xyqfz8 = kotlin_kotlin.$_$.b1;
  var createFailure = kotlin_kotlin.$_$.i9;
  var _Result___get_value__impl__bjfvqg = kotlin_kotlin.$_$.d1;
  var _Result___get_isFailure__impl__jpiriv = kotlin_kotlin.$_$.c1;
  var mapOf = kotlin_kotlin.$_$.q4;
  var Default_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.a;
  var get_jsonObject = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.c;
  var getValue = kotlin_kotlin.$_$.f4;
  var get_jsonPrimitive = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.d;
  var Exception = kotlin_kotlin.$_$.t8;
  var LinkedHashMapSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.t1;
  var emptyMap = kotlin_kotlin.$_$.d4;
  var toString_0 = kotlin_kotlin.$_$.r9;
  var listOf = kotlin_kotlin.$_$.p4;
  var StringBuilder_init_$Create$ = kotlin_kotlin.$_$.o;
  var charSequenceGet = kotlin_kotlin.$_$.o5;
  var isLetterOrDigit = kotlin_kotlin.$_$.r7;
  var contains = kotlin_kotlin.$_$.n7;
  var toList = kotlin_kotlin.$_$.b5;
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
  initMetadataForObject(FriendCode, 'FriendCode');
  initMetadataForCompanion(Companion_6);
  initMetadataForObject($serializer_6, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(PlayerSnapshot, 'PlayerSnapshot', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance_6});
  initMetadataForObject(SnapshotBuilder, 'SnapshotBuilder');
  initMetadataForObject(SnapshotPushPolicy, 'SnapshotPushPolicy');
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
    var tmp0_iterator = this_0.f();
    while (tmp0_iterator.g()) {
      var element = tmp0_iterator.h();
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
      var tmp0_iterator = this_0.f();
      while (tmp0_iterator.g()) {
        var element = tmp0_iterator.h();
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
    return state.copy(VOID, tmp6_monster, VOID, VOID, tmp5_collection);
  }
  function isoDaysFromCivil($this, iso) {
    var parts = split(iso, charArrayOf([_Char___init__impl__6a9atx(45)]));
    if (!(parts.i() === 3))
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
    this.g18_1 = 'task-';
    this.h18_1 = 'exam-';
    this.i18_1 = 0.618034;
    this.j18_1 = 0.414213;
    this.BASE_FINISH_XP = 25;
    this.k18_1 = 8.64E7;
    this.l18_1 = 3000.0;
    this.m18_1 = 303000.0;
    this.n18_1 = 1203000.0;
  }
  protoOf(CramagotchiEngine).o18 = function (monsterName, now, seedHueRng) {
    // Inline function 'kotlin.emptyArray' call
    var tmp$ret$0 = [];
    return new AppState(tmp$ret$0, new MonsterState(monsterName, 0, EvolutionStage_EGG_getInstance(), MonsterStatus_IDLE_getInstance(), now, VOID, VOID, hueFrom(this, seedHueRng)), VOID, VOID, emptyList());
  };
  protoOf(CramagotchiEngine).createInitialState = function (monsterName, now, seedHueRng, $super) {
    seedHueRng = seedHueRng === VOID ? 0.5 : seedHueRng;
    return this.o18(monsterName, now, seedHueRng);
  };
  protoOf(CramagotchiEngine).p18 = function (state, title, weight, now, subjectTag, estimatedMinutes) {
    var tmp = nextId(this, state);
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
    return state.copy(tmp$ret$6);
  };
  protoOf(CramagotchiEngine).addTask = function (state, title, weight, now, subjectTag, estimatedMinutes, $super) {
    subjectTag = subjectTag === VOID ? null : subjectTag;
    estimatedMinutes = estimatedMinutes === VOID ? null : estimatedMinutes;
    return this.p18(state, title, weight, now, subjectTag, estimatedMinutes);
  };
  protoOf(CramagotchiEngine).q18 = function (state, taskId, title, weight, subjectTag, estimatedMinutes) {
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
    updatedTasks[taskIndex] = task.copy(VOID, trimmedTitle, cleanTag, weight, VOID, VOID, VOID, safeEstimate);
    return state.copy(updatedTasks);
  };
  protoOf(CramagotchiEngine).updateTask = function (state, taskId, title, weight, subjectTag, estimatedMinutes, $super) {
    subjectTag = subjectTag === VOID ? null : subjectTag;
    estimatedMinutes = estimatedMinutes === VOID ? null : estimatedMinutes;
    return this.q18(state, taskId, title, weight, subjectTag, estimatedMinutes);
  };
  protoOf(CramagotchiEngine).r18 = function (state, taskId, now, actualMinutes, rng, hueRng) {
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
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var updatedTasks = state.tasks.slice();
    updatedTasks[taskIndex] = task.copy(VOID, VOID, VOID, VOID, true, VOID, now, VOID, awardedXp);
    var newXp = state.monster.xp + awardedXp | 0;
    var newStage = this.calculateEvolution(newXp);
    var next = state.copy(updatedTasks, feedMonster(this, state.monster, newXp, newStage, now, task.weight.equals(TaskWeight_SNACK_getInstance()) ? 303000.0 : 1203000.0));
    return graduateIfNeeded(this, next, now, hueRng);
  };
  protoOf(CramagotchiEngine).completeTask = function (state, taskId, now, actualMinutes, rng, hueRng, $super) {
    actualMinutes = actualMinutes === VOID ? null : actualMinutes;
    rng = rng === VOID ? 0.5 : rng;
    hueRng = hueRng === VOID ? 0.5 : hueRng;
    return this.r18(state, taskId, now, actualMinutes, rng, hueRng);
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
    return state.copy(tmp$ret$3);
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
    return state.copy(VOID, monster.copy(VOID, VOID, VOID, newStatus, VOID, liveEatingUntil, liveSleepUntil, VOID, liveSleepBlockMs));
  };
  protoOf(CramagotchiEngine).calculateEvolution = function (xp) {
    return xp >= 300 ? EvolutionStage_GRADUATED_BEAST_getInstance() : xp >= 150 ? EvolutionStage_SCHOLAR_getInstance() : xp >= 50 ? EvolutionStage_HATCHLING_getInstance() : EvolutionStage_EGG_getInstance();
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
    var tmp0_iterator = this_0.f();
    while (tmp0_iterator.g()) {
      var item = tmp0_iterator.h();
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
    var tmp0_iterator_0 = dates.f();
    while (tmp0_iterator_0.g()) {
      var element = tmp0_iterator_0.h();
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
    var tmp0_iterator_1 = destination_0.f();
    while (tmp0_iterator_1.g()) {
      var element_0 = tmp0_iterator_1.h();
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
      var tmp0_iterator = this_0.f();
      while (tmp0_iterator.g()) {
        var element = tmp0_iterator.h();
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
      var iterator = destination.f();
      if (!iterator.g()) {
        tmp$ret$11 = null;
        break $l$block_0;
      }
      var minElem = iterator.h();
      if (!iterator.g()) {
        tmp$ret$11 = minElem;
        break $l$block_0;
      }
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.nearestUpcomingExam.<anonymous>' call
      var days = minElem.zb();
      var minValue = days;
      do {
        var e = iterator.h();
        // Inline function 'com.cramagotchi.engine.CramagotchiEngine.nearestUpcomingExam.<anonymous>' call
        var days_0 = e.zb();
        var v = days_0;
        if (compareTo(minValue, v) > 0) {
          minElem = e;
          minValue = v;
        }
      }
       while (iterator.g());
      tmp$ret$11 = minElem;
    }
    var tmp0_safe_receiver_1 = tmp$ret$11;
    return tmp0_safe_receiver_1 == null ? null : tmp0_safe_receiver_1.wb_1;
  };
  protoOf(CramagotchiEngine).u18 = function (state, subjectTag, dateIso, now, kind, timeIso) {
    var tmp = nextExamId(this, state);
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
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.addExam.<anonymous>' call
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
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.addExam.<anonymous>' call
      // Inline function 'kotlin.text.isNotEmpty' call
      if (charSequenceLength(tmp3_safe_receiver) > 0) {
        tmp_6 = tmp3_safe_receiver;
      } else {
        tmp_6 = null;
      }
      tmp_5 = tmp_6;
    }
    var exam = new Exam(tmp, tmp_3, dateIso, tmp_5, kind);
    return state.copy(VOID, VOID, VOID, plus(state.exams, exam));
  };
  protoOf(CramagotchiEngine).addExam = function (state, subjectTag, dateIso, now, kind, timeIso, $super) {
    kind = kind === VOID ? ExamKind_DEADLINE_getInstance() : kind;
    timeIso = timeIso === VOID ? null : timeIso;
    return this.u18(state, subjectTag, dateIso, now, kind, timeIso);
  };
  protoOf(CramagotchiEngine).removeExam = function (state, examId) {
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var this_0 = state.exams;
    var destination = ArrayList_init_$Create$();
    var tmp0_iterator = this_0.f();
    while (tmp0_iterator.g()) {
      var element = tmp0_iterator.h();
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.removeExam.<anonymous>' call
      if (!(element.id === examId)) {
        destination.d(element);
      }
    }
    return state.copy(VOID, VOID, VOID, destination);
  };
  protoOf(CramagotchiEngine).v18 = function (state, examId, subjectTag, dateIso, kind, timeIso) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var index = 0;
      var tmp0_iterator = state.exams.f();
      while (tmp0_iterator.g()) {
        var item = tmp0_iterator.h();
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
    updated.u4(index_0, tmp.copy(VOID, tmp_3, dateIso, tmp_5, kind));
    return state.copy(VOID, VOID, VOID, updated);
  };
  protoOf(CramagotchiEngine).updateExam = function (state, examId, subjectTag, dateIso, kind, timeIso, $super) {
    kind = kind === VOID ? ExamKind_DEADLINE_getInstance() : kind;
    timeIso = timeIso === VOID ? null : timeIso;
    return this.v18(state, examId, subjectTag, dateIso, kind, timeIso);
  };
  protoOf(CramagotchiEngine).w18 = function () {
    return this.BASE_FINISH_XP;
  };
  protoOf(CramagotchiEngine).earlyFinishXp = function (daysRemaining) {
    var bonus = daysRemaining <= 0 ? 0 : daysRemaining <= 2 ? 10 : daysRemaining <= 6 ? 20 : 35;
    return 25 + bonus | 0;
  };
  protoOf(CramagotchiEngine).x18 = function (state, examId, now, hueRng) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var tmp0_iterator = state.exams.f();
      while (tmp0_iterator.g()) {
        var element = tmp0_iterator.h();
        // Inline function 'com.cramagotchi.engine.CramagotchiEngine.finishExam.<anonymous>' call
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
      return state;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var exam = tmp;
    if (exam.kind.equals(ExamKind_EXAM_getInstance()))
      return state;
    // Inline function 'kotlin.math.floor' call
    var x = now / 8.64E7;
    var todayDay = Math.floor(x);
    var tmp1_safe_receiver = isoDaysFromCivil(this, exam.dateIso);
    var tmp_0;
    if (tmp1_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.finishExam.<anonymous>' call
      tmp_0 = numberToInt(tmp1_safe_receiver - todayDay);
    }
    var tmp2_elvis_lhs = tmp_0;
    var daysRemaining = tmp2_elvis_lhs == null ? 0 : tmp2_elvis_lhs;
    var newXp = state.monster.xp + this.earlyFinishXp(daysRemaining) | 0;
    var newStage = this.calculateEvolution(newXp);
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var this_0 = state.exams;
    var destination = ArrayList_init_$Create$();
    var tmp0_iterator_0 = this_0.f();
    while (tmp0_iterator_0.g()) {
      var element_0 = tmp0_iterator_0.h();
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.finishExam.<anonymous>' call
      if (!(element_0.id === examId)) {
        destination.d(element_0);
      }
    }
    var tmp4_monster = feedMonster$default(this, state.monster, newXp, newStage, now);
    var next = state.copy(VOID, tmp4_monster, VOID, destination);
    return graduateIfNeeded(this, next, now, hueRng);
  };
  protoOf(CramagotchiEngine).finishExam = function (state, examId, now, hueRng, $super) {
    hueRng = hueRng === VOID ? 0.5 : hueRng;
    return this.x18(state, examId, now, hueRng);
  };
  protoOf(CramagotchiEngine).y18 = function (state, now, hueRng) {
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var this_0 = state.collection;
    var destination = ArrayList_init_$Create$();
    var tmp0_iterator = this_0.f();
    while (tmp0_iterator.g()) {
      var element = tmp0_iterator.h();
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.reconcileCollection.<anonymous>' call
      if (element.speciesId === 'GRADUATED_BEAST') {
        destination.d(element);
      }
    }
    var filtered = state.copy(VOID, VOID, VOID, VOID, destination);
    var tinted = filtered.monster.hue == null ? filtered.copy(VOID, filtered.monster.copy(VOID, VOID, VOID, VOID, VOID, VOID, VOID, hueFrom(this, hueRng))) : filtered;
    return graduateIfNeeded(this, tinted, now, hueRng);
  };
  protoOf(CramagotchiEngine).reconcileCollection = function (state, now, hueRng, $super) {
    hueRng = hueRng === VOID ? 0.5 : hueRng;
    return this.y18(state, now, hueRng);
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
  protoOf(TaskWeight).z18 = function () {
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
  function EvolutionStage(name, ordinal, level, minXp) {
    Enum.call(this, name, ordinal);
    this.level = level;
    this.minXp = minXp;
  }
  protoOf(EvolutionStage).e19 = function () {
    return this.level;
  };
  protoOf(EvolutionStage).f19 = function () {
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
    tmp.i19_1 = [null, null, null, createSimpleEnumSerializer('com.cramagotchi.model.TaskWeight', values()), null, null, null, null, null];
  }
  protoOf(Companion).j19 = function () {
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
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.model.StudyTask', this, 9);
    tmp0_serialDesc.vo('id', false);
    tmp0_serialDesc.vo('title', false);
    tmp0_serialDesc.vo('subjectTag', true);
    tmp0_serialDesc.vo('weight', false);
    tmp0_serialDesc.vo('completed', true);
    tmp0_serialDesc.vo('createdAt', false);
    tmp0_serialDesc.vo('completedAt', true);
    tmp0_serialDesc.vo('estimatedMinutes', true);
    tmp0_serialDesc.vo('awardedXp', true);
    this.k19_1 = tmp0_serialDesc;
  }
  protoOf($serializer).l19 = function (encoder, value) {
    var tmp0_desc = this.k19_1;
    var tmp1_output = encoder.gi(tmp0_desc);
    var tmp2_cached = Companion_getInstance().i19_1;
    tmp1_output.vj(tmp0_desc, 0, value.id);
    tmp1_output.vj(tmp0_desc, 1, value.title);
    if (tmp1_output.dk(tmp0_desc, 2) ? true : !(value.subjectTag == null)) {
      tmp1_output.zj(tmp0_desc, 2, StringSerializer_getInstance(), value.subjectTag);
    }
    tmp1_output.xj(tmp0_desc, 3, tmp2_cached[3], value.weight);
    if (tmp1_output.dk(tmp0_desc, 4) ? true : !(value.completed === false)) {
      tmp1_output.nj(tmp0_desc, 4, value.completed);
    }
    tmp1_output.tj(tmp0_desc, 5, value.createdAt);
    if (tmp1_output.dk(tmp0_desc, 6) ? true : !(value.completedAt == null)) {
      tmp1_output.zj(tmp0_desc, 6, DoubleSerializer_getInstance(), value.completedAt);
    }
    if (tmp1_output.dk(tmp0_desc, 7) ? true : !(value.estimatedMinutes == null)) {
      tmp1_output.zj(tmp0_desc, 7, DoubleSerializer_getInstance(), value.estimatedMinutes);
    }
    if (tmp1_output.dk(tmp0_desc, 8) ? true : !(value.awardedXp == null)) {
      tmp1_output.zj(tmp0_desc, 8, IntSerializer_getInstance(), value.awardedXp);
    }
    tmp1_output.hi(tmp0_desc);
  };
  protoOf($serializer).rf = function (encoder, value) {
    return this.l19(encoder, value instanceof StudyTask ? value : THROW_CCE());
  };
  protoOf($serializer).sf = function (decoder) {
    var tmp0_desc = this.k19_1;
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
    var tmp13_input = decoder.gi(tmp0_desc);
    var tmp14_cached = Companion_getInstance().i19_1;
    if (tmp13_input.wi()) {
      tmp4_local0 = tmp13_input.qi(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp13_input.qi(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp13_input.ui(tmp0_desc, 2, StringSerializer_getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp13_input.si(tmp0_desc, 3, tmp14_cached[3], tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp13_input.ii(tmp0_desc, 4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp13_input.oi(tmp0_desc, 5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
      tmp10_local6 = tmp13_input.ui(tmp0_desc, 6, DoubleSerializer_getInstance(), tmp10_local6);
      tmp3_bitMask0 = tmp3_bitMask0 | 64;
      tmp11_local7 = tmp13_input.ui(tmp0_desc, 7, DoubleSerializer_getInstance(), tmp11_local7);
      tmp3_bitMask0 = tmp3_bitMask0 | 128;
      tmp12_local8 = tmp13_input.ui(tmp0_desc, 8, IntSerializer_getInstance(), tmp12_local8);
      tmp3_bitMask0 = tmp3_bitMask0 | 256;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp13_input.xi(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp13_input.qi(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp13_input.qi(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp13_input.ui(tmp0_desc, 2, StringSerializer_getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp13_input.si(tmp0_desc, 3, tmp14_cached[3], tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp13_input.ii(tmp0_desc, 4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp13_input.oi(tmp0_desc, 5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          case 6:
            tmp10_local6 = tmp13_input.ui(tmp0_desc, 6, DoubleSerializer_getInstance(), tmp10_local6);
            tmp3_bitMask0 = tmp3_bitMask0 | 64;
            break;
          case 7:
            tmp11_local7 = tmp13_input.ui(tmp0_desc, 7, DoubleSerializer_getInstance(), tmp11_local7);
            tmp3_bitMask0 = tmp3_bitMask0 | 128;
            break;
          case 8:
            tmp12_local8 = tmp13_input.ui(tmp0_desc, 8, IntSerializer_getInstance(), tmp12_local8);
            tmp3_bitMask0 = tmp3_bitMask0 | 256;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp13_input.hi(tmp0_desc);
    return StudyTask_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, tmp10_local6, tmp11_local7, tmp12_local8, null);
  };
  protoOf($serializer).qf = function () {
    return this.k19_1;
  };
  protoOf($serializer).kp = function () {
    var tmp0_cached = Companion_getInstance().i19_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer_getInstance(), StringSerializer_getInstance(), get_nullable(StringSerializer_getInstance()), tmp0_cached[3], BooleanSerializer_getInstance(), DoubleSerializer_getInstance(), get_nullable(DoubleSerializer_getInstance()), get_nullable(DoubleSerializer_getInstance()), get_nullable(IntSerializer_getInstance())];
  };
  var $serializer_instance;
  function $serializer_getInstance() {
    if ($serializer_instance == null)
      new $serializer();
    return $serializer_instance;
  }
  function StudyTask_init_$Init$(seen0, id, title, subjectTag, weight, completed, createdAt, completedAt, estimatedMinutes, awardedXp, serializationConstructorMarker, $this) {
    if (!(43 === (43 & seen0))) {
      throwMissingFieldException(seen0, 43, $serializer_getInstance().k19_1);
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
    return $this;
  }
  function StudyTask_init_$Create$(seen0, id, title, subjectTag, weight, completed, createdAt, completedAt, estimatedMinutes, awardedXp, serializationConstructorMarker) {
    return StudyTask_init_$Init$(seen0, id, title, subjectTag, weight, completed, createdAt, completedAt, estimatedMinutes, awardedXp, serializationConstructorMarker, objectCreate(protoOf(StudyTask)));
  }
  function StudyTask(id, title, subjectTag, weight, completed, createdAt, completedAt, estimatedMinutes, awardedXp) {
    Companion_getInstance();
    subjectTag = subjectTag === VOID ? null : subjectTag;
    completed = completed === VOID ? false : completed;
    completedAt = completedAt === VOID ? null : completedAt;
    estimatedMinutes = estimatedMinutes === VOID ? null : estimatedMinutes;
    awardedXp = awardedXp === VOID ? null : awardedXp;
    this.id = id;
    this.title = title;
    this.subjectTag = subjectTag;
    this.weight = weight;
    this.completed = completed;
    this.createdAt = createdAt;
    this.completedAt = completedAt;
    this.estimatedMinutes = estimatedMinutes;
    this.awardedXp = awardedXp;
  }
  protoOf(StudyTask).m19 = function () {
    return this.id;
  };
  protoOf(StudyTask).n19 = function () {
    return this.title;
  };
  protoOf(StudyTask).o19 = function () {
    return this.subjectTag;
  };
  protoOf(StudyTask).p19 = function () {
    return this.weight;
  };
  protoOf(StudyTask).q19 = function () {
    return this.completed;
  };
  protoOf(StudyTask).r19 = function () {
    return this.createdAt;
  };
  protoOf(StudyTask).s19 = function () {
    return this.completedAt;
  };
  protoOf(StudyTask).t19 = function () {
    return this.estimatedMinutes;
  };
  protoOf(StudyTask).u19 = function () {
    return this.awardedXp;
  };
  protoOf(StudyTask).yb = function () {
    return this.id;
  };
  protoOf(StudyTask).zb = function () {
    return this.title;
  };
  protoOf(StudyTask).v19 = function () {
    return this.subjectTag;
  };
  protoOf(StudyTask).w19 = function () {
    return this.weight;
  };
  protoOf(StudyTask).x19 = function () {
    return this.completed;
  };
  protoOf(StudyTask).y19 = function () {
    return this.createdAt;
  };
  protoOf(StudyTask).z19 = function () {
    return this.completedAt;
  };
  protoOf(StudyTask).a1a = function () {
    return this.estimatedMinutes;
  };
  protoOf(StudyTask).b1a = function () {
    return this.awardedXp;
  };
  protoOf(StudyTask).c1a = function (id, title, subjectTag, weight, completed, createdAt, completedAt, estimatedMinutes, awardedXp) {
    return new StudyTask(id, title, subjectTag, weight, completed, createdAt, completedAt, estimatedMinutes, awardedXp);
  };
  protoOf(StudyTask).copy = function (id, title, subjectTag, weight, completed, createdAt, completedAt, estimatedMinutes, awardedXp, $super) {
    id = id === VOID ? this.id : id;
    title = title === VOID ? this.title : title;
    subjectTag = subjectTag === VOID ? this.subjectTag : subjectTag;
    weight = weight === VOID ? this.weight : weight;
    completed = completed === VOID ? this.completed : completed;
    createdAt = createdAt === VOID ? this.createdAt : createdAt;
    completedAt = completedAt === VOID ? this.completedAt : completedAt;
    estimatedMinutes = estimatedMinutes === VOID ? this.estimatedMinutes : estimatedMinutes;
    awardedXp = awardedXp === VOID ? this.awardedXp : awardedXp;
    return this.c1a(id, title, subjectTag, weight, completed, createdAt, completedAt, estimatedMinutes, awardedXp);
  };
  protoOf(StudyTask).toString = function () {
    return 'StudyTask(id=' + this.id + ', title=' + this.title + ', subjectTag=' + this.subjectTag + ', weight=' + this.weight.toString() + ', completed=' + this.completed + ', createdAt=' + this.createdAt + ', completedAt=' + this.completedAt + ', estimatedMinutes=' + this.estimatedMinutes + ', awardedXp=' + this.awardedXp + ')';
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
    return true;
  };
  function Companion_0() {
    Companion_instance_1 = this;
    var tmp = this;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.d1a_1 = [null, null, null, null, createSimpleEnumSerializer('com.cramagotchi.model.ExamKind', values_2())];
  }
  protoOf(Companion_0).j19 = function () {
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
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.model.Exam', this, 5);
    tmp0_serialDesc.vo('id', false);
    tmp0_serialDesc.vo('subjectTag', true);
    tmp0_serialDesc.vo('dateIso', false);
    tmp0_serialDesc.vo('timeIso', true);
    tmp0_serialDesc.vo('kind', true);
    this.e1a_1 = tmp0_serialDesc;
  }
  protoOf($serializer_0).f1a = function (encoder, value) {
    var tmp0_desc = this.e1a_1;
    var tmp1_output = encoder.gi(tmp0_desc);
    var tmp2_cached = Companion_getInstance_0().d1a_1;
    tmp1_output.vj(tmp0_desc, 0, value.id);
    if (tmp1_output.dk(tmp0_desc, 1) ? true : !(value.subjectTag == null)) {
      tmp1_output.zj(tmp0_desc, 1, StringSerializer_getInstance(), value.subjectTag);
    }
    tmp1_output.vj(tmp0_desc, 2, value.dateIso);
    if (tmp1_output.dk(tmp0_desc, 3) ? true : !(value.timeIso == null)) {
      tmp1_output.zj(tmp0_desc, 3, StringSerializer_getInstance(), value.timeIso);
    }
    if (tmp1_output.dk(tmp0_desc, 4) ? true : !value.kind.equals(ExamKind_DEADLINE_getInstance())) {
      tmp1_output.xj(tmp0_desc, 4, tmp2_cached[4], value.kind);
    }
    tmp1_output.hi(tmp0_desc);
  };
  protoOf($serializer_0).rf = function (encoder, value) {
    return this.f1a(encoder, value instanceof Exam ? value : THROW_CCE());
  };
  protoOf($serializer_0).sf = function (decoder) {
    var tmp0_desc = this.e1a_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_input = decoder.gi(tmp0_desc);
    var tmp10_cached = Companion_getInstance_0().d1a_1;
    if (tmp9_input.wi()) {
      tmp4_local0 = tmp9_input.qi(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp9_input.ui(tmp0_desc, 1, StringSerializer_getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp9_input.qi(tmp0_desc, 2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp9_input.ui(tmp0_desc, 3, StringSerializer_getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp9_input.si(tmp0_desc, 4, tmp10_cached[4], tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp9_input.xi(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp9_input.qi(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp9_input.ui(tmp0_desc, 1, StringSerializer_getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp9_input.qi(tmp0_desc, 2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp9_input.ui(tmp0_desc, 3, StringSerializer_getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp9_input.si(tmp0_desc, 4, tmp10_cached[4], tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp9_input.hi(tmp0_desc);
    return Exam_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, null);
  };
  protoOf($serializer_0).qf = function () {
    return this.e1a_1;
  };
  protoOf($serializer_0).kp = function () {
    var tmp0_cached = Companion_getInstance_0().d1a_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer_getInstance(), get_nullable(StringSerializer_getInstance()), StringSerializer_getInstance(), get_nullable(StringSerializer_getInstance()), tmp0_cached[4]];
  };
  var $serializer_instance_0;
  function $serializer_getInstance_0() {
    if ($serializer_instance_0 == null)
      new $serializer_0();
    return $serializer_instance_0;
  }
  function Exam_init_$Init$(seen0, id, subjectTag, dateIso, timeIso, kind, serializationConstructorMarker, $this) {
    if (!(5 === (5 & seen0))) {
      throwMissingFieldException(seen0, 5, $serializer_getInstance_0().e1a_1);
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
    return $this;
  }
  function Exam_init_$Create$(seen0, id, subjectTag, dateIso, timeIso, kind, serializationConstructorMarker) {
    return Exam_init_$Init$(seen0, id, subjectTag, dateIso, timeIso, kind, serializationConstructorMarker, objectCreate(protoOf(Exam)));
  }
  function Exam(id, subjectTag, dateIso, timeIso, kind) {
    Companion_getInstance_0();
    subjectTag = subjectTag === VOID ? null : subjectTag;
    timeIso = timeIso === VOID ? null : timeIso;
    kind = kind === VOID ? ExamKind_DEADLINE_getInstance() : kind;
    this.id = id;
    this.subjectTag = subjectTag;
    this.dateIso = dateIso;
    this.timeIso = timeIso;
    this.kind = kind;
  }
  protoOf(Exam).m19 = function () {
    return this.id;
  };
  protoOf(Exam).o19 = function () {
    return this.subjectTag;
  };
  protoOf(Exam).g1a = function () {
    return this.dateIso;
  };
  protoOf(Exam).h1a = function () {
    return this.timeIso;
  };
  protoOf(Exam).eg = function () {
    return this.kind;
  };
  protoOf(Exam).yb = function () {
    return this.id;
  };
  protoOf(Exam).zb = function () {
    return this.subjectTag;
  };
  protoOf(Exam).v19 = function () {
    return this.dateIso;
  };
  protoOf(Exam).w19 = function () {
    return this.timeIso;
  };
  protoOf(Exam).x19 = function () {
    return this.kind;
  };
  protoOf(Exam).i1a = function (id, subjectTag, dateIso, timeIso, kind) {
    return new Exam(id, subjectTag, dateIso, timeIso, kind);
  };
  protoOf(Exam).copy = function (id, subjectTag, dateIso, timeIso, kind, $super) {
    id = id === VOID ? this.id : id;
    subjectTag = subjectTag === VOID ? this.subjectTag : subjectTag;
    dateIso = dateIso === VOID ? this.dateIso : dateIso;
    timeIso = timeIso === VOID ? this.timeIso : timeIso;
    kind = kind === VOID ? this.kind : kind;
    return this.i1a(id, subjectTag, dateIso, timeIso, kind);
  };
  protoOf(Exam).toString = function () {
    return 'Exam(id=' + this.id + ', subjectTag=' + this.subjectTag + ', dateIso=' + this.dateIso + ', timeIso=' + this.timeIso + ', kind=' + this.kind.toString() + ')';
  };
  protoOf(Exam).hashCode = function () {
    var result = getStringHashCode(this.id);
    result = imul(result, 31) + (this.subjectTag == null ? 0 : getStringHashCode(this.subjectTag)) | 0;
    result = imul(result, 31) + getStringHashCode(this.dateIso) | 0;
    result = imul(result, 31) + (this.timeIso == null ? 0 : getStringHashCode(this.timeIso)) | 0;
    result = imul(result, 31) + this.kind.hashCode() | 0;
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
    return true;
  };
  function Companion_1() {
    Companion_instance_2 = this;
    var tmp = this;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.j1a_1 = [null, null, createSimpleEnumSerializer('com.cramagotchi.model.EvolutionStage', values_1()), createSimpleEnumSerializer('com.cramagotchi.model.MonsterStatus', values_0()), null, null, null, null, null];
  }
  protoOf(Companion_1).j19 = function () {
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
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.model.MonsterState', this, 9);
    tmp0_serialDesc.vo('name', true);
    tmp0_serialDesc.vo('xp', true);
    tmp0_serialDesc.vo('stage', true);
    tmp0_serialDesc.vo('status', true);
    tmp0_serialDesc.vo('lastFedAt', false);
    tmp0_serialDesc.vo('eatingUntil', true);
    tmp0_serialDesc.vo('sleepUntil', true);
    tmp0_serialDesc.vo('hue', true);
    tmp0_serialDesc.vo('sleepBlockMs', true);
    this.k1a_1 = tmp0_serialDesc;
  }
  protoOf($serializer_1).l1a = function (encoder, value) {
    var tmp0_desc = this.k1a_1;
    var tmp1_output = encoder.gi(tmp0_desc);
    var tmp2_cached = Companion_getInstance_1().j1a_1;
    if (tmp1_output.dk(tmp0_desc, 0) ? true : !(value.name === 'Munch')) {
      tmp1_output.vj(tmp0_desc, 0, value.name);
    }
    if (tmp1_output.dk(tmp0_desc, 1) ? true : !(value.xp === 0)) {
      tmp1_output.qj(tmp0_desc, 1, value.xp);
    }
    if (tmp1_output.dk(tmp0_desc, 2) ? true : !value.stage.equals(EvolutionStage_EGG_getInstance())) {
      tmp1_output.xj(tmp0_desc, 2, tmp2_cached[2], value.stage);
    }
    if (tmp1_output.dk(tmp0_desc, 3) ? true : !value.status.equals(MonsterStatus_IDLE_getInstance())) {
      tmp1_output.xj(tmp0_desc, 3, tmp2_cached[3], value.status);
    }
    tmp1_output.tj(tmp0_desc, 4, value.lastFedAt);
    if (tmp1_output.dk(tmp0_desc, 5) ? true : !(value.eatingUntil == null)) {
      tmp1_output.zj(tmp0_desc, 5, DoubleSerializer_getInstance(), value.eatingUntil);
    }
    if (tmp1_output.dk(tmp0_desc, 6) ? true : !(value.sleepUntil == null)) {
      tmp1_output.zj(tmp0_desc, 6, DoubleSerializer_getInstance(), value.sleepUntil);
    }
    if (tmp1_output.dk(tmp0_desc, 7) ? true : !(value.hue == null)) {
      tmp1_output.zj(tmp0_desc, 7, IntSerializer_getInstance(), value.hue);
    }
    if (tmp1_output.dk(tmp0_desc, 8) ? true : !(value.sleepBlockMs == null)) {
      tmp1_output.zj(tmp0_desc, 8, DoubleSerializer_getInstance(), value.sleepBlockMs);
    }
    tmp1_output.hi(tmp0_desc);
  };
  protoOf($serializer_1).rf = function (encoder, value) {
    return this.l1a(encoder, value instanceof MonsterState ? value : THROW_CCE());
  };
  protoOf($serializer_1).sf = function (decoder) {
    var tmp0_desc = this.k1a_1;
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
    var tmp13_input = decoder.gi(tmp0_desc);
    var tmp14_cached = Companion_getInstance_1().j1a_1;
    if (tmp13_input.wi()) {
      tmp4_local0 = tmp13_input.qi(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp13_input.li(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp13_input.si(tmp0_desc, 2, tmp14_cached[2], tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp13_input.si(tmp0_desc, 3, tmp14_cached[3], tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp13_input.oi(tmp0_desc, 4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp13_input.ui(tmp0_desc, 5, DoubleSerializer_getInstance(), tmp9_local5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
      tmp10_local6 = tmp13_input.ui(tmp0_desc, 6, DoubleSerializer_getInstance(), tmp10_local6);
      tmp3_bitMask0 = tmp3_bitMask0 | 64;
      tmp11_local7 = tmp13_input.ui(tmp0_desc, 7, IntSerializer_getInstance(), tmp11_local7);
      tmp3_bitMask0 = tmp3_bitMask0 | 128;
      tmp12_local8 = tmp13_input.ui(tmp0_desc, 8, DoubleSerializer_getInstance(), tmp12_local8);
      tmp3_bitMask0 = tmp3_bitMask0 | 256;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp13_input.xi(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp13_input.qi(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp13_input.li(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp13_input.si(tmp0_desc, 2, tmp14_cached[2], tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp13_input.si(tmp0_desc, 3, tmp14_cached[3], tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp13_input.oi(tmp0_desc, 4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp13_input.ui(tmp0_desc, 5, DoubleSerializer_getInstance(), tmp9_local5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          case 6:
            tmp10_local6 = tmp13_input.ui(tmp0_desc, 6, DoubleSerializer_getInstance(), tmp10_local6);
            tmp3_bitMask0 = tmp3_bitMask0 | 64;
            break;
          case 7:
            tmp11_local7 = tmp13_input.ui(tmp0_desc, 7, IntSerializer_getInstance(), tmp11_local7);
            tmp3_bitMask0 = tmp3_bitMask0 | 128;
            break;
          case 8:
            tmp12_local8 = tmp13_input.ui(tmp0_desc, 8, DoubleSerializer_getInstance(), tmp12_local8);
            tmp3_bitMask0 = tmp3_bitMask0 | 256;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp13_input.hi(tmp0_desc);
    return MonsterState_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, tmp10_local6, tmp11_local7, tmp12_local8, null);
  };
  protoOf($serializer_1).qf = function () {
    return this.k1a_1;
  };
  protoOf($serializer_1).kp = function () {
    var tmp0_cached = Companion_getInstance_1().j1a_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer_getInstance(), IntSerializer_getInstance(), tmp0_cached[2], tmp0_cached[3], DoubleSerializer_getInstance(), get_nullable(DoubleSerializer_getInstance()), get_nullable(DoubleSerializer_getInstance()), get_nullable(IntSerializer_getInstance()), get_nullable(DoubleSerializer_getInstance())];
  };
  var $serializer_instance_1;
  function $serializer_getInstance_1() {
    if ($serializer_instance_1 == null)
      new $serializer_1();
    return $serializer_instance_1;
  }
  function MonsterState_init_$Init$(seen0, name, xp, stage, status, lastFedAt, eatingUntil, sleepUntil, hue, sleepBlockMs, serializationConstructorMarker, $this) {
    if (!(16 === (16 & seen0))) {
      throwMissingFieldException(seen0, 16, $serializer_getInstance_1().k1a_1);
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
    return $this;
  }
  function MonsterState_init_$Create$(seen0, name, xp, stage, status, lastFedAt, eatingUntil, sleepUntil, hue, sleepBlockMs, serializationConstructorMarker) {
    return MonsterState_init_$Init$(seen0, name, xp, stage, status, lastFedAt, eatingUntil, sleepUntil, hue, sleepBlockMs, serializationConstructorMarker, objectCreate(protoOf(MonsterState)));
  }
  function MonsterState(name, xp, stage, status, lastFedAt, eatingUntil, sleepUntil, hue, sleepBlockMs) {
    Companion_getInstance_1();
    name = name === VOID ? 'Munch' : name;
    xp = xp === VOID ? 0 : xp;
    stage = stage === VOID ? EvolutionStage_EGG_getInstance() : stage;
    status = status === VOID ? MonsterStatus_IDLE_getInstance() : status;
    eatingUntil = eatingUntil === VOID ? null : eatingUntil;
    sleepUntil = sleepUntil === VOID ? null : sleepUntil;
    hue = hue === VOID ? null : hue;
    sleepBlockMs = sleepBlockMs === VOID ? null : sleepBlockMs;
    this.name = name;
    this.xp = xp;
    this.stage = stage;
    this.status = status;
    this.lastFedAt = lastFedAt;
    this.eatingUntil = eatingUntil;
    this.sleepUntil = sleepUntil;
    this.hue = hue;
    this.sleepBlockMs = sleepBlockMs;
  }
  protoOf(MonsterState).f2 = function () {
    return this.name;
  };
  protoOf(MonsterState).m1a = function () {
    return this.xp;
  };
  protoOf(MonsterState).n1a = function () {
    return this.stage;
  };
  protoOf(MonsterState).o1a = function () {
    return this.status;
  };
  protoOf(MonsterState).p1a = function () {
    return this.lastFedAt;
  };
  protoOf(MonsterState).q1a = function () {
    return this.eatingUntil;
  };
  protoOf(MonsterState).r1a = function () {
    return this.sleepUntil;
  };
  protoOf(MonsterState).s1a = function () {
    return this.hue;
  };
  protoOf(MonsterState).t1a = function () {
    return this.sleepBlockMs;
  };
  protoOf(MonsterState).yb = function () {
    return this.name;
  };
  protoOf(MonsterState).zb = function () {
    return this.xp;
  };
  protoOf(MonsterState).v19 = function () {
    return this.stage;
  };
  protoOf(MonsterState).w19 = function () {
    return this.status;
  };
  protoOf(MonsterState).x19 = function () {
    return this.lastFedAt;
  };
  protoOf(MonsterState).y19 = function () {
    return this.eatingUntil;
  };
  protoOf(MonsterState).z19 = function () {
    return this.sleepUntil;
  };
  protoOf(MonsterState).a1a = function () {
    return this.hue;
  };
  protoOf(MonsterState).b1a = function () {
    return this.sleepBlockMs;
  };
  protoOf(MonsterState).u1a = function (name, xp, stage, status, lastFedAt, eatingUntil, sleepUntil, hue, sleepBlockMs) {
    return new MonsterState(name, xp, stage, status, lastFedAt, eatingUntil, sleepUntil, hue, sleepBlockMs);
  };
  protoOf(MonsterState).copy = function (name, xp, stage, status, lastFedAt, eatingUntil, sleepUntil, hue, sleepBlockMs, $super) {
    name = name === VOID ? this.name : name;
    xp = xp === VOID ? this.xp : xp;
    stage = stage === VOID ? this.stage : stage;
    status = status === VOID ? this.status : status;
    lastFedAt = lastFedAt === VOID ? this.lastFedAt : lastFedAt;
    eatingUntil = eatingUntil === VOID ? this.eatingUntil : eatingUntil;
    sleepUntil = sleepUntil === VOID ? this.sleepUntil : sleepUntil;
    hue = hue === VOID ? this.hue : hue;
    sleepBlockMs = sleepBlockMs === VOID ? this.sleepBlockMs : sleepBlockMs;
    return this.u1a(name, xp, stage, status, lastFedAt, eatingUntil, sleepUntil, hue, sleepBlockMs);
  };
  protoOf(MonsterState).toString = function () {
    return 'MonsterState(name=' + this.name + ', xp=' + this.xp + ', stage=' + this.stage.toString() + ', status=' + this.status.toString() + ', lastFedAt=' + this.lastFedAt + ', eatingUntil=' + this.eatingUntil + ', sleepUntil=' + this.sleepUntil + ', hue=' + this.hue + ', sleepBlockMs=' + this.sleepBlockMs + ')';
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
    return true;
  };
  function Companion_2() {
  }
  protoOf(Companion_2).j19 = function () {
    return $serializer_getInstance_2();
  };
  var Companion_instance_3;
  function Companion_getInstance_2() {
    return Companion_instance_3;
  }
  function $serializer_2() {
    $serializer_instance_2 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.model.CollectedMonster', this, 4);
    tmp0_serialDesc.vo('speciesId', false);
    tmp0_serialDesc.vo('hue', false);
    tmp0_serialDesc.vo('collectedAt', false);
    tmp0_serialDesc.vo('sleeping', true);
    this.v1a_1 = tmp0_serialDesc;
  }
  protoOf($serializer_2).w1a = function (encoder, value) {
    var tmp0_desc = this.v1a_1;
    var tmp1_output = encoder.gi(tmp0_desc);
    tmp1_output.vj(tmp0_desc, 0, value.speciesId);
    tmp1_output.qj(tmp0_desc, 1, value.hue);
    tmp1_output.tj(tmp0_desc, 2, value.collectedAt);
    if (tmp1_output.dk(tmp0_desc, 3) ? true : !(value.sleeping === false)) {
      tmp1_output.nj(tmp0_desc, 3, value.sleeping);
    }
    tmp1_output.hi(tmp0_desc);
  };
  protoOf($serializer_2).rf = function (encoder, value) {
    return this.w1a(encoder, value instanceof CollectedMonster ? value : THROW_CCE());
  };
  protoOf($serializer_2).sf = function (decoder) {
    var tmp0_desc = this.v1a_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = 0;
    var tmp6_local2 = 0.0;
    var tmp7_local3 = false;
    var tmp8_input = decoder.gi(tmp0_desc);
    if (tmp8_input.wi()) {
      tmp4_local0 = tmp8_input.qi(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp8_input.li(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp8_input.oi(tmp0_desc, 2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp8_input.ii(tmp0_desc, 3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp8_input.xi(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp8_input.qi(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp8_input.li(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp8_input.oi(tmp0_desc, 2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp8_input.ii(tmp0_desc, 3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp8_input.hi(tmp0_desc);
    return CollectedMonster_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, null);
  };
  protoOf($serializer_2).qf = function () {
    return this.v1a_1;
  };
  protoOf($serializer_2).kp = function () {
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
      throwMissingFieldException(seen0, 7, $serializer_getInstance_2().v1a_1);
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
  protoOf(CollectedMonster).x1a = function () {
    return this.speciesId;
  };
  protoOf(CollectedMonster).s1a = function () {
    return this.hue;
  };
  protoOf(CollectedMonster).y1a = function () {
    return this.collectedAt;
  };
  protoOf(CollectedMonster).z1a = function () {
    return this.sleeping;
  };
  protoOf(CollectedMonster).yb = function () {
    return this.speciesId;
  };
  protoOf(CollectedMonster).zb = function () {
    return this.hue;
  };
  protoOf(CollectedMonster).v19 = function () {
    return this.collectedAt;
  };
  protoOf(CollectedMonster).w19 = function () {
    return this.sleeping;
  };
  protoOf(CollectedMonster).a1b = function (speciesId, hue, collectedAt, sleeping) {
    return new CollectedMonster(speciesId, hue, collectedAt, sleeping);
  };
  protoOf(CollectedMonster).copy = function (speciesId, hue, collectedAt, sleeping, $super) {
    speciesId = speciesId === VOID ? this.speciesId : speciesId;
    hue = hue === VOID ? this.hue : hue;
    collectedAt = collectedAt === VOID ? this.collectedAt : collectedAt;
    sleeping = sleeping === VOID ? this.sleeping : sleeping;
    return this.a1b(speciesId, hue, collectedAt, sleeping);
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
    tmp.b1b_1 = [new ReferenceArraySerializer(getKClass(StudyTask), $serializer_getInstance()), null, null, new ArrayListSerializer($serializer_getInstance_0()), new ArrayListSerializer($serializer_getInstance_2())];
  }
  protoOf(Companion_3).j19 = function () {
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
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.model.AppState', this, 5);
    tmp0_serialDesc.vo('tasks', true);
    tmp0_serialDesc.vo('monster', false);
    tmp0_serialDesc.vo('examDateIso', true);
    tmp0_serialDesc.vo('exams', true);
    tmp0_serialDesc.vo('collection', true);
    this.c1b_1 = tmp0_serialDesc;
  }
  protoOf($serializer_3).d1b = function (encoder, value) {
    var tmp0_desc = this.c1b_1;
    var tmp1_output = encoder.gi(tmp0_desc);
    var tmp2_cached = Companion_getInstance_3().b1b_1;
    var tmp;
    if (tmp1_output.dk(tmp0_desc, 0)) {
      tmp = true;
    } else {
      // Inline function 'kotlin.emptyArray' call
      var tmp$ret$0 = [];
      tmp = !equals(value.tasks, tmp$ret$0);
    }
    if (tmp) {
      tmp1_output.xj(tmp0_desc, 0, tmp2_cached[0], value.tasks);
    }
    tmp1_output.xj(tmp0_desc, 1, $serializer_getInstance_1(), value.monster);
    if (tmp1_output.dk(tmp0_desc, 2) ? true : !(value.examDateIso == null)) {
      tmp1_output.zj(tmp0_desc, 2, StringSerializer_getInstance(), value.examDateIso);
    }
    if (tmp1_output.dk(tmp0_desc, 3) ? true : !equals(value.exams, emptyList())) {
      tmp1_output.xj(tmp0_desc, 3, tmp2_cached[3], value.exams);
    }
    if (tmp1_output.dk(tmp0_desc, 4) ? true : !equals(value.collection, emptyList())) {
      tmp1_output.xj(tmp0_desc, 4, tmp2_cached[4], value.collection);
    }
    tmp1_output.hi(tmp0_desc);
  };
  protoOf($serializer_3).rf = function (encoder, value) {
    return this.d1b(encoder, value instanceof AppState ? value : THROW_CCE());
  };
  protoOf($serializer_3).sf = function (decoder) {
    var tmp0_desc = this.c1b_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_input = decoder.gi(tmp0_desc);
    var tmp10_cached = Companion_getInstance_3().b1b_1;
    if (tmp9_input.wi()) {
      tmp4_local0 = tmp9_input.si(tmp0_desc, 0, tmp10_cached[0], tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp9_input.si(tmp0_desc, 1, $serializer_getInstance_1(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp9_input.ui(tmp0_desc, 2, StringSerializer_getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp9_input.si(tmp0_desc, 3, tmp10_cached[3], tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp9_input.si(tmp0_desc, 4, tmp10_cached[4], tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp9_input.xi(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp9_input.si(tmp0_desc, 0, tmp10_cached[0], tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp9_input.si(tmp0_desc, 1, $serializer_getInstance_1(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp9_input.ui(tmp0_desc, 2, StringSerializer_getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp9_input.si(tmp0_desc, 3, tmp10_cached[3], tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp9_input.si(tmp0_desc, 4, tmp10_cached[4], tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp9_input.hi(tmp0_desc);
    return AppState_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, null);
  };
  protoOf($serializer_3).qf = function () {
    return this.c1b_1;
  };
  protoOf($serializer_3).kp = function () {
    var tmp0_cached = Companion_getInstance_3().b1b_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [tmp0_cached[0], $serializer_getInstance_1(), get_nullable(StringSerializer_getInstance()), tmp0_cached[3], tmp0_cached[4]];
  };
  var $serializer_instance_3;
  function $serializer_getInstance_3() {
    if ($serializer_instance_3 == null)
      new $serializer_3();
    return $serializer_instance_3;
  }
  function AppState_init_$Init$(seen0, tasks, monster, examDateIso, exams, collection, serializationConstructorMarker, $this) {
    if (!(2 === (2 & seen0))) {
      throwMissingFieldException(seen0, 2, $serializer_getInstance_3().c1b_1);
    }
    if (0 === (seen0 & 1)) {
      var tmp = $this;
      // Inline function 'kotlin.emptyArray' call
      tmp.tasks = [];
    } else
      $this.tasks = tasks;
    $this.monster = monster;
    if (0 === (seen0 & 4))
      $this.examDateIso = null;
    else
      $this.examDateIso = examDateIso;
    if (0 === (seen0 & 8))
      $this.exams = emptyList();
    else
      $this.exams = exams;
    if (0 === (seen0 & 16))
      $this.collection = emptyList();
    else
      $this.collection = collection;
    return $this;
  }
  function AppState_init_$Create$(seen0, tasks, monster, examDateIso, exams, collection, serializationConstructorMarker) {
    return AppState_init_$Init$(seen0, tasks, monster, examDateIso, exams, collection, serializationConstructorMarker, objectCreate(protoOf(AppState)));
  }
  function AppState(tasks, monster, examDateIso, exams, collection) {
    Companion_getInstance_3();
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
    this.tasks = tasks;
    this.monster = monster;
    this.examDateIso = examDateIso;
    this.exams = exams;
    this.collection = collection;
  }
  protoOf(AppState).e1b = function () {
    return this.tasks;
  };
  protoOf(AppState).f1b = function () {
    return this.monster;
  };
  protoOf(AppState).g1b = function () {
    return this.examDateIso;
  };
  protoOf(AppState).h1b = function () {
    return this.exams;
  };
  protoOf(AppState).i1b = function () {
    return this.collection;
  };
  protoOf(AppState).yb = function () {
    return this.tasks;
  };
  protoOf(AppState).zb = function () {
    return this.monster;
  };
  protoOf(AppState).v19 = function () {
    return this.examDateIso;
  };
  protoOf(AppState).w19 = function () {
    return this.exams;
  };
  protoOf(AppState).x19 = function () {
    return this.collection;
  };
  protoOf(AppState).j1b = function (tasks, monster, examDateIso, exams, collection) {
    return new AppState(tasks, monster, examDateIso, exams, collection);
  };
  protoOf(AppState).copy = function (tasks, monster, examDateIso, exams, collection, $super) {
    tasks = tasks === VOID ? this.tasks : tasks;
    monster = monster === VOID ? this.monster : monster;
    examDateIso = examDateIso === VOID ? this.examDateIso : examDateIso;
    exams = exams === VOID ? this.exams : exams;
    collection = collection === VOID ? this.collection : collection;
    return this.j1b(tasks, monster, examDateIso, exams, collection);
  };
  protoOf(AppState).toString = function () {
    return 'AppState(tasks=' + toString(this.tasks) + ', monster=' + this.monster.toString() + ', examDateIso=' + this.examDateIso + ', exams=' + toString(this.exams) + ', collection=' + toString(this.collection) + ')';
  };
  protoOf(AppState).hashCode = function () {
    var result = hashCode(this.tasks);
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
    $this$Json.ay_1 = true;
    $this$Json.cy_1 = true;
    return Unit_instance;
  }
  function FriendCache() {
    FriendCache_instance = this;
    var tmp = this;
    tmp.k1b_1 = Json(VOID, FriendCache$json$lambda);
  }
  protoOf(FriendCache).key = function (code) {
    return 'cramagotchi_friend_' + FriendCode_instance.normalize(code);
  };
  protoOf(FriendCache).save = function (store, snapshot) {
    store.set(this.key(snapshot.code), this.k1b_1.ix(Companion_getInstance_6().j19(), snapshot));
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
      var value = this.k1b_1.jx(Companion_getInstance_6().j19(), raw);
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
    return new HttpRequestSpec('PUT', '/players/' + code, mapOf([to('X-Device-Token', deviceToken), to('Content-Type', 'application/json')]), get_json().ix(Companion_getInstance_6().j19(), snapshot));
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
      var obj = get_jsonObject(Default_getInstance().kx(body));
      tmp = new RegisterOutcome(new Registration(get_jsonPrimitive(getValue(obj, 'code')).oz(), get_jsonPrimitive(getValue(obj, 'deviceToken')).oz()));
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
      tmp = new SnapshotOutcome(get_json().jx(Companion_getInstance_6().j19(), body));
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
    $this$Json.ay_1 = true;
    $this$Json.cy_1 = true;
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
  protoOf(NetworkFailure).eg = function () {
    return this.kind;
  };
  protoOf(NetworkFailure).o1a = function () {
    return this.status;
  };
  protoOf(NetworkFailure).yb = function () {
    return this.kind;
  };
  protoOf(NetworkFailure).zb = function () {
    return this.status;
  };
  protoOf(NetworkFailure).o1b = function (kind, status) {
    return new NetworkFailure(kind, status);
  };
  protoOf(NetworkFailure).copy = function (kind, status, $super) {
    kind = kind === VOID ? this.kind : kind;
    status = status === VOID ? this.status : status;
    return this.o1b(kind, status);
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
  protoOf(Registration).p1b = function () {
    return this.code;
  };
  protoOf(Registration).q1b = function () {
    return this.deviceToken;
  };
  protoOf(Registration).yb = function () {
    return this.code;
  };
  protoOf(Registration).zb = function () {
    return this.deviceToken;
  };
  protoOf(Registration).r1b = function (code, deviceToken) {
    return new Registration(code, deviceToken);
  };
  protoOf(Registration).copy = function (code, deviceToken, $super) {
    code = code === VOID ? this.code : code;
    deviceToken = deviceToken === VOID ? this.deviceToken : deviceToken;
    return this.r1b(code, deviceToken);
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
  protoOf(Companion_4).j19 = function () {
    return $serializer_getInstance_4();
  };
  var Companion_instance_5;
  function Companion_getInstance_4() {
    return Companion_instance_5;
  }
  function $serializer_4() {
    $serializer_instance_4 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.network.HttpHeader', this, 2);
    tmp0_serialDesc.vo('name', false);
    tmp0_serialDesc.vo('value', false);
    this.s1b_1 = tmp0_serialDesc;
  }
  protoOf($serializer_4).t1b = function (encoder, value) {
    var tmp0_desc = this.s1b_1;
    var tmp1_output = encoder.gi(tmp0_desc);
    tmp1_output.vj(tmp0_desc, 0, value.name);
    tmp1_output.vj(tmp0_desc, 1, value.value);
    tmp1_output.hi(tmp0_desc);
  };
  protoOf($serializer_4).rf = function (encoder, value) {
    return this.t1b(encoder, value instanceof HttpHeader ? value : THROW_CCE());
  };
  protoOf($serializer_4).sf = function (decoder) {
    var tmp0_desc = this.s1b_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_input = decoder.gi(tmp0_desc);
    if (tmp6_input.wi()) {
      tmp4_local0 = tmp6_input.qi(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp6_input.qi(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp6_input.xi(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp6_input.qi(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp6_input.qi(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp6_input.hi(tmp0_desc);
    return HttpHeader_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, null);
  };
  protoOf($serializer_4).qf = function () {
    return this.s1b_1;
  };
  protoOf($serializer_4).kp = function () {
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
      throwMissingFieldException(seen0, 3, $serializer_getInstance_4().s1b_1);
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
  protoOf(HttpHeader).r1b = function (name, value) {
    return new HttpHeader(name, value);
  };
  protoOf(HttpHeader).copy = function (name, value, $super) {
    name = name === VOID ? this.name : name;
    value = value === VOID ? this.value : value;
    return this.r1b(name, value);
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
    tmp.u1b_1 = [null, null, new LinkedHashMapSerializer(StringSerializer_getInstance(), StringSerializer_getInstance()), null];
  }
  protoOf(Companion_5).j19 = function () {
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
    tmp0_serialDesc.vo('method', false);
    tmp0_serialDesc.vo('path', false);
    tmp0_serialDesc.vo('headers', true);
    tmp0_serialDesc.vo('body', true);
    this.v1b_1 = tmp0_serialDesc;
  }
  protoOf($serializer_5).w1b = function (encoder, value) {
    var tmp0_desc = this.v1b_1;
    var tmp1_output = encoder.gi(tmp0_desc);
    var tmp2_cached = Companion_getInstance_5().u1b_1;
    tmp1_output.vj(tmp0_desc, 0, value.method);
    tmp1_output.vj(tmp0_desc, 1, value.path);
    if (tmp1_output.dk(tmp0_desc, 2) ? true : !equals(value.headers, emptyMap())) {
      tmp1_output.xj(tmp0_desc, 2, tmp2_cached[2], value.headers);
    }
    if (tmp1_output.dk(tmp0_desc, 3) ? true : !(value.body == null)) {
      tmp1_output.zj(tmp0_desc, 3, StringSerializer_getInstance(), value.body);
    }
    tmp1_output.hi(tmp0_desc);
  };
  protoOf($serializer_5).rf = function (encoder, value) {
    return this.w1b(encoder, value instanceof HttpRequestSpec ? value : THROW_CCE());
  };
  protoOf($serializer_5).sf = function (decoder) {
    var tmp0_desc = this.v1b_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_input = decoder.gi(tmp0_desc);
    var tmp9_cached = Companion_getInstance_5().u1b_1;
    if (tmp8_input.wi()) {
      tmp4_local0 = tmp8_input.qi(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp8_input.qi(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp8_input.si(tmp0_desc, 2, tmp9_cached[2], tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp8_input.ui(tmp0_desc, 3, StringSerializer_getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp8_input.xi(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp8_input.qi(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp8_input.qi(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp8_input.si(tmp0_desc, 2, tmp9_cached[2], tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp8_input.ui(tmp0_desc, 3, StringSerializer_getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp8_input.hi(tmp0_desc);
    return HttpRequestSpec_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, null);
  };
  protoOf($serializer_5).qf = function () {
    return this.v1b_1;
  };
  protoOf($serializer_5).kp = function () {
    var tmp0_cached = Companion_getInstance_5().u1b_1;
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
      throwMissingFieldException(seen0, 3, $serializer_getInstance_5().v1b_1);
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
  protoOf(HttpRequestSpec).x1b = function () {
    return this.method;
  };
  protoOf(HttpRequestSpec).y1b = function () {
    return this.path;
  };
  protoOf(HttpRequestSpec).z1b = function () {
    return this.headers;
  };
  protoOf(HttpRequestSpec).a1c = function () {
    return this.body;
  };
  protoOf(HttpRequestSpec).headerEntries = function () {
    // Inline function 'kotlin.collections.map' call
    var this_0 = this.headers;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(this_0.i());
    // Inline function 'kotlin.collections.iterator' call
    var tmp0_iterator = this_0.b2().f();
    while (tmp0_iterator.g()) {
      var item = tmp0_iterator.h();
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
  protoOf(HttpRequestSpec).v19 = function () {
    return this.headers;
  };
  protoOf(HttpRequestSpec).w19 = function () {
    return this.body;
  };
  protoOf(HttpRequestSpec).b1c = function (method, path, headers, body) {
    return new HttpRequestSpec(method, path, headers, body);
  };
  protoOf(HttpRequestSpec).copy = function (method, path, headers, body, $super) {
    method = method === VOID ? this.method : method;
    path = path === VOID ? this.path : path;
    headers = headers === VOID ? this.headers : headers;
    body = body === VOID ? this.body : body;
    return this.b1c(method, path, headers, body);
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
  protoOf(RegisterOutcome).c1c = function () {
    return this.registration;
  };
  protoOf(RegisterOutcome).d1c = function () {
    return this.failure;
  };
  protoOf(RegisterOutcome).yb = function () {
    return this.registration;
  };
  protoOf(RegisterOutcome).zb = function () {
    return this.failure;
  };
  protoOf(RegisterOutcome).e1c = function (registration, failure) {
    return new RegisterOutcome(registration, failure);
  };
  protoOf(RegisterOutcome).copy = function (registration, failure, $super) {
    registration = registration === VOID ? this.registration : registration;
    failure = failure === VOID ? this.failure : failure;
    return this.e1c(registration, failure);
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
  protoOf(SnapshotOutcome).f1c = function () {
    return this.snapshot;
  };
  protoOf(SnapshotOutcome).d1c = function () {
    return this.failure;
  };
  protoOf(SnapshotOutcome).yb = function () {
    return this.snapshot;
  };
  protoOf(SnapshotOutcome).zb = function () {
    return this.failure;
  };
  protoOf(SnapshotOutcome).g1c = function (snapshot, failure) {
    return new SnapshotOutcome(snapshot, failure);
  };
  protoOf(SnapshotOutcome).copy = function (snapshot, failure, $super) {
    snapshot = snapshot === VOID ? this.snapshot : snapshot;
    failure = failure === VOID ? this.failure : failure;
    return this.g1c(snapshot, failure);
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
    $this$Json.cy_1 = true;
    $this$Json.ay_1 = true;
    return Unit_instance;
  }
  function StorageRepository() {
    StorageRepository_instance = this;
    this.STORAGE_KEY = 'cramagotchi_state';
    var tmp = this;
    tmp.h1c_1 = Json(VOID, StorageRepository$json$lambda);
  }
  protoOf(StorageRepository).i1c = function () {
    return this.STORAGE_KEY;
  };
  protoOf(StorageRepository).serialize = function (state) {
    return this.h1c_1.ix(Companion_getInstance_3().j19(), state);
  };
  protoOf(StorageRepository).deserialize = function (jsonStr) {
    var tmp;
    try {
      tmp = this.h1c_1.jx(Companion_getInstance_3().j19(), jsonStr);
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
      return decoded.copy(VOID, VOID, VOID, listOf(new Exam('exam-1', null, decoded.examDateIso)));
    }
    return decoded;
  };
  var StorageRepository_instance;
  function StorageRepository_getInstance() {
    if (StorageRepository_instance == null)
      new StorageRepository();
    return StorageRepository_instance;
  }
  function FriendCode() {
    this.ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
    this.MIN_LENGTH = 6;
    this.MAX_LENGTH = 8;
  }
  protoOf(FriendCode).j1c = function () {
    return this.ALPHABET;
  };
  protoOf(FriendCode).k1c = function () {
    return this.MIN_LENGTH;
  };
  protoOf(FriendCode).l1c = function () {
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
    tmp.l1b_1 = [null, null, null, null, new ArrayListSerializer($serializer_getInstance_2()), null];
  }
  protoOf(Companion_6).j19 = function () {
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
    tmp0_serialDesc.vo('code', false);
    tmp0_serialDesc.vo('displayName', false);
    tmp0_serialDesc.vo('currentStage', false);
    tmp0_serialDesc.vo('currentHue', false);
    tmp0_serialDesc.vo('collection', false);
    tmp0_serialDesc.vo('updatedAt', false);
    this.m1c_1 = tmp0_serialDesc;
  }
  protoOf($serializer_6).n1c = function (encoder, value) {
    var tmp0_desc = this.m1c_1;
    var tmp1_output = encoder.gi(tmp0_desc);
    var tmp2_cached = Companion_getInstance_6().l1b_1;
    tmp1_output.vj(tmp0_desc, 0, value.code);
    tmp1_output.vj(tmp0_desc, 1, value.displayName);
    tmp1_output.vj(tmp0_desc, 2, value.currentStage);
    tmp1_output.qj(tmp0_desc, 3, value.currentHue);
    tmp1_output.xj(tmp0_desc, 4, tmp2_cached[4], value.collection);
    tmp1_output.tj(tmp0_desc, 5, value.updatedAt);
    tmp1_output.hi(tmp0_desc);
  };
  protoOf($serializer_6).rf = function (encoder, value) {
    return this.n1c(encoder, value instanceof PlayerSnapshot ? value : THROW_CCE());
  };
  protoOf($serializer_6).sf = function (decoder) {
    var tmp0_desc = this.m1c_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = 0;
    var tmp8_local4 = null;
    var tmp9_local5 = 0.0;
    var tmp10_input = decoder.gi(tmp0_desc);
    var tmp11_cached = Companion_getInstance_6().l1b_1;
    if (tmp10_input.wi()) {
      tmp4_local0 = tmp10_input.qi(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp10_input.qi(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp10_input.qi(tmp0_desc, 2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp10_input.li(tmp0_desc, 3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp10_input.si(tmp0_desc, 4, tmp11_cached[4], tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp10_input.oi(tmp0_desc, 5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp10_input.xi(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp10_input.qi(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp10_input.qi(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp10_input.qi(tmp0_desc, 2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp10_input.li(tmp0_desc, 3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp10_input.si(tmp0_desc, 4, tmp11_cached[4], tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp10_input.oi(tmp0_desc, 5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp10_input.hi(tmp0_desc);
    return PlayerSnapshot_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, null);
  };
  protoOf($serializer_6).qf = function () {
    return this.m1c_1;
  };
  protoOf($serializer_6).kp = function () {
    var tmp0_cached = Companion_getInstance_6().l1b_1;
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
      throwMissingFieldException(seen0, 63, $serializer_getInstance_6().m1c_1);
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
  protoOf(PlayerSnapshot).p1b = function () {
    return this.code;
  };
  protoOf(PlayerSnapshot).o1c = function () {
    return this.displayName;
  };
  protoOf(PlayerSnapshot).p1c = function () {
    return this.currentStage;
  };
  protoOf(PlayerSnapshot).q1c = function () {
    return this.currentHue;
  };
  protoOf(PlayerSnapshot).i1b = function () {
    return this.collection;
  };
  protoOf(PlayerSnapshot).r1c = function () {
    return this.updatedAt;
  };
  protoOf(PlayerSnapshot).yb = function () {
    return this.code;
  };
  protoOf(PlayerSnapshot).zb = function () {
    return this.displayName;
  };
  protoOf(PlayerSnapshot).v19 = function () {
    return this.currentStage;
  };
  protoOf(PlayerSnapshot).w19 = function () {
    return this.currentHue;
  };
  protoOf(PlayerSnapshot).x19 = function () {
    return this.collection;
  };
  protoOf(PlayerSnapshot).y19 = function () {
    return this.updatedAt;
  };
  protoOf(PlayerSnapshot).s1c = function (code, displayName, currentStage, currentHue, collection, updatedAt) {
    return new PlayerSnapshot(code, displayName, currentStage, currentHue, collection, updatedAt);
  };
  protoOf(PlayerSnapshot).copy = function (code, displayName, currentStage, currentHue, collection, updatedAt, $super) {
    code = code === VOID ? this.code : code;
    displayName = displayName === VOID ? this.displayName : displayName;
    currentStage = currentStage === VOID ? this.currentStage : currentStage;
    currentHue = currentHue === VOID ? this.currentHue : currentHue;
    collection = collection === VOID ? this.collection : collection;
    updatedAt = updatedAt === VOID ? this.updatedAt : updatedAt;
    return this.s1c(code, displayName, currentStage, currentHue, collection, updatedAt);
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
    return state.collection.i() > lastPushedCollectionSize;
  };
  var SnapshotPushPolicy_instance;
  function SnapshotPushPolicy_getInstance() {
    return SnapshotPushPolicy_instance;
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
  protoOf($serializer).lp = typeParametersSerializers;
  protoOf($serializer_0).lp = typeParametersSerializers;
  protoOf($serializer_1).lp = typeParametersSerializers;
  protoOf($serializer_2).lp = typeParametersSerializers;
  protoOf($serializer_3).lp = typeParametersSerializers;
  defineProp(protoOf(NetworkErrorKind), 'name', protoOf(NetworkErrorKind).f2);
  defineProp(protoOf(NetworkErrorKind), 'ordinal', protoOf(NetworkErrorKind).g2);
  protoOf($serializer_4).lp = typeParametersSerializers;
  protoOf($serializer_5).lp = typeParametersSerializers;
  protoOf($serializer_6).lp = typeParametersSerializers;
  //endregion
  //region block: init
  CramagotchiEngine_instance = new CramagotchiEngine();
  Companion_instance_3 = new Companion_2();
  FriendsApiRequests_instance = new FriendsApiRequests();
  Companion_instance_5 = new Companion_4();
  FriendCode_instance = new FriendCode();
  SnapshotBuilder_instance = new SnapshotBuilder();
  SnapshotPushPolicy_instance = new SnapshotPushPolicy();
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
  }
  $jsExportAll$(_);
  kotlin_kotlin.$jsExportAll$(_);
  //endregion
  return _;
}));

//# sourceMappingURL=cramagotchi-shared-logic.js.map
