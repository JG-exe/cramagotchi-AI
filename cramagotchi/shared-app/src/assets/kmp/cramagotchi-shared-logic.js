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
  var removePrefix = kotlin_kotlin.$_$.s4;
  var toIntOrNull = kotlin_kotlin.$_$.y4;
  var Unit_instance = kotlin_kotlin.$_$.a1;
  var maxOrNull = kotlin_kotlin.$_$.c2;
  var VOID = kotlin_kotlin.$_$.c;
  var coerceIn = kotlin_kotlin.$_$.g4;
  var numberToInt = kotlin_kotlin.$_$.w3;
  var Collection = kotlin_kotlin.$_$.c1;
  var isInterface = kotlin_kotlin.$_$.s3;
  var plus = kotlin_kotlin.$_$.g2;
  var _Char___init__impl__6a9atx = kotlin_kotlin.$_$.v;
  var charArrayOf = kotlin_kotlin.$_$.w2;
  var split = kotlin_kotlin.$_$.u4;
  var emptyList = kotlin_kotlin.$_$.o1;
  var protoOf = kotlin_kotlin.$_$.z3;
  var THROW_CCE = kotlin_kotlin.$_$.h5;
  var isCharSequence = kotlin_kotlin.$_$.r3;
  var trim = kotlin_kotlin.$_$.a5;
  var toString = kotlin_kotlin.$_$.b4;
  var charSequenceLength = kotlin_kotlin.$_$.z2;
  var roundToInt = kotlin_kotlin.$_$.c4;
  var copyToArray = kotlin_kotlin.$_$.n1;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.h1;
  var ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.e;
  var listOfNotNull = kotlin_kotlin.$_$.a2;
  var plus_0 = kotlin_kotlin.$_$.f2;
  var minOrNull = kotlin_kotlin.$_$.d2;
  var to = kotlin_kotlin.$_$.t5;
  var compareTo = kotlin_kotlin.$_$.b3;
  var toMutableList = kotlin_kotlin.$_$.o2;
  var initMetadataForObject = kotlin_kotlin.$_$.p3;
  var defineProp = kotlin_kotlin.$_$.c3;
  var THROW_IAE = kotlin_kotlin.$_$.i5;
  var Enum = kotlin_kotlin.$_$.d5;
  var initMetadataForClass = kotlin_kotlin.$_$.k3;
  var createSimpleEnumSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.k1;
  var initMetadataForCompanion = kotlin_kotlin.$_$.l3;
  var PluginGeneratedSerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.i1;
  var StringSerializer_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.m;
  var DoubleSerializer_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.k;
  var IntSerializer_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.l;
  var UnknownFieldException_init_$Create$ = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.c;
  var get_nullable = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.n;
  var BooleanSerializer_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.j;
  var typeParametersSerializers = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.e1;
  var GeneratedSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.f1;
  var throwMissingFieldException = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.m1;
  var objectCreate = kotlin_kotlin.$_$.y3;
  var getStringHashCode = kotlin_kotlin.$_$.i3;
  var getBooleanHashCode = kotlin_kotlin.$_$.f3;
  var getNumberHashCode = kotlin_kotlin.$_$.g3;
  var equals = kotlin_kotlin.$_$.d3;
  var getKClass = kotlin_kotlin.$_$.b;
  var ReferenceArraySerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.j1;
  var ArrayListSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.c1;
  var hashCode = kotlin_kotlin.$_$.j3;
  var Json = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.a;
  var Exception = kotlin_kotlin.$_$.e5;
  var listOf = kotlin_kotlin.$_$.b2;
  var StringBuilder_init_$Create$ = kotlin_kotlin.$_$.n;
  var charSequenceGet = kotlin_kotlin.$_$.y2;
  var isLetterOrDigit = kotlin_kotlin.$_$.q4;
  var contains = kotlin_kotlin.$_$.m4;
  var toList = kotlin_kotlin.$_$.l2;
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
  initMetadataForObject(StorageRepository, 'StorageRepository');
  initMetadataForObject(FriendCode, 'FriendCode');
  initMetadataForCompanion(Companion_4);
  initMetadataForObject($serializer_4, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(PlayerSnapshot, 'PlayerSnapshot', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance_4});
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
        destination.m(tmp0_safe_receiver);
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
    var tmp0_iterator = this_0.e();
    while (tmp0_iterator.f()) {
      var element = tmp0_iterator.g();
      // Inline function 'kotlin.collections.mapNotNullTo.<anonymous>' call
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.nextExamId.<anonymous>' call
      var tmp0_safe_receiver = toIntOrNull(removePrefix(element.id, 'exam-'));
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        // Inline function 'kotlin.contracts.contract' call
        destination.m(tmp0_safe_receiver);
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
      var tmp0_iterator = this_0.e();
      while (tmp0_iterator.f()) {
        var element = tmp0_iterator.g();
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
    if (!(parts.h() === 3))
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
    this.ku_1 = 'task-';
    this.lu_1 = 'exam-';
    this.mu_1 = 0.618034;
    this.nu_1 = 0.414213;
    this.BASE_FINISH_XP = 25;
    this.ou_1 = 8.64E7;
    this.pu_1 = 3000.0;
    this.qu_1 = 303000.0;
    this.ru_1 = 1203000.0;
  }
  protoOf(CramagotchiEngine).su = function (monsterName, now, seedHueRng) {
    // Inline function 'kotlin.emptyArray' call
    var tmp$ret$0 = [];
    return new AppState(tmp$ret$0, new MonsterState(monsterName, 0, EvolutionStage_EGG_getInstance(), MonsterStatus_IDLE_getInstance(), now, VOID, VOID, hueFrom(this, seedHueRng)), VOID, VOID, emptyList());
  };
  protoOf(CramagotchiEngine).createInitialState = function (monsterName, now, seedHueRng, $super) {
    seedHueRng = seedHueRng === VOID ? 0.5 : seedHueRng;
    return this.su(monsterName, now, seedHueRng);
  };
  protoOf(CramagotchiEngine).tu = function (state, title, weight, now, subjectTag, estimatedMinutes) {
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
    return this.tu(state, title, weight, now, subjectTag, estimatedMinutes);
  };
  protoOf(CramagotchiEngine).uu = function (state, taskId, title, weight, subjectTag, estimatedMinutes) {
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
    return this.uu(state, taskId, title, weight, subjectTag, estimatedMinutes);
  };
  protoOf(CramagotchiEngine).vu = function (state, taskId, now, actualMinutes, rng, hueRng) {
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
    return this.vu(state, taskId, now, actualMinutes, rng, hueRng);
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
        destination.m(element);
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
    var tmp0_iterator = this_0.e();
    while (tmp0_iterator.f()) {
      var item = tmp0_iterator.g();
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.nearestExamDays.<anonymous>' call
      var tmp$ret$1 = item.dateIso;
      destination.m(tmp$ret$1);
    }
    var dates = plus_0(destination, listOfNotNull(state.examDateIso));
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.mapNotNull' call
    // Inline function 'kotlin.collections.mapNotNullTo' call
    var destination_0 = ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEach' call
    var tmp0_iterator_0 = dates.e();
    while (tmp0_iterator_0.f()) {
      var element = tmp0_iterator_0.g();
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
        destination_0.m(tmp0_safe_receiver_0);
      }
    }
    // Inline function 'kotlin.collections.filterTo' call
    var destination_1 = ArrayList_init_$Create$();
    var tmp0_iterator_1 = destination_0.e();
    while (tmp0_iterator_1.f()) {
      var element_0 = tmp0_iterator_1.g();
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.nearestExamDays.<anonymous>' call
      if (element_0 >= 0) {
        destination_1.m(element_0);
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
      var tmp0_iterator = this_0.e();
      while (tmp0_iterator.f()) {
        var element = tmp0_iterator.g();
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
          destination.m(tmp0_safe_receiver_0);
        }
      }
      var iterator = destination.e();
      if (!iterator.f()) {
        tmp$ret$11 = null;
        break $l$block_0;
      }
      var minElem = iterator.g();
      if (!iterator.f()) {
        tmp$ret$11 = minElem;
        break $l$block_0;
      }
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.nearestUpcomingExam.<anonymous>' call
      var days = minElem.da();
      var minValue = days;
      do {
        var e = iterator.g();
        // Inline function 'com.cramagotchi.engine.CramagotchiEngine.nearestUpcomingExam.<anonymous>' call
        var days_0 = e.da();
        var v = days_0;
        if (compareTo(minValue, v) > 0) {
          minElem = e;
          minValue = v;
        }
      }
       while (iterator.f());
      tmp$ret$11 = minElem;
    }
    var tmp0_safe_receiver_1 = tmp$ret$11;
    return tmp0_safe_receiver_1 == null ? null : tmp0_safe_receiver_1.aa_1;
  };
  protoOf(CramagotchiEngine).yu = function (state, subjectTag, dateIso, now, kind, timeIso) {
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
    return this.yu(state, subjectTag, dateIso, now, kind, timeIso);
  };
  protoOf(CramagotchiEngine).removeExam = function (state, examId) {
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var this_0 = state.exams;
    var destination = ArrayList_init_$Create$();
    var tmp0_iterator = this_0.e();
    while (tmp0_iterator.f()) {
      var element = tmp0_iterator.g();
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.removeExam.<anonymous>' call
      if (!(element.id === examId)) {
        destination.m(element);
      }
    }
    return state.copy(VOID, VOID, VOID, destination);
  };
  protoOf(CramagotchiEngine).zu = function (state, examId, subjectTag, dateIso, kind, timeIso) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var index = 0;
      var tmp0_iterator = state.exams.e();
      while (tmp0_iterator.f()) {
        var item = tmp0_iterator.g();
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
    updated.n3(index_0, tmp.copy(VOID, tmp_3, dateIso, tmp_5, kind));
    return state.copy(VOID, VOID, VOID, updated);
  };
  protoOf(CramagotchiEngine).updateExam = function (state, examId, subjectTag, dateIso, kind, timeIso, $super) {
    kind = kind === VOID ? ExamKind_DEADLINE_getInstance() : kind;
    timeIso = timeIso === VOID ? null : timeIso;
    return this.zu(state, examId, subjectTag, dateIso, kind, timeIso);
  };
  protoOf(CramagotchiEngine).av = function () {
    return this.BASE_FINISH_XP;
  };
  protoOf(CramagotchiEngine).earlyFinishXp = function (daysRemaining) {
    var bonus = daysRemaining <= 0 ? 0 : daysRemaining <= 2 ? 10 : daysRemaining <= 6 ? 20 : 35;
    return 25 + bonus | 0;
  };
  protoOf(CramagotchiEngine).bv = function (state, examId, now, hueRng) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var tmp0_iterator = state.exams.e();
      while (tmp0_iterator.f()) {
        var element = tmp0_iterator.g();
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
    var tmp0_iterator_0 = this_0.e();
    while (tmp0_iterator_0.f()) {
      var element_0 = tmp0_iterator_0.g();
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.finishExam.<anonymous>' call
      if (!(element_0.id === examId)) {
        destination.m(element_0);
      }
    }
    var tmp4_monster = feedMonster$default(this, state.monster, newXp, newStage, now);
    var next = state.copy(VOID, tmp4_monster, VOID, destination);
    return graduateIfNeeded(this, next, now, hueRng);
  };
  protoOf(CramagotchiEngine).finishExam = function (state, examId, now, hueRng, $super) {
    hueRng = hueRng === VOID ? 0.5 : hueRng;
    return this.bv(state, examId, now, hueRng);
  };
  protoOf(CramagotchiEngine).cv = function (state, now, hueRng) {
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var this_0 = state.collection;
    var destination = ArrayList_init_$Create$();
    var tmp0_iterator = this_0.e();
    while (tmp0_iterator.f()) {
      var element = tmp0_iterator.g();
      // Inline function 'com.cramagotchi.engine.CramagotchiEngine.reconcileCollection.<anonymous>' call
      if (element.speciesId === 'GRADUATED_BEAST') {
        destination.m(element);
      }
    }
    var filtered = state.copy(VOID, VOID, VOID, VOID, destination);
    var tinted = filtered.monster.hue == null ? filtered.copy(VOID, filtered.monster.copy(VOID, VOID, VOID, VOID, VOID, VOID, VOID, hueFrom(this, hueRng))) : filtered;
    return graduateIfNeeded(this, tinted, now, hueRng);
  };
  protoOf(CramagotchiEngine).reconcileCollection = function (state, now, hueRng, $super) {
    hueRng = hueRng === VOID ? 0.5 : hueRng;
    return this.cv(state, now, hueRng);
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
  protoOf(TaskWeight).dv = function () {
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
  protoOf(EvolutionStage).iv = function () {
    return this.level;
  };
  protoOf(EvolutionStage).jv = function () {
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
    Companion_instance = this;
    var tmp = this;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.mv_1 = [null, null, null, createSimpleEnumSerializer('com.cramagotchi.model.TaskWeight', values()), null, null, null, null, null];
  }
  protoOf(Companion).nv = function () {
    return $serializer_getInstance();
  };
  var Companion_instance;
  function Companion_getInstance() {
    if (Companion_instance == null)
      new Companion();
    return Companion_instance;
  }
  function $serializer() {
    $serializer_instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.model.StudyTask', this, 9);
    tmp0_serialDesc.ni('id', false);
    tmp0_serialDesc.ni('title', false);
    tmp0_serialDesc.ni('subjectTag', true);
    tmp0_serialDesc.ni('weight', false);
    tmp0_serialDesc.ni('completed', true);
    tmp0_serialDesc.ni('createdAt', false);
    tmp0_serialDesc.ni('completedAt', true);
    tmp0_serialDesc.ni('estimatedMinutes', true);
    tmp0_serialDesc.ni('awardedXp', true);
    this.ov_1 = tmp0_serialDesc;
  }
  protoOf($serializer).pv = function (encoder, value) {
    var tmp0_desc = this.ov_1;
    var tmp1_output = encoder.ee(tmp0_desc);
    var tmp2_cached = Companion_getInstance().mv_1;
    tmp1_output.cf(tmp0_desc, 0, value.id);
    tmp1_output.cf(tmp0_desc, 1, value.title);
    if (tmp1_output.jf(tmp0_desc, 2) ? true : !(value.subjectTag == null)) {
      tmp1_output.ff(tmp0_desc, 2, StringSerializer_getInstance(), value.subjectTag);
    }
    tmp1_output.df(tmp0_desc, 3, tmp2_cached[3], value.weight);
    if (tmp1_output.jf(tmp0_desc, 4) ? true : !(value.completed === false)) {
      tmp1_output.ze(tmp0_desc, 4, value.completed);
    }
    tmp1_output.bf(tmp0_desc, 5, value.createdAt);
    if (tmp1_output.jf(tmp0_desc, 6) ? true : !(value.completedAt == null)) {
      tmp1_output.ff(tmp0_desc, 6, DoubleSerializer_getInstance(), value.completedAt);
    }
    if (tmp1_output.jf(tmp0_desc, 7) ? true : !(value.estimatedMinutes == null)) {
      tmp1_output.ff(tmp0_desc, 7, DoubleSerializer_getInstance(), value.estimatedMinutes);
    }
    if (tmp1_output.jf(tmp0_desc, 8) ? true : !(value.awardedXp == null)) {
      tmp1_output.ff(tmp0_desc, 8, IntSerializer_getInstance(), value.awardedXp);
    }
    tmp1_output.fe(tmp0_desc);
  };
  protoOf($serializer).xb = function (encoder, value) {
    return this.pv(encoder, value instanceof StudyTask ? value : THROW_CCE());
  };
  protoOf($serializer).yb = function (decoder) {
    var tmp0_desc = this.ov_1;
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
    var tmp13_input = decoder.ee(tmp0_desc);
    var tmp14_cached = Companion_getInstance().mv_1;
    if (tmp13_input.oe()) {
      tmp4_local0 = tmp13_input.je(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp13_input.je(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp13_input.me(tmp0_desc, 2, StringSerializer_getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp13_input.ke(tmp0_desc, 3, tmp14_cached[3], tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp13_input.ge(tmp0_desc, 4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp13_input.ie(tmp0_desc, 5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
      tmp10_local6 = tmp13_input.me(tmp0_desc, 6, DoubleSerializer_getInstance(), tmp10_local6);
      tmp3_bitMask0 = tmp3_bitMask0 | 64;
      tmp11_local7 = tmp13_input.me(tmp0_desc, 7, DoubleSerializer_getInstance(), tmp11_local7);
      tmp3_bitMask0 = tmp3_bitMask0 | 128;
      tmp12_local8 = tmp13_input.me(tmp0_desc, 8, IntSerializer_getInstance(), tmp12_local8);
      tmp3_bitMask0 = tmp3_bitMask0 | 256;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp13_input.pe(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp13_input.je(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp13_input.je(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp13_input.me(tmp0_desc, 2, StringSerializer_getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp13_input.ke(tmp0_desc, 3, tmp14_cached[3], tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp13_input.ge(tmp0_desc, 4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp13_input.ie(tmp0_desc, 5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          case 6:
            tmp10_local6 = tmp13_input.me(tmp0_desc, 6, DoubleSerializer_getInstance(), tmp10_local6);
            tmp3_bitMask0 = tmp3_bitMask0 | 64;
            break;
          case 7:
            tmp11_local7 = tmp13_input.me(tmp0_desc, 7, DoubleSerializer_getInstance(), tmp11_local7);
            tmp3_bitMask0 = tmp3_bitMask0 | 128;
            break;
          case 8:
            tmp12_local8 = tmp13_input.me(tmp0_desc, 8, IntSerializer_getInstance(), tmp12_local8);
            tmp3_bitMask0 = tmp3_bitMask0 | 256;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp13_input.fe(tmp0_desc);
    return StudyTask_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, tmp10_local6, tmp11_local7, tmp12_local8, null);
  };
  protoOf($serializer).wb = function () {
    return this.ov_1;
  };
  protoOf($serializer).cj = function () {
    var tmp0_cached = Companion_getInstance().mv_1;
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
      throwMissingFieldException(seen0, 43, $serializer_getInstance().ov_1);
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
  protoOf(StudyTask).qv = function () {
    return this.id;
  };
  protoOf(StudyTask).rv = function () {
    return this.title;
  };
  protoOf(StudyTask).sv = function () {
    return this.subjectTag;
  };
  protoOf(StudyTask).tv = function () {
    return this.weight;
  };
  protoOf(StudyTask).uv = function () {
    return this.completed;
  };
  protoOf(StudyTask).vv = function () {
    return this.createdAt;
  };
  protoOf(StudyTask).wv = function () {
    return this.completedAt;
  };
  protoOf(StudyTask).xv = function () {
    return this.estimatedMinutes;
  };
  protoOf(StudyTask).yv = function () {
    return this.awardedXp;
  };
  protoOf(StudyTask).ca = function () {
    return this.id;
  };
  protoOf(StudyTask).da = function () {
    return this.title;
  };
  protoOf(StudyTask).zv = function () {
    return this.subjectTag;
  };
  protoOf(StudyTask).aw = function () {
    return this.weight;
  };
  protoOf(StudyTask).bw = function () {
    return this.completed;
  };
  protoOf(StudyTask).cw = function () {
    return this.createdAt;
  };
  protoOf(StudyTask).dw = function () {
    return this.completedAt;
  };
  protoOf(StudyTask).ew = function () {
    return this.estimatedMinutes;
  };
  protoOf(StudyTask).fw = function () {
    return this.awardedXp;
  };
  protoOf(StudyTask).gw = function (id, title, subjectTag, weight, completed, createdAt, completedAt, estimatedMinutes, awardedXp) {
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
    return this.gw(id, title, subjectTag, weight, completed, createdAt, completedAt, estimatedMinutes, awardedXp);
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
    Companion_instance_0 = this;
    var tmp = this;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.hw_1 = [null, null, null, null, createSimpleEnumSerializer('com.cramagotchi.model.ExamKind', values_2())];
  }
  protoOf(Companion_0).nv = function () {
    return $serializer_getInstance_0();
  };
  var Companion_instance_0;
  function Companion_getInstance_0() {
    if (Companion_instance_0 == null)
      new Companion_0();
    return Companion_instance_0;
  }
  function $serializer_0() {
    $serializer_instance_0 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.model.Exam', this, 5);
    tmp0_serialDesc.ni('id', false);
    tmp0_serialDesc.ni('subjectTag', true);
    tmp0_serialDesc.ni('dateIso', false);
    tmp0_serialDesc.ni('timeIso', true);
    tmp0_serialDesc.ni('kind', true);
    this.iw_1 = tmp0_serialDesc;
  }
  protoOf($serializer_0).jw = function (encoder, value) {
    var tmp0_desc = this.iw_1;
    var tmp1_output = encoder.ee(tmp0_desc);
    var tmp2_cached = Companion_getInstance_0().hw_1;
    tmp1_output.cf(tmp0_desc, 0, value.id);
    if (tmp1_output.jf(tmp0_desc, 1) ? true : !(value.subjectTag == null)) {
      tmp1_output.ff(tmp0_desc, 1, StringSerializer_getInstance(), value.subjectTag);
    }
    tmp1_output.cf(tmp0_desc, 2, value.dateIso);
    if (tmp1_output.jf(tmp0_desc, 3) ? true : !(value.timeIso == null)) {
      tmp1_output.ff(tmp0_desc, 3, StringSerializer_getInstance(), value.timeIso);
    }
    if (tmp1_output.jf(tmp0_desc, 4) ? true : !value.kind.equals(ExamKind_DEADLINE_getInstance())) {
      tmp1_output.df(tmp0_desc, 4, tmp2_cached[4], value.kind);
    }
    tmp1_output.fe(tmp0_desc);
  };
  protoOf($serializer_0).xb = function (encoder, value) {
    return this.jw(encoder, value instanceof Exam ? value : THROW_CCE());
  };
  protoOf($serializer_0).yb = function (decoder) {
    var tmp0_desc = this.iw_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_input = decoder.ee(tmp0_desc);
    var tmp10_cached = Companion_getInstance_0().hw_1;
    if (tmp9_input.oe()) {
      tmp4_local0 = tmp9_input.je(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp9_input.me(tmp0_desc, 1, StringSerializer_getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp9_input.je(tmp0_desc, 2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp9_input.me(tmp0_desc, 3, StringSerializer_getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp9_input.ke(tmp0_desc, 4, tmp10_cached[4], tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp9_input.pe(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp9_input.je(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp9_input.me(tmp0_desc, 1, StringSerializer_getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp9_input.je(tmp0_desc, 2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp9_input.me(tmp0_desc, 3, StringSerializer_getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp9_input.ke(tmp0_desc, 4, tmp10_cached[4], tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp9_input.fe(tmp0_desc);
    return Exam_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, null);
  };
  protoOf($serializer_0).wb = function () {
    return this.iw_1;
  };
  protoOf($serializer_0).cj = function () {
    var tmp0_cached = Companion_getInstance_0().hw_1;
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
      throwMissingFieldException(seen0, 5, $serializer_getInstance_0().iw_1);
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
  protoOf(Exam).qv = function () {
    return this.id;
  };
  protoOf(Exam).sv = function () {
    return this.subjectTag;
  };
  protoOf(Exam).kw = function () {
    return this.dateIso;
  };
  protoOf(Exam).lw = function () {
    return this.timeIso;
  };
  protoOf(Exam).kc = function () {
    return this.kind;
  };
  protoOf(Exam).ca = function () {
    return this.id;
  };
  protoOf(Exam).da = function () {
    return this.subjectTag;
  };
  protoOf(Exam).zv = function () {
    return this.dateIso;
  };
  protoOf(Exam).aw = function () {
    return this.timeIso;
  };
  protoOf(Exam).bw = function () {
    return this.kind;
  };
  protoOf(Exam).mw = function (id, subjectTag, dateIso, timeIso, kind) {
    return new Exam(id, subjectTag, dateIso, timeIso, kind);
  };
  protoOf(Exam).copy = function (id, subjectTag, dateIso, timeIso, kind, $super) {
    id = id === VOID ? this.id : id;
    subjectTag = subjectTag === VOID ? this.subjectTag : subjectTag;
    dateIso = dateIso === VOID ? this.dateIso : dateIso;
    timeIso = timeIso === VOID ? this.timeIso : timeIso;
    kind = kind === VOID ? this.kind : kind;
    return this.mw(id, subjectTag, dateIso, timeIso, kind);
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
    Companion_instance_1 = this;
    var tmp = this;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.nw_1 = [null, null, createSimpleEnumSerializer('com.cramagotchi.model.EvolutionStage', values_1()), createSimpleEnumSerializer('com.cramagotchi.model.MonsterStatus', values_0()), null, null, null, null, null];
  }
  protoOf(Companion_1).nv = function () {
    return $serializer_getInstance_1();
  };
  var Companion_instance_1;
  function Companion_getInstance_1() {
    if (Companion_instance_1 == null)
      new Companion_1();
    return Companion_instance_1;
  }
  function $serializer_1() {
    $serializer_instance_1 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.model.MonsterState', this, 9);
    tmp0_serialDesc.ni('name', true);
    tmp0_serialDesc.ni('xp', true);
    tmp0_serialDesc.ni('stage', true);
    tmp0_serialDesc.ni('status', true);
    tmp0_serialDesc.ni('lastFedAt', false);
    tmp0_serialDesc.ni('eatingUntil', true);
    tmp0_serialDesc.ni('sleepUntil', true);
    tmp0_serialDesc.ni('hue', true);
    tmp0_serialDesc.ni('sleepBlockMs', true);
    this.ow_1 = tmp0_serialDesc;
  }
  protoOf($serializer_1).pw = function (encoder, value) {
    var tmp0_desc = this.ow_1;
    var tmp1_output = encoder.ee(tmp0_desc);
    var tmp2_cached = Companion_getInstance_1().nw_1;
    if (tmp1_output.jf(tmp0_desc, 0) ? true : !(value.name === 'Munch')) {
      tmp1_output.cf(tmp0_desc, 0, value.name);
    }
    if (tmp1_output.jf(tmp0_desc, 1) ? true : !(value.xp === 0)) {
      tmp1_output.af(tmp0_desc, 1, value.xp);
    }
    if (tmp1_output.jf(tmp0_desc, 2) ? true : !value.stage.equals(EvolutionStage_EGG_getInstance())) {
      tmp1_output.df(tmp0_desc, 2, tmp2_cached[2], value.stage);
    }
    if (tmp1_output.jf(tmp0_desc, 3) ? true : !value.status.equals(MonsterStatus_IDLE_getInstance())) {
      tmp1_output.df(tmp0_desc, 3, tmp2_cached[3], value.status);
    }
    tmp1_output.bf(tmp0_desc, 4, value.lastFedAt);
    if (tmp1_output.jf(tmp0_desc, 5) ? true : !(value.eatingUntil == null)) {
      tmp1_output.ff(tmp0_desc, 5, DoubleSerializer_getInstance(), value.eatingUntil);
    }
    if (tmp1_output.jf(tmp0_desc, 6) ? true : !(value.sleepUntil == null)) {
      tmp1_output.ff(tmp0_desc, 6, DoubleSerializer_getInstance(), value.sleepUntil);
    }
    if (tmp1_output.jf(tmp0_desc, 7) ? true : !(value.hue == null)) {
      tmp1_output.ff(tmp0_desc, 7, IntSerializer_getInstance(), value.hue);
    }
    if (tmp1_output.jf(tmp0_desc, 8) ? true : !(value.sleepBlockMs == null)) {
      tmp1_output.ff(tmp0_desc, 8, DoubleSerializer_getInstance(), value.sleepBlockMs);
    }
    tmp1_output.fe(tmp0_desc);
  };
  protoOf($serializer_1).xb = function (encoder, value) {
    return this.pw(encoder, value instanceof MonsterState ? value : THROW_CCE());
  };
  protoOf($serializer_1).yb = function (decoder) {
    var tmp0_desc = this.ow_1;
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
    var tmp13_input = decoder.ee(tmp0_desc);
    var tmp14_cached = Companion_getInstance_1().nw_1;
    if (tmp13_input.oe()) {
      tmp4_local0 = tmp13_input.je(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp13_input.he(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp13_input.ke(tmp0_desc, 2, tmp14_cached[2], tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp13_input.ke(tmp0_desc, 3, tmp14_cached[3], tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp13_input.ie(tmp0_desc, 4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp13_input.me(tmp0_desc, 5, DoubleSerializer_getInstance(), tmp9_local5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
      tmp10_local6 = tmp13_input.me(tmp0_desc, 6, DoubleSerializer_getInstance(), tmp10_local6);
      tmp3_bitMask0 = tmp3_bitMask0 | 64;
      tmp11_local7 = tmp13_input.me(tmp0_desc, 7, IntSerializer_getInstance(), tmp11_local7);
      tmp3_bitMask0 = tmp3_bitMask0 | 128;
      tmp12_local8 = tmp13_input.me(tmp0_desc, 8, DoubleSerializer_getInstance(), tmp12_local8);
      tmp3_bitMask0 = tmp3_bitMask0 | 256;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp13_input.pe(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp13_input.je(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp13_input.he(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp13_input.ke(tmp0_desc, 2, tmp14_cached[2], tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp13_input.ke(tmp0_desc, 3, tmp14_cached[3], tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp13_input.ie(tmp0_desc, 4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp13_input.me(tmp0_desc, 5, DoubleSerializer_getInstance(), tmp9_local5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          case 6:
            tmp10_local6 = tmp13_input.me(tmp0_desc, 6, DoubleSerializer_getInstance(), tmp10_local6);
            tmp3_bitMask0 = tmp3_bitMask0 | 64;
            break;
          case 7:
            tmp11_local7 = tmp13_input.me(tmp0_desc, 7, IntSerializer_getInstance(), tmp11_local7);
            tmp3_bitMask0 = tmp3_bitMask0 | 128;
            break;
          case 8:
            tmp12_local8 = tmp13_input.me(tmp0_desc, 8, DoubleSerializer_getInstance(), tmp12_local8);
            tmp3_bitMask0 = tmp3_bitMask0 | 256;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp13_input.fe(tmp0_desc);
    return MonsterState_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, tmp10_local6, tmp11_local7, tmp12_local8, null);
  };
  protoOf($serializer_1).wb = function () {
    return this.ow_1;
  };
  protoOf($serializer_1).cj = function () {
    var tmp0_cached = Companion_getInstance_1().nw_1;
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
      throwMissingFieldException(seen0, 16, $serializer_getInstance_1().ow_1);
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
  protoOf(MonsterState).m1 = function () {
    return this.name;
  };
  protoOf(MonsterState).qw = function () {
    return this.xp;
  };
  protoOf(MonsterState).rw = function () {
    return this.stage;
  };
  protoOf(MonsterState).sw = function () {
    return this.status;
  };
  protoOf(MonsterState).tw = function () {
    return this.lastFedAt;
  };
  protoOf(MonsterState).uw = function () {
    return this.eatingUntil;
  };
  protoOf(MonsterState).vw = function () {
    return this.sleepUntil;
  };
  protoOf(MonsterState).ww = function () {
    return this.hue;
  };
  protoOf(MonsterState).xw = function () {
    return this.sleepBlockMs;
  };
  protoOf(MonsterState).ca = function () {
    return this.name;
  };
  protoOf(MonsterState).da = function () {
    return this.xp;
  };
  protoOf(MonsterState).zv = function () {
    return this.stage;
  };
  protoOf(MonsterState).aw = function () {
    return this.status;
  };
  protoOf(MonsterState).bw = function () {
    return this.lastFedAt;
  };
  protoOf(MonsterState).cw = function () {
    return this.eatingUntil;
  };
  protoOf(MonsterState).dw = function () {
    return this.sleepUntil;
  };
  protoOf(MonsterState).ew = function () {
    return this.hue;
  };
  protoOf(MonsterState).fw = function () {
    return this.sleepBlockMs;
  };
  protoOf(MonsterState).yw = function (name, xp, stage, status, lastFedAt, eatingUntil, sleepUntil, hue, sleepBlockMs) {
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
    return this.yw(name, xp, stage, status, lastFedAt, eatingUntil, sleepUntil, hue, sleepBlockMs);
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
  protoOf(Companion_2).nv = function () {
    return $serializer_getInstance_2();
  };
  var Companion_instance_2;
  function Companion_getInstance_2() {
    return Companion_instance_2;
  }
  function $serializer_2() {
    $serializer_instance_2 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.model.CollectedMonster', this, 4);
    tmp0_serialDesc.ni('speciesId', false);
    tmp0_serialDesc.ni('hue', false);
    tmp0_serialDesc.ni('collectedAt', false);
    tmp0_serialDesc.ni('sleeping', true);
    this.zw_1 = tmp0_serialDesc;
  }
  protoOf($serializer_2).ax = function (encoder, value) {
    var tmp0_desc = this.zw_1;
    var tmp1_output = encoder.ee(tmp0_desc);
    tmp1_output.cf(tmp0_desc, 0, value.speciesId);
    tmp1_output.af(tmp0_desc, 1, value.hue);
    tmp1_output.bf(tmp0_desc, 2, value.collectedAt);
    if (tmp1_output.jf(tmp0_desc, 3) ? true : !(value.sleeping === false)) {
      tmp1_output.ze(tmp0_desc, 3, value.sleeping);
    }
    tmp1_output.fe(tmp0_desc);
  };
  protoOf($serializer_2).xb = function (encoder, value) {
    return this.ax(encoder, value instanceof CollectedMonster ? value : THROW_CCE());
  };
  protoOf($serializer_2).yb = function (decoder) {
    var tmp0_desc = this.zw_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = 0;
    var tmp6_local2 = 0.0;
    var tmp7_local3 = false;
    var tmp8_input = decoder.ee(tmp0_desc);
    if (tmp8_input.oe()) {
      tmp4_local0 = tmp8_input.je(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp8_input.he(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp8_input.ie(tmp0_desc, 2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp8_input.ge(tmp0_desc, 3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp8_input.pe(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp8_input.je(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp8_input.he(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp8_input.ie(tmp0_desc, 2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp8_input.ge(tmp0_desc, 3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp8_input.fe(tmp0_desc);
    return CollectedMonster_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, null);
  };
  protoOf($serializer_2).wb = function () {
    return this.zw_1;
  };
  protoOf($serializer_2).cj = function () {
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
      throwMissingFieldException(seen0, 7, $serializer_getInstance_2().zw_1);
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
  protoOf(CollectedMonster).bx = function () {
    return this.speciesId;
  };
  protoOf(CollectedMonster).ww = function () {
    return this.hue;
  };
  protoOf(CollectedMonster).cx = function () {
    return this.collectedAt;
  };
  protoOf(CollectedMonster).dx = function () {
    return this.sleeping;
  };
  protoOf(CollectedMonster).ca = function () {
    return this.speciesId;
  };
  protoOf(CollectedMonster).da = function () {
    return this.hue;
  };
  protoOf(CollectedMonster).zv = function () {
    return this.collectedAt;
  };
  protoOf(CollectedMonster).aw = function () {
    return this.sleeping;
  };
  protoOf(CollectedMonster).ex = function (speciesId, hue, collectedAt, sleeping) {
    return new CollectedMonster(speciesId, hue, collectedAt, sleeping);
  };
  protoOf(CollectedMonster).copy = function (speciesId, hue, collectedAt, sleeping, $super) {
    speciesId = speciesId === VOID ? this.speciesId : speciesId;
    hue = hue === VOID ? this.hue : hue;
    collectedAt = collectedAt === VOID ? this.collectedAt : collectedAt;
    sleeping = sleeping === VOID ? this.sleeping : sleeping;
    return this.ex(speciesId, hue, collectedAt, sleeping);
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
    Companion_instance_3 = this;
    var tmp = this;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.fx_1 = [new ReferenceArraySerializer(getKClass(StudyTask), $serializer_getInstance()), null, null, new ArrayListSerializer($serializer_getInstance_0()), new ArrayListSerializer($serializer_getInstance_2())];
  }
  protoOf(Companion_3).nv = function () {
    return $serializer_getInstance_3();
  };
  var Companion_instance_3;
  function Companion_getInstance_3() {
    if (Companion_instance_3 == null)
      new Companion_3();
    return Companion_instance_3;
  }
  function $serializer_3() {
    $serializer_instance_3 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.model.AppState', this, 5);
    tmp0_serialDesc.ni('tasks', true);
    tmp0_serialDesc.ni('monster', false);
    tmp0_serialDesc.ni('examDateIso', true);
    tmp0_serialDesc.ni('exams', true);
    tmp0_serialDesc.ni('collection', true);
    this.gx_1 = tmp0_serialDesc;
  }
  protoOf($serializer_3).hx = function (encoder, value) {
    var tmp0_desc = this.gx_1;
    var tmp1_output = encoder.ee(tmp0_desc);
    var tmp2_cached = Companion_getInstance_3().fx_1;
    var tmp;
    if (tmp1_output.jf(tmp0_desc, 0)) {
      tmp = true;
    } else {
      // Inline function 'kotlin.emptyArray' call
      var tmp$ret$0 = [];
      tmp = !equals(value.tasks, tmp$ret$0);
    }
    if (tmp) {
      tmp1_output.df(tmp0_desc, 0, tmp2_cached[0], value.tasks);
    }
    tmp1_output.df(tmp0_desc, 1, $serializer_getInstance_1(), value.monster);
    if (tmp1_output.jf(tmp0_desc, 2) ? true : !(value.examDateIso == null)) {
      tmp1_output.ff(tmp0_desc, 2, StringSerializer_getInstance(), value.examDateIso);
    }
    if (tmp1_output.jf(tmp0_desc, 3) ? true : !equals(value.exams, emptyList())) {
      tmp1_output.df(tmp0_desc, 3, tmp2_cached[3], value.exams);
    }
    if (tmp1_output.jf(tmp0_desc, 4) ? true : !equals(value.collection, emptyList())) {
      tmp1_output.df(tmp0_desc, 4, tmp2_cached[4], value.collection);
    }
    tmp1_output.fe(tmp0_desc);
  };
  protoOf($serializer_3).xb = function (encoder, value) {
    return this.hx(encoder, value instanceof AppState ? value : THROW_CCE());
  };
  protoOf($serializer_3).yb = function (decoder) {
    var tmp0_desc = this.gx_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_input = decoder.ee(tmp0_desc);
    var tmp10_cached = Companion_getInstance_3().fx_1;
    if (tmp9_input.oe()) {
      tmp4_local0 = tmp9_input.ke(tmp0_desc, 0, tmp10_cached[0], tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp9_input.ke(tmp0_desc, 1, $serializer_getInstance_1(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp9_input.me(tmp0_desc, 2, StringSerializer_getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp9_input.ke(tmp0_desc, 3, tmp10_cached[3], tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp9_input.ke(tmp0_desc, 4, tmp10_cached[4], tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp9_input.pe(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp9_input.ke(tmp0_desc, 0, tmp10_cached[0], tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp9_input.ke(tmp0_desc, 1, $serializer_getInstance_1(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp9_input.me(tmp0_desc, 2, StringSerializer_getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp9_input.ke(tmp0_desc, 3, tmp10_cached[3], tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp9_input.ke(tmp0_desc, 4, tmp10_cached[4], tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp9_input.fe(tmp0_desc);
    return AppState_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, null);
  };
  protoOf($serializer_3).wb = function () {
    return this.gx_1;
  };
  protoOf($serializer_3).cj = function () {
    var tmp0_cached = Companion_getInstance_3().fx_1;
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
      throwMissingFieldException(seen0, 2, $serializer_getInstance_3().gx_1);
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
  protoOf(AppState).ix = function () {
    return this.tasks;
  };
  protoOf(AppState).jx = function () {
    return this.monster;
  };
  protoOf(AppState).kx = function () {
    return this.examDateIso;
  };
  protoOf(AppState).lx = function () {
    return this.exams;
  };
  protoOf(AppState).mx = function () {
    return this.collection;
  };
  protoOf(AppState).ca = function () {
    return this.tasks;
  };
  protoOf(AppState).da = function () {
    return this.monster;
  };
  protoOf(AppState).zv = function () {
    return this.examDateIso;
  };
  protoOf(AppState).aw = function () {
    return this.exams;
  };
  protoOf(AppState).bw = function () {
    return this.collection;
  };
  protoOf(AppState).nx = function (tasks, monster, examDateIso, exams, collection) {
    return new AppState(tasks, monster, examDateIso, exams, collection);
  };
  protoOf(AppState).copy = function (tasks, monster, examDateIso, exams, collection, $super) {
    tasks = tasks === VOID ? this.tasks : tasks;
    monster = monster === VOID ? this.monster : monster;
    examDateIso = examDateIso === VOID ? this.examDateIso : examDateIso;
    exams = exams === VOID ? this.exams : exams;
    collection = collection === VOID ? this.collection : collection;
    return this.nx(tasks, monster, examDateIso, exams, collection);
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
  function StorageRepository$json$lambda($this$Json) {
    $this$Json.ul_1 = true;
    $this$Json.sl_1 = true;
    return Unit_instance;
  }
  function StorageRepository() {
    StorageRepository_instance = this;
    this.STORAGE_KEY = 'cramagotchi_state';
    var tmp = this;
    tmp.ox_1 = Json(VOID, StorageRepository$json$lambda);
  }
  protoOf(StorageRepository).px = function () {
    return this.STORAGE_KEY;
  };
  protoOf(StorageRepository).serialize = function (state) {
    return this.ox_1.bl(Companion_getInstance_3().nv(), state);
  };
  protoOf(StorageRepository).deserialize = function (jsonStr) {
    var tmp;
    try {
      tmp = this.ox_1.cl(Companion_getInstance_3().nv(), jsonStr);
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
  protoOf(FriendCode).qx = function () {
    return this.ALPHABET;
  };
  protoOf(FriendCode).rx = function () {
    return this.MIN_LENGTH;
  };
  protoOf(FriendCode).sx = function () {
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
        this_0.h6(_Char___init__impl__6a9atx(49));
      } else if (c === _Char___init__impl__6a9atx(79)) {
        this_0.h6(_Char___init__impl__6a9atx(48));
      } else if (isLetterOrDigit(c)) {
        this_0.h6(c);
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
  function Companion_4() {
    Companion_instance_4 = this;
    var tmp = this;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.tx_1 = [null, null, null, null, new ArrayListSerializer($serializer_getInstance_2()), null];
  }
  protoOf(Companion_4).nv = function () {
    return $serializer_getInstance_4();
  };
  var Companion_instance_4;
  function Companion_getInstance_4() {
    if (Companion_instance_4 == null)
      new Companion_4();
    return Companion_instance_4;
  }
  function $serializer_4() {
    $serializer_instance_4 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('com.cramagotchi.sync.PlayerSnapshot', this, 6);
    tmp0_serialDesc.ni('code', false);
    tmp0_serialDesc.ni('displayName', false);
    tmp0_serialDesc.ni('currentStage', false);
    tmp0_serialDesc.ni('currentHue', false);
    tmp0_serialDesc.ni('collection', false);
    tmp0_serialDesc.ni('updatedAt', false);
    this.ux_1 = tmp0_serialDesc;
  }
  protoOf($serializer_4).vx = function (encoder, value) {
    var tmp0_desc = this.ux_1;
    var tmp1_output = encoder.ee(tmp0_desc);
    var tmp2_cached = Companion_getInstance_4().tx_1;
    tmp1_output.cf(tmp0_desc, 0, value.code);
    tmp1_output.cf(tmp0_desc, 1, value.displayName);
    tmp1_output.cf(tmp0_desc, 2, value.currentStage);
    tmp1_output.af(tmp0_desc, 3, value.currentHue);
    tmp1_output.df(tmp0_desc, 4, tmp2_cached[4], value.collection);
    tmp1_output.bf(tmp0_desc, 5, value.updatedAt);
    tmp1_output.fe(tmp0_desc);
  };
  protoOf($serializer_4).xb = function (encoder, value) {
    return this.vx(encoder, value instanceof PlayerSnapshot ? value : THROW_CCE());
  };
  protoOf($serializer_4).yb = function (decoder) {
    var tmp0_desc = this.ux_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = 0;
    var tmp8_local4 = null;
    var tmp9_local5 = 0.0;
    var tmp10_input = decoder.ee(tmp0_desc);
    var tmp11_cached = Companion_getInstance_4().tx_1;
    if (tmp10_input.oe()) {
      tmp4_local0 = tmp10_input.je(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp10_input.je(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp10_input.je(tmp0_desc, 2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp10_input.he(tmp0_desc, 3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp10_input.ke(tmp0_desc, 4, tmp11_cached[4], tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp10_input.ie(tmp0_desc, 5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp10_input.pe(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp10_input.je(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp10_input.je(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp10_input.je(tmp0_desc, 2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp10_input.he(tmp0_desc, 3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp10_input.ke(tmp0_desc, 4, tmp11_cached[4], tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp10_input.ie(tmp0_desc, 5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp10_input.fe(tmp0_desc);
    return PlayerSnapshot_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, null);
  };
  protoOf($serializer_4).wb = function () {
    return this.ux_1;
  };
  protoOf($serializer_4).cj = function () {
    var tmp0_cached = Companion_getInstance_4().tx_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer_getInstance(), StringSerializer_getInstance(), StringSerializer_getInstance(), IntSerializer_getInstance(), tmp0_cached[4], DoubleSerializer_getInstance()];
  };
  var $serializer_instance_4;
  function $serializer_getInstance_4() {
    if ($serializer_instance_4 == null)
      new $serializer_4();
    return $serializer_instance_4;
  }
  function PlayerSnapshot_init_$Init$(seen0, code, displayName, currentStage, currentHue, collection, updatedAt, serializationConstructorMarker, $this) {
    if (!(63 === (63 & seen0))) {
      throwMissingFieldException(seen0, 63, $serializer_getInstance_4().ux_1);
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
    Companion_getInstance_4();
    this.code = code;
    this.displayName = displayName;
    this.currentStage = currentStage;
    this.currentHue = currentHue;
    this.collection = collection;
    this.updatedAt = updatedAt;
  }
  protoOf(PlayerSnapshot).wx = function () {
    return this.code;
  };
  protoOf(PlayerSnapshot).xx = function () {
    return this.displayName;
  };
  protoOf(PlayerSnapshot).yx = function () {
    return this.currentStage;
  };
  protoOf(PlayerSnapshot).zx = function () {
    return this.currentHue;
  };
  protoOf(PlayerSnapshot).mx = function () {
    return this.collection;
  };
  protoOf(PlayerSnapshot).ay = function () {
    return this.updatedAt;
  };
  protoOf(PlayerSnapshot).ca = function () {
    return this.code;
  };
  protoOf(PlayerSnapshot).da = function () {
    return this.displayName;
  };
  protoOf(PlayerSnapshot).zv = function () {
    return this.currentStage;
  };
  protoOf(PlayerSnapshot).aw = function () {
    return this.currentHue;
  };
  protoOf(PlayerSnapshot).bw = function () {
    return this.collection;
  };
  protoOf(PlayerSnapshot).cw = function () {
    return this.updatedAt;
  };
  protoOf(PlayerSnapshot).by = function (code, displayName, currentStage, currentHue, collection, updatedAt) {
    return new PlayerSnapshot(code, displayName, currentStage, currentHue, collection, updatedAt);
  };
  protoOf(PlayerSnapshot).copy = function (code, displayName, currentStage, currentHue, collection, updatedAt, $super) {
    code = code === VOID ? this.code : code;
    displayName = displayName === VOID ? this.displayName : displayName;
    currentStage = currentStage === VOID ? this.currentStage : currentStage;
    currentHue = currentHue === VOID ? this.currentHue : currentHue;
    collection = collection === VOID ? this.collection : collection;
    updatedAt = updatedAt === VOID ? this.updatedAt : updatedAt;
    return this.by(code, displayName, currentStage, currentHue, collection, updatedAt);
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
    return new PlayerSnapshot(code, displayName, state.monster.stage.k1_1, tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs, toList(state.collection), now);
  };
  var SnapshotBuilder_instance;
  function SnapshotBuilder_getInstance() {
    return SnapshotBuilder_instance;
  }
  function SnapshotPushPolicy() {
  }
  protoOf(SnapshotPushPolicy).shouldPush = function (lastPushedCollectionSize, state) {
    return state.collection.h() > lastPushedCollectionSize;
  };
  var SnapshotPushPolicy_instance;
  function SnapshotPushPolicy_getInstance() {
    return SnapshotPushPolicy_instance;
  }
  //region block: post-declaration
  defineProp(protoOf(TaskWeight), 'name', protoOf(TaskWeight).m1);
  defineProp(protoOf(TaskWeight), 'ordinal', protoOf(TaskWeight).n1);
  defineProp(protoOf(MonsterStatus), 'name', protoOf(MonsterStatus).m1);
  defineProp(protoOf(MonsterStatus), 'ordinal', protoOf(MonsterStatus).n1);
  defineProp(protoOf(EvolutionStage), 'name', protoOf(EvolutionStage).m1);
  defineProp(protoOf(EvolutionStage), 'ordinal', protoOf(EvolutionStage).n1);
  defineProp(protoOf(ExamKind), 'name', protoOf(ExamKind).m1);
  defineProp(protoOf(ExamKind), 'ordinal', protoOf(ExamKind).n1);
  protoOf($serializer).dj = typeParametersSerializers;
  protoOf($serializer_0).dj = typeParametersSerializers;
  protoOf($serializer_1).dj = typeParametersSerializers;
  protoOf($serializer_2).dj = typeParametersSerializers;
  protoOf($serializer_3).dj = typeParametersSerializers;
  protoOf($serializer_4).dj = typeParametersSerializers;
  //endregion
  //region block: init
  CramagotchiEngine_instance = new CramagotchiEngine();
  Companion_instance_2 = new Companion_2();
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
    defineProp($com$cramagotchi$sync.PlayerSnapshot, 'Companion', Companion_getInstance_4);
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
