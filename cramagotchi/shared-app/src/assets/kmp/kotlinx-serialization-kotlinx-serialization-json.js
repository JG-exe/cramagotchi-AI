(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlinx-serialization-kotlinx-serialization-core.js', './kotlin-kotlin-stdlib.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlinx-serialization-kotlinx-serialization-core.js'), require('./kotlin-kotlin-stdlib.js'));
  else {
    if (typeof globalThis['kotlinx-serialization-kotlinx-serialization-core'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-serialization-kotlinx-serialization-json'. Its dependency 'kotlinx-serialization-kotlinx-serialization-core' was not found. Please, check whether 'kotlinx-serialization-kotlinx-serialization-core' is loaded prior to 'kotlinx-serialization-kotlinx-serialization-json'.");
    }
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-serialization-kotlinx-serialization-json'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'kotlinx-serialization-kotlinx-serialization-json'.");
    }
    globalThis['kotlinx-serialization-kotlinx-serialization-json'] = factory(typeof globalThis['kotlinx-serialization-kotlinx-serialization-json'] === 'undefined' ? {} : globalThis['kotlinx-serialization-kotlinx-serialization-json'], globalThis['kotlinx-serialization-kotlinx-serialization-core'], globalThis['kotlin-kotlin-stdlib']);
  }
}(function (_, kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core, kotlin_kotlin) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var EmptySerializersModule = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.o1;
  var protoOf = kotlin_kotlin.$_$.d4;
  var initMetadataForObject = kotlin_kotlin.$_$.t3;
  var VOID = kotlin_kotlin.$_$.c;
  var Unit_instance = kotlin_kotlin.$_$.b1;
  var initMetadataForClass = kotlin_kotlin.$_$.o3;
  var toString = kotlin_kotlin.$_$.f4;
  var IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.r;
  var charSequenceLength = kotlin_kotlin.$_$.d3;
  var charSequenceGet = kotlin_kotlin.$_$.c3;
  var _Char___init__impl__6a9atx = kotlin_kotlin.$_$.w;
  var equals = kotlin_kotlin.$_$.h3;
  var toString_0 = kotlin_kotlin.$_$.y5;
  var Enum = kotlin_kotlin.$_$.i5;
  var Decoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.z;
  var CompositeDecoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.x;
  var initMetadataForInterface = kotlin_kotlin.$_$.r3;
  var initMetadataForCompanion = kotlin_kotlin.$_$.p3;
  var StringBuilder_init_$Create$ = kotlin_kotlin.$_$.o;
  var THROW_CCE = kotlin_kotlin.$_$.n5;
  var hashCode = kotlin_kotlin.$_$.n3;
  var joinToString = kotlin_kotlin.$_$.z1;
  var asJsReadonlyMapView = kotlin_kotlin.$_$.h1;
  var KtMap = kotlin_kotlin.$_$.i1;
  var LazyThreadSafetyMode_PUBLICATION_getInstance = kotlin_kotlin.$_$.d;
  var lazy = kotlin_kotlin.$_$.u5;
  var getKClassFromExpression = kotlin_kotlin.$_$.a;
  var getBooleanHashCode = kotlin_kotlin.$_$.j3;
  var getStringHashCode = kotlin_kotlin.$_$.m3;
  var asJsReadonlyArrayView = kotlin_kotlin.$_$.f1;
  var KtList = kotlin_kotlin.$_$.g1;
  var NumberFormatException_init_$Create$ = kotlin_kotlin.$_$.v;
  var numberRangeToNumber = kotlin_kotlin.$_$.y3;
  var ClosedRange = kotlin_kotlin.$_$.h4;
  var isInterface = kotlin_kotlin.$_$.w3;
  var contains = kotlin_kotlin.$_$.l4;
  var toDouble = kotlin_kotlin.$_$.c5;
  var StringCompanionObject_instance = kotlin_kotlin.$_$.a1;
  var serializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.o;
  var InlinePrimitiveDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.g1;
  var ENUM_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.e;
  var buildSerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.t;
  var KSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.s1;
  var IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.t;
  var Encoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.a1;
  var CompositeEncoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.y;
  var toLong = kotlin_kotlin.$_$.e4;
  var ElementMarker = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.d1;
  var captureStack = kotlin_kotlin.$_$.z2;
  var SerializationException = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.v1;
  var SerializationException_init_$Init$ = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.a;
  var charSequenceSubSequence = kotlin_kotlin.$_$.e3;
  var coerceAtLeast = kotlin_kotlin.$_$.i4;
  var coerceAtMost = kotlin_kotlin.$_$.j4;
  var SerializationException_init_$Create$ = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.b;
  var CLASS_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.f;
  var LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.l;
  var ArrayList_init_$Create$ = kotlin_kotlin.$_$.f;
  var singleOrNull = kotlin_kotlin.$_$.m2;
  var emptyMap = kotlin_kotlin.$_$.t1;
  var getValue = kotlin_kotlin.$_$.v1;
  var fillArrayVal = kotlin_kotlin.$_$.i3;
  var copyOf = kotlin_kotlin.$_$.p1;
  var copyOf_0 = kotlin_kotlin.$_$.q1;
  var LIST_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.g;
  var SerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.r;
  var DeepRecursiveFunction = kotlin_kotlin.$_$.g5;
  var invoke = kotlin_kotlin.$_$.s5;
  var CoroutineImpl = kotlin_kotlin.$_$.v2;
  var DeepRecursiveScope = kotlin_kotlin.$_$.h5;
  var Unit = kotlin_kotlin.$_$.p5;
  var get_COROUTINE_SUSPENDED = kotlin_kotlin.$_$.u2;
  var initMetadataForLambda = kotlin_kotlin.$_$.s3;
  var initMetadataForCoroutine = kotlin_kotlin.$_$.q3;
  var AbstractPolymorphicSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.b1;
  var getKClass = kotlin_kotlin.$_$.b;
  var findPolymorphicSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.x1;
  var ensureNotNull = kotlin_kotlin.$_$.r5;
  var DeserializationStrategy = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.r1;
  var SealedClassSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.u1;
  var jsonCachedSerialNames = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.m1;
  var ENUM = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.s;
  var PrimitiveKind = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.q;
  var PolymorphicKind = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.p;
  var CONTEXTUAL_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.d;
  var MAP_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.h;
  var contextual = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.p1;
  var SerializersModuleCollector = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.q1;
  var AbstractDecoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.v;
  var substringBefore = kotlin_kotlin.$_$.b5;
  var removeSuffix = kotlin_kotlin.$_$.y4;
  var substringAfter = kotlin_kotlin.$_$.a5;
  var contains_0 = kotlin_kotlin.$_$.q4;
  var plus = kotlin_kotlin.$_$.x5;
  var MissingFieldException = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.t1;
  var IllegalArgumentException = kotlin_kotlin.$_$.k5;
  var isFinite = kotlin_kotlin.$_$.t5;
  var objectCreate = kotlin_kotlin.$_$.c4;
  var AbstractEncoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.w;
  var OBJECT_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.i;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.w5;
  var findPolymorphicSerializer_0 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.y1;
  var SerializationStrategy = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.w1;
  var Char__toInt_impl_vasixd = kotlin_kotlin.$_$.y;
  var numberToChar = kotlin_kotlin.$_$.z3;
  var equals_0 = kotlin_kotlin.$_$.s4;
  var toString_1 = kotlin_kotlin.$_$.z;
  var NamedValueDecoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.i1;
  var emptySet = kotlin_kotlin.$_$.u1;
  var plus_0 = kotlin_kotlin.$_$.i2;
  var toInt = kotlin_kotlin.$_$.e5;
  var toList = kotlin_kotlin.$_$.p2;
  var enumEntries = kotlin_kotlin.$_$.w2;
  var getContextualDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.u;
  var last = kotlin_kotlin.$_$.d2;
  var removeLast = kotlin_kotlin.$_$.l2;
  var lastIndexOf = kotlin_kotlin.$_$.w4;
  var Long = kotlin_kotlin.$_$.l5;
  var Char__minus_impl_a2frrh = kotlin_kotlin.$_$.x;
  var numberToLong = kotlin_kotlin.$_$.b4;
  var charArray = kotlin_kotlin.$_$.b3;
  var indexOf = kotlin_kotlin.$_$.t4;
  var StringBuilder_init_$Create$_0 = kotlin_kotlin.$_$.n;
  var HashMap_init_$Create$ = kotlin_kotlin.$_$.h;
  //endregion
  //region block: pre-declaration
  initMetadataForClass(Json, 'Json');
  initMetadataForObject(Default, 'Default', VOID, Json);
  initMetadataForClass(JsonBuilder, 'JsonBuilder');
  initMetadataForClass(JsonImpl, 'JsonImpl', VOID, Json);
  initMetadataForClass(JsonClassDiscriminator, 'JsonClassDiscriminator');
  initMetadataForClass(JsonNames, 'JsonNames');
  initMetadataForClass(JsonConfiguration, 'JsonConfiguration');
  initMetadataForClass(ClassDiscriminatorMode, 'ClassDiscriminatorMode', VOID, Enum);
  initMetadataForInterface(JsonDecoder, 'JsonDecoder', VOID, VOID, [Decoder, CompositeDecoder]);
  initMetadataForCompanion(Companion);
  initMetadataForClass(JsonElement, 'JsonElement');
  initMetadataForCompanion(Companion_0);
  initMetadataForClass(JsonObject, 'JsonObject', VOID, JsonElement, [JsonElement, KtMap]);
  initMetadataForClass(JsonPrimitive, 'JsonPrimitive', VOID, JsonElement);
  initMetadataForObject(JsonNull, 'JsonNull', VOID, JsonPrimitive, VOID, VOID, VOID, {0: JsonNull_getInstance});
  initMetadataForCompanion(Companion_1);
  initMetadataForClass(JsonLiteral, 'JsonLiteral', VOID, JsonPrimitive);
  initMetadataForCompanion(Companion_2);
  initMetadataForClass(JsonArray, 'JsonArray', VOID, JsonElement, [JsonElement, KtList]);
  initMetadataForObject(JsonNullSerializer, 'JsonNullSerializer', VOID, VOID, [KSerializer]);
  initMetadataForInterface(JsonEncoder, 'JsonEncoder', VOID, VOID, [Encoder, CompositeEncoder]);
  initMetadataForClass(Composer, 'Composer');
  initMetadataForClass(ComposerWithPrettyPrint, 'ComposerWithPrettyPrint', VOID, Composer);
  initMetadataForClass(JsonElementMarker, 'JsonElementMarker');
  initMetadataForClass(JsonException, 'JsonException', VOID, SerializationException);
  initMetadataForClass(JsonEncodingException, 'JsonEncodingException', VOID, JsonException);
  initMetadataForClass(JsonDecodingException, 'JsonDecodingException', VOID, JsonException);
  initMetadataForObject(Tombstone, 'Tombstone');
  initMetadataForClass(JsonPath, 'JsonPath', JsonPath);
  initMetadataForLambda(JsonTreeReader$readDeepRecursive$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForCoroutine($readObjectCOROUTINE$0, CoroutineImpl);
  initMetadataForClass(JsonTreeReader, 'JsonTreeReader', VOID, VOID, VOID, [0]);
  initMetadataForClass(PolymorphismValidator, 'PolymorphismValidator', VOID, VOID, [SerializersModuleCollector]);
  initMetadataForClass(Key, 'Key', Key);
  initMetadataForClass(DescriptorSchemaCache, 'DescriptorSchemaCache', DescriptorSchemaCache);
  initMetadataForClass(DiscriminatorHolder, 'DiscriminatorHolder');
  initMetadataForClass(StreamingJsonDecoder, 'StreamingJsonDecoder', VOID, AbstractDecoder, [JsonDecoder, AbstractDecoder]);
  initMetadataForClass(StreamingJsonEncoder, 'StreamingJsonEncoder', VOID, AbstractEncoder, [JsonEncoder, AbstractEncoder]);
  initMetadataForClass(AbstractJsonTreeDecoder, 'AbstractJsonTreeDecoder', VOID, NamedValueDecoder, [NamedValueDecoder, JsonDecoder]);
  initMetadataForClass(JsonTreeDecoder, 'JsonTreeDecoder', VOID, AbstractJsonTreeDecoder);
  initMetadataForClass(JsonTreeListDecoder, 'JsonTreeListDecoder', VOID, AbstractJsonTreeDecoder);
  initMetadataForClass(JsonTreeMapDecoder, 'JsonTreeMapDecoder', VOID, JsonTreeDecoder);
  initMetadataForClass(WriteMode, 'WriteMode', VOID, Enum);
  initMetadataForClass(AbstractJsonLexer, 'AbstractJsonLexer');
  initMetadataForObject(CharMappings, 'CharMappings');
  initMetadataForClass(StringJsonLexer, 'StringJsonLexer', VOID, AbstractJsonLexer);
  initMetadataForClass(JsonToStringWriter, 'JsonToStringWriter', JsonToStringWriter);
  //endregion
  function Default() {
    Default_instance = this;
    Json.call(this, new JsonConfiguration(), EmptySerializersModule());
  }
  var Default_instance;
  function Default_getInstance() {
    if (Default_instance == null)
      new Default();
    return Default_instance;
  }
  function Json(configuration, serializersModule) {
    Default_getInstance();
    this.jm_1 = configuration;
    this.km_1 = serializersModule;
    this.lm_1 = new DescriptorSchemaCache();
  }
  protoOf(Json).hf = function () {
    return this.km_1;
  };
  protoOf(Json).mm = function (serializer, value) {
    var result = new JsonToStringWriter();
    try {
      encodeByWriter(this, result, serializer, value);
      return result.toString();
    }finally {
      result.pm();
    }
  };
  protoOf(Json).nm = function (deserializer, string) {
    var lexer = new StringJsonLexer(string);
    var input = new StreamingJsonDecoder(this, WriteMode_OBJ_getInstance(), lexer, deserializer.qc(), null);
    var result = input.xe(deserializer);
    lexer.cn();
    return result;
  };
  function Json_0(from, builderAction) {
    from = from === VOID ? Default_getInstance() : from;
    var builder = new JsonBuilder(from);
    builderAction(builder);
    var conf = builder.un();
    return new JsonImpl(conf, builder.tn_1);
  }
  function JsonBuilder(json) {
    this.dn_1 = json.jm_1.vn_1;
    this.en_1 = json.jm_1.ao_1;
    this.fn_1 = json.jm_1.wn_1;
    this.gn_1 = json.jm_1.xn_1;
    this.hn_1 = json.jm_1.yn_1;
    this.in_1 = json.jm_1.zn_1;
    this.jn_1 = json.jm_1.bo_1;
    this.kn_1 = json.jm_1.co_1;
    this.ln_1 = json.jm_1.do_1;
    this.mn_1 = json.jm_1.eo_1;
    this.nn_1 = json.jm_1.ko_1;
    this.on_1 = json.jm_1.fo_1;
    this.pn_1 = json.jm_1.go_1;
    this.qn_1 = json.jm_1.ho_1;
    this.rn_1 = json.jm_1.io_1;
    this.sn_1 = json.jm_1.jo_1;
    this.tn_1 = json.hf();
  }
  protoOf(JsonBuilder).un = function () {
    if (this.ln_1) {
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.contracts.contract' call
      if (!(this.mn_1 === 'type')) {
        // Inline function 'kotlinx.serialization.json.JsonBuilder.build.<anonymous>' call
        var message = 'Class discriminator should not be specified when array polymorphism is specified';
        throw IllegalArgumentException_init_$Create$(toString(message));
      }
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.contracts.contract' call
      if (!this.nn_1.equals(ClassDiscriminatorMode_POLYMORPHIC_getInstance())) {
        // Inline function 'kotlinx.serialization.json.JsonBuilder.build.<anonymous>' call
        var message_0 = 'useArrayPolymorphism option can only be used if classDiscriminatorMode in a default POLYMORPHIC state.';
        throw IllegalArgumentException_init_$Create$(toString(message_0));
      }
    }
    if (!this.in_1) {
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.contracts.contract' call
      if (!(this.jn_1 === '    ')) {
        // Inline function 'kotlinx.serialization.json.JsonBuilder.build.<anonymous>' call
        var message_1 = 'Indent should not be specified when default printing mode is used';
        throw IllegalArgumentException_init_$Create$(toString(message_1));
      }
    } else if (!(this.jn_1 === '    ')) {
      var tmp$ret$4;
      $l$block: {
        // Inline function 'kotlin.text.all' call
        var indexedObject = this.jn_1;
        var inductionVariable = 0;
        while (inductionVariable < charSequenceLength(indexedObject)) {
          var element = charSequenceGet(indexedObject, inductionVariable);
          inductionVariable = inductionVariable + 1 | 0;
          // Inline function 'kotlinx.serialization.json.JsonBuilder.build.<anonymous>' call
          if (!(element === _Char___init__impl__6a9atx(32) || element === _Char___init__impl__6a9atx(9) || element === _Char___init__impl__6a9atx(13) || element === _Char___init__impl__6a9atx(10))) {
            tmp$ret$4 = false;
            break $l$block;
          }
        }
        tmp$ret$4 = true;
      }
      var allWhitespaces = tmp$ret$4;
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.contracts.contract' call
      if (!allWhitespaces) {
        // Inline function 'kotlinx.serialization.json.JsonBuilder.build.<anonymous>' call
        var message_2 = 'Only whitespace, tab, newline and carriage return are allowed as pretty print symbols. Had ' + this.jn_1;
        throw IllegalArgumentException_init_$Create$(toString(message_2));
      }
    }
    return new JsonConfiguration(this.dn_1, this.fn_1, this.gn_1, this.hn_1, this.in_1, this.en_1, this.jn_1, this.kn_1, this.ln_1, this.mn_1, this.on_1, this.pn_1, this.qn_1, this.rn_1, this.sn_1, this.nn_1);
  };
  function validateConfiguration($this) {
    if (equals($this.hf(), EmptySerializersModule()))
      return Unit_instance;
    var collector = new PolymorphismValidator($this.jm_1.do_1, $this.jm_1.eo_1);
    $this.hf().vl(collector);
  }
  function JsonImpl(configuration, module_0) {
    Json.call(this, configuration, module_0);
    validateConfiguration(this);
  }
  function JsonClassDiscriminator() {
  }
  function JsonNames() {
  }
  function JsonConfiguration(encodeDefaults, ignoreUnknownKeys, isLenient, allowStructuredMapKeys, prettyPrint, explicitNulls, prettyPrintIndent, coerceInputValues, useArrayPolymorphism, classDiscriminator, allowSpecialFloatingPointValues, useAlternativeNames, namingStrategy, decodeEnumsCaseInsensitive, allowTrailingComma, classDiscriminatorMode) {
    encodeDefaults = encodeDefaults === VOID ? false : encodeDefaults;
    ignoreUnknownKeys = ignoreUnknownKeys === VOID ? false : ignoreUnknownKeys;
    isLenient = isLenient === VOID ? false : isLenient;
    allowStructuredMapKeys = allowStructuredMapKeys === VOID ? false : allowStructuredMapKeys;
    prettyPrint = prettyPrint === VOID ? false : prettyPrint;
    explicitNulls = explicitNulls === VOID ? true : explicitNulls;
    prettyPrintIndent = prettyPrintIndent === VOID ? '    ' : prettyPrintIndent;
    coerceInputValues = coerceInputValues === VOID ? false : coerceInputValues;
    useArrayPolymorphism = useArrayPolymorphism === VOID ? false : useArrayPolymorphism;
    classDiscriminator = classDiscriminator === VOID ? 'type' : classDiscriminator;
    allowSpecialFloatingPointValues = allowSpecialFloatingPointValues === VOID ? false : allowSpecialFloatingPointValues;
    useAlternativeNames = useAlternativeNames === VOID ? true : useAlternativeNames;
    namingStrategy = namingStrategy === VOID ? null : namingStrategy;
    decodeEnumsCaseInsensitive = decodeEnumsCaseInsensitive === VOID ? false : decodeEnumsCaseInsensitive;
    allowTrailingComma = allowTrailingComma === VOID ? false : allowTrailingComma;
    classDiscriminatorMode = classDiscriminatorMode === VOID ? ClassDiscriminatorMode_POLYMORPHIC_getInstance() : classDiscriminatorMode;
    this.vn_1 = encodeDefaults;
    this.wn_1 = ignoreUnknownKeys;
    this.xn_1 = isLenient;
    this.yn_1 = allowStructuredMapKeys;
    this.zn_1 = prettyPrint;
    this.ao_1 = explicitNulls;
    this.bo_1 = prettyPrintIndent;
    this.co_1 = coerceInputValues;
    this.do_1 = useArrayPolymorphism;
    this.eo_1 = classDiscriminator;
    this.fo_1 = allowSpecialFloatingPointValues;
    this.go_1 = useAlternativeNames;
    this.ho_1 = namingStrategy;
    this.io_1 = decodeEnumsCaseInsensitive;
    this.jo_1 = allowTrailingComma;
    this.ko_1 = classDiscriminatorMode;
  }
  protoOf(JsonConfiguration).toString = function () {
    return 'JsonConfiguration(encodeDefaults=' + this.vn_1 + ', ignoreUnknownKeys=' + this.wn_1 + ', isLenient=' + this.xn_1 + ', ' + ('allowStructuredMapKeys=' + this.yn_1 + ', prettyPrint=' + this.zn_1 + ', explicitNulls=' + this.ao_1 + ', ') + ("prettyPrintIndent='" + this.bo_1 + "', coerceInputValues=" + this.co_1 + ', useArrayPolymorphism=' + this.do_1 + ', ') + ("classDiscriminator='" + this.eo_1 + "', allowSpecialFloatingPointValues=" + this.fo_1 + ', ') + ('useAlternativeNames=' + this.go_1 + ', namingStrategy=' + toString_0(this.ho_1) + ', decodeEnumsCaseInsensitive=' + this.io_1 + ', ') + ('allowTrailingComma=' + this.jo_1 + ', classDiscriminatorMode=' + this.ko_1.toString() + ')');
  };
  var ClassDiscriminatorMode_NONE_instance;
  var ClassDiscriminatorMode_ALL_JSON_OBJECTS_instance;
  var ClassDiscriminatorMode_POLYMORPHIC_instance;
  var ClassDiscriminatorMode_entriesInitialized;
  function ClassDiscriminatorMode_initEntries() {
    if (ClassDiscriminatorMode_entriesInitialized)
      return Unit_instance;
    ClassDiscriminatorMode_entriesInitialized = true;
    ClassDiscriminatorMode_NONE_instance = new ClassDiscriminatorMode('NONE', 0);
    ClassDiscriminatorMode_ALL_JSON_OBJECTS_instance = new ClassDiscriminatorMode('ALL_JSON_OBJECTS', 1);
    ClassDiscriminatorMode_POLYMORPHIC_instance = new ClassDiscriminatorMode('POLYMORPHIC', 2);
  }
  function ClassDiscriminatorMode(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function ClassDiscriminatorMode_NONE_getInstance() {
    ClassDiscriminatorMode_initEntries();
    return ClassDiscriminatorMode_NONE_instance;
  }
  function ClassDiscriminatorMode_POLYMORPHIC_getInstance() {
    ClassDiscriminatorMode_initEntries();
    return ClassDiscriminatorMode_POLYMORPHIC_instance;
  }
  function JsonDecoder() {
  }
  var jsonUnquotedLiteralDescriptor;
  function Companion() {
  }
  var Companion_instance;
  function Companion_getInstance() {
    return Companion_instance;
  }
  function JsonElement() {
  }
  function Companion_0() {
  }
  var Companion_instance_0;
  function Companion_getInstance_0() {
    return Companion_instance_0;
  }
  function JsonObject$toString$lambda(_name_for_destructuring_parameter_0__wldtmu) {
    // Inline function 'kotlin.collections.component1' call
    var k = _name_for_destructuring_parameter_0__wldtmu.h1();
    // Inline function 'kotlin.collections.component2' call
    var v = _name_for_destructuring_parameter_0__wldtmu.i1();
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder_init_$Create$();
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'kotlinx.serialization.json.JsonObject.toString.<anonymous>.<anonymous>' call
    printQuoted(this_0, k);
    this_0.f7(_Char___init__impl__6a9atx(58));
    this_0.d7(v);
    return this_0.toString();
  }
  function JsonObject(content) {
    JsonElement.call(this);
    this.no_1 = content;
  }
  protoOf(JsonObject).o1 = function () {
    return this.no_1.o1();
  };
  protoOf(JsonObject).m1 = function () {
    return this.no_1.m1();
  };
  protoOf(JsonObject).h = function () {
    return this.no_1.h();
  };
  protoOf(JsonObject).n1 = function () {
    return this.no_1.n1();
  };
  protoOf(JsonObject).oo = function (key) {
    return this.no_1.j1(key);
  };
  protoOf(JsonObject).j1 = function (key) {
    if (!(!(key == null) ? typeof key === 'string' : false))
      return false;
    return this.oo((!(key == null) ? typeof key === 'string' : false) ? key : THROW_CCE());
  };
  protoOf(JsonObject).po = function (value) {
    return this.no_1.k1(value);
  };
  protoOf(JsonObject).k1 = function (value) {
    if (!(value instanceof JsonElement))
      return false;
    return this.po(value instanceof JsonElement ? value : THROW_CCE());
  };
  protoOf(JsonObject).qo = function (key) {
    return this.no_1.l1(key);
  };
  protoOf(JsonObject).l1 = function (key) {
    if (!(!(key == null) ? typeof key === 'string' : false))
      return null;
    return this.qo((!(key == null) ? typeof key === 'string' : false) ? key : THROW_CCE());
  };
  protoOf(JsonObject).o = function () {
    return this.no_1.o();
  };
  protoOf(JsonObject).equals = function (other) {
    return equals(this.no_1, other);
  };
  protoOf(JsonObject).hashCode = function () {
    return hashCode(this.no_1);
  };
  protoOf(JsonObject).toString = function () {
    var tmp = this.no_1.o1();
    return joinToString(tmp, ',', '{', '}', VOID, VOID, JsonObject$toString$lambda);
  };
  function JsonNull$_anonymous__enib48() {
    return JsonNullSerializer_getInstance();
  }
  function JsonNull() {
    JsonNull_instance = this;
    JsonPrimitive.call(this);
    this.ro_1 = 'null';
    var tmp = this;
    var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    tmp.so_1 = lazy(tmp_0, JsonNull$_anonymous__enib48);
  }
  protoOf(JsonNull).to = function () {
    return this.ro_1;
  };
  var JsonNull_instance;
  function JsonNull_getInstance() {
    if (JsonNull_instance == null)
      new JsonNull();
    return JsonNull_instance;
  }
  function Companion_1() {
  }
  var Companion_instance_1;
  function Companion_getInstance_1() {
    return Companion_instance_1;
  }
  function JsonPrimitive() {
    JsonElement.call(this);
  }
  protoOf(JsonPrimitive).toString = function () {
    return this.to();
  };
  function JsonPrimitive_0(value) {
    _init_properties_JsonElement_kt__7cbdc2();
    if (value == null)
      return JsonNull_getInstance();
    return new JsonLiteral(value, true);
  }
  function JsonLiteral(body, isString, coerceToInlineType) {
    coerceToInlineType = coerceToInlineType === VOID ? null : coerceToInlineType;
    JsonPrimitive.call(this);
    this.uo_1 = isString;
    this.vo_1 = coerceToInlineType;
    this.wo_1 = toString(body);
    if (!(this.vo_1 == null)) {
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.contracts.contract' call
      if (!this.vo_1.fd()) {
        // Inline function 'kotlin.require.<anonymous>' call
        var message = 'Failed requirement.';
        throw IllegalArgumentException_init_$Create$(toString(message));
      }
    }
  }
  protoOf(JsonLiteral).to = function () {
    return this.wo_1;
  };
  protoOf(JsonLiteral).toString = function () {
    var tmp;
    if (this.uo_1) {
      // Inline function 'kotlin.text.buildString' call
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'kotlin.apply' call
      var this_0 = StringBuilder_init_$Create$();
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'kotlinx.serialization.json.JsonLiteral.toString.<anonymous>' call
      printQuoted(this_0, this.wo_1);
      tmp = this_0.toString();
    } else {
      tmp = this.wo_1;
    }
    return tmp;
  };
  protoOf(JsonLiteral).equals = function (other) {
    if (this === other)
      return true;
    if (other == null || !getKClassFromExpression(this).equals(getKClassFromExpression(other)))
      return false;
    if (!(other instanceof JsonLiteral))
      THROW_CCE();
    if (!(this.uo_1 === other.uo_1))
      return false;
    if (!(this.wo_1 === other.wo_1))
      return false;
    return true;
  };
  protoOf(JsonLiteral).hashCode = function () {
    var result = getBooleanHashCode(this.uo_1);
    result = imul(31, result) + getStringHashCode(this.wo_1) | 0;
    return result;
  };
  function Companion_2() {
  }
  var Companion_instance_2;
  function Companion_getInstance_2() {
    return Companion_instance_2;
  }
  function JsonArray(content) {
    JsonElement.call(this);
    this.xo_1 = content;
  }
  protoOf(JsonArray).h = function () {
    return this.xo_1.h();
  };
  protoOf(JsonArray).yo = function (element) {
    return this.xo_1.a1(element);
  };
  protoOf(JsonArray).a1 = function (element) {
    if (!(element instanceof JsonElement))
      return false;
    return this.yo(element instanceof JsonElement ? element : THROW_CCE());
  };
  protoOf(JsonArray).zo = function (elements) {
    return this.xo_1.b1(elements);
  };
  protoOf(JsonArray).b1 = function (elements) {
    return this.zo(elements);
  };
  protoOf(JsonArray).n = function (index) {
    return this.xo_1.n(index);
  };
  protoOf(JsonArray).ap = function (element) {
    return this.xo_1.c1(element);
  };
  protoOf(JsonArray).c1 = function (element) {
    if (!(element instanceof JsonElement))
      return -1;
    return this.ap(element instanceof JsonElement ? element : THROW_CCE());
  };
  protoOf(JsonArray).o = function () {
    return this.xo_1.o();
  };
  protoOf(JsonArray).e = function () {
    return this.xo_1.e();
  };
  protoOf(JsonArray).bp = function (element) {
    return this.xo_1.d1(element);
  };
  protoOf(JsonArray).d1 = function (element) {
    if (!(element instanceof JsonElement))
      return -1;
    return this.bp(element instanceof JsonElement ? element : THROW_CCE());
  };
  protoOf(JsonArray).e1 = function () {
    return this.xo_1.e1();
  };
  protoOf(JsonArray).f1 = function (index) {
    return this.xo_1.f1(index);
  };
  protoOf(JsonArray).g1 = function (fromIndex, toIndex) {
    return this.xo_1.g1(fromIndex, toIndex);
  };
  protoOf(JsonArray).equals = function (other) {
    return equals(this.xo_1, other);
  };
  protoOf(JsonArray).hashCode = function () {
    return hashCode(this.xo_1);
  };
  protoOf(JsonArray).toString = function () {
    return joinToString(this.xo_1, ',', '[', ']');
  };
  function get_booleanOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    return toBooleanStrictOrNull(_this__u8e3s4.to());
  }
  function get_int(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    // Inline function 'kotlinx.serialization.json.mapExceptions' call
    var tmp;
    try {
      // Inline function 'kotlinx.serialization.json.<get-int>.<anonymous>' call
      tmp = (new StringJsonLexer(_this__u8e3s4.to())).cp();
    } catch ($p) {
      var tmp_0;
      if ($p instanceof JsonDecodingException) {
        var e = $p;
        throw NumberFormatException_init_$Create$(e.message);
      } else {
        throw $p;
      }
    }
    var result = tmp;
    // Inline function 'kotlin.ranges.contains' call
    var this_0 = numberRangeToNumber(-2147483648, 2147483647);
    if (!contains(isInterface(this_0, ClosedRange) ? this_0 : THROW_CCE(), result))
      throw NumberFormatException_init_$Create$(_this__u8e3s4.to() + ' is not an Int');
    return result.x();
  }
  function get_double(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    return toDouble(_this__u8e3s4.to());
  }
  function get_contentOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    var tmp;
    if (_this__u8e3s4 instanceof JsonNull) {
      tmp = null;
    } else {
      tmp = _this__u8e3s4.to();
    }
    return tmp;
  }
  function get_jsonPrimitive(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof JsonPrimitive ? _this__u8e3s4 : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      error(_this__u8e3s4, 'JsonPrimitive');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function error(_this__u8e3s4, element) {
    _init_properties_JsonElement_kt__7cbdc2();
    throw IllegalArgumentException_init_$Create$('Element ' + toString(getKClassFromExpression(_this__u8e3s4)) + ' is not a ' + element);
  }
  var properties_initialized_JsonElement_kt_abxy8s;
  function _init_properties_JsonElement_kt__7cbdc2() {
    if (!properties_initialized_JsonElement_kt_abxy8s) {
      properties_initialized_JsonElement_kt_abxy8s = true;
      jsonUnquotedLiteralDescriptor = InlinePrimitiveDescriptor('kotlinx.serialization.json.JsonUnquotedLiteral', serializer(StringCompanionObject_instance));
    }
  }
  function JsonNullSerializer() {
    JsonNullSerializer_instance = this;
    this.dp_1 = buildSerialDescriptor('kotlinx.serialization.json.JsonNull', ENUM_getInstance(), []);
  }
  protoOf(JsonNullSerializer).qc = function () {
    return this.dp_1;
  };
  protoOf(JsonNullSerializer).ep = function (encoder, value) {
    verify(encoder);
    encoder.nf();
  };
  protoOf(JsonNullSerializer).rc = function (encoder, value) {
    return this.ep(encoder, value instanceof JsonNull ? value : THROW_CCE());
  };
  protoOf(JsonNullSerializer).sc = function (decoder) {
    verify_0(decoder);
    if (decoder.pe()) {
      throw new JsonDecodingException("Expected 'null' literal");
    }
    decoder.qe();
    return JsonNull_getInstance();
  };
  var JsonNullSerializer_instance;
  function JsonNullSerializer_getInstance() {
    if (JsonNullSerializer_instance == null)
      new JsonNullSerializer();
    return JsonNullSerializer_instance;
  }
  function verify(encoder) {
    asJsonEncoder(encoder);
  }
  function asJsonDecoder(_this__u8e3s4) {
    var tmp0_elvis_lhs = isInterface(_this__u8e3s4, JsonDecoder) ? _this__u8e3s4 : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalStateException_init_$Create$('This serializer can be used only with Json format.' + ('Expected Decoder to be JsonDecoder, got ' + toString(getKClassFromExpression(_this__u8e3s4))));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function verify_0(decoder) {
    asJsonDecoder(decoder);
  }
  function asJsonEncoder(_this__u8e3s4) {
    var tmp0_elvis_lhs = isInterface(_this__u8e3s4, JsonEncoder) ? _this__u8e3s4 : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalStateException_init_$Create$('This serializer can be used only with Json format.' + ('Expected Encoder to be JsonEncoder, got ' + toString(getKClassFromExpression(_this__u8e3s4))));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function JsonEncoder() {
  }
  function Composer(writer) {
    this.fp_1 = writer;
    this.gp_1 = true;
  }
  protoOf(Composer).hp = function () {
    this.gp_1 = true;
  };
  protoOf(Composer).ip = function () {
    return Unit_instance;
  };
  protoOf(Composer).jp = function () {
    this.gp_1 = false;
  };
  protoOf(Composer).kp = function () {
    this.gp_1 = false;
  };
  protoOf(Composer).lp = function () {
    return Unit_instance;
  };
  protoOf(Composer).mp = function (v) {
    return this.fp_1.np(v);
  };
  protoOf(Composer).op = function (v) {
    return this.fp_1.pp(v);
  };
  protoOf(Composer).qp = function (v) {
    return this.fp_1.pp(v.toString());
  };
  protoOf(Composer).rp = function (v) {
    return this.fp_1.sp(toLong(v));
  };
  protoOf(Composer).tp = function (v) {
    return this.fp_1.pp(v.toString());
  };
  protoOf(Composer).up = function (value) {
    return this.fp_1.vp(value);
  };
  function Composer_0(sb, json) {
    return json.jm_1.zn_1 ? new ComposerWithPrettyPrint(sb, json) : new Composer(sb);
  }
  function ComposerWithPrettyPrint(writer, json) {
    Composer.call(this, writer);
    this.yp_1 = json;
    this.zp_1 = 0;
  }
  protoOf(ComposerWithPrettyPrint).hp = function () {
    this.gp_1 = true;
    this.zp_1 = this.zp_1 + 1 | 0;
  };
  protoOf(ComposerWithPrettyPrint).ip = function () {
    this.zp_1 = this.zp_1 - 1 | 0;
  };
  protoOf(ComposerWithPrettyPrint).jp = function () {
    this.gp_1 = false;
    this.op('\n');
    // Inline function 'kotlin.repeat' call
    var times = this.zp_1;
    // Inline function 'kotlin.contracts.contract' call
    var inductionVariable = 0;
    if (inductionVariable < times)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlinx.serialization.json.internal.ComposerWithPrettyPrint.nextItem.<anonymous>' call
        this.op(this.yp_1.jm_1.bo_1);
      }
       while (inductionVariable < times);
  };
  protoOf(ComposerWithPrettyPrint).kp = function () {
    if (this.gp_1)
      this.gp_1 = false;
    else {
      this.jp();
    }
  };
  protoOf(ComposerWithPrettyPrint).lp = function () {
    this.mp(_Char___init__impl__6a9atx(32));
  };
  function readIfAbsent($this, descriptor, index) {
    $this.bq_1 = (!descriptor.md(index) && descriptor.ld(index).xc());
    return $this.bq_1;
  }
  function JsonElementMarker$readIfAbsent$ref($boundThis) {
    var l = function (p0, p1) {
      return readIfAbsent($boundThis, p0, p1);
    };
    l.callableName = 'readIfAbsent';
    return l;
  }
  function JsonElementMarker(descriptor) {
    var tmp = this;
    tmp.aq_1 = new ElementMarker(descriptor, JsonElementMarker$readIfAbsent$ref(this));
    this.bq_1 = false;
  }
  protoOf(JsonElementMarker).cq = function (index) {
    this.aq_1.qi(index);
  };
  protoOf(JsonElementMarker).dq = function () {
    return this.aq_1.ri();
  };
  function invalidTrailingComma(_this__u8e3s4, entity) {
    entity = entity === VOID ? 'object' : entity;
    _this__u8e3s4.eq('Trailing comma before the end of JSON ' + entity, _this__u8e3s4.ym_1 - 1 | 0, "Trailing commas are non-complaint JSON and not allowed by default. Use 'allowTrailingCommas = true' in 'Json {}' builder to support them.");
  }
  function throwInvalidFloatingPointDecoded(_this__u8e3s4, result) {
    _this__u8e3s4.fq('Unexpected special floating-point value ' + toString(result) + '. By default, ' + 'non-finite floating point values are prohibited because they do not conform JSON specification', VOID, "It is possible to deserialize them using 'JsonBuilder.allowSpecialFloatingPointValues = true'");
  }
  function JsonEncodingException(message) {
    JsonException.call(this, message);
    captureStack(this, JsonEncodingException);
  }
  function InvalidKeyKindException(keyDescriptor) {
    return new JsonEncodingException("Value of type '" + keyDescriptor.dd() + "' can't be used in JSON as a key in the map. " + ("It should have either primitive or enum kind, but its kind is '" + keyDescriptor.ed().toString() + "'.\n") + "Use 'allowStructuredMapKeys = true' in 'Json {}' builder to convert such maps to [key1, value1, key2, value2,...] arrays.");
  }
  function JsonDecodingException(message) {
    JsonException.call(this, message);
    captureStack(this, JsonDecodingException);
  }
  function JsonDecodingException_0(offset, message, input) {
    return JsonDecodingException_1(offset, message + '\nJSON input: ' + toString(minify(input, offset)));
  }
  function InvalidFloatingPointDecoded(value, key, output) {
    return JsonDecodingException_1(-1, unexpectedFpErrorMessage(value, key, output));
  }
  function JsonDecodingException_1(offset, message) {
    return new JsonDecodingException(offset >= 0 ? 'Unexpected JSON token at offset ' + offset + ': ' + message : message);
  }
  function UnknownKeyException(key, input) {
    return JsonDecodingException_1(-1, "Encountered an unknown key '" + key + "'.\n" + "Use 'ignoreUnknownKeys = true' in 'Json {}' builder to ignore unknown keys.\n" + ('Current input: ' + toString(minify(input))));
  }
  function InvalidFloatingPointEncoded(value, output) {
    return new JsonEncodingException('Unexpected special floating-point value ' + toString(value) + '. By default, ' + 'non-finite floating point values are prohibited because they do not conform JSON specification. ' + "It is possible to deserialize them using 'JsonBuilder.allowSpecialFloatingPointValues = true'\n" + ('Current output: ' + toString(minify(output))));
  }
  function JsonException(message) {
    SerializationException_init_$Init$(message, this);
    captureStack(this, JsonException);
  }
  function unexpectedFpErrorMessage(value, key, output) {
    return 'Unexpected special floating-point value ' + toString(value) + ' with key ' + key + '. By default, ' + 'non-finite floating point values are prohibited because they do not conform JSON specification. ' + "It is possible to deserialize them using 'JsonBuilder.allowSpecialFloatingPointValues = true'\n" + ('Current output: ' + toString(minify(output)));
  }
  function minify(_this__u8e3s4, offset) {
    offset = offset === VOID ? -1 : offset;
    if (charSequenceLength(_this__u8e3s4) < 200)
      return _this__u8e3s4;
    if (offset === -1) {
      var start = charSequenceLength(_this__u8e3s4) - 60 | 0;
      if (start <= 0)
        return _this__u8e3s4;
      // Inline function 'kotlin.text.substring' call
      var endIndex = charSequenceLength(_this__u8e3s4);
      return '.....' + toString(charSequenceSubSequence(_this__u8e3s4, start, endIndex));
    }
    var start_0 = offset - 30 | 0;
    var end = offset + 30 | 0;
    var prefix = start_0 <= 0 ? '' : '.....';
    var suffix = end >= charSequenceLength(_this__u8e3s4) ? '' : '.....';
    // Inline function 'kotlin.text.substring' call
    var startIndex = coerceAtLeast(start_0, 0);
    var endIndex_0 = coerceAtMost(end, charSequenceLength(_this__u8e3s4));
    return prefix + toString(charSequenceSubSequence(_this__u8e3s4, startIndex, endIndex_0)) + suffix;
  }
  function get_JsonDeserializationNamesKey() {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    return JsonDeserializationNamesKey;
  }
  var JsonDeserializationNamesKey;
  function get_JsonSerializationNamesKey() {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    return JsonSerializationNamesKey;
  }
  var JsonSerializationNamesKey;
  function getJsonNameIndex(_this__u8e3s4, json, name) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    if (decodeCaseInsensitive(json, _this__u8e3s4)) {
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$1 = name.toLowerCase();
      return getJsonNameIndexSlowPath(_this__u8e3s4, json, tmp$ret$1);
    }
    var strategy = namingStrategy(_this__u8e3s4, json);
    if (!(strategy == null))
      return getJsonNameIndexSlowPath(_this__u8e3s4, json, name);
    var index = _this__u8e3s4.jd(name);
    if (!(index === -3))
      return index;
    if (!json.jm_1.go_1)
      return index;
    return getJsonNameIndexSlowPath(_this__u8e3s4, json, name);
  }
  function getJsonNameIndexOrThrow(_this__u8e3s4, json, name, suffix) {
    suffix = suffix === VOID ? '' : suffix;
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var index = getJsonNameIndex(_this__u8e3s4, json, name);
    if (index === -3)
      throw SerializationException_init_$Create$(_this__u8e3s4.dd() + " does not contain element with name '" + name + "'" + suffix);
    return index;
  }
  function getJsonElementName(_this__u8e3s4, json, index) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var strategy = namingStrategy(_this__u8e3s4, json);
    return strategy == null ? _this__u8e3s4.id(index) : serializationNamesIndices(_this__u8e3s4, json, strategy)[index];
  }
  function namingStrategy(_this__u8e3s4, json) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    return equals(_this__u8e3s4.ed(), CLASS_getInstance()) ? json.jm_1.ho_1 : null;
  }
  function deserializationNamesMap(_this__u8e3s4, descriptor) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var tmp = get_schemaCache(_this__u8e3s4);
    var tmp_0 = get_JsonDeserializationNamesKey();
    return tmp.hq(descriptor, tmp_0, deserializationNamesMap$lambda(descriptor, _this__u8e3s4));
  }
  function decodeCaseInsensitive(_this__u8e3s4, descriptor) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    return _this__u8e3s4.jm_1.io_1 && equals(descriptor.ed(), ENUM_getInstance());
  }
  function getJsonNameIndexSlowPath(_this__u8e3s4, json, name) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var tmp0_elvis_lhs = deserializationNamesMap(json, _this__u8e3s4).l1(name);
    return tmp0_elvis_lhs == null ? -3 : tmp0_elvis_lhs;
  }
  function serializationNamesIndices(_this__u8e3s4, json, strategy) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var tmp = get_schemaCache(json);
    var tmp_0 = get_JsonSerializationNamesKey();
    return tmp.hq(_this__u8e3s4, tmp_0, serializationNamesIndices$lambda(_this__u8e3s4, strategy));
  }
  function buildDeserializationNamesMap(_this__u8e3s4, json) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    // Inline function 'kotlin.collections.mutableMapOf' call
    var builder = LinkedHashMap_init_$Create$();
    var useLowercaseEnums = decodeCaseInsensitive(json, _this__u8e3s4);
    var strategyForClasses = namingStrategy(_this__u8e3s4, json);
    var inductionVariable = 0;
    var last = _this__u8e3s4.gd();
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.filterIsInstance' call
        // Inline function 'kotlin.collections.filterIsInstanceTo' call
        var this_0 = _this__u8e3s4.kd(i);
        var destination = ArrayList_init_$Create$();
        var tmp0_iterator = this_0.e();
        while (tmp0_iterator.f()) {
          var element = tmp0_iterator.g();
          if (element instanceof JsonNames) {
            destination.m(element);
          }
        }
        var tmp1_safe_receiver = singleOrNull(destination);
        var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.iq_1;
        if (tmp2_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.collections.forEach' call
          var inductionVariable_0 = 0;
          var last_0 = tmp2_safe_receiver.length;
          while (inductionVariable_0 < last_0) {
            var element_0 = tmp2_safe_receiver[inductionVariable_0];
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            // Inline function 'kotlinx.serialization.json.internal.buildDeserializationNamesMap.<anonymous>' call
            var tmp;
            if (useLowercaseEnums) {
              // Inline function 'kotlin.text.lowercase' call
              // Inline function 'kotlin.js.asDynamic' call
              tmp = element_0.toLowerCase();
            } else {
              tmp = element_0;
            }
            buildDeserializationNamesMap$putOrThrow(builder, _this__u8e3s4, tmp, i);
          }
        }
        var tmp_0;
        if (useLowercaseEnums) {
          // Inline function 'kotlin.text.lowercase' call
          // Inline function 'kotlin.js.asDynamic' call
          tmp_0 = _this__u8e3s4.id(i).toLowerCase();
        } else if (!(strategyForClasses == null)) {
          tmp_0 = strategyForClasses.jq(_this__u8e3s4, i, _this__u8e3s4.id(i));
        } else {
          tmp_0 = null;
        }
        var nameToPut = tmp_0;
        if (nameToPut == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          // Inline function 'kotlin.contracts.contract' call
          buildDeserializationNamesMap$putOrThrow(builder, _this__u8e3s4, nameToPut, i);
        }
      }
       while (inductionVariable < last);
    // Inline function 'kotlin.collections.ifEmpty' call
    // Inline function 'kotlin.contracts.contract' call
    var tmp_1;
    if (builder.o()) {
      // Inline function 'kotlinx.serialization.json.internal.buildDeserializationNamesMap.<anonymous>' call
      tmp_1 = emptyMap();
    } else {
      tmp_1 = builder;
    }
    return tmp_1;
  }
  function buildDeserializationNamesMap$putOrThrow(_this__u8e3s4, $this_buildDeserializationNamesMap, name, index) {
    var entity = equals($this_buildDeserializationNamesMap.ed(), ENUM_getInstance()) ? 'enum value' : 'property';
    // Inline function 'kotlin.collections.contains' call
    // Inline function 'kotlin.collections.containsKey' call
    if ((isInterface(_this__u8e3s4, KtMap) ? _this__u8e3s4 : THROW_CCE()).j1(name)) {
      throw new JsonException("The suggested name '" + name + "' for " + entity + ' ' + $this_buildDeserializationNamesMap.id(index) + ' is already one of the names for ' + entity + ' ' + ($this_buildDeserializationNamesMap.id(getValue(_this__u8e3s4, name)) + ' in ' + toString($this_buildDeserializationNamesMap)));
    }
    // Inline function 'kotlin.collections.set' call
    _this__u8e3s4.p1(name, index);
  }
  function deserializationNamesMap$lambda($descriptor, $this_deserializationNamesMap) {
    return function () {
      return buildDeserializationNamesMap($descriptor, $this_deserializationNamesMap);
    };
  }
  function serializationNamesIndices$lambda($this_serializationNamesIndices, $strategy) {
    return function () {
      var tmp = 0;
      var tmp_0 = $this_serializationNamesIndices.gd();
      // Inline function 'kotlin.arrayOfNulls' call
      var tmp_1 = fillArrayVal(Array(tmp_0), null);
      while (tmp < tmp_0) {
        var tmp_2 = tmp;
        var baseName = $this_serializationNamesIndices.id(tmp_2);
        tmp_1[tmp_2] = $strategy.jq($this_serializationNamesIndices, tmp_2, baseName);
        tmp = tmp + 1 | 0;
      }
      return tmp_1;
    };
  }
  var properties_initialized_JsonNamesMap_kt_ljpf42;
  function _init_properties_JsonNamesMap_kt__cbbp0k() {
    if (!properties_initialized_JsonNamesMap_kt_ljpf42) {
      properties_initialized_JsonNamesMap_kt_ljpf42 = true;
      JsonDeserializationNamesKey = new Key();
      JsonSerializationNamesKey = new Key();
    }
  }
  function Tombstone() {
  }
  var Tombstone_instance;
  function Tombstone_getInstance() {
    return Tombstone_instance;
  }
  function resize($this) {
    var newSize = imul($this.mq_1, 2);
    $this.kq_1 = copyOf($this.kq_1, newSize);
    $this.lq_1 = copyOf_0($this.lq_1, newSize);
  }
  function JsonPath() {
    var tmp = this;
    // Inline function 'kotlin.arrayOfNulls' call
    tmp.kq_1 = fillArrayVal(Array(8), null);
    var tmp_0 = this;
    var tmp_1 = 0;
    var tmp_2 = new Int32Array(8);
    while (tmp_1 < 8) {
      tmp_2[tmp_1] = -1;
      tmp_1 = tmp_1 + 1 | 0;
    }
    tmp_0.lq_1 = tmp_2;
    this.mq_1 = -1;
  }
  protoOf(JsonPath).nq = function (sd) {
    this.mq_1 = this.mq_1 + 1 | 0;
    var depth = this.mq_1;
    if (depth === this.kq_1.length) {
      resize(this);
    }
    this.kq_1[depth] = sd;
  };
  protoOf(JsonPath).oq = function (index) {
    this.lq_1[this.mq_1] = index;
  };
  protoOf(JsonPath).pq = function (key) {
    var tmp;
    if (!(this.lq_1[this.mq_1] === -2)) {
      this.mq_1 = this.mq_1 + 1 | 0;
      tmp = this.mq_1 === this.kq_1.length;
    } else {
      tmp = false;
    }
    if (tmp) {
      resize(this);
    }
    this.kq_1[this.mq_1] = key;
    this.lq_1[this.mq_1] = -2;
  };
  protoOf(JsonPath).qq = function () {
    if (this.lq_1[this.mq_1] === -2) {
      this.kq_1[this.mq_1] = Tombstone_instance;
    }
  };
  protoOf(JsonPath).rq = function () {
    var depth = this.mq_1;
    if (this.lq_1[depth] === -2) {
      this.lq_1[depth] = -1;
      this.mq_1 = this.mq_1 - 1 | 0;
    }
    if (!(this.mq_1 === -1)) {
      this.mq_1 = this.mq_1 - 1 | 0;
    }
  };
  protoOf(JsonPath).sq = function () {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder_init_$Create$();
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'kotlinx.serialization.json.internal.JsonPath.getPath.<anonymous>' call
    this_0.e7('$');
    // Inline function 'kotlin.repeat' call
    var times = this.mq_1 + 1 | 0;
    // Inline function 'kotlin.contracts.contract' call
    var inductionVariable = 0;
    if (inductionVariable < times)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlinx.serialization.json.internal.JsonPath.getPath.<anonymous>.<anonymous>' call
        var element = this.kq_1[index];
        if (!(element == null) ? isInterface(element, SerialDescriptor) : false) {
          if (equals(element.ed(), LIST_getInstance())) {
            if (!(this.lq_1[index] === -1)) {
              this_0.e7('[');
              this_0.m9(this.lq_1[index]);
              this_0.e7(']');
            }
          } else {
            var idx = this.lq_1[index];
            if (idx >= 0) {
              this_0.e7('.');
              this_0.e7(element.id(idx));
            }
          }
        } else {
          if (!(element === Tombstone_instance)) {
            this_0.e7('[');
            this_0.e7("'");
            this_0.d7(element);
            this_0.e7("'");
            this_0.e7(']');
          }
        }
      }
       while (inductionVariable < times);
    return this_0.toString();
  };
  protoOf(JsonPath).toString = function () {
    return this.sq();
  };
  function encodeByWriter(json, writer, serializer, value) {
    var tmp = WriteMode_OBJ_getInstance();
    // Inline function 'kotlin.arrayOfNulls' call
    var size = get_entries().h();
    var tmp$ret$0 = fillArrayVal(Array(size), null);
    var encoder = StreamingJsonEncoder_init_$Create$(writer, json, tmp, tmp$ret$0);
    encoder.yf(serializer, value);
  }
  function readObject($this) {
    // Inline function 'kotlinx.serialization.json.internal.JsonTreeReader.readObjectImpl' call
    var lastToken = $this.br_1.fr(6);
    if ($this.br_1.gr() === 4) {
      $this.br_1.fq('Unexpected leading comma');
    }
    // Inline function 'kotlin.collections.linkedMapOf' call
    var result = LinkedHashMap_init_$Create$();
    $l$loop: while ($this.br_1.hr()) {
      var key = $this.cr_1 ? $this.br_1.jr() : $this.br_1.ir();
      $this.br_1.fr(5);
      // Inline function 'kotlinx.serialization.json.internal.JsonTreeReader.readObject.<anonymous>' call
      var element = $this.kr();
      // Inline function 'kotlin.collections.set' call
      result.p1(key, element);
      lastToken = $this.br_1.lr();
      var tmp0_subject = lastToken;
      if (tmp0_subject !== 4)
        if (tmp0_subject === 7)
          break $l$loop;
        else {
          $this.br_1.fq('Expected end of the object or comma');
        }
    }
    if (lastToken === 6) {
      $this.br_1.fr(7);
    } else if (lastToken === 4) {
      if (!$this.dr_1) {
        invalidTrailingComma($this.br_1);
      }
      $this.br_1.fr(7);
    }
    return new JsonObject(result);
  }
  function readObject_0(_this__u8e3s4, $this, $completion) {
    var tmp = new $readObjectCOROUTINE$0($this, _this__u8e3s4, $completion);
    tmp.q7_1 = Unit_instance;
    tmp.r7_1 = null;
    return tmp.w7();
  }
  function readArray($this) {
    var lastToken = $this.br_1.lr();
    if ($this.br_1.gr() === 4) {
      $this.br_1.fq('Unexpected leading comma');
    }
    // Inline function 'kotlin.collections.arrayListOf' call
    var result = ArrayList_init_$Create$();
    while ($this.br_1.hr()) {
      var element = $this.kr();
      result.m(element);
      lastToken = $this.br_1.lr();
      if (!(lastToken === 4)) {
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.require' call
        var this_0 = $this.br_1;
        var condition = lastToken === 9;
        var position = this_0.ym_1;
        if (!condition) {
          // Inline function 'kotlinx.serialization.json.internal.JsonTreeReader.readArray.<anonymous>' call
          var tmp$ret$1 = 'Expected end of the array or comma';
          this_0.fq(tmp$ret$1, position);
        }
      }
    }
    if (lastToken === 8) {
      $this.br_1.fr(9);
    } else if (lastToken === 4) {
      if (!$this.dr_1) {
        invalidTrailingComma($this.br_1, 'array');
      }
      $this.br_1.fr(9);
    }
    return new JsonArray(result);
  }
  function readValue($this, isString) {
    var tmp;
    if ($this.cr_1 || !isString) {
      tmp = $this.br_1.jr();
    } else {
      tmp = $this.br_1.ir();
    }
    var string = tmp;
    if (!isString && string === 'null')
      return JsonNull_getInstance();
    return new JsonLiteral(string, isString);
  }
  function readDeepRecursive($this) {
    return invoke(new DeepRecursiveFunction(JsonTreeReader$readDeepRecursive$slambda_0($this, null)), Unit_instance);
  }
  function JsonTreeReader$readDeepRecursive$slambda(this$0, resultContinuation) {
    this.is_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(JsonTreeReader$readDeepRecursive$slambda).ns = function ($this$$receiver, it, $completion) {
    var tmp = this.os($this$$receiver, it, $completion);
    tmp.q7_1 = Unit_instance;
    tmp.r7_1 = null;
    return tmp.w7();
  };
  protoOf(JsonTreeReader$readDeepRecursive$slambda).c8 = function (p1, p2, $completion) {
    var tmp = p1 instanceof DeepRecursiveScope ? p1 : THROW_CCE();
    return this.ns(tmp, p2 instanceof Unit ? p2 : THROW_CCE(), $completion);
  };
  protoOf(JsonTreeReader$readDeepRecursive$slambda).w7 = function () {
    var suspendResult = this.q7_1;
    $sm: do
      try {
        var tmp = this.o7_1;
        switch (tmp) {
          case 0:
            this.p7_1 = 3;
            this.ls_1 = this.is_1.br_1.gr();
            if (this.ls_1 === 1) {
              this.ms_1 = readValue(this.is_1, true);
              this.o7_1 = 2;
              continue $sm;
            } else {
              if (this.ls_1 === 0) {
                this.ms_1 = readValue(this.is_1, false);
                this.o7_1 = 2;
                continue $sm;
              } else {
                if (this.ls_1 === 6) {
                  this.o7_1 = 1;
                  suspendResult = readObject_0(this.js_1, this.is_1, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                } else {
                  if (this.ls_1 === 8) {
                    this.ms_1 = readArray(this.is_1);
                    this.o7_1 = 2;
                    continue $sm;
                  } else {
                    var tmp_0 = this;
                    this.is_1.br_1.fq("Can't begin reading element, unexpected token");
                  }
                }
              }
            }

            break;
          case 1:
            this.ms_1 = suspendResult;
            this.o7_1 = 2;
            continue $sm;
          case 2:
            return this.ms_1;
          case 3:
            throw this.r7_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.p7_1 === 3) {
          throw e;
        } else {
          this.o7_1 = this.p7_1;
          this.r7_1 = e;
        }
      }
     while (true);
  };
  protoOf(JsonTreeReader$readDeepRecursive$slambda).os = function ($this$$receiver, it, completion) {
    var i = new JsonTreeReader$readDeepRecursive$slambda(this.is_1, completion);
    i.js_1 = $this$$receiver;
    i.ks_1 = it;
    return i;
  };
  function JsonTreeReader$readDeepRecursive$slambda_0(this$0, resultContinuation) {
    var i = new JsonTreeReader$readDeepRecursive$slambda(this$0, resultContinuation);
    var l = function ($this$$receiver, it, $completion) {
      return i.ns($this$$receiver, it, $completion);
    };
    l.$arity = 2;
    return l;
  }
  function $readObjectCOROUTINE$0(_this__u8e3s4, _this__u8e3s4_0, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.ur_1 = _this__u8e3s4;
    this.vr_1 = _this__u8e3s4_0;
  }
  protoOf($readObjectCOROUTINE$0).w7 = function () {
    var suspendResult = this.q7_1;
    $sm: do
      try {
        var tmp = this.o7_1;
        switch (tmp) {
          case 0:
            this.p7_1 = 5;
            var tmp_0 = this;
            tmp_0.wr_1 = this.ur_1;
            this.xr_1 = this.wr_1.br_1.fr(6);
            if (this.wr_1.br_1.gr() === 4) {
              this.wr_1.br_1.fq('Unexpected leading comma');
            }

            var tmp_1 = this;
            tmp_1.yr_1 = LinkedHashMap_init_$Create$();
            this.o7_1 = 1;
            continue $sm;
          case 1:
            if (!this.wr_1.br_1.hr()) {
              this.o7_1 = 4;
              continue $sm;
            }

            this.zr_1 = this.wr_1.cr_1 ? this.wr_1.br_1.jr() : this.wr_1.br_1.ir();
            this.wr_1.br_1.fr(5);
            this.o7_1 = 2;
            suspendResult = this.vr_1.dc(Unit_instance, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            var element = suspendResult;
            var this_0 = this.yr_1;
            var key = this.zr_1;
            this_0.p1(key, element);
            this.xr_1 = this.wr_1.br_1.lr();
            var tmp0_subject = this.xr_1;
            if (tmp0_subject === 4) {
              this.o7_1 = 3;
              continue $sm;
            } else {
              if (tmp0_subject === 7) {
                this.o7_1 = 4;
                continue $sm;
              } else {
                this.wr_1.br_1.fq('Expected end of the object or comma');
              }
            }

            break;
          case 3:
            this.o7_1 = 1;
            continue $sm;
          case 4:
            if (this.xr_1 === 6) {
              this.wr_1.br_1.fr(7);
            } else if (this.xr_1 === 4) {
              if (!this.wr_1.dr_1) {
                invalidTrailingComma(this.wr_1.br_1);
              }
              this.wr_1.br_1.fr(7);
            }

            return new JsonObject(this.yr_1);
          case 5:
            throw this.r7_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.p7_1 === 5) {
          throw e;
        } else {
          this.o7_1 = this.p7_1;
          this.r7_1 = e;
        }
      }
     while (true);
  };
  function JsonTreeReader(configuration, lexer) {
    this.br_1 = lexer;
    this.cr_1 = configuration.xn_1;
    this.dr_1 = configuration.jo_1;
    this.er_1 = 0;
  }
  protoOf(JsonTreeReader).kr = function () {
    var token = this.br_1.gr();
    var tmp;
    if (token === 1) {
      tmp = readValue(this, true);
    } else if (token === 0) {
      tmp = readValue(this, false);
    } else if (token === 6) {
      var tmp_0;
      this.er_1 = this.er_1 + 1 | 0;
      if (this.er_1 === 200) {
        tmp_0 = readDeepRecursive(this);
      } else {
        tmp_0 = readObject(this);
      }
      var result = tmp_0;
      this.er_1 = this.er_1 - 1 | 0;
      tmp = result;
    } else if (token === 8) {
      tmp = readArray(this);
    } else {
      this.br_1.fq('Cannot read Json element because of unexpected ' + tokenDescription(token));
    }
    return tmp;
  };
  function classDiscriminator(_this__u8e3s4, json) {
    var tmp0_iterator = _this__u8e3s4.hd().e();
    while (tmp0_iterator.f()) {
      var annotation = tmp0_iterator.g();
      if (annotation instanceof JsonClassDiscriminator)
        return annotation.ps_1;
    }
    return json.jm_1.eo_1;
  }
  function decodeSerializableValuePolymorphic(_this__u8e3s4, deserializer) {
    var tmp;
    if (!(deserializer instanceof AbstractPolymorphicSerializer)) {
      tmp = true;
    } else {
      tmp = _this__u8e3s4.lo().jm_1.do_1;
    }
    if (tmp) {
      return deserializer.sc(_this__u8e3s4);
    }
    var discriminator = classDiscriminator(deserializer.qc(), _this__u8e3s4.lo());
    // Inline function 'kotlinx.serialization.json.internal.cast' call
    var value = _this__u8e3s4.mo();
    var descriptor = deserializer.qc();
    if (!(value instanceof JsonObject)) {
      throw JsonDecodingException_1(-1, 'Expected ' + toString(getKClass(JsonObject)) + ' as the serialized body of ' + descriptor.dd() + ', but had ' + toString(getKClassFromExpression(value)));
    }
    var jsonTree = value;
    var tmp0_safe_receiver = jsonTree.qo(discriminator);
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : get_jsonPrimitive(tmp0_safe_receiver);
    var type = tmp1_safe_receiver == null ? null : get_contentOrNull(tmp1_safe_receiver);
    var tmp_0;
    try {
      tmp_0 = findPolymorphicSerializer(deserializer, _this__u8e3s4, type);
    } catch ($p) {
      var tmp_1;
      if ($p instanceof SerializationException) {
        var it = $p;
        throw JsonDecodingException_0(-1, ensureNotNull(it.message), jsonTree.toString());
      } else {
        throw $p;
      }
    }
    var tmp_2 = tmp_0;
    var actualSerializer = isInterface(tmp_2, DeserializationStrategy) ? tmp_2 : THROW_CCE();
    return readPolymorphicJson(_this__u8e3s4.lo(), discriminator, jsonTree, actualSerializer);
  }
  function validateIfSealed(serializer, actualSerializer, classDiscriminator) {
    if (!(serializer instanceof SealedClassSerializer))
      return Unit_instance;
    if (jsonCachedSerialNames(actualSerializer.qc()).a1(classDiscriminator)) {
      var baseName = serializer.qc().dd();
      var actualName = actualSerializer.qc().dd();
      // Inline function 'kotlin.error' call
      var message = "Sealed class '" + actualName + "' cannot be serialized as base class '" + baseName + "' because" + (" it has property name that conflicts with JSON class discriminator '" + classDiscriminator + "'. ") + 'You can either change class discriminator in JsonConfiguration, ' + 'rename property with @SerialName annotation or fall back to array polymorphism';
      throw IllegalStateException_init_$Create$(toString(message));
    }
  }
  function checkKind(kind) {
    if (kind instanceof ENUM) {
      // Inline function 'kotlin.error' call
      var message = "Enums cannot be serialized polymorphically with 'type' parameter. You can use 'JsonBuilder.useArrayPolymorphism' instead";
      throw IllegalStateException_init_$Create$(toString(message));
    }
    if (kind instanceof PrimitiveKind) {
      // Inline function 'kotlin.error' call
      var message_0 = "Primitives cannot be serialized polymorphically with 'type' parameter. You can use 'JsonBuilder.useArrayPolymorphism' instead";
      throw IllegalStateException_init_$Create$(toString(message_0));
    }
    if (kind instanceof PolymorphicKind) {
      // Inline function 'kotlin.error' call
      var message_1 = 'Actual serializer for polymorphic cannot be polymorphic itself';
      throw IllegalStateException_init_$Create$(toString(message_1));
    }
  }
  function validateIfSealed$accessor$1ad0flx(serializer, actualSerializer, classDiscriminator) {
    return validateIfSealed(serializer, actualSerializer, classDiscriminator);
  }
  function checkKind_0($this, descriptor, actualClass) {
    var kind = descriptor.ed();
    var tmp;
    if (kind instanceof PolymorphicKind) {
      tmp = true;
    } else {
      tmp = equals(kind, CONTEXTUAL_getInstance());
    }
    if (tmp) {
      throw IllegalArgumentException_init_$Create$('Serializer for ' + actualClass.f8() + " can't be registered as a subclass for polymorphic serialization " + ('because its kind ' + kind.toString() + ' is not concrete. To work with multiple hierarchies, register it as a base class.'));
    }
    if ($this.qs_1)
      return Unit_instance;
    var tmp_0;
    var tmp_1;
    if (equals(kind, LIST_getInstance()) || equals(kind, MAP_getInstance())) {
      tmp_1 = true;
    } else {
      tmp_1 = kind instanceof PrimitiveKind;
    }
    if (tmp_1) {
      tmp_0 = true;
    } else {
      tmp_0 = kind instanceof ENUM;
    }
    if (tmp_0) {
      throw IllegalArgumentException_init_$Create$('Serializer for ' + actualClass.f8() + ' of kind ' + kind.toString() + ' cannot be serialized polymorphically with class discriminator.');
    }
  }
  function checkDiscriminatorCollisions($this, descriptor, actualClass) {
    var inductionVariable = 0;
    var last = descriptor.gd();
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var name = descriptor.id(i);
        if (name === $this.rs_1) {
          throw IllegalArgumentException_init_$Create$('Polymorphic serializer for ' + toString(actualClass) + " has property '" + name + "' that conflicts " + 'with JSON class discriminator. You can either change class discriminator in JsonConfiguration, ' + 'rename property with @SerialName annotation ' + 'or fall back to array polymorphism');
        }
      }
       while (inductionVariable < last);
  }
  function PolymorphismValidator(useArrayPolymorphism, discriminator) {
    this.qs_1 = useArrayPolymorphism;
    this.rs_1 = discriminator;
  }
  protoOf(PolymorphismValidator).dm = function (kClass, provider) {
  };
  protoOf(PolymorphismValidator).gm = function (baseClass, actualClass, actualSerializer) {
    var descriptor = actualSerializer.qc();
    checkKind_0(this, descriptor, actualClass);
    if (!this.qs_1) {
      checkDiscriminatorCollisions(this, descriptor, actualClass);
    }
  };
  protoOf(PolymorphismValidator).hm = function (baseClass, defaultSerializerProvider) {
  };
  protoOf(PolymorphismValidator).im = function (baseClass, defaultDeserializerProvider) {
  };
  function Key() {
  }
  function DescriptorSchemaCache() {
    this.gq_1 = createMapForCache(16);
  }
  protoOf(DescriptorSchemaCache).ss = function (descriptor, key, value) {
    // Inline function 'kotlin.collections.set' call
    // Inline function 'kotlin.collections.getOrPut' call
    var this_0 = this.gq_1;
    var value_0 = this_0.l1(descriptor);
    var tmp;
    if (value_0 == null) {
      // Inline function 'kotlinx.serialization.json.internal.DescriptorSchemaCache.set.<anonymous>' call
      var answer = createMapForCache(2);
      this_0.p1(descriptor, answer);
      tmp = answer;
    } else {
      tmp = value_0;
    }
    var this_1 = tmp;
    var key_0 = key instanceof Key ? key : THROW_CCE();
    var value_1 = !(value == null) ? value : THROW_CCE();
    this_1.p1(key_0, value_1);
  };
  protoOf(DescriptorSchemaCache).hq = function (descriptor, key, defaultValue) {
    var tmp0_safe_receiver = this.ts(descriptor, key);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      return tmp0_safe_receiver;
    }
    var value = defaultValue();
    this.ss(descriptor, key, value);
    return value;
  };
  protoOf(DescriptorSchemaCache).ts = function (descriptor, key) {
    var tmp0_safe_receiver = this.gq_1.l1(descriptor);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      tmp = tmp0_safe_receiver.l1(key instanceof Key ? key : THROW_CCE());
    }
    var tmp_0 = tmp;
    return !(tmp_0 == null) ? tmp_0 : null;
  };
  function DiscriminatorHolder(discriminatorToSkip) {
    this.us_1 = discriminatorToSkip;
  }
  function trySkip(_this__u8e3s4, $this, unknownKey) {
    if (_this__u8e3s4 == null)
      return false;
    if (_this__u8e3s4.us_1 === unknownKey) {
      _this__u8e3s4.us_1 = null;
      return true;
    }
    return false;
  }
  function skipLeftoverElements($this, descriptor) {
    while (!($this.jf(descriptor) === -1)) {
    }
  }
  function checkLeadingComma($this) {
    if ($this.sm_1.gr() === 4) {
      $this.sm_1.fq('Unexpected leading comma');
    }
  }
  function decodeMapIndex($this) {
    var hasComma = false;
    var decodingKey = !(($this.um_1 % 2 | 0) === 0);
    if (decodingKey) {
      if (!($this.um_1 === -1)) {
        hasComma = $this.sm_1.ws();
      }
    } else {
      $this.sm_1.vs(_Char___init__impl__6a9atx(58));
    }
    var tmp;
    if ($this.sm_1.hr()) {
      if (decodingKey) {
        if ($this.um_1 === -1) {
          // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.require' call
          var this_0 = $this.sm_1;
          var condition = !hasComma;
          var position = this_0.ym_1;
          if (!condition) {
            // Inline function 'kotlinx.serialization.json.internal.StreamingJsonDecoder.decodeMapIndex.<anonymous>' call
            var tmp$ret$0 = 'Unexpected leading comma';
            this_0.fq(tmp$ret$0, position);
          }
        } else {
          // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.require' call
          var this_1 = $this.sm_1;
          var condition_0 = hasComma;
          var position_0 = this_1.ym_1;
          if (!condition_0) {
            // Inline function 'kotlinx.serialization.json.internal.StreamingJsonDecoder.decodeMapIndex.<anonymous>' call
            var tmp$ret$1 = 'Expected comma after the key-value pair';
            this_1.fq(tmp$ret$1, position_0);
          }
        }
      }
      $this.um_1 = $this.um_1 + 1 | 0;
      tmp = $this.um_1;
    } else {
      if (hasComma && !$this.qm_1.jm_1.jo_1) {
        invalidTrailingComma($this.sm_1);
      }
      tmp = -1;
    }
    return tmp;
  }
  function coerceInputValue($this, descriptor, index) {
    var tmp$ret$0;
    $l$block_3: {
      // Inline function 'kotlinx.serialization.json.internal.tryCoerceValue' call
      var this_0 = $this.qm_1;
      if (!descriptor.md(index)) {
        tmp$ret$0 = false;
        break $l$block_3;
      }
      var elementDescriptor = descriptor.ld(index);
      var tmp;
      if (!elementDescriptor.xc()) {
        // Inline function 'kotlinx.serialization.json.internal.StreamingJsonDecoder.coerceInputValue.<anonymous>' call
        tmp = $this.sm_1.xs(true);
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_3;
      }
      if (equals(elementDescriptor.ed(), ENUM_getInstance())) {
        var tmp_0;
        if (elementDescriptor.xc()) {
          // Inline function 'kotlinx.serialization.json.internal.StreamingJsonDecoder.coerceInputValue.<anonymous>' call
          tmp_0 = $this.sm_1.xs(false);
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = false;
          break $l$block_3;
        }
        // Inline function 'kotlinx.serialization.json.internal.StreamingJsonDecoder.coerceInputValue.<anonymous>' call
        var tmp0_elvis_lhs = $this.sm_1.ys($this.wm_1.xn_1);
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          tmp$ret$0 = false;
          break $l$block_3;
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        var enumValue = tmp_1;
        var enumIndex = getJsonNameIndex(elementDescriptor, this_0, enumValue);
        if (enumIndex === -3) {
          // Inline function 'kotlinx.serialization.json.internal.StreamingJsonDecoder.coerceInputValue.<anonymous>' call
          $this.sm_1.ir();
          tmp$ret$0 = true;
          break $l$block_3;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  }
  function decodeObjectIndex($this, descriptor) {
    var hasComma = $this.sm_1.ws();
    while ($this.sm_1.hr()) {
      hasComma = false;
      var key = decodeStringKey($this);
      $this.sm_1.vs(_Char___init__impl__6a9atx(58));
      var index = getJsonNameIndex(descriptor, $this.qm_1, key);
      var tmp;
      if (!(index === -3)) {
        var tmp_0;
        if ($this.wm_1.co_1 && coerceInputValue($this, descriptor, index)) {
          hasComma = $this.sm_1.ws();
          tmp_0 = false;
        } else {
          var tmp0_safe_receiver = $this.xm_1;
          if (tmp0_safe_receiver == null)
            null;
          else {
            tmp0_safe_receiver.cq(index);
          }
          return index;
        }
        tmp = tmp_0;
      } else {
        tmp = true;
      }
      var isUnknown = tmp;
      if (isUnknown) {
        hasComma = handleUnknown($this, key);
      }
    }
    if (hasComma && !$this.qm_1.jm_1.jo_1) {
      invalidTrailingComma($this.sm_1);
    }
    var tmp1_safe_receiver = $this.xm_1;
    var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.dq();
    return tmp2_elvis_lhs == null ? -1 : tmp2_elvis_lhs;
  }
  function handleUnknown($this, key) {
    if ($this.wm_1.wn_1 || trySkip($this.vm_1, $this, key)) {
      $this.sm_1.at($this.wm_1.xn_1);
    } else {
      $this.sm_1.zs(key);
    }
    return $this.sm_1.ws();
  }
  function decodeListIndex($this) {
    var hasComma = $this.sm_1.ws();
    var tmp;
    if ($this.sm_1.hr()) {
      if (!($this.um_1 === -1) && !hasComma) {
        $this.sm_1.fq('Expected end of the array or comma');
      }
      $this.um_1 = $this.um_1 + 1 | 0;
      tmp = $this.um_1;
    } else {
      if (hasComma && !$this.qm_1.jm_1.jo_1) {
        invalidTrailingComma($this.sm_1, 'array');
      }
      tmp = -1;
    }
    return tmp;
  }
  function decodeStringKey($this) {
    var tmp;
    if ($this.wm_1.xn_1) {
      tmp = $this.sm_1.ct();
    } else {
      tmp = $this.sm_1.bt();
    }
    return tmp;
  }
  function StreamingJsonDecoder(json, mode, lexer, descriptor, discriminatorHolder) {
    AbstractDecoder.call(this);
    this.qm_1 = json;
    this.rm_1 = mode;
    this.sm_1 = lexer;
    this.tm_1 = this.qm_1.hf();
    this.um_1 = -1;
    this.vm_1 = discriminatorHolder;
    this.wm_1 = this.qm_1.jm_1;
    this.xm_1 = this.wm_1.ao_1 ? null : new JsonElementMarker(descriptor);
  }
  protoOf(StreamingJsonDecoder).lo = function () {
    return this.qm_1;
  };
  protoOf(StreamingJsonDecoder).hf = function () {
    return this.tm_1;
  };
  protoOf(StreamingJsonDecoder).mo = function () {
    return (new JsonTreeReader(this.qm_1.jm_1, this.sm_1)).kr();
  };
  protoOf(StreamingJsonDecoder).xe = function (deserializer) {
    try {
      var tmp;
      if (!(deserializer instanceof AbstractPolymorphicSerializer)) {
        tmp = true;
      } else {
        tmp = this.qm_1.jm_1.do_1;
      }
      if (tmp) {
        return deserializer.sc(this);
      }
      var discriminator = classDiscriminator(deserializer.qc(), this.qm_1);
      var tmp0_elvis_lhs = this.sm_1.dt(discriminator, this.wm_1.xn_1);
      var tmp_0;
      if (tmp0_elvis_lhs == null) {
        return decodeSerializableValuePolymorphic(this, isInterface(deserializer, DeserializationStrategy) ? deserializer : THROW_CCE());
      } else {
        tmp_0 = tmp0_elvis_lhs;
      }
      var type = tmp_0;
      var tmp_1;
      try {
        tmp_1 = findPolymorphicSerializer(deserializer, this, type);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof SerializationException) {
          var it = $p;
          var message = removeSuffix(substringBefore(ensureNotNull(it.message), _Char___init__impl__6a9atx(10)), '.');
          var hint = substringAfter(ensureNotNull(it.message), _Char___init__impl__6a9atx(10), '');
          this.sm_1.fq(message, VOID, hint);
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp_3 = tmp_1;
      var actualSerializer = isInterface(tmp_3, DeserializationStrategy) ? tmp_3 : THROW_CCE();
      this.vm_1 = new DiscriminatorHolder(discriminator);
      return actualSerializer.sc(this);
    } catch ($p) {
      if ($p instanceof MissingFieldException) {
        var e = $p;
        if (contains_0(ensureNotNull(e.message), 'at path'))
          throw e;
        throw new MissingFieldException(e.wc_1, plus(e.message, ' at path: ') + this.sm_1.zm_1.sq(), e);
      } else {
        throw $p;
      }
    }
  };
  protoOf(StreamingJsonDecoder).ye = function (descriptor) {
    var newMode = switchMode(this.qm_1, descriptor);
    this.sm_1.zm_1.nq(descriptor);
    this.sm_1.vs(newMode.gt_1);
    checkLeadingComma(this);
    var tmp;
    switch (newMode.r1_1) {
      case 1:
      case 2:
      case 3:
        tmp = new StreamingJsonDecoder(this.qm_1, newMode, this.sm_1, descriptor, this.vm_1);
        break;
      default:
        var tmp_0;
        if (this.rm_1.equals(newMode) && this.qm_1.jm_1.ao_1) {
          tmp_0 = this;
        } else {
          tmp_0 = new StreamingJsonDecoder(this.qm_1, newMode, this.sm_1, descriptor, this.vm_1);
        }

        tmp = tmp_0;
        break;
    }
    return tmp;
  };
  protoOf(StreamingJsonDecoder).ze = function (descriptor) {
    if (this.qm_1.jm_1.wn_1 && descriptor.gd() === 0) {
      skipLeftoverElements(this, descriptor);
    }
    if (this.sm_1.ws() && !this.qm_1.jm_1.jo_1) {
      invalidTrailingComma(this.sm_1, '');
    }
    this.sm_1.vs(this.rm_1.ht_1);
    this.sm_1.zm_1.rq();
  };
  protoOf(StreamingJsonDecoder).pe = function () {
    var tmp;
    var tmp0_safe_receiver = this.xm_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.bq_1;
    if (!(tmp1_elvis_lhs == null ? false : tmp1_elvis_lhs)) {
      tmp = !this.sm_1.it();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(StreamingJsonDecoder).qe = function () {
    return null;
  };
  protoOf(StreamingJsonDecoder).ef = function (descriptor, index, deserializer, previousValue) {
    var isMapKey = this.rm_1.equals(WriteMode_MAP_getInstance()) && (index & 1) === 0;
    if (isMapKey) {
      this.sm_1.zm_1.qq();
    }
    var value = protoOf(AbstractDecoder).ef.call(this, descriptor, index, deserializer, previousValue);
    if (isMapKey) {
      this.sm_1.zm_1.pq(value);
    }
    return value;
  };
  protoOf(StreamingJsonDecoder).jf = function (descriptor) {
    var index;
    switch (this.rm_1.r1_1) {
      case 0:
        index = decodeObjectIndex(this, descriptor);
        break;
      case 2:
        index = decodeMapIndex(this);
        break;
      default:
        index = decodeListIndex(this);
        break;
    }
    if (!this.rm_1.equals(WriteMode_MAP_getInstance())) {
      this.sm_1.zm_1.oq(index);
    }
    return index;
  };
  protoOf(StreamingJsonDecoder).re = function () {
    return this.sm_1.jt();
  };
  protoOf(StreamingJsonDecoder).se = function () {
    var value = this.sm_1.cp();
    if (!value.equals(toLong(value.x()))) {
      this.sm_1.fq("Failed to parse int for input '" + value.toString() + "'");
    }
    return value.x();
  };
  protoOf(StreamingJsonDecoder).te = function () {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var this_0 = this.sm_1;
      var input = this_0.jr();
      try {
        // Inline function 'kotlinx.serialization.json.internal.StreamingJsonDecoder.decodeDouble.<anonymous>' call
        tmp$ret$1 = toDouble(input);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          this_0.fq("Failed to parse type '" + 'double' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    var result = tmp$ret$1;
    var specialFp = this.qm_1.jm_1.fo_1;
    if (specialFp || isFinite(result))
      return result;
    throwInvalidFloatingPointDecoded(this.sm_1, result);
  };
  protoOf(StreamingJsonDecoder).ue = function () {
    var tmp;
    if (this.wm_1.xn_1) {
      tmp = this.sm_1.ct();
    } else {
      tmp = this.sm_1.ir();
    }
    return tmp;
  };
  protoOf(StreamingJsonDecoder).ve = function (enumDescriptor) {
    return getJsonNameIndexOrThrow(enumDescriptor, this.qm_1, this.ue(), ' at path ' + this.sm_1.zm_1.sq());
  };
  function StreamingJsonEncoder_init_$Init$(output, json, mode, modeReuseCache, $this) {
    StreamingJsonEncoder.call($this, Composer_0(output, json), json, mode, modeReuseCache);
    return $this;
  }
  function StreamingJsonEncoder_init_$Create$(output, json, mode, modeReuseCache) {
    return StreamingJsonEncoder_init_$Init$(output, json, mode, modeReuseCache, objectCreate(protoOf(StreamingJsonEncoder)));
  }
  function encodeTypeInfo($this, descriptor) {
    $this.tq_1.jp();
    $this.rf(ensureNotNull($this.ar_1));
    $this.tq_1.mp(_Char___init__impl__6a9atx(58));
    $this.tq_1.lp();
    $this.rf(descriptor.dd());
  }
  function StreamingJsonEncoder(composer, json, mode, modeReuseCache) {
    AbstractEncoder.call(this);
    this.tq_1 = composer;
    this.uq_1 = json;
    this.vq_1 = mode;
    this.wq_1 = modeReuseCache;
    this.xq_1 = this.uq_1.hf();
    this.yq_1 = this.uq_1.jm_1;
    this.zq_1 = false;
    this.ar_1 = null;
    var i = this.vq_1.r1_1;
    if (!(this.wq_1 == null)) {
      if (!(this.wq_1[i] === null) || !(this.wq_1[i] === this)) {
        this.wq_1[i] = this;
      }
    }
  }
  protoOf(StreamingJsonEncoder).lo = function () {
    return this.uq_1;
  };
  protoOf(StreamingJsonEncoder).hf = function () {
    return this.xq_1;
  };
  protoOf(StreamingJsonEncoder).dg = function (descriptor, index) {
    return this.yq_1.vn_1;
  };
  protoOf(StreamingJsonEncoder).yf = function (serializer, value) {
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.encodePolymorphically' call
      if (this.lo().jm_1.do_1) {
        serializer.rc(this, value);
        break $l$block;
      }
      var isPolymorphicSerializer = serializer instanceof AbstractPolymorphicSerializer;
      var tmp;
      if (isPolymorphicSerializer) {
        tmp = !this.lo().jm_1.ko_1.equals(ClassDiscriminatorMode_NONE_getInstance());
      } else {
        var tmp_0;
        switch (this.lo().jm_1.ko_1.r1_1) {
          case 0:
          case 2:
            tmp_0 = false;
            break;
          case 1:
            // Inline function 'kotlin.let' call

            // Inline function 'kotlin.contracts.contract' call

            // Inline function 'kotlinx.serialization.json.internal.encodePolymorphically.<anonymous>' call

            var it = serializer.qc().ed();
            tmp_0 = equals(it, CLASS_getInstance()) || equals(it, OBJECT_getInstance());
            break;
          default:
            noWhenBranchMatchedException();
            break;
        }
        tmp = tmp_0;
      }
      var needDiscriminator = tmp;
      var baseClassDiscriminator = needDiscriminator ? classDiscriminator(serializer.qc(), this.lo()) : null;
      var tmp_1;
      if (isPolymorphicSerializer) {
        var casted = serializer instanceof AbstractPolymorphicSerializer ? serializer : THROW_CCE();
        $l$block_0: {
          // Inline function 'kotlin.requireNotNull' call
          // Inline function 'kotlin.contracts.contract' call
          if (value == null) {
            // Inline function 'kotlinx.serialization.json.internal.encodePolymorphically.<anonymous>' call
            var message = 'Value for serializer ' + toString(serializer.qc()) + ' should always be non-null. Please report issue to the kotlinx.serialization tracker.';
            throw IllegalArgumentException_init_$Create$(toString(message));
          } else {
            break $l$block_0;
          }
        }
        var actual = findPolymorphicSerializer_0(casted, this, value);
        if (!(baseClassDiscriminator == null)) {
          validateIfSealed$accessor$1ad0flx(serializer, actual, baseClassDiscriminator);
        }
        checkKind(actual.qc().ed());
        tmp_1 = isInterface(actual, SerializationStrategy) ? actual : THROW_CCE();
      } else {
        tmp_1 = serializer;
      }
      var actualSerializer = tmp_1;
      if (!(baseClassDiscriminator == null)) {
        // Inline function 'kotlinx.serialization.json.internal.StreamingJsonEncoder.encodeSerializableValue.<anonymous>' call
        this.ar_1 = baseClassDiscriminator;
      }
      actualSerializer.rc(this, value);
    }
  };
  protoOf(StreamingJsonEncoder).ye = function (descriptor) {
    var newMode = switchMode(this.uq_1, descriptor);
    if (!(newMode.gt_1 === _Char___init__impl__6a9atx(0))) {
      this.tq_1.mp(newMode.gt_1);
      this.tq_1.hp();
    }
    if (!(this.ar_1 == null)) {
      encodeTypeInfo(this, descriptor);
      this.ar_1 = null;
    }
    if (this.vq_1.equals(newMode)) {
      return this;
    }
    var tmp0_safe_receiver = this.wq_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver[newMode.r1_1];
    return tmp1_elvis_lhs == null ? new StreamingJsonEncoder(this.tq_1, this.uq_1, newMode, this.wq_1) : tmp1_elvis_lhs;
  };
  protoOf(StreamingJsonEncoder).ze = function (descriptor) {
    if (!(this.vq_1.ht_1 === _Char___init__impl__6a9atx(0))) {
      this.tq_1.ip();
      this.tq_1.kp();
      this.tq_1.mp(this.vq_1.ht_1);
    }
  };
  protoOf(StreamingJsonEncoder).lf = function (descriptor, index) {
    switch (this.vq_1.r1_1) {
      case 1:
        if (!this.tq_1.gp_1) {
          this.tq_1.mp(_Char___init__impl__6a9atx(44));
        }

        this.tq_1.jp();
        break;
      case 2:
        if (!this.tq_1.gp_1) {
          var tmp = this;
          var tmp_0;
          if ((index % 2 | 0) === 0) {
            this.tq_1.mp(_Char___init__impl__6a9atx(44));
            this.tq_1.jp();
            tmp_0 = true;
          } else {
            this.tq_1.mp(_Char___init__impl__6a9atx(58));
            this.tq_1.lp();
            tmp_0 = false;
          }
          tmp.zq_1 = tmp_0;
        } else {
          this.zq_1 = true;
          this.tq_1.jp();
        }

        break;
      case 3:
        if (index === 0)
          this.zq_1 = true;
        if (index === 1) {
          this.tq_1.mp(_Char___init__impl__6a9atx(44));
          this.tq_1.lp();
          this.zq_1 = false;
        }

        break;
      default:
        if (!this.tq_1.gp_1) {
          this.tq_1.mp(_Char___init__impl__6a9atx(44));
        }

        this.tq_1.jp();
        this.rf(getJsonElementName(descriptor, this.uq_1, index));
        this.tq_1.mp(_Char___init__impl__6a9atx(58));
        this.tq_1.lp();
        break;
    }
    return true;
  };
  protoOf(StreamingJsonEncoder).zf = function (descriptor, index, serializer, value) {
    if (!(value == null) || this.yq_1.ao_1) {
      protoOf(AbstractEncoder).zf.call(this, descriptor, index, serializer, value);
    }
  };
  protoOf(StreamingJsonEncoder).nf = function () {
    this.tq_1.op('null');
  };
  protoOf(StreamingJsonEncoder).of = function (value) {
    if (this.zq_1) {
      this.rf(value.toString());
    } else {
      this.tq_1.tp(value);
    }
  };
  protoOf(StreamingJsonEncoder).pf = function (value) {
    if (this.zq_1) {
      this.rf(value.toString());
    } else {
      this.tq_1.rp(value);
    }
  };
  protoOf(StreamingJsonEncoder).qf = function (value) {
    if (this.zq_1) {
      this.rf(value.toString());
    } else {
      this.tq_1.qp(value);
    }
    if (!this.yq_1.fo_1 && !isFinite(value)) {
      throw InvalidFloatingPointEncoded(value, toString(this.tq_1.fp_1));
    }
  };
  protoOf(StreamingJsonEncoder).rf = function (value) {
    return this.tq_1.up(value);
  };
  protoOf(StreamingJsonEncoder).sf = function (enumDescriptor, index) {
    this.rf(enumDescriptor.id(index));
  };
  function get_ESCAPE_STRINGS() {
    _init_properties_StringOps_kt__fcy1db();
    return ESCAPE_STRINGS;
  }
  var ESCAPE_STRINGS;
  var ESCAPE_MARKERS;
  function toHexChar(i) {
    _init_properties_StringOps_kt__fcy1db();
    var d = i & 15;
    var tmp;
    if (d < 10) {
      // Inline function 'kotlin.code' call
      var this_0 = _Char___init__impl__6a9atx(48);
      var tmp$ret$0 = Char__toInt_impl_vasixd(this_0);
      tmp = numberToChar(d + tmp$ret$0 | 0);
    } else {
      var tmp_0 = d - 10 | 0;
      // Inline function 'kotlin.code' call
      var this_1 = _Char___init__impl__6a9atx(97);
      var tmp$ret$1 = Char__toInt_impl_vasixd(this_1);
      tmp = numberToChar(tmp_0 + tmp$ret$1 | 0);
    }
    return tmp;
  }
  function printQuoted(_this__u8e3s4, value) {
    _init_properties_StringOps_kt__fcy1db();
    _this__u8e3s4.f7(_Char___init__impl__6a9atx(34));
    var lastPos = 0;
    var inductionVariable = 0;
    var last = charSequenceLength(value) - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.code' call
        var this_0 = charSequenceGet(value, i);
        var c = Char__toInt_impl_vasixd(this_0);
        if (c < get_ESCAPE_STRINGS().length && !(get_ESCAPE_STRINGS()[c] == null)) {
          _this__u8e3s4.k9(value, lastPos, i);
          _this__u8e3s4.e7(get_ESCAPE_STRINGS()[c]);
          lastPos = i + 1 | 0;
        }
      }
       while (inductionVariable <= last);
    if (!(lastPos === 0)) {
      _this__u8e3s4.k9(value, lastPos, value.length);
    } else {
      _this__u8e3s4.e7(value);
    }
    _this__u8e3s4.f7(_Char___init__impl__6a9atx(34));
  }
  function toBooleanStrictOrNull(_this__u8e3s4) {
    _init_properties_StringOps_kt__fcy1db();
    return equals_0(_this__u8e3s4, 'true', true) ? true : equals_0(_this__u8e3s4, 'false', true) ? false : null;
  }
  var properties_initialized_StringOps_kt_wzaea7;
  function _init_properties_StringOps_kt__fcy1db() {
    if (!properties_initialized_StringOps_kt_wzaea7) {
      properties_initialized_StringOps_kt_wzaea7 = true;
      // Inline function 'kotlin.apply' call
      // Inline function 'kotlin.arrayOfNulls' call
      var this_0 = fillArrayVal(Array(93), null);
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'kotlinx.serialization.json.internal.ESCAPE_STRINGS.<anonymous>' call
      var inductionVariable = 0;
      if (inductionVariable <= 31)
        do {
          var c = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var c1 = toHexChar(c >> 12);
          var c2 = toHexChar(c >> 8);
          var c3 = toHexChar(c >> 4);
          var c4 = toHexChar(c);
          this_0[c] = '\\u' + toString_1(c1) + toString_1(c2) + toString_1(c3) + toString_1(c4);
        }
         while (inductionVariable <= 31);
      // Inline function 'kotlin.code' call
      var this_1 = _Char___init__impl__6a9atx(34);
      this_0[Char__toInt_impl_vasixd(this_1)] = '\\"';
      // Inline function 'kotlin.code' call
      var this_2 = _Char___init__impl__6a9atx(92);
      this_0[Char__toInt_impl_vasixd(this_2)] = '\\\\';
      // Inline function 'kotlin.code' call
      var this_3 = _Char___init__impl__6a9atx(9);
      this_0[Char__toInt_impl_vasixd(this_3)] = '\\t';
      // Inline function 'kotlin.code' call
      var this_4 = _Char___init__impl__6a9atx(8);
      this_0[Char__toInt_impl_vasixd(this_4)] = '\\b';
      // Inline function 'kotlin.code' call
      var this_5 = _Char___init__impl__6a9atx(10);
      this_0[Char__toInt_impl_vasixd(this_5)] = '\\n';
      // Inline function 'kotlin.code' call
      var this_6 = _Char___init__impl__6a9atx(13);
      this_0[Char__toInt_impl_vasixd(this_6)] = '\\r';
      this_0[12] = '\\f';
      ESCAPE_STRINGS = this_0;
      // Inline function 'kotlin.apply' call
      var this_7 = new Int8Array(93);
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'kotlinx.serialization.json.internal.ESCAPE_MARKERS.<anonymous>' call
      var inductionVariable_0 = 0;
      if (inductionVariable_0 <= 31)
        do {
          var c_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          this_7[c_0] = 1;
        }
         while (inductionVariable_0 <= 31);
      // Inline function 'kotlin.code' call
      var this_8 = _Char___init__impl__6a9atx(34);
      this_7[Char__toInt_impl_vasixd(this_8)] = 34;
      // Inline function 'kotlin.code' call
      var this_9 = _Char___init__impl__6a9atx(92);
      this_7[Char__toInt_impl_vasixd(this_9)] = 92;
      // Inline function 'kotlin.code' call
      var this_10 = _Char___init__impl__6a9atx(9);
      this_7[Char__toInt_impl_vasixd(this_10)] = 116;
      // Inline function 'kotlin.code' call
      var this_11 = _Char___init__impl__6a9atx(8);
      this_7[Char__toInt_impl_vasixd(this_11)] = 98;
      // Inline function 'kotlin.code' call
      var this_12 = _Char___init__impl__6a9atx(10);
      this_7[Char__toInt_impl_vasixd(this_12)] = 110;
      // Inline function 'kotlin.code' call
      var this_13 = _Char___init__impl__6a9atx(13);
      this_7[Char__toInt_impl_vasixd(this_13)] = 114;
      this_7[12] = 102;
      ESCAPE_MARKERS = this_7;
    }
  }
  function unparsedPrimitive($this, primitive) {
    throw JsonDecodingException_0(-1, "Failed to parse literal as '" + primitive + "' value", toString($this.pt()));
  }
  function asLiteral(_this__u8e3s4, $this, type) {
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof JsonLiteral ? _this__u8e3s4 : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw JsonDecodingException_1(-1, "Unexpected 'null' literal when non-nullable " + type + ' was expected');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function AbstractJsonTreeDecoder(json, value) {
    NamedValueDecoder.call(this);
    this.mt_1 = json;
    this.nt_1 = value;
    this.ot_1 = this.lo().jm_1;
  }
  protoOf(AbstractJsonTreeDecoder).lo = function () {
    return this.mt_1;
  };
  protoOf(AbstractJsonTreeDecoder).i1 = function () {
    return this.nt_1;
  };
  protoOf(AbstractJsonTreeDecoder).hf = function () {
    return this.lo().hf();
  };
  protoOf(AbstractJsonTreeDecoder).pt = function () {
    var tmp0_safe_receiver = this.jl();
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.currentObject.<anonymous>' call
      tmp = this.qt(tmp0_safe_receiver);
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? this.i1() : tmp1_elvis_lhs;
  };
  protoOf(AbstractJsonTreeDecoder).mo = function () {
    return this.pt();
  };
  protoOf(AbstractJsonTreeDecoder).xe = function (deserializer) {
    return decodeSerializableValuePolymorphic(this, deserializer);
  };
  protoOf(AbstractJsonTreeDecoder).kl = function (parentName, childName) {
    return childName;
  };
  protoOf(AbstractJsonTreeDecoder).ye = function (descriptor) {
    var currentObject = this.pt();
    var tmp0_subject = descriptor.ed();
    var tmp;
    var tmp_0;
    if (equals(tmp0_subject, LIST_getInstance())) {
      tmp_0 = true;
    } else {
      tmp_0 = tmp0_subject instanceof PolymorphicKind;
    }
    if (tmp_0) {
      var tmp_1 = this.lo();
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      if (!(currentObject instanceof JsonArray)) {
        throw JsonDecodingException_1(-1, 'Expected ' + toString(getKClass(JsonArray)) + ' as the serialized body of ' + descriptor.dd() + ', but had ' + toString(getKClassFromExpression(currentObject)));
      }
      tmp = new JsonTreeListDecoder(tmp_1, currentObject);
    } else {
      if (equals(tmp0_subject, MAP_getInstance())) {
        // Inline function 'kotlinx.serialization.json.internal.selectMapMode' call
        var this_0 = this.lo();
        var keyDescriptor = carrierDescriptor(descriptor.ld(0), this_0.hf());
        var keyKind = keyDescriptor.ed();
        var tmp_2;
        var tmp_3;
        if (keyKind instanceof PrimitiveKind) {
          tmp_3 = true;
        } else {
          tmp_3 = equals(keyKind, ENUM_getInstance());
        }
        if (tmp_3) {
          // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.beginStructure.<anonymous>' call
          var tmp_4 = this.lo();
          // Inline function 'kotlinx.serialization.json.internal.cast' call
          if (!(currentObject instanceof JsonObject)) {
            throw JsonDecodingException_1(-1, 'Expected ' + toString(getKClass(JsonObject)) + ' as the serialized body of ' + descriptor.dd() + ', but had ' + toString(getKClassFromExpression(currentObject)));
          }
          tmp_2 = new JsonTreeMapDecoder(tmp_4, currentObject);
        } else {
          if (this_0.jm_1.yn_1) {
            // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.beginStructure.<anonymous>' call
            var tmp_5 = this.lo();
            // Inline function 'kotlinx.serialization.json.internal.cast' call
            if (!(currentObject instanceof JsonArray)) {
              throw JsonDecodingException_1(-1, 'Expected ' + toString(getKClass(JsonArray)) + ' as the serialized body of ' + descriptor.dd() + ', but had ' + toString(getKClassFromExpression(currentObject)));
            }
            tmp_2 = new JsonTreeListDecoder(tmp_5, currentObject);
          } else {
            throw InvalidKeyKindException(keyDescriptor);
          }
        }
        tmp = tmp_2;
      } else {
        var tmp_6 = this.lo();
        // Inline function 'kotlinx.serialization.json.internal.cast' call
        if (!(currentObject instanceof JsonObject)) {
          throw JsonDecodingException_1(-1, 'Expected ' + toString(getKClass(JsonObject)) + ' as the serialized body of ' + descriptor.dd() + ', but had ' + toString(getKClassFromExpression(currentObject)));
        }
        tmp = new JsonTreeDecoder(tmp_6, currentObject);
      }
    }
    return tmp;
  };
  protoOf(AbstractJsonTreeDecoder).ze = function (descriptor) {
  };
  protoOf(AbstractJsonTreeDecoder).pe = function () {
    var tmp = this.pt();
    return !(tmp instanceof JsonNull);
  };
  protoOf(AbstractJsonTreeDecoder).rt = function (tag) {
    var currentElement = this.qt(tag);
    var tmp0_elvis_lhs = currentElement instanceof JsonPrimitive ? currentElement : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw JsonDecodingException_0(-1, 'Expected JsonPrimitive at ' + tag + ', found ' + toString(currentElement), toString(this.pt()));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(AbstractJsonTreeDecoder).st = function (tag, enumDescriptor) {
    return getJsonNameIndexOrThrow(enumDescriptor, this.lo(), this.rt(tag).to());
  };
  protoOf(AbstractJsonTreeDecoder).rl = function (tag, enumDescriptor) {
    return this.st((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE(), enumDescriptor);
  };
  protoOf(AbstractJsonTreeDecoder).tt = function (tag) {
    return !(this.qt(tag) === JsonNull_getInstance());
  };
  protoOf(AbstractJsonTreeDecoder).ml = function (tag) {
    return this.tt((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).ut = function (tag) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.primitive' call
      var this_0 = this.rt(tag);
      try {
        var tmp0_elvis_lhs = get_booleanOrNull(this_0);
        var tmp;
        if (tmp0_elvis_lhs == null) {
          unparsedPrimitive(this, 'boolean');
        } else {
          tmp = tmp0_elvis_lhs;
        }
        tmp$ret$1 = tmp;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          unparsedPrimitive(this, 'boolean');
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$1;
  };
  protoOf(AbstractJsonTreeDecoder).nl = function (tag) {
    return this.ut((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).vt = function (tag) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.primitive' call
      var this_0 = this.rt(tag);
      try {
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.decodeTaggedInt.<anonymous>' call
        var tmp0_elvis_lhs = get_int(this_0);
        var tmp;
        if (tmp0_elvis_lhs == null) {
          unparsedPrimitive(this, 'int');
        } else {
          tmp = tmp0_elvis_lhs;
        }
        tmp$ret$1 = tmp;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          unparsedPrimitive(this, 'int');
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$1;
  };
  protoOf(AbstractJsonTreeDecoder).ol = function (tag) {
    return this.vt((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).wt = function (tag) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.primitive' call
      var this_0 = this.rt(tag);
      try {
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.decodeTaggedDouble.<anonymous>' call
        var tmp0_elvis_lhs = get_double(this_0);
        var tmp;
        if (tmp0_elvis_lhs == null) {
          unparsedPrimitive(this, 'double');
        } else {
          tmp = tmp0_elvis_lhs;
        }
        tmp$ret$1 = tmp;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          unparsedPrimitive(this, 'double');
        } else {
          throw $p;
        }
      }
    }
    var result = tmp$ret$1;
    var specialFp = this.lo().jm_1.fo_1;
    if (specialFp || isFinite(result))
      return result;
    throw InvalidFloatingPointDecoded(result, tag, toString(this.pt()));
  };
  protoOf(AbstractJsonTreeDecoder).pl = function (tag) {
    return this.wt((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).xt = function (tag) {
    var value = this.rt(tag);
    if (!this.lo().jm_1.xn_1) {
      var literal = asLiteral(value, this, 'string');
      if (!literal.uo_1)
        throw JsonDecodingException_0(-1, "String literal for key '" + tag + "' should be quoted.\nUse 'isLenient = true' in 'Json {}' builder to accept non-compliant JSON.", toString(this.pt()));
    }
    if (value instanceof JsonNull)
      throw JsonDecodingException_0(-1, "Unexpected 'null' value instead of string literal", toString(this.pt()));
    return value.to();
  };
  protoOf(AbstractJsonTreeDecoder).ql = function (tag) {
    return this.xt((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
  };
  function coerceInputValue_0($this, descriptor, index, tag) {
    var tmp$ret$0;
    $l$block_3: {
      // Inline function 'kotlinx.serialization.json.internal.tryCoerceValue' call
      var this_0 = $this.lo();
      if (!descriptor.md(index)) {
        tmp$ret$0 = false;
        break $l$block_3;
      }
      var elementDescriptor = descriptor.ld(index);
      var tmp;
      if (!elementDescriptor.xc()) {
        // Inline function 'kotlinx.serialization.json.internal.JsonTreeDecoder.coerceInputValue.<anonymous>' call
        var tmp_0 = $this.qt(tag);
        tmp = tmp_0 instanceof JsonNull;
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_3;
      }
      if (equals(elementDescriptor.ed(), ENUM_getInstance())) {
        var tmp_1;
        if (elementDescriptor.xc()) {
          // Inline function 'kotlinx.serialization.json.internal.JsonTreeDecoder.coerceInputValue.<anonymous>' call
          var tmp_2 = $this.qt(tag);
          tmp_1 = tmp_2 instanceof JsonNull;
        } else {
          tmp_1 = false;
        }
        if (tmp_1) {
          tmp$ret$0 = false;
          break $l$block_3;
        }
        // Inline function 'kotlinx.serialization.json.internal.JsonTreeDecoder.coerceInputValue.<anonymous>' call
        var tmp_3 = $this.qt(tag);
        var tmp0_safe_receiver = tmp_3 instanceof JsonPrimitive ? tmp_3 : null;
        var tmp0_elvis_lhs = tmp0_safe_receiver == null ? null : get_contentOrNull(tmp0_safe_receiver);
        var tmp_4;
        if (tmp0_elvis_lhs == null) {
          tmp$ret$0 = false;
          break $l$block_3;
        } else {
          tmp_4 = tmp0_elvis_lhs;
        }
        var enumValue = tmp_4;
        var enumIndex = getJsonNameIndex(elementDescriptor, this_0, enumValue);
        if (enumIndex === -3) {
          // Inline function 'kotlinx.serialization.json.internal.tryCoerceValue.<anonymous>' call
          tmp$ret$0 = true;
          break $l$block_3;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  }
  function absenceIsNull($this, descriptor, index) {
    $this.hu_1 = (!$this.lo().jm_1.ao_1 && !descriptor.md(index) && descriptor.ld(index).xc());
    return $this.hu_1;
  }
  function JsonTreeDecoder(json, value, polyDiscriminator, polyDescriptor) {
    polyDiscriminator = polyDiscriminator === VOID ? null : polyDiscriminator;
    polyDescriptor = polyDescriptor === VOID ? null : polyDescriptor;
    AbstractJsonTreeDecoder.call(this, json, value);
    this.du_1 = value;
    this.eu_1 = polyDiscriminator;
    this.fu_1 = polyDescriptor;
    this.gu_1 = 0;
    this.hu_1 = false;
  }
  protoOf(JsonTreeDecoder).i1 = function () {
    return this.du_1;
  };
  protoOf(JsonTreeDecoder).jf = function (descriptor) {
    while (this.gu_1 < descriptor.gd()) {
      var tmp1 = this.gu_1;
      this.gu_1 = tmp1 + 1 | 0;
      var name = this.el(descriptor, tmp1);
      var index = this.gu_1 - 1 | 0;
      this.hu_1 = false;
      var tmp;
      var tmp_0;
      // Inline function 'kotlin.collections.contains' call
      // Inline function 'kotlin.collections.containsKey' call
      var this_0 = this.i1();
      if ((isInterface(this_0, KtMap) ? this_0 : THROW_CCE()).j1(name)) {
        tmp_0 = true;
      } else {
        tmp_0 = absenceIsNull(this, descriptor, index);
      }
      if (tmp_0) {
        tmp = !this.ot_1.co_1 || !coerceInputValue_0(this, descriptor, index, name);
      } else {
        tmp = false;
      }
      if (tmp) {
        return index;
      }
    }
    return -1;
  };
  protoOf(JsonTreeDecoder).pe = function () {
    return !this.hu_1 && protoOf(AbstractJsonTreeDecoder).pe.call(this);
  };
  protoOf(JsonTreeDecoder).fl = function (descriptor, index) {
    var strategy = namingStrategy(descriptor, this.lo());
    var baseName = descriptor.id(index);
    if (strategy == null) {
      if (!this.ot_1.go_1)
        return baseName;
      if (this.i1().m1().a1(baseName))
        return baseName;
    }
    var deserializationNamesMap_0 = deserializationNamesMap(this.lo(), descriptor);
    // Inline function 'kotlin.collections.find' call
    var this_0 = this.i1().m1();
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var tmp0_iterator = this_0.e();
      while (tmp0_iterator.f()) {
        var element = tmp0_iterator.g();
        // Inline function 'kotlinx.serialization.json.internal.JsonTreeDecoder.elementName.<anonymous>' call
        if (deserializationNamesMap_0.l1(element) === index) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    var tmp0_safe_receiver = tmp$ret$1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      return tmp0_safe_receiver;
    }
    var fallbackName = strategy == null ? null : strategy.jq(descriptor, index, baseName);
    return fallbackName == null ? baseName : fallbackName;
  };
  protoOf(JsonTreeDecoder).qt = function (tag) {
    return getValue(this.i1(), tag);
  };
  protoOf(JsonTreeDecoder).ye = function (descriptor) {
    if (descriptor === this.fu_1) {
      var tmp = this.lo();
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.pt();
      var descriptor_0 = this.fu_1;
      if (!(value instanceof JsonObject)) {
        throw JsonDecodingException_1(-1, 'Expected ' + toString(getKClass(JsonObject)) + ' as the serialized body of ' + descriptor_0.dd() + ', but had ' + toString(getKClassFromExpression(value)));
      }
      return new JsonTreeDecoder(tmp, value, this.eu_1, this.fu_1);
    }
    return protoOf(AbstractJsonTreeDecoder).ye.call(this, descriptor);
  };
  protoOf(JsonTreeDecoder).ze = function (descriptor) {
    var tmp;
    if (this.ot_1.wn_1) {
      tmp = true;
    } else {
      var tmp_0 = descriptor.ed();
      tmp = tmp_0 instanceof PolymorphicKind;
    }
    if (tmp)
      return Unit_instance;
    var strategy = namingStrategy(descriptor, this.lo());
    var tmp_1;
    if (strategy == null && !this.ot_1.go_1) {
      tmp_1 = jsonCachedSerialNames(descriptor);
    } else if (!(strategy == null)) {
      tmp_1 = deserializationNamesMap(this.lo(), descriptor).m1();
    } else {
      var tmp_2 = jsonCachedSerialNames(descriptor);
      // Inline function 'kotlin.collections.orEmpty' call
      var tmp0_safe_receiver = get_schemaCache(this.lo()).ts(descriptor, get_JsonDeserializationNamesKey());
      var tmp0_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.m1();
      var tmp$ret$0 = tmp0_elvis_lhs == null ? emptySet() : tmp0_elvis_lhs;
      tmp_1 = plus_0(tmp_2, tmp$ret$0);
    }
    var names = tmp_1;
    var tmp1_iterator = this.i1().m1().e();
    while (tmp1_iterator.f()) {
      var key = tmp1_iterator.g();
      if (!names.a1(key) && !(key === this.eu_1)) {
        throw UnknownKeyException(key, this.i1().toString());
      }
    }
  };
  function JsonTreeListDecoder(json, value) {
    AbstractJsonTreeDecoder.call(this, json, value);
    this.nu_1 = value;
    this.ou_1 = this.nu_1.h();
    this.pu_1 = -1;
  }
  protoOf(JsonTreeListDecoder).i1 = function () {
    return this.nu_1;
  };
  protoOf(JsonTreeListDecoder).fl = function (descriptor, index) {
    return index.toString();
  };
  protoOf(JsonTreeListDecoder).qt = function (tag) {
    return this.nu_1.n(toInt(tag));
  };
  protoOf(JsonTreeListDecoder).jf = function (descriptor) {
    while (this.pu_1 < (this.ou_1 - 1 | 0)) {
      this.pu_1 = this.pu_1 + 1 | 0;
      return this.pu_1;
    }
    return -1;
  };
  function JsonTreeMapDecoder(json, value) {
    JsonTreeDecoder.call(this, json, value);
    this.av_1 = value;
    this.bv_1 = toList(this.av_1.m1());
    this.cv_1 = imul(this.bv_1.h(), 2);
    this.dv_1 = -1;
  }
  protoOf(JsonTreeMapDecoder).i1 = function () {
    return this.av_1;
  };
  protoOf(JsonTreeMapDecoder).fl = function (descriptor, index) {
    var i = index / 2 | 0;
    return this.bv_1.n(i);
  };
  protoOf(JsonTreeMapDecoder).jf = function (descriptor) {
    while (this.dv_1 < (this.cv_1 - 1 | 0)) {
      this.dv_1 = this.dv_1 + 1 | 0;
      return this.dv_1;
    }
    return -1;
  };
  protoOf(JsonTreeMapDecoder).qt = function (tag) {
    return (this.dv_1 % 2 | 0) === 0 ? JsonPrimitive_0(tag) : getValue(this.av_1, tag);
  };
  protoOf(JsonTreeMapDecoder).ze = function (descriptor) {
  };
  function readPolymorphicJson(_this__u8e3s4, discriminator, element, deserializer) {
    return (new JsonTreeDecoder(_this__u8e3s4, element, discriminator, deserializer.qc())).xe(deserializer);
  }
  var WriteMode_OBJ_instance;
  var WriteMode_LIST_instance;
  var WriteMode_MAP_instance;
  var WriteMode_POLY_OBJ_instance;
  function values() {
    return [WriteMode_OBJ_getInstance(), WriteMode_LIST_getInstance(), WriteMode_MAP_getInstance(), WriteMode_POLY_OBJ_getInstance()];
  }
  function get_entries() {
    if ($ENTRIES == null)
      $ENTRIES = enumEntries(values());
    return $ENTRIES;
  }
  var WriteMode_entriesInitialized;
  function WriteMode_initEntries() {
    if (WriteMode_entriesInitialized)
      return Unit_instance;
    WriteMode_entriesInitialized = true;
    WriteMode_OBJ_instance = new WriteMode('OBJ', 0, _Char___init__impl__6a9atx(123), _Char___init__impl__6a9atx(125));
    WriteMode_LIST_instance = new WriteMode('LIST', 1, _Char___init__impl__6a9atx(91), _Char___init__impl__6a9atx(93));
    WriteMode_MAP_instance = new WriteMode('MAP', 2, _Char___init__impl__6a9atx(123), _Char___init__impl__6a9atx(125));
    WriteMode_POLY_OBJ_instance = new WriteMode('POLY_OBJ', 3, _Char___init__impl__6a9atx(91), _Char___init__impl__6a9atx(93));
  }
  var $ENTRIES;
  function WriteMode(name, ordinal, begin, end) {
    Enum.call(this, name, ordinal);
    this.gt_1 = begin;
    this.ht_1 = end;
  }
  function switchMode(_this__u8e3s4, desc) {
    var tmp0_subject = desc.ed();
    var tmp;
    if (tmp0_subject instanceof PolymorphicKind) {
      tmp = WriteMode_POLY_OBJ_getInstance();
    } else {
      if (equals(tmp0_subject, LIST_getInstance())) {
        tmp = WriteMode_LIST_getInstance();
      } else {
        if (equals(tmp0_subject, MAP_getInstance())) {
          // Inline function 'kotlinx.serialization.json.internal.selectMapMode' call
          var keyDescriptor = carrierDescriptor(desc.ld(0), _this__u8e3s4.hf());
          var keyKind = keyDescriptor.ed();
          var tmp_0;
          var tmp_1;
          if (keyKind instanceof PrimitiveKind) {
            tmp_1 = true;
          } else {
            tmp_1 = equals(keyKind, ENUM_getInstance());
          }
          if (tmp_1) {
            // Inline function 'kotlinx.serialization.json.internal.switchMode.<anonymous>' call
            tmp_0 = WriteMode_MAP_getInstance();
          } else {
            if (_this__u8e3s4.jm_1.yn_1) {
              // Inline function 'kotlinx.serialization.json.internal.switchMode.<anonymous>' call
              tmp_0 = WriteMode_LIST_getInstance();
            } else {
              throw InvalidKeyKindException(keyDescriptor);
            }
          }
          tmp = tmp_0;
        } else {
          tmp = WriteMode_OBJ_getInstance();
        }
      }
    }
    return tmp;
  }
  function carrierDescriptor(_this__u8e3s4, module_0) {
    var tmp;
    if (equals(_this__u8e3s4.ed(), CONTEXTUAL_getInstance())) {
      var tmp0_safe_receiver = getContextualDescriptor(module_0, _this__u8e3s4);
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : carrierDescriptor(tmp0_safe_receiver, module_0);
      tmp = tmp1_elvis_lhs == null ? _this__u8e3s4 : tmp1_elvis_lhs;
    } else if (_this__u8e3s4.fd()) {
      tmp = carrierDescriptor(_this__u8e3s4.ld(0), module_0);
    } else {
      tmp = _this__u8e3s4;
    }
    return tmp;
  }
  function WriteMode_OBJ_getInstance() {
    WriteMode_initEntries();
    return WriteMode_OBJ_instance;
  }
  function WriteMode_LIST_getInstance() {
    WriteMode_initEntries();
    return WriteMode_LIST_instance;
  }
  function WriteMode_MAP_getInstance() {
    WriteMode_initEntries();
    return WriteMode_MAP_instance;
  }
  function WriteMode_POLY_OBJ_getInstance() {
    WriteMode_initEntries();
    return WriteMode_POLY_OBJ_instance;
  }
  function appendEscape($this, lastPosition, current) {
    $this.ev(lastPosition, current);
    return appendEsc($this, current + 1 | 0);
  }
  function decodedString($this, lastPosition, currentPosition) {
    $this.ev(lastPosition, currentPosition);
    var result = $this.bn_1.toString();
    $this.bn_1.o9(0);
    return result;
  }
  function takePeeked($this) {
    // Inline function 'kotlin.also' call
    var this_0 = ensureNotNull($this.an_1);
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.takePeeked.<anonymous>' call
    $this.an_1 = null;
    return this_0;
  }
  function wasUnquotedString($this) {
    return !(charSequenceGet($this.fv(), $this.ym_1 - 1 | 0) === _Char___init__impl__6a9atx(34));
  }
  function appendEsc($this, startPosition) {
    var currentPosition = startPosition;
    currentPosition = $this.gv(currentPosition);
    if (currentPosition === -1) {
      $this.fq('Expected escape sequence to continue, got EOF');
    }
    var tmp = $this.fv();
    var tmp0 = currentPosition;
    currentPosition = tmp0 + 1 | 0;
    var currentChar = charSequenceGet(tmp, tmp0);
    if (currentChar === _Char___init__impl__6a9atx(117)) {
      return appendHex($this, $this.fv(), currentPosition);
    }
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char__toInt_impl_vasixd(currentChar);
    var c = escapeToChar(tmp$ret$0);
    if (c === _Char___init__impl__6a9atx(0)) {
      $this.fq("Invalid escaped char '" + toString_1(currentChar) + "'");
    }
    $this.bn_1.f7(c);
    return currentPosition;
  }
  function appendHex($this, source, startPos) {
    if ((startPos + 4 | 0) >= charSequenceLength(source)) {
      $this.ym_1 = startPos;
      $this.hv();
      if (($this.ym_1 + 4 | 0) >= charSequenceLength(source)) {
        $this.fq('Unexpected EOF during unicode escape');
      }
      return appendHex($this, source, $this.ym_1);
    }
    $this.bn_1.f7(numberToChar((((fromHexChar($this, source, startPos) << 12) + (fromHexChar($this, source, startPos + 1 | 0) << 8) | 0) + (fromHexChar($this, source, startPos + 2 | 0) << 4) | 0) + fromHexChar($this, source, startPos + 3 | 0) | 0));
    return startPos + 4 | 0;
  }
  function fromHexChar($this, source, currentPosition) {
    var character = charSequenceGet(source, currentPosition);
    var tmp;
    if (_Char___init__impl__6a9atx(48) <= character ? character <= _Char___init__impl__6a9atx(57) : false) {
      // Inline function 'kotlin.code' call
      var tmp_0 = Char__toInt_impl_vasixd(character);
      // Inline function 'kotlin.code' call
      var this_0 = _Char___init__impl__6a9atx(48);
      tmp = tmp_0 - Char__toInt_impl_vasixd(this_0) | 0;
    } else if (_Char___init__impl__6a9atx(97) <= character ? character <= _Char___init__impl__6a9atx(102) : false) {
      // Inline function 'kotlin.code' call
      var tmp_1 = Char__toInt_impl_vasixd(character);
      // Inline function 'kotlin.code' call
      var this_1 = _Char___init__impl__6a9atx(97);
      tmp = (tmp_1 - Char__toInt_impl_vasixd(this_1) | 0) + 10 | 0;
    } else if (_Char___init__impl__6a9atx(65) <= character ? character <= _Char___init__impl__6a9atx(70) : false) {
      // Inline function 'kotlin.code' call
      var tmp_2 = Char__toInt_impl_vasixd(character);
      // Inline function 'kotlin.code' call
      var this_2 = _Char___init__impl__6a9atx(65);
      tmp = (tmp_2 - Char__toInt_impl_vasixd(this_2) | 0) + 10 | 0;
    } else {
      $this.fq("Invalid toHexChar char '" + toString_1(character) + "' in unicode escape");
    }
    return tmp;
  }
  function consumeBoolean2($this, start) {
    var current = $this.gv(start);
    if (current >= charSequenceLength($this.fv()) || current === -1) {
      $this.fq('EOF');
    }
    // Inline function 'kotlin.code' call
    var tmp = $this.fv();
    var tmp0 = current;
    current = tmp0 + 1 | 0;
    var this_0 = charSequenceGet(tmp, tmp0);
    var tmp1_subject = Char__toInt_impl_vasixd(this_0) | 32;
    var tmp_0;
    // Inline function 'kotlin.code' call
    var this_1 = _Char___init__impl__6a9atx(116);
    if (tmp1_subject === Char__toInt_impl_vasixd(this_1)) {
      consumeBooleanLiteral($this, 'rue', current);
      tmp_0 = true;
    } else {
      // Inline function 'kotlin.code' call
      var this_2 = _Char___init__impl__6a9atx(102);
      if (tmp1_subject === Char__toInt_impl_vasixd(this_2)) {
        consumeBooleanLiteral($this, 'alse', current);
        tmp_0 = false;
      } else {
        $this.fq("Expected valid boolean literal prefix, but had '" + $this.jr() + "'");
      }
    }
    return tmp_0;
  }
  function consumeBooleanLiteral($this, literalSuffix, current) {
    if ((charSequenceLength($this.fv()) - current | 0) < literalSuffix.length) {
      $this.fq('Unexpected end of boolean literal');
    }
    var inductionVariable = 0;
    var last = charSequenceLength(literalSuffix) - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var expected = charSequenceGet(literalSuffix, i);
        var actual = charSequenceGet($this.fv(), current + i | 0);
        // Inline function 'kotlin.code' call
        var tmp = Char__toInt_impl_vasixd(expected);
        // Inline function 'kotlin.code' call
        if (!(tmp === (Char__toInt_impl_vasixd(actual) | 32))) {
          $this.fq("Expected valid boolean literal prefix, but had '" + $this.jr() + "'");
        }
      }
       while (inductionVariable <= last);
    $this.ym_1 = current + literalSuffix.length | 0;
  }
  function consumeNumericLiteral$calculateExponent(exponentAccumulator, isExponentPositive) {
    var tmp;
    switch (isExponentPositive) {
      case false:
        // Inline function 'kotlin.math.pow' call

        var x = -exponentAccumulator.i2();
        tmp = Math.pow(10.0, x);
        break;
      case true:
        // Inline function 'kotlin.math.pow' call

        var x_0 = exponentAccumulator.i2();
        tmp = Math.pow(10.0, x_0);
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  }
  function AbstractJsonLexer() {
    this.ym_1 = 0;
    this.zm_1 = new JsonPath();
    this.an_1 = null;
    this.bn_1 = StringBuilder_init_$Create$();
  }
  protoOf(AbstractJsonLexer).hv = function () {
  };
  protoOf(AbstractJsonLexer).iv = function (c) {
    return (((c === _Char___init__impl__6a9atx(125) ? true : c === _Char___init__impl__6a9atx(93)) ? true : c === _Char___init__impl__6a9atx(58)) ? true : c === _Char___init__impl__6a9atx(44)) ? false : true;
  };
  protoOf(AbstractJsonLexer).cn = function () {
    var nextToken = this.lr();
    if (!(nextToken === 10)) {
      this.fq('Expected EOF after parsing, but had ' + toString_1(charSequenceGet(this.fv(), this.ym_1 - 1 | 0)) + ' instead');
    }
  };
  protoOf(AbstractJsonLexer).fr = function (expected) {
    var token = this.lr();
    if (!(token === expected)) {
      this.jv(expected);
    }
    return token;
  };
  protoOf(AbstractJsonLexer).vs = function (expected) {
    this.hv();
    var source = this.fv();
    var cpos = this.ym_1;
    $l$loop_0: while (true) {
      cpos = this.gv(cpos);
      if (cpos === -1)
        break $l$loop_0;
      var tmp0 = cpos;
      cpos = tmp0 + 1 | 0;
      var c = charSequenceGet(source, tmp0);
      if (c === _Char___init__impl__6a9atx(32) || c === _Char___init__impl__6a9atx(10) || c === _Char___init__impl__6a9atx(13) || c === _Char___init__impl__6a9atx(9))
        continue $l$loop_0;
      this.ym_1 = cpos;
      if (c === expected)
        return Unit_instance;
      this.kv(expected);
    }
    this.ym_1 = cpos;
    this.kv(expected);
  };
  protoOf(AbstractJsonLexer).kv = function (expected) {
    if (this.ym_1 > 0 && expected === _Char___init__impl__6a9atx(34)) {
      var tmp$ret$1;
      $l$block: {
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.withPositionRollback' call
        var snapshot = this.ym_1;
        try {
          // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.unexpectedToken.<anonymous>' call
          this.ym_1 = this.ym_1 - 1 | 0;
          tmp$ret$1 = this.jr();
          break $l$block;
        }finally {
          this.ym_1 = snapshot;
        }
      }
      var inputLiteral = tmp$ret$1;
      if (inputLiteral === 'null') {
        this.eq("Expected string literal but 'null' literal was found", this.ym_1 - 1 | 0, "Use 'coerceInputValues = true' in 'Json {}' builder to coerce nulls if property has a default value.");
      }
    }
    this.jv(charToTokenClass(expected));
  };
  protoOf(AbstractJsonLexer).lv = function (expectedToken, wasConsumed) {
    var expected = tokenDescription(expectedToken);
    var position = wasConsumed ? this.ym_1 - 1 | 0 : this.ym_1;
    var s = this.ym_1 === charSequenceLength(this.fv()) || position < 0 ? 'EOF' : toString_1(charSequenceGet(this.fv(), position));
    this.fq('Expected ' + expected + ", but had '" + s + "' instead", position);
  };
  protoOf(AbstractJsonLexer).jv = function (expectedToken, wasConsumed, $super) {
    wasConsumed = wasConsumed === VOID ? true : wasConsumed;
    return $super === VOID ? this.lv(expectedToken, wasConsumed) : $super.lv.call(this, expectedToken, wasConsumed);
  };
  protoOf(AbstractJsonLexer).gr = function () {
    var source = this.fv();
    var cpos = this.ym_1;
    $l$loop_0: while (true) {
      cpos = this.gv(cpos);
      if (cpos === -1)
        break $l$loop_0;
      var ch = charSequenceGet(source, cpos);
      if (ch === _Char___init__impl__6a9atx(32) || ch === _Char___init__impl__6a9atx(10) || ch === _Char___init__impl__6a9atx(13) || ch === _Char___init__impl__6a9atx(9)) {
        cpos = cpos + 1 | 0;
        continue $l$loop_0;
      }
      this.ym_1 = cpos;
      return charToTokenClass(ch);
    }
    this.ym_1 = cpos;
    return 10;
  };
  protoOf(AbstractJsonLexer).xs = function (doConsume) {
    var current = this.mv();
    current = this.gv(current);
    var len = charSequenceLength(this.fv()) - current | 0;
    if (len < 4 || current === -1)
      return false;
    var inductionVariable = 0;
    if (inductionVariable <= 3)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!(charSequenceGet('null', i) === charSequenceGet(this.fv(), current + i | 0)))
          return false;
      }
       while (inductionVariable <= 3);
    if (len > 4 && charToTokenClass(charSequenceGet(this.fv(), current + 4 | 0)) === 0)
      return false;
    if (doConsume) {
      this.ym_1 = current + 4 | 0;
    }
    return true;
  };
  protoOf(AbstractJsonLexer).it = function (doConsume, $super) {
    doConsume = doConsume === VOID ? true : doConsume;
    return $super === VOID ? this.xs(doConsume) : $super.xs.call(this, doConsume);
  };
  protoOf(AbstractJsonLexer).mv = function () {
    var current = this.ym_1;
    $l$loop_0: while (true) {
      current = this.gv(current);
      if (current === -1)
        break $l$loop_0;
      var c = charSequenceGet(this.fv(), current);
      if (c === _Char___init__impl__6a9atx(32) || c === _Char___init__impl__6a9atx(10) || c === _Char___init__impl__6a9atx(13) || c === _Char___init__impl__6a9atx(9)) {
        current = current + 1 | 0;
      } else {
        break $l$loop_0;
      }
    }
    this.ym_1 = current;
    return current;
  };
  protoOf(AbstractJsonLexer).ys = function (isLenient) {
    var token = this.gr();
    var tmp;
    if (isLenient) {
      if (!(token === 1) && !(token === 0))
        return null;
      tmp = this.jr();
    } else {
      if (!(token === 1))
        return null;
      tmp = this.ir();
    }
    var string = tmp;
    this.an_1 = string;
    return string;
  };
  protoOf(AbstractJsonLexer).nv = function () {
    this.an_1 = null;
  };
  protoOf(AbstractJsonLexer).ov = function (startPos, endPos) {
    // Inline function 'kotlin.text.substring' call
    var this_0 = this.fv();
    return toString(charSequenceSubSequence(this_0, startPos, endPos));
  };
  protoOf(AbstractJsonLexer).ir = function () {
    if (!(this.an_1 == null)) {
      return takePeeked(this);
    }
    return this.bt();
  };
  protoOf(AbstractJsonLexer).consumeString2 = function (source, startPosition, current) {
    var currentPosition = current;
    var lastPosition = startPosition;
    var char = charSequenceGet(source, currentPosition);
    var usedAppend = false;
    while (!(char === _Char___init__impl__6a9atx(34))) {
      if (char === _Char___init__impl__6a9atx(92)) {
        usedAppend = true;
        currentPosition = this.gv(appendEscape(this, lastPosition, currentPosition));
        if (currentPosition === -1) {
          this.fq('Unexpected EOF', currentPosition);
        }
        lastPosition = currentPosition;
      } else {
        currentPosition = currentPosition + 1 | 0;
        if (currentPosition >= charSequenceLength(source)) {
          usedAppend = true;
          this.ev(lastPosition, currentPosition);
          currentPosition = this.gv(currentPosition);
          if (currentPosition === -1) {
            this.fq('Unexpected EOF', currentPosition);
          }
          lastPosition = currentPosition;
        }
      }
      char = charSequenceGet(source, currentPosition);
    }
    var tmp;
    if (!usedAppend) {
      tmp = this.ov(lastPosition, currentPosition);
    } else {
      tmp = decodedString(this, lastPosition, currentPosition);
    }
    var string = tmp;
    this.ym_1 = currentPosition + 1 | 0;
    return string;
  };
  protoOf(AbstractJsonLexer).ct = function () {
    var result = this.jr();
    if (result === 'null' && wasUnquotedString(this)) {
      this.fq("Unexpected 'null' value instead of string literal");
    }
    return result;
  };
  protoOf(AbstractJsonLexer).jr = function () {
    if (!(this.an_1 == null)) {
      return takePeeked(this);
    }
    var current = this.mv();
    if (current >= charSequenceLength(this.fv()) || current === -1) {
      this.fq('EOF', current);
    }
    var token = charToTokenClass(charSequenceGet(this.fv(), current));
    if (token === 1) {
      return this.ir();
    }
    if (!(token === 0)) {
      this.fq('Expected beginning of the string, but got ' + toString_1(charSequenceGet(this.fv(), current)));
    }
    var usedAppend = false;
    while (charToTokenClass(charSequenceGet(this.fv(), current)) === 0) {
      current = current + 1 | 0;
      if (current >= charSequenceLength(this.fv())) {
        usedAppend = true;
        this.ev(this.ym_1, current);
        var eof = this.gv(current);
        if (eof === -1) {
          this.ym_1 = current;
          return decodedString(this, 0, 0);
        } else {
          current = eof;
        }
      }
    }
    var tmp;
    if (!usedAppend) {
      tmp = this.ov(this.ym_1, current);
    } else {
      tmp = decodedString(this, this.ym_1, current);
    }
    var result = tmp;
    this.ym_1 = current;
    return result;
  };
  protoOf(AbstractJsonLexer).ev = function (fromIndex, toIndex) {
    this.bn_1.k9(this.fv(), fromIndex, toIndex);
  };
  protoOf(AbstractJsonLexer).at = function (allowLenientStrings) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var tokenStack = ArrayList_init_$Create$();
    var lastToken = this.gr();
    if (!(lastToken === 8) && !(lastToken === 6)) {
      this.jr();
      return Unit_instance;
    }
    $l$loop: while (true) {
      lastToken = this.gr();
      if (lastToken === 1) {
        if (allowLenientStrings) {
          this.jr();
        } else {
          this.bt();
        }
        continue $l$loop;
      }
      var tmp0_subject = lastToken;
      if (tmp0_subject === 8 ? true : tmp0_subject === 6) {
        tokenStack.m(lastToken);
      } else if (tmp0_subject === 9) {
        if (!(last(tokenStack) === 8))
          throw JsonDecodingException_0(this.ym_1, 'found ] instead of } at path: ' + this.zm_1.toString(), this.fv());
        removeLast(tokenStack);
      } else if (tmp0_subject === 7) {
        if (!(last(tokenStack) === 6))
          throw JsonDecodingException_0(this.ym_1, 'found } instead of ] at path: ' + this.zm_1.toString(), this.fv());
        removeLast(tokenStack);
      } else if (tmp0_subject === 10) {
        this.fq('Unexpected end of input due to malformed JSON during ignoring unknown keys');
      }
      this.lr();
      if (tokenStack.h() === 0)
        return Unit_instance;
    }
  };
  protoOf(AbstractJsonLexer).toString = function () {
    return "JsonReader(source='" + toString(this.fv()) + "', currentPosition=" + this.ym_1 + ')';
  };
  protoOf(AbstractJsonLexer).zs = function (key) {
    var processed = this.ov(0, this.ym_1);
    var lastIndexOf_0 = lastIndexOf(processed, key);
    this.eq("Encountered an unknown key '" + key + "'", lastIndexOf_0, "Use 'ignoreUnknownKeys = true' in 'Json {}' builder to ignore unknown keys.");
  };
  protoOf(AbstractJsonLexer).eq = function (message, position, hint) {
    var tmp;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(hint) === 0) {
      tmp = '';
    } else {
      tmp = '\n' + hint;
    }
    var hintMessage = tmp;
    throw JsonDecodingException_0(position, message + ' at path: ' + this.zm_1.sq() + hintMessage, this.fv());
  };
  protoOf(AbstractJsonLexer).fq = function (message, position, hint, $super) {
    position = position === VOID ? this.ym_1 : position;
    hint = hint === VOID ? '' : hint;
    return $super === VOID ? this.eq(message, position, hint) : $super.eq.call(this, message, position, hint);
  };
  protoOf(AbstractJsonLexer).cp = function () {
    var current = this.mv();
    current = this.gv(current);
    if (current >= charSequenceLength(this.fv()) || current === -1) {
      this.fq('EOF');
    }
    var tmp;
    if (charSequenceGet(this.fv(), current) === _Char___init__impl__6a9atx(34)) {
      current = current + 1 | 0;
      if (current === charSequenceLength(this.fv())) {
        this.fq('EOF');
      }
      tmp = true;
    } else {
      tmp = false;
    }
    var hasQuotation = tmp;
    var accumulator = new Long(0, 0);
    var exponentAccumulator = new Long(0, 0);
    var isNegative = false;
    var isExponentPositive = false;
    var hasExponent = false;
    var start = current;
    $l$loop_4: while (!(current === charSequenceLength(this.fv()))) {
      var ch = charSequenceGet(this.fv(), current);
      if ((ch === _Char___init__impl__6a9atx(101) || ch === _Char___init__impl__6a9atx(69)) && !hasExponent) {
        if (current === start) {
          this.fq('Unexpected symbol ' + toString_1(ch) + ' in numeric literal');
        }
        isExponentPositive = true;
        hasExponent = true;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      if (ch === _Char___init__impl__6a9atx(45) && hasExponent) {
        if (current === start) {
          this.fq("Unexpected symbol '-' in numeric literal");
        }
        isExponentPositive = false;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      if (ch === _Char___init__impl__6a9atx(43) && hasExponent) {
        if (current === start) {
          this.fq("Unexpected symbol '+' in numeric literal");
        }
        isExponentPositive = true;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      if (ch === _Char___init__impl__6a9atx(45)) {
        if (!(current === start)) {
          this.fq("Unexpected symbol '-' in numeric literal");
        }
        isNegative = true;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      var token = charToTokenClass(ch);
      if (!(token === 0))
        break $l$loop_4;
      current = current + 1 | 0;
      var digit = Char__minus_impl_a2frrh(ch, _Char___init__impl__6a9atx(48));
      if (!(0 <= digit ? digit <= 9 : false)) {
        this.fq("Unexpected symbol '" + toString_1(ch) + "' in numeric literal");
      }
      if (hasExponent) {
        // Inline function 'kotlin.Long.plus' call
        // Inline function 'kotlin.Long.times' call
        exponentAccumulator = exponentAccumulator.c2(toLong(10)).a2(toLong(digit));
        continue $l$loop_4;
      }
      // Inline function 'kotlin.Long.minus' call
      // Inline function 'kotlin.Long.times' call
      accumulator = accumulator.c2(toLong(10)).b2(toLong(digit));
      if (accumulator.y(new Long(0, 0)) > 0) {
        this.fq('Numeric value overflow');
      }
    }
    var hasChars = !(current === start);
    if (start === current || (isNegative && start === (current - 1 | 0))) {
      this.fq('Expected numeric literal');
    }
    if (hasQuotation) {
      if (!hasChars) {
        this.fq('EOF');
      }
      if (!(charSequenceGet(this.fv(), current) === _Char___init__impl__6a9atx(34))) {
        this.fq('Expected closing quotation mark');
      }
      current = current + 1 | 0;
    }
    this.ym_1 = current;
    if (hasExponent) {
      var doubleAccumulator = accumulator.i2() * consumeNumericLiteral$calculateExponent(exponentAccumulator, isExponentPositive);
      if (doubleAccumulator > (new Long(-1, 2147483647)).i2() || doubleAccumulator < (new Long(0, -2147483648)).i2()) {
        this.fq('Numeric value overflow');
      }
      // Inline function 'kotlin.math.floor' call
      if (!(Math.floor(doubleAccumulator) === doubleAccumulator)) {
        this.fq("Can't convert " + doubleAccumulator + ' to Long');
      }
      accumulator = numberToLong(doubleAccumulator);
    }
    var tmp_0;
    if (isNegative) {
      tmp_0 = accumulator;
    } else if (!accumulator.equals(new Long(0, -2147483648))) {
      tmp_0 = accumulator.e2();
    } else {
      this.fq('Numeric value overflow');
    }
    return tmp_0;
  };
  protoOf(AbstractJsonLexer).jt = function () {
    var current = this.mv();
    if (current === charSequenceLength(this.fv())) {
      this.fq('EOF');
    }
    var tmp;
    if (charSequenceGet(this.fv(), current) === _Char___init__impl__6a9atx(34)) {
      current = current + 1 | 0;
      tmp = true;
    } else {
      tmp = false;
    }
    var hasQuotation = tmp;
    var result = consumeBoolean2(this, current);
    if (hasQuotation) {
      if (this.ym_1 === charSequenceLength(this.fv())) {
        this.fq('EOF');
      }
      if (!(charSequenceGet(this.fv(), this.ym_1) === _Char___init__impl__6a9atx(34))) {
        this.fq('Expected closing quotation mark');
      }
      this.ym_1 = this.ym_1 + 1 | 0;
    }
    return result;
  };
  function charToTokenClass(c) {
    var tmp;
    // Inline function 'kotlin.code' call
    if (Char__toInt_impl_vasixd(c) < 126) {
      var tmp_0 = CharMappings_getInstance().qv_1;
      // Inline function 'kotlin.code' call
      tmp = tmp_0[Char__toInt_impl_vasixd(c)];
    } else {
      tmp = 0;
    }
    return tmp;
  }
  function tokenDescription(token) {
    return token === 1 ? "quotation mark '\"'" : token === 2 ? "string escape sequence '\\'" : token === 4 ? "comma ','" : token === 5 ? "colon ':'" : token === 6 ? "start of the object '{'" : token === 7 ? "end of the object '}'" : token === 8 ? "start of the array '['" : token === 9 ? "end of the array ']'" : token === 10 ? 'end of the input' : token === 127 ? 'invalid token' : 'valid token';
  }
  function escapeToChar(c) {
    return c < 117 ? CharMappings_getInstance().pv_1[c] : _Char___init__impl__6a9atx(0);
  }
  function initEscape($this) {
    var inductionVariable = 0;
    if (inductionVariable <= 31)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        initC2ESC($this, i, _Char___init__impl__6a9atx(117));
      }
       while (inductionVariable <= 31);
    initC2ESC($this, 8, _Char___init__impl__6a9atx(98));
    initC2ESC($this, 9, _Char___init__impl__6a9atx(116));
    initC2ESC($this, 10, _Char___init__impl__6a9atx(110));
    initC2ESC($this, 12, _Char___init__impl__6a9atx(102));
    initC2ESC($this, 13, _Char___init__impl__6a9atx(114));
    initC2ESC_0($this, _Char___init__impl__6a9atx(47), _Char___init__impl__6a9atx(47));
    initC2ESC_0($this, _Char___init__impl__6a9atx(34), _Char___init__impl__6a9atx(34));
    initC2ESC_0($this, _Char___init__impl__6a9atx(92), _Char___init__impl__6a9atx(92));
  }
  function initCharToToken($this) {
    var inductionVariable = 0;
    if (inductionVariable <= 32)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        initC2TC($this, i, 127);
      }
       while (inductionVariable <= 32);
    initC2TC($this, 9, 3);
    initC2TC($this, 10, 3);
    initC2TC($this, 13, 3);
    initC2TC($this, 32, 3);
    initC2TC_0($this, _Char___init__impl__6a9atx(44), 4);
    initC2TC_0($this, _Char___init__impl__6a9atx(58), 5);
    initC2TC_0($this, _Char___init__impl__6a9atx(123), 6);
    initC2TC_0($this, _Char___init__impl__6a9atx(125), 7);
    initC2TC_0($this, _Char___init__impl__6a9atx(91), 8);
    initC2TC_0($this, _Char___init__impl__6a9atx(93), 9);
    initC2TC_0($this, _Char___init__impl__6a9atx(34), 1);
    initC2TC_0($this, _Char___init__impl__6a9atx(92), 2);
  }
  function initC2ESC($this, c, esc) {
    if (!(esc === _Char___init__impl__6a9atx(117))) {
      // Inline function 'kotlin.code' call
      var tmp$ret$0 = Char__toInt_impl_vasixd(esc);
      $this.pv_1[tmp$ret$0] = numberToChar(c);
    }
  }
  function initC2ESC_0($this, c, esc) {
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char__toInt_impl_vasixd(c);
    return initC2ESC($this, tmp$ret$0, esc);
  }
  function initC2TC($this, c, cl) {
    $this.qv_1[c] = cl;
  }
  function initC2TC_0($this, c, cl) {
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char__toInt_impl_vasixd(c);
    return initC2TC($this, tmp$ret$0, cl);
  }
  function CharMappings() {
    CharMappings_instance = this;
    this.pv_1 = charArray(117);
    this.qv_1 = new Int8Array(126);
    initEscape(this);
    initCharToToken(this);
  }
  var CharMappings_instance;
  function CharMappings_getInstance() {
    if (CharMappings_instance == null)
      new CharMappings();
    return CharMappings_instance;
  }
  function StringJsonLexer(source) {
    AbstractJsonLexer.call(this);
    this.vv_1 = source;
  }
  protoOf(StringJsonLexer).fv = function () {
    return this.vv_1;
  };
  protoOf(StringJsonLexer).gv = function (position) {
    return position < this.vv_1.length ? position : -1;
  };
  protoOf(StringJsonLexer).lr = function () {
    var source = this.vv_1;
    $l$loop: while (!(this.ym_1 === -1) && this.ym_1 < source.length) {
      var tmp1 = this.ym_1;
      this.ym_1 = tmp1 + 1 | 0;
      var ch = charSequenceGet(source, tmp1);
      var tc = charToTokenClass(ch);
      var tmp;
      if (tc === 3) {
        continue $l$loop;
      } else {
        tmp = tc;
      }
      return tmp;
    }
    return 10;
  };
  protoOf(StringJsonLexer).ws = function () {
    var current = this.mv();
    if (current === this.vv_1.length || current === -1)
      return false;
    if (charSequenceGet(this.vv_1, current) === _Char___init__impl__6a9atx(44)) {
      this.ym_1 = this.ym_1 + 1 | 0;
      return true;
    }
    return false;
  };
  protoOf(StringJsonLexer).hr = function () {
    var current = this.ym_1;
    if (current === -1)
      return false;
    $l$loop: while (current < this.vv_1.length) {
      var c = charSequenceGet(this.vv_1, current);
      if (c === _Char___init__impl__6a9atx(32) || c === _Char___init__impl__6a9atx(10) || c === _Char___init__impl__6a9atx(13) || c === _Char___init__impl__6a9atx(9)) {
        current = current + 1 | 0;
        continue $l$loop;
      }
      this.ym_1 = current;
      return this.iv(c);
    }
    this.ym_1 = current;
    return false;
  };
  protoOf(StringJsonLexer).mv = function () {
    var current = this.ym_1;
    if (current === -1)
      return current;
    $l$loop: while (current < this.vv_1.length) {
      var c = charSequenceGet(this.vv_1, current);
      if (c === _Char___init__impl__6a9atx(32) || c === _Char___init__impl__6a9atx(10) || c === _Char___init__impl__6a9atx(13) || c === _Char___init__impl__6a9atx(9)) {
        current = current + 1 | 0;
      } else {
        break $l$loop;
      }
    }
    this.ym_1 = current;
    return current;
  };
  protoOf(StringJsonLexer).vs = function (expected) {
    if (this.ym_1 === -1) {
      this.kv(expected);
    }
    var source = this.vv_1;
    $l$loop: while (this.ym_1 < source.length) {
      var tmp1 = this.ym_1;
      this.ym_1 = tmp1 + 1 | 0;
      var c = charSequenceGet(source, tmp1);
      if (c === _Char___init__impl__6a9atx(32) || c === _Char___init__impl__6a9atx(10) || c === _Char___init__impl__6a9atx(13) || c === _Char___init__impl__6a9atx(9))
        continue $l$loop;
      if (c === expected)
        return Unit_instance;
      this.kv(expected);
    }
    this.ym_1 = -1;
    this.kv(expected);
  };
  protoOf(StringJsonLexer).bt = function () {
    this.vs(_Char___init__impl__6a9atx(34));
    var current = this.ym_1;
    var closingQuote = indexOf(this.vv_1, _Char___init__impl__6a9atx(34), current);
    if (closingQuote === -1) {
      this.jr();
      this.lv(1, false);
    }
    var inductionVariable = current;
    if (inductionVariable < closingQuote)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (charSequenceGet(this.vv_1, i) === _Char___init__impl__6a9atx(92)) {
          return this.consumeString2(this.vv_1, this.ym_1, i);
        }
      }
       while (inductionVariable < closingQuote);
    this.ym_1 = closingQuote + 1 | 0;
    // Inline function 'kotlin.text.substring' call
    // Inline function 'kotlin.js.asDynamic' call
    return this.vv_1.substring(current, closingQuote);
  };
  protoOf(StringJsonLexer).dt = function (keyToMatch, isLenient) {
    var positionSnapshot = this.ym_1;
    try {
      if (!(this.lr() === 6))
        return null;
      var firstKey = this.ys(isLenient);
      if (!(firstKey === keyToMatch))
        return null;
      this.nv();
      if (!(this.lr() === 5))
        return null;
      return this.ys(isLenient);
    }finally {
      this.ym_1 = positionSnapshot;
      this.nv();
    }
  };
  function get_schemaCache(_this__u8e3s4) {
    return _this__u8e3s4.lm_1;
  }
  function JsonToStringWriter() {
    this.om_1 = StringBuilder_init_$Create$_0(128);
  }
  protoOf(JsonToStringWriter).sp = function (value) {
    this.om_1.n9(value);
  };
  protoOf(JsonToStringWriter).np = function (char) {
    this.om_1.f7(char);
  };
  protoOf(JsonToStringWriter).pp = function (text) {
    this.om_1.e7(text);
  };
  protoOf(JsonToStringWriter).vp = function (text) {
    printQuoted(this.om_1, text);
  };
  protoOf(JsonToStringWriter).pm = function () {
    this.om_1.p9();
  };
  protoOf(JsonToStringWriter).toString = function () {
    return this.om_1.toString();
  };
  function createMapForCache(initialCapacity) {
    return HashMap_init_$Create$(initialCapacity);
  }
  //region block: post-declaration
  protoOf(JsonObject).asJsReadonlyMapView = asJsReadonlyMapView;
  protoOf(JsonArray).asJsReadonlyArrayView = asJsReadonlyArrayView;
  protoOf(PolymorphismValidator).fm = contextual;
  //endregion
  //region block: init
  Companion_instance = new Companion();
  Companion_instance_0 = new Companion_0();
  Companion_instance_1 = new Companion_1();
  Companion_instance_2 = new Companion_2();
  Tombstone_instance = new Tombstone();
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = Json_0;
  //endregion
  return _;
}));

//# sourceMappingURL=kotlinx-serialization-kotlinx-serialization-json.js.map
