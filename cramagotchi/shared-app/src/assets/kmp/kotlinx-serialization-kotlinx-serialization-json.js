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
  var EmptySerializersModule = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.c2;
  var protoOf = kotlin_kotlin.$_$.a7;
  var initMetadataForObject = kotlin_kotlin.$_$.i6;
  var VOID = kotlin_kotlin.$_$.c;
  var Unit_instance = kotlin_kotlin.$_$.f3;
  var initMetadataForClass = kotlin_kotlin.$_$.d6;
  var toString = kotlin_kotlin.$_$.e7;
  var IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.s;
  var charSequenceLength = kotlin_kotlin.$_$.s5;
  var charSequenceGet = kotlin_kotlin.$_$.r5;
  var _Char___init__impl__6a9atx = kotlin_kotlin.$_$.y;
  var equals = kotlin_kotlin.$_$.w5;
  var toString_0 = kotlin_kotlin.$_$.u9;
  var Enum = kotlin_kotlin.$_$.v8;
  var Decoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.n1;
  var CompositeDecoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.l1;
  var initMetadataForInterface = kotlin_kotlin.$_$.g6;
  var initMetadataForCompanion = kotlin_kotlin.$_$.e6;
  var StringBuilder_init_$Create$ = kotlin_kotlin.$_$.p;
  var THROW_CCE = kotlin_kotlin.$_$.z8;
  var hashCode = kotlin_kotlin.$_$.c6;
  var joinToString = kotlin_kotlin.$_$.k4;
  var asJsReadonlyMapView = kotlin_kotlin.$_$.l3;
  var KtMap = kotlin_kotlin.$_$.m3;
  var getKClassFromExpression = kotlin_kotlin.$_$.a;
  var LazyThreadSafetyMode_PUBLICATION_getInstance = kotlin_kotlin.$_$.d;
  var lazy = kotlin_kotlin.$_$.q9;
  var getBooleanHashCode = kotlin_kotlin.$_$.y5;
  var getStringHashCode = kotlin_kotlin.$_$.b6;
  var asJsReadonlyArrayView = kotlin_kotlin.$_$.j3;
  var KtList = kotlin_kotlin.$_$.k3;
  var NumberFormatException_init_$Create$ = kotlin_kotlin.$_$.w;
  var numberRangeToNumber = kotlin_kotlin.$_$.v6;
  var ClosedRange = kotlin_kotlin.$_$.g7;
  var isInterface = kotlin_kotlin.$_$.r6;
  var contains = kotlin_kotlin.$_$.k7;
  var toDouble = kotlin_kotlin.$_$.g8;
  var StringCompanionObject_instance = kotlin_kotlin.$_$.v2;
  var serializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.u;
  var InlinePrimitiveDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.u1;
  var SEALED_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.e;
  var buildSerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.h1;
  var KSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.g2;
  var MapSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.s;
  var SerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.f1;
  var STRING_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.f;
  var ListSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.r;
  var ENUM_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.h;
  var PrimitiveSerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.b1;
  var toLongOrNull = kotlin_kotlin.$_$.j8;
  var toULongOrNull = kotlin_kotlin.$_$.m8;
  var ULong = kotlin_kotlin.$_$.g9;
  var Companion_getInstance = kotlin_kotlin.$_$.d3;
  var serializer_0 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.y;
  var _ULong___get_data__impl__fggpzb = kotlin_kotlin.$_$.y1;
  var toDoubleOrNull = kotlin_kotlin.$_$.f8;
  var toBooleanStrictOrNull = kotlin_kotlin.$_$.e8;
  var IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.u;
  var lazy_0 = kotlin_kotlin.$_$.r9;
  var get_isNullable = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.e1;
  var get_isInline = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.d1;
  var get_annotations = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.c1;
  var KProperty1 = kotlin_kotlin.$_$.o7;
  var getPropertyCallableRef = kotlin_kotlin.$_$.a6;
  var Encoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.o1;
  var CompositeEncoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.m1;
  var toLong = kotlin_kotlin.$_$.c7;
  var _UInt___init__impl__l7qpdl = kotlin_kotlin.$_$.o1;
  var UInt__toString_impl_dbgl21 = kotlin_kotlin.$_$.q1;
  var _ULong___init__impl__c78o9k = kotlin_kotlin.$_$.x1;
  var ULong__toString_impl_f9au7k = kotlin_kotlin.$_$.z1;
  var _UByte___init__impl__g9hnc4 = kotlin_kotlin.$_$.f1;
  var UByte__toString_impl_v72jg = kotlin_kotlin.$_$.h1;
  var _UShort___init__impl__jigrne = kotlin_kotlin.$_$.g2;
  var UShort__toString_impl_edaoee = kotlin_kotlin.$_$.i2;
  var ElementMarker = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.r1;
  var captureStack = kotlin_kotlin.$_$.o5;
  var SerializationException = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.j2;
  var SerializationException_init_$Init$ = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.b;
  var charSequenceSubSequence = kotlin_kotlin.$_$.t5;
  var coerceAtLeast = kotlin_kotlin.$_$.h7;
  var coerceAtMost = kotlin_kotlin.$_$.i7;
  var SerializationException_init_$Create$ = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.c;
  var CLASS_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.i;
  var LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.m;
  var ArrayList_init_$Create$ = kotlin_kotlin.$_$.f;
  var singleOrNull = kotlin_kotlin.$_$.a5;
  var emptyMap = kotlin_kotlin.$_$.e4;
  var getValue = kotlin_kotlin.$_$.g4;
  var fillArrayVal = kotlin_kotlin.$_$.x5;
  var copyOf = kotlin_kotlin.$_$.a4;
  var copyOf_0 = kotlin_kotlin.$_$.b4;
  var LIST_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.j;
  var DeepRecursiveFunction = kotlin_kotlin.$_$.t8;
  var invoke = kotlin_kotlin.$_$.n9;
  var CoroutineImpl = kotlin_kotlin.$_$.k5;
  var DeepRecursiveScope = kotlin_kotlin.$_$.u8;
  var Unit = kotlin_kotlin.$_$.j9;
  var get_COROUTINE_SUSPENDED = kotlin_kotlin.$_$.j5;
  var initMetadataForLambda = kotlin_kotlin.$_$.h6;
  var initMetadataForCoroutine = kotlin_kotlin.$_$.f6;
  var AbstractPolymorphicSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.p1;
  var getKClass = kotlin_kotlin.$_$.b;
  var findPolymorphicSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.l2;
  var ensureNotNull = kotlin_kotlin.$_$.m9;
  var DeserializationStrategy = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.f2;
  var SealedClassSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.i2;
  var jsonCachedSerialNames = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.a2;
  var ENUM = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.g1;
  var PrimitiveKind = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.a1;
  var PolymorphicKind = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.z;
  var CONTEXTUAL_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.g;
  var MAP_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.k;
  var contextual = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.d2;
  var SerializersModuleCollector = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.e2;
  var AbstractDecoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.j1;
  var substringBefore = kotlin_kotlin.$_$.c8;
  var removeSuffix = kotlin_kotlin.$_$.y7;
  var substringAfter = kotlin_kotlin.$_$.b8;
  var contains_0 = kotlin_kotlin.$_$.p7;
  var plus = kotlin_kotlin.$_$.t9;
  var MissingFieldException = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.h2;
  var IllegalArgumentException = kotlin_kotlin.$_$.x8;
  var isFinite = kotlin_kotlin.$_$.p9;
  var isFinite_0 = kotlin_kotlin.$_$.o9;
  var toUInt = kotlin_kotlin.$_$.l8;
  var _UInt___get_data__impl__f0vqqw = kotlin_kotlin.$_$.p1;
  var toULong = kotlin_kotlin.$_$.n8;
  var toUByte = kotlin_kotlin.$_$.k8;
  var _UByte___get_data__impl__jof9qr = kotlin_kotlin.$_$.g1;
  var toUShort = kotlin_kotlin.$_$.o8;
  var _UShort___get_data__impl__g0245 = kotlin_kotlin.$_$.h2;
  var objectCreate = kotlin_kotlin.$_$.z6;
  var AbstractEncoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.k1;
  var OBJECT_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.l;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.s9;
  var findPolymorphicSerializer_0 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.m2;
  var SerializationStrategy = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.k2;
  var toString_1 = kotlin_kotlin.$_$.b1;
  var Companion_getInstance_0 = kotlin_kotlin.$_$.c3;
  var serializer_1 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.w;
  var Companion_getInstance_1 = kotlin_kotlin.$_$.b3;
  var serializer_2 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.x;
  var Companion_getInstance_2 = kotlin_kotlin.$_$.e3;
  var serializer_3 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.v;
  var setOf = kotlin_kotlin.$_$.z4;
  var Char__toInt_impl_vasixd = kotlin_kotlin.$_$.a1;
  var numberToChar = kotlin_kotlin.$_$.w6;
  var equals_0 = kotlin_kotlin.$_$.r7;
  var NamedValueDecoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.w1;
  var toByte = kotlin_kotlin.$_$.b7;
  var toShort = kotlin_kotlin.$_$.d7;
  var single = kotlin_kotlin.$_$.z7;
  var Char = kotlin_kotlin.$_$.s8;
  var emptySet = kotlin_kotlin.$_$.f4;
  var plus_0 = kotlin_kotlin.$_$.v4;
  var toInt = kotlin_kotlin.$_$.i8;
  var toList = kotlin_kotlin.$_$.d5;
  var enumEntries = kotlin_kotlin.$_$.l5;
  var getContextualDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.i1;
  var last = kotlin_kotlin.$_$.o4;
  var removeLast = kotlin_kotlin.$_$.y4;
  var lastIndexOf = kotlin_kotlin.$_$.w7;
  var Long = kotlin_kotlin.$_$.y8;
  var Char__minus_impl_a2frrh = kotlin_kotlin.$_$.z;
  var numberToLong = kotlin_kotlin.$_$.y6;
  var charArray = kotlin_kotlin.$_$.q5;
  var indexOf = kotlin_kotlin.$_$.s7;
  var StringBuilder_init_$Create$_0 = kotlin_kotlin.$_$.o;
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
  initMetadataForClass(JsonElement, 'JsonElement', VOID, VOID, VOID, VOID, VOID, {0: JsonElementSerializer_getInstance});
  initMetadataForClass(JsonObject, 'JsonObject', VOID, JsonElement, [JsonElement, KtMap], VOID, VOID, {0: JsonObjectSerializer_getInstance});
  initMetadataForCompanion(Companion_0);
  initMetadataForCompanion(Companion_1);
  initMetadataForClass(JsonPrimitive, 'JsonPrimitive', VOID, JsonElement, VOID, VOID, VOID, {0: JsonPrimitiveSerializer_getInstance});
  initMetadataForObject(JsonNull, 'JsonNull', VOID, JsonPrimitive, VOID, VOID, VOID, {0: JsonNull_getInstance});
  initMetadataForClass(JsonLiteral, 'JsonLiteral', VOID, JsonPrimitive);
  initMetadataForCompanion(Companion_2);
  initMetadataForClass(JsonArray, 'JsonArray', VOID, JsonElement, [JsonElement, KtList], VOID, VOID, {0: JsonArraySerializer_getInstance});
  initMetadataForObject(JsonElementSerializer, 'JsonElementSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonObjectDescriptor, 'JsonObjectDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForObject(JsonObjectSerializer, 'JsonObjectSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonPrimitiveSerializer, 'JsonPrimitiveSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonArrayDescriptor, 'JsonArrayDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForObject(JsonArraySerializer, 'JsonArraySerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonNullSerializer, 'JsonNullSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonLiteralSerializer, 'JsonLiteralSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(defer$1, VOID, VOID, VOID, [SerialDescriptor]);
  initMetadataForInterface(JsonEncoder, 'JsonEncoder', VOID, VOID, [Encoder, CompositeEncoder]);
  initMetadataForClass(Composer, 'Composer');
  initMetadataForClass(ComposerForUnsignedNumbers, 'ComposerForUnsignedNumbers', VOID, Composer);
  initMetadataForClass(ComposerForUnquotedLiterals, 'ComposerForUnquotedLiterals', VOID, Composer);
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
  initMetadataForClass(JsonDecoderForUnsignedTypes, 'JsonDecoderForUnsignedTypes', VOID, AbstractDecoder);
  initMetadataForClass(StreamingJsonEncoder, 'StreamingJsonEncoder', VOID, AbstractEncoder, [JsonEncoder, AbstractEncoder]);
  initMetadataForClass(AbstractJsonTreeDecoder, 'AbstractJsonTreeDecoder', VOID, NamedValueDecoder, [NamedValueDecoder, JsonDecoder]);
  initMetadataForClass(JsonTreeDecoder, 'JsonTreeDecoder', VOID, AbstractJsonTreeDecoder);
  initMetadataForClass(JsonTreeListDecoder, 'JsonTreeListDecoder', VOID, AbstractJsonTreeDecoder);
  initMetadataForClass(JsonPrimitiveDecoder, 'JsonPrimitiveDecoder', VOID, AbstractJsonTreeDecoder);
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
    this.ox_1 = configuration;
    this.px_1 = serializersModule;
    this.qx_1 = new DescriptorSchemaCache();
  }
  protoOf(Json).fj = function () {
    return this.px_1;
  };
  protoOf(Json).rx = function (serializer, value) {
    var result = new JsonToStringWriter();
    try {
      encodeByWriter(this, result, serializer, value);
      return result.toString();
    }finally {
      result.vx();
    }
  };
  protoOf(Json).sx = function (deserializer, string) {
    var lexer = new StringJsonLexer(string);
    var input = new StreamingJsonDecoder(this, WriteMode_OBJ_getInstance(), lexer, deserializer.qf(), null);
    var result = input.pi(deserializer);
    lexer.iy();
    return result;
  };
  protoOf(Json).tx = function (string) {
    return this.sx(JsonElementSerializer_getInstance(), string);
  };
  function Json_0(from, builderAction) {
    from = from === VOID ? Default_getInstance() : from;
    var builder = new JsonBuilder(from);
    builderAction(builder);
    var conf = builder.az();
    return new JsonImpl(conf, builder.zy_1);
  }
  function JsonBuilder(json) {
    this.jy_1 = json.ox_1.bz_1;
    this.ky_1 = json.ox_1.gz_1;
    this.ly_1 = json.ox_1.cz_1;
    this.my_1 = json.ox_1.dz_1;
    this.ny_1 = json.ox_1.ez_1;
    this.oy_1 = json.ox_1.fz_1;
    this.py_1 = json.ox_1.hz_1;
    this.qy_1 = json.ox_1.iz_1;
    this.ry_1 = json.ox_1.jz_1;
    this.sy_1 = json.ox_1.kz_1;
    this.ty_1 = json.ox_1.qz_1;
    this.uy_1 = json.ox_1.lz_1;
    this.vy_1 = json.ox_1.mz_1;
    this.wy_1 = json.ox_1.nz_1;
    this.xy_1 = json.ox_1.oz_1;
    this.yy_1 = json.ox_1.pz_1;
    this.zy_1 = json.fj();
  }
  protoOf(JsonBuilder).az = function () {
    if (this.ry_1) {
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.contracts.contract' call
      if (!(this.sy_1 === 'type')) {
        // Inline function 'kotlinx.serialization.json.JsonBuilder.build.<anonymous>' call
        var message = 'Class discriminator should not be specified when array polymorphism is specified';
        throw IllegalArgumentException_init_$Create$(toString(message));
      }
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.contracts.contract' call
      if (!this.ty_1.equals(ClassDiscriminatorMode_POLYMORPHIC_getInstance())) {
        // Inline function 'kotlinx.serialization.json.JsonBuilder.build.<anonymous>' call
        var message_0 = 'useArrayPolymorphism option can only be used if classDiscriminatorMode in a default POLYMORPHIC state.';
        throw IllegalArgumentException_init_$Create$(toString(message_0));
      }
    }
    if (!this.oy_1) {
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.contracts.contract' call
      if (!(this.py_1 === '    ')) {
        // Inline function 'kotlinx.serialization.json.JsonBuilder.build.<anonymous>' call
        var message_1 = 'Indent should not be specified when default printing mode is used';
        throw IllegalArgumentException_init_$Create$(toString(message_1));
      }
    } else if (!(this.py_1 === '    ')) {
      var tmp$ret$4;
      $l$block: {
        // Inline function 'kotlin.text.all' call
        var indexedObject = this.py_1;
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
        var message_2 = 'Only whitespace, tab, newline and carriage return are allowed as pretty print symbols. Had ' + this.py_1;
        throw IllegalArgumentException_init_$Create$(toString(message_2));
      }
    }
    return new JsonConfiguration(this.jy_1, this.ly_1, this.my_1, this.ny_1, this.oy_1, this.ky_1, this.py_1, this.qy_1, this.ry_1, this.sy_1, this.uy_1, this.vy_1, this.wy_1, this.xy_1, this.yy_1, this.ty_1);
  };
  function validateConfiguration($this) {
    if (equals($this.fj(), EmptySerializersModule()))
      return Unit_instance;
    var collector = new PolymorphismValidator($this.ox_1.jz_1, $this.ox_1.kz_1);
    $this.fj().ax(collector);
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
    this.bz_1 = encodeDefaults;
    this.cz_1 = ignoreUnknownKeys;
    this.dz_1 = isLenient;
    this.ez_1 = allowStructuredMapKeys;
    this.fz_1 = prettyPrint;
    this.gz_1 = explicitNulls;
    this.hz_1 = prettyPrintIndent;
    this.iz_1 = coerceInputValues;
    this.jz_1 = useArrayPolymorphism;
    this.kz_1 = classDiscriminator;
    this.lz_1 = allowSpecialFloatingPointValues;
    this.mz_1 = useAlternativeNames;
    this.nz_1 = namingStrategy;
    this.oz_1 = decodeEnumsCaseInsensitive;
    this.pz_1 = allowTrailingComma;
    this.qz_1 = classDiscriminatorMode;
  }
  protoOf(JsonConfiguration).toString = function () {
    return 'JsonConfiguration(encodeDefaults=' + this.bz_1 + ', ignoreUnknownKeys=' + this.cz_1 + ', isLenient=' + this.dz_1 + ', ' + ('allowStructuredMapKeys=' + this.ez_1 + ', prettyPrint=' + this.fz_1 + ', explicitNulls=' + this.gz_1 + ', ') + ("prettyPrintIndent='" + this.hz_1 + "', coerceInputValues=" + this.iz_1 + ', useArrayPolymorphism=' + this.jz_1 + ', ') + ("classDiscriminator='" + this.kz_1 + "', allowSpecialFloatingPointValues=" + this.lz_1 + ', ') + ('useAlternativeNames=' + this.mz_1 + ', namingStrategy=' + toString_0(this.nz_1) + ', decodeEnumsCaseInsensitive=' + this.oz_1 + ', ') + ('allowTrailingComma=' + this.pz_1 + ', classDiscriminatorMode=' + this.qz_1.toString() + ')');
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
  function get_jsonUnquotedLiteralDescriptor() {
    _init_properties_JsonElement_kt__7cbdc2();
    return jsonUnquotedLiteralDescriptor;
  }
  var jsonUnquotedLiteralDescriptor;
  function Companion() {
  }
  var Companion_instance;
  function Companion_getInstance_3() {
    return Companion_instance;
  }
  function JsonObject$toString$lambda(_name_for_destructuring_parameter_0__wldtmu) {
    // Inline function 'kotlin.collections.component1' call
    var k = _name_for_destructuring_parameter_0__wldtmu.u1();
    // Inline function 'kotlin.collections.component2' call
    var v = _name_for_destructuring_parameter_0__wldtmu.v1();
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder_init_$Create$();
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'kotlinx.serialization.json.JsonObject.toString.<anonymous>.<anonymous>' call
    printQuoted(this_0, k);
    this_0.a8(_Char___init__impl__6a9atx(58));
    this_0.y7(v);
    return this_0.toString();
  }
  function JsonObject(content) {
    JsonElement.call(this);
    this.tz_1 = content;
  }
  protoOf(JsonObject).b2 = function () {
    return this.tz_1.b2();
  };
  protoOf(JsonObject).z1 = function () {
    return this.tz_1.z1();
  };
  protoOf(JsonObject).l = function () {
    return this.tz_1.l();
  };
  protoOf(JsonObject).a2 = function () {
    return this.tz_1.a2();
  };
  protoOf(JsonObject).uz = function (key) {
    return this.tz_1.w1(key);
  };
  protoOf(JsonObject).w1 = function (key) {
    if (!(!(key == null) ? typeof key === 'string' : false))
      return false;
    return this.uz((!(key == null) ? typeof key === 'string' : false) ? key : THROW_CCE());
  };
  protoOf(JsonObject).vz = function (value) {
    return this.tz_1.x1(value);
  };
  protoOf(JsonObject).x1 = function (value) {
    if (!(value instanceof JsonElement))
      return false;
    return this.vz(value instanceof JsonElement ? value : THROW_CCE());
  };
  protoOf(JsonObject).wz = function (key) {
    return this.tz_1.y1(key);
  };
  protoOf(JsonObject).y1 = function (key) {
    if (!(!(key == null) ? typeof key === 'string' : false))
      return null;
    return this.wz((!(key == null) ? typeof key === 'string' : false) ? key : THROW_CCE());
  };
  protoOf(JsonObject).o = function () {
    return this.tz_1.o();
  };
  protoOf(JsonObject).equals = function (other) {
    return equals(this.tz_1, other);
  };
  protoOf(JsonObject).hashCode = function () {
    return hashCode(this.tz_1);
  };
  protoOf(JsonObject).toString = function () {
    var tmp = this.tz_1.b2();
    return joinToString(tmp, ',', '{', '}', VOID, VOID, JsonObject$toString$lambda);
  };
  function get_jsonObject(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof JsonObject ? _this__u8e3s4 : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      error(_this__u8e3s4, 'JsonObject');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function Companion_0() {
  }
  var Companion_instance_0;
  function Companion_getInstance_4() {
    return Companion_instance_0;
  }
  function JsonElement() {
  }
  function Companion_1() {
  }
  var Companion_instance_1;
  function Companion_getInstance_5() {
    return Companion_instance_1;
  }
  function JsonPrimitive() {
    JsonElement.call(this);
  }
  protoOf(JsonPrimitive).toString = function () {
    return this.xz();
  };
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
  function JsonNull$_anonymous__enib48() {
    return JsonNullSerializer_getInstance();
  }
  function JsonNull() {
    JsonNull_instance = this;
    JsonPrimitive.call(this);
    this.yz_1 = 'null';
    var tmp = this;
    var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    tmp.zz_1 = lazy(tmp_0, JsonNull$_anonymous__enib48);
  }
  protoOf(JsonNull).xz = function () {
    return this.yz_1;
  };
  var JsonNull_instance;
  function JsonNull_getInstance() {
    if (JsonNull_instance == null)
      new JsonNull();
    return JsonNull_instance;
  }
  function JsonPrimitive_0(value) {
    _init_properties_JsonElement_kt__7cbdc2();
    if (value == null)
      return JsonNull_getInstance();
    return new JsonLiteral(value, true);
  }
  function JsonLiteral(body, isString, coerceToInlineType) {
    coerceToInlineType = coerceToInlineType === VOID ? null : coerceToInlineType;
    JsonPrimitive.call(this);
    this.a10_1 = isString;
    this.b10_1 = coerceToInlineType;
    this.c10_1 = toString(body);
    if (!(this.b10_1 == null)) {
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.contracts.contract' call
      if (!this.b10_1.yg()) {
        // Inline function 'kotlin.require.<anonymous>' call
        var message = 'Failed requirement.';
        throw IllegalArgumentException_init_$Create$(toString(message));
      }
    }
  }
  protoOf(JsonLiteral).xz = function () {
    return this.c10_1;
  };
  protoOf(JsonLiteral).toString = function () {
    var tmp;
    if (this.a10_1) {
      // Inline function 'kotlin.text.buildString' call
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'kotlin.apply' call
      var this_0 = StringBuilder_init_$Create$();
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'kotlinx.serialization.json.JsonLiteral.toString.<anonymous>' call
      printQuoted(this_0, this.c10_1);
      tmp = this_0.toString();
    } else {
      tmp = this.c10_1;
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
    if (!(this.a10_1 === other.a10_1))
      return false;
    if (!(this.c10_1 === other.c10_1))
      return false;
    return true;
  };
  protoOf(JsonLiteral).hashCode = function () {
    var result = getBooleanHashCode(this.a10_1);
    result = imul(31, result) + getStringHashCode(this.c10_1) | 0;
    return result;
  };
  function Companion_2() {
  }
  var Companion_instance_2;
  function Companion_getInstance_6() {
    return Companion_instance_2;
  }
  function JsonArray(content) {
    JsonElement.call(this);
    this.d10_1 = content;
  }
  protoOf(JsonArray).l = function () {
    return this.d10_1.l();
  };
  protoOf(JsonArray).e10 = function (element) {
    return this.d10_1.n1(element);
  };
  protoOf(JsonArray).n1 = function (element) {
    if (!(element instanceof JsonElement))
      return false;
    return this.e10(element instanceof JsonElement ? element : THROW_CCE());
  };
  protoOf(JsonArray).f10 = function (elements) {
    return this.d10_1.o1(elements);
  };
  protoOf(JsonArray).o1 = function (elements) {
    return this.f10(elements);
  };
  protoOf(JsonArray).n = function (index) {
    return this.d10_1.n(index);
  };
  protoOf(JsonArray).g10 = function (element) {
    return this.d10_1.p1(element);
  };
  protoOf(JsonArray).p1 = function (element) {
    if (!(element instanceof JsonElement))
      return -1;
    return this.g10(element instanceof JsonElement ? element : THROW_CCE());
  };
  protoOf(JsonArray).o = function () {
    return this.d10_1.o();
  };
  protoOf(JsonArray).i = function () {
    return this.d10_1.i();
  };
  protoOf(JsonArray).h10 = function (element) {
    return this.d10_1.q1(element);
  };
  protoOf(JsonArray).q1 = function (element) {
    if (!(element instanceof JsonElement))
      return -1;
    return this.h10(element instanceof JsonElement ? element : THROW_CCE());
  };
  protoOf(JsonArray).r1 = function () {
    return this.d10_1.r1();
  };
  protoOf(JsonArray).s1 = function (index) {
    return this.d10_1.s1(index);
  };
  protoOf(JsonArray).t1 = function (fromIndex, toIndex) {
    return this.d10_1.t1(fromIndex, toIndex);
  };
  protoOf(JsonArray).equals = function (other) {
    return equals(this.d10_1, other);
  };
  protoOf(JsonArray).hashCode = function () {
    return hashCode(this.d10_1);
  };
  protoOf(JsonArray).toString = function () {
    return joinToString(this.d10_1, ',', '[', ']');
  };
  function get_booleanOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    return toBooleanStrictOrNull_0(_this__u8e3s4.xz());
  }
  function get_int(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    // Inline function 'kotlinx.serialization.json.mapExceptions' call
    var tmp;
    try {
      // Inline function 'kotlinx.serialization.json.<get-int>.<anonymous>' call
      tmp = (new StringJsonLexer(_this__u8e3s4.xz())).i10();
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
      throw NumberFormatException_init_$Create$(_this__u8e3s4.xz() + ' is not an Int');
    return result.y();
  }
  function get_long(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    // Inline function 'kotlinx.serialization.json.mapExceptions' call
    var tmp;
    try {
      // Inline function 'kotlinx.serialization.json.<get-long>.<anonymous>' call
      tmp = (new StringJsonLexer(_this__u8e3s4.xz())).i10();
    } catch ($p) {
      var tmp_0;
      if ($p instanceof JsonDecodingException) {
        var e = $p;
        throw NumberFormatException_init_$Create$(e.message);
      } else {
        throw $p;
      }
    }
    return tmp;
  }
  function get_float(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    // Inline function 'kotlin.text.toFloat' call
    var this_0 = _this__u8e3s4.xz();
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return toDouble(this_0);
  }
  function get_double(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    return toDouble(_this__u8e3s4.xz());
  }
  function get_contentOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    var tmp;
    if (_this__u8e3s4 instanceof JsonNull) {
      tmp = null;
    } else {
      tmp = _this__u8e3s4.xz();
    }
    return tmp;
  }
  var properties_initialized_JsonElement_kt_abxy8s;
  function _init_properties_JsonElement_kt__7cbdc2() {
    if (!properties_initialized_JsonElement_kt_abxy8s) {
      properties_initialized_JsonElement_kt_abxy8s = true;
      jsonUnquotedLiteralDescriptor = InlinePrimitiveDescriptor('kotlinx.serialization.json.JsonUnquotedLiteral', serializer(StringCompanionObject_instance));
    }
  }
  function JsonElementSerializer$descriptor$lambda($this$buildSerialDescriptor) {
    $this$buildSerialDescriptor.jg('JsonPrimitive', defer(JsonElementSerializer$descriptor$lambda$lambda));
    $this$buildSerialDescriptor.jg('JsonNull', defer(JsonElementSerializer$descriptor$lambda$lambda_0));
    $this$buildSerialDescriptor.jg('JsonLiteral', defer(JsonElementSerializer$descriptor$lambda$lambda_1));
    $this$buildSerialDescriptor.jg('JsonObject', defer(JsonElementSerializer$descriptor$lambda$lambda_2));
    $this$buildSerialDescriptor.jg('JsonArray', defer(JsonElementSerializer$descriptor$lambda$lambda_3));
    return Unit_instance;
  }
  function JsonElementSerializer$descriptor$lambda$lambda() {
    return JsonPrimitiveSerializer_getInstance().j10_1;
  }
  function JsonElementSerializer$descriptor$lambda$lambda_0() {
    return JsonNullSerializer_getInstance().k10_1;
  }
  function JsonElementSerializer$descriptor$lambda$lambda_1() {
    return JsonLiteralSerializer_getInstance().l10_1;
  }
  function JsonElementSerializer$descriptor$lambda$lambda_2() {
    return JsonObjectSerializer_getInstance().m10_1;
  }
  function JsonElementSerializer$descriptor$lambda$lambda_3() {
    return JsonArraySerializer_getInstance().n10_1;
  }
  function JsonElementSerializer() {
    JsonElementSerializer_instance = this;
    var tmp = this;
    var tmp_0 = SEALED_getInstance();
    tmp.o10_1 = buildSerialDescriptor('kotlinx.serialization.json.JsonElement', tmp_0, [], JsonElementSerializer$descriptor$lambda);
  }
  protoOf(JsonElementSerializer).qf = function () {
    return this.o10_1;
  };
  protoOf(JsonElementSerializer).p10 = function (encoder, value) {
    verify(encoder);
    if (value instanceof JsonPrimitive) {
      encoder.ik(JsonPrimitiveSerializer_getInstance(), value);
    } else {
      if (value instanceof JsonObject) {
        encoder.ik(JsonObjectSerializer_getInstance(), value);
      } else {
        if (value instanceof JsonArray) {
          encoder.ik(JsonArraySerializer_getInstance(), value);
        }
      }
    }
  };
  protoOf(JsonElementSerializer).rf = function (encoder, value) {
    return this.p10(encoder, value instanceof JsonElement ? value : THROW_CCE());
  };
  protoOf(JsonElementSerializer).sf = function (decoder) {
    var input = asJsonDecoder(decoder);
    return input.sz();
  };
  var JsonElementSerializer_instance;
  function JsonElementSerializer_getInstance() {
    if (JsonElementSerializer_instance == null)
      new JsonElementSerializer();
    return JsonElementSerializer_instance;
  }
  function JsonObjectDescriptor() {
    JsonObjectDescriptor_instance = this;
    this.q10_1 = MapSerializer(serializer(StringCompanionObject_instance), JsonElementSerializer_getInstance()).qf();
    this.r10_1 = 'kotlinx.serialization.json.JsonObject';
  }
  protoOf(JsonObjectDescriptor).ah = function () {
    return this.q10_1.ah();
  };
  protoOf(JsonObjectDescriptor).zg = function () {
    return this.q10_1.zg();
  };
  protoOf(JsonObjectDescriptor).yg = function () {
    return this.q10_1.yg();
  };
  protoOf(JsonObjectDescriptor).rg = function () {
    return this.q10_1.rg();
  };
  protoOf(JsonObjectDescriptor).xg = function () {
    return this.q10_1.xg();
  };
  protoOf(JsonObjectDescriptor).dh = function (index) {
    return this.q10_1.dh(index);
  };
  protoOf(JsonObjectDescriptor).eh = function (index) {
    return this.q10_1.eh(index);
  };
  protoOf(JsonObjectDescriptor).ch = function (name) {
    return this.q10_1.ch(name);
  };
  protoOf(JsonObjectDescriptor).bh = function (index) {
    return this.q10_1.bh(index);
  };
  protoOf(JsonObjectDescriptor).fh = function (index) {
    return this.q10_1.fh(index);
  };
  protoOf(JsonObjectDescriptor).ng = function () {
    return this.r10_1;
  };
  var JsonObjectDescriptor_instance;
  function JsonObjectDescriptor_getInstance() {
    if (JsonObjectDescriptor_instance == null)
      new JsonObjectDescriptor();
    return JsonObjectDescriptor_instance;
  }
  function JsonObjectSerializer() {
    JsonObjectSerializer_instance = this;
    this.m10_1 = JsonObjectDescriptor_getInstance();
  }
  protoOf(JsonObjectSerializer).qf = function () {
    return this.m10_1;
  };
  protoOf(JsonObjectSerializer).s10 = function (encoder, value) {
    verify(encoder);
    MapSerializer(serializer(StringCompanionObject_instance), JsonElementSerializer_getInstance()).rf(encoder, value);
  };
  protoOf(JsonObjectSerializer).rf = function (encoder, value) {
    return this.s10(encoder, value instanceof JsonObject ? value : THROW_CCE());
  };
  protoOf(JsonObjectSerializer).sf = function (decoder) {
    verify_0(decoder);
    return new JsonObject(MapSerializer(serializer(StringCompanionObject_instance), JsonElementSerializer_getInstance()).sf(decoder));
  };
  var JsonObjectSerializer_instance;
  function JsonObjectSerializer_getInstance() {
    if (JsonObjectSerializer_instance == null)
      new JsonObjectSerializer();
    return JsonObjectSerializer_instance;
  }
  function JsonPrimitiveSerializer() {
    JsonPrimitiveSerializer_instance = this;
    this.j10_1 = buildSerialDescriptor('kotlinx.serialization.json.JsonPrimitive', STRING_getInstance(), []);
  }
  protoOf(JsonPrimitiveSerializer).qf = function () {
    return this.j10_1;
  };
  protoOf(JsonPrimitiveSerializer).t10 = function (encoder, value) {
    verify(encoder);
    var tmp;
    if (value instanceof JsonNull) {
      encoder.ik(JsonNullSerializer_getInstance(), JsonNull_getInstance());
      tmp = Unit_instance;
    } else {
      var tmp_0 = JsonLiteralSerializer_getInstance();
      encoder.ik(tmp_0, value instanceof JsonLiteral ? value : THROW_CCE());
      tmp = Unit_instance;
    }
    return tmp;
  };
  protoOf(JsonPrimitiveSerializer).rf = function (encoder, value) {
    return this.t10(encoder, value instanceof JsonPrimitive ? value : THROW_CCE());
  };
  protoOf(JsonPrimitiveSerializer).sf = function (decoder) {
    var result = asJsonDecoder(decoder).sz();
    if (!(result instanceof JsonPrimitive))
      throw JsonDecodingException_0(-1, 'Unexpected JSON element, expected JsonPrimitive, had ' + toString(getKClassFromExpression(result)), toString(result));
    return result;
  };
  var JsonPrimitiveSerializer_instance;
  function JsonPrimitiveSerializer_getInstance() {
    if (JsonPrimitiveSerializer_instance == null)
      new JsonPrimitiveSerializer();
    return JsonPrimitiveSerializer_instance;
  }
  function JsonArrayDescriptor() {
    JsonArrayDescriptor_instance = this;
    this.u10_1 = ListSerializer(JsonElementSerializer_getInstance()).qf();
    this.v10_1 = 'kotlinx.serialization.json.JsonArray';
  }
  protoOf(JsonArrayDescriptor).ah = function () {
    return this.u10_1.ah();
  };
  protoOf(JsonArrayDescriptor).zg = function () {
    return this.u10_1.zg();
  };
  protoOf(JsonArrayDescriptor).yg = function () {
    return this.u10_1.yg();
  };
  protoOf(JsonArrayDescriptor).rg = function () {
    return this.u10_1.rg();
  };
  protoOf(JsonArrayDescriptor).xg = function () {
    return this.u10_1.xg();
  };
  protoOf(JsonArrayDescriptor).dh = function (index) {
    return this.u10_1.dh(index);
  };
  protoOf(JsonArrayDescriptor).eh = function (index) {
    return this.u10_1.eh(index);
  };
  protoOf(JsonArrayDescriptor).ch = function (name) {
    return this.u10_1.ch(name);
  };
  protoOf(JsonArrayDescriptor).bh = function (index) {
    return this.u10_1.bh(index);
  };
  protoOf(JsonArrayDescriptor).fh = function (index) {
    return this.u10_1.fh(index);
  };
  protoOf(JsonArrayDescriptor).ng = function () {
    return this.v10_1;
  };
  var JsonArrayDescriptor_instance;
  function JsonArrayDescriptor_getInstance() {
    if (JsonArrayDescriptor_instance == null)
      new JsonArrayDescriptor();
    return JsonArrayDescriptor_instance;
  }
  function JsonArraySerializer() {
    JsonArraySerializer_instance = this;
    this.n10_1 = JsonArrayDescriptor_getInstance();
  }
  protoOf(JsonArraySerializer).qf = function () {
    return this.n10_1;
  };
  protoOf(JsonArraySerializer).w10 = function (encoder, value) {
    verify(encoder);
    ListSerializer(JsonElementSerializer_getInstance()).rf(encoder, value);
  };
  protoOf(JsonArraySerializer).rf = function (encoder, value) {
    return this.w10(encoder, value instanceof JsonArray ? value : THROW_CCE());
  };
  protoOf(JsonArraySerializer).sf = function (decoder) {
    verify_0(decoder);
    return new JsonArray(ListSerializer(JsonElementSerializer_getInstance()).sf(decoder));
  };
  var JsonArraySerializer_instance;
  function JsonArraySerializer_getInstance() {
    if (JsonArraySerializer_instance == null)
      new JsonArraySerializer();
    return JsonArraySerializer_instance;
  }
  function defer(deferred) {
    return new defer$1(deferred);
  }
  function JsonNullSerializer() {
    JsonNullSerializer_instance = this;
    this.k10_1 = buildSerialDescriptor('kotlinx.serialization.json.JsonNull', ENUM_getInstance(), []);
  }
  protoOf(JsonNullSerializer).qf = function () {
    return this.k10_1;
  };
  protoOf(JsonNullSerializer).x10 = function (encoder, value) {
    verify(encoder);
    encoder.lj();
  };
  protoOf(JsonNullSerializer).rf = function (encoder, value) {
    return this.x10(encoder, value instanceof JsonNull ? value : THROW_CCE());
  };
  protoOf(JsonNullSerializer).sf = function (decoder) {
    verify_0(decoder);
    if (decoder.bi()) {
      throw new JsonDecodingException("Expected 'null' literal");
    }
    decoder.ci();
    return JsonNull_getInstance();
  };
  var JsonNullSerializer_instance;
  function JsonNullSerializer_getInstance() {
    if (JsonNullSerializer_instance == null)
      new JsonNullSerializer();
    return JsonNullSerializer_instance;
  }
  function JsonLiteralSerializer() {
    JsonLiteralSerializer_instance = this;
    this.l10_1 = PrimitiveSerialDescriptor('kotlinx.serialization.json.JsonLiteral', STRING_getInstance());
  }
  protoOf(JsonLiteralSerializer).qf = function () {
    return this.l10_1;
  };
  protoOf(JsonLiteralSerializer).y10 = function (encoder, value) {
    verify(encoder);
    if (value.a10_1) {
      return encoder.uj(value.c10_1);
    }
    if (!(value.b10_1 == null)) {
      return encoder.wj(value.b10_1).uj(value.c10_1);
    }
    var tmp0_safe_receiver = toLongOrNull(value.c10_1);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      return encoder.qj(tmp0_safe_receiver);
    }
    var tmp1_safe_receiver = toULongOrNull(value.c10_1);
    var tmp = tmp1_safe_receiver;
    if ((tmp == null ? null : new ULong(tmp)) == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      var tmp_0 = tmp1_safe_receiver;
      // Inline function 'kotlin.contracts.contract' call
      var it = (tmp_0 == null ? null : new ULong(tmp_0)).ye_1;
      var tmp_1 = encoder.wj(serializer_0(Companion_getInstance()).qf());
      // Inline function 'kotlin.ULong.toLong' call
      var tmp$ret$1 = _ULong___get_data__impl__fggpzb(it);
      tmp_1.qj(tmp$ret$1);
      return Unit_instance;
    }
    var tmp2_safe_receiver = toDoubleOrNull(value.c10_1);
    if (tmp2_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      return encoder.sj(tmp2_safe_receiver);
    }
    var tmp3_safe_receiver = toBooleanStrictOrNull(value.c10_1);
    if (tmp3_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      return encoder.mj(tmp3_safe_receiver);
    }
    encoder.uj(value.c10_1);
  };
  protoOf(JsonLiteralSerializer).rf = function (encoder, value) {
    return this.y10(encoder, value instanceof JsonLiteral ? value : THROW_CCE());
  };
  protoOf(JsonLiteralSerializer).sf = function (decoder) {
    var result = asJsonDecoder(decoder).sz();
    if (!(result instanceof JsonLiteral))
      throw JsonDecodingException_0(-1, 'Unexpected JSON element, expected JsonLiteral, had ' + toString(getKClassFromExpression(result)), toString(result));
    return result;
  };
  var JsonLiteralSerializer_instance;
  function JsonLiteralSerializer_getInstance() {
    if (JsonLiteralSerializer_instance == null)
      new JsonLiteralSerializer();
    return JsonLiteralSerializer_instance;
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
  function _get_original__l7ku1m($this) {
    // Inline function 'kotlin.getValue' call
    var this_0 = $this.z10_1;
    original$factory();
    return this_0.v1();
  }
  function defer$1($deferred) {
    this.z10_1 = lazy_0($deferred);
  }
  protoOf(defer$1).ng = function () {
    return _get_original__l7ku1m(this).ng();
  };
  protoOf(defer$1).xg = function () {
    return _get_original__l7ku1m(this).xg();
  };
  protoOf(defer$1).zg = function () {
    return _get_original__l7ku1m(this).zg();
  };
  protoOf(defer$1).bh = function (index) {
    return _get_original__l7ku1m(this).bh(index);
  };
  protoOf(defer$1).ch = function (name) {
    return _get_original__l7ku1m(this).ch(name);
  };
  protoOf(defer$1).dh = function (index) {
    return _get_original__l7ku1m(this).dh(index);
  };
  protoOf(defer$1).eh = function (index) {
    return _get_original__l7ku1m(this).eh(index);
  };
  protoOf(defer$1).fh = function (index) {
    return _get_original__l7ku1m(this).fh(index);
  };
  function original$factory() {
    return getPropertyCallableRef('original', 1, KProperty1, function (receiver) {
      return _get_original__l7ku1m(receiver);
    }, null);
  }
  function JsonEncoder() {
  }
  function Composer(writer) {
    this.a11_1 = writer;
    this.b11_1 = true;
  }
  protoOf(Composer).c11 = function () {
    this.b11_1 = true;
  };
  protoOf(Composer).d11 = function () {
    return Unit_instance;
  };
  protoOf(Composer).e11 = function () {
    this.b11_1 = false;
  };
  protoOf(Composer).f11 = function () {
    this.b11_1 = false;
  };
  protoOf(Composer).g11 = function () {
    return Unit_instance;
  };
  protoOf(Composer).h11 = function (v) {
    return this.a11_1.i11(v);
  };
  protoOf(Composer).j11 = function (v) {
    return this.a11_1.k11(v);
  };
  protoOf(Composer).l11 = function (v) {
    return this.a11_1.k11(v.toString());
  };
  protoOf(Composer).m11 = function (v) {
    return this.a11_1.k11(v.toString());
  };
  protoOf(Composer).n11 = function (v) {
    return this.a11_1.o11(toLong(v));
  };
  protoOf(Composer).p11 = function (v) {
    return this.a11_1.o11(toLong(v));
  };
  protoOf(Composer).q11 = function (v) {
    return this.a11_1.o11(toLong(v));
  };
  protoOf(Composer).r11 = function (v) {
    return this.a11_1.o11(v);
  };
  protoOf(Composer).s11 = function (v) {
    return this.a11_1.k11(v.toString());
  };
  protoOf(Composer).t11 = function (value) {
    return this.a11_1.u11(value);
  };
  function Composer_0(sb, json) {
    return json.ox_1.fz_1 ? new ComposerWithPrettyPrint(sb, json) : new Composer(sb);
  }
  function ComposerForUnsignedNumbers(writer, forceQuoting) {
    Composer.call(this, writer);
    this.x11_1 = forceQuoting;
  }
  protoOf(ComposerForUnsignedNumbers).q11 = function (v) {
    if (this.x11_1) {
      // Inline function 'kotlin.toUInt' call
      var tmp$ret$0 = _UInt___init__impl__l7qpdl(v);
      this.t11(UInt__toString_impl_dbgl21(tmp$ret$0));
    } else {
      // Inline function 'kotlin.toUInt' call
      var tmp$ret$1 = _UInt___init__impl__l7qpdl(v);
      this.j11(UInt__toString_impl_dbgl21(tmp$ret$1));
    }
  };
  protoOf(ComposerForUnsignedNumbers).r11 = function (v) {
    if (this.x11_1) {
      // Inline function 'kotlin.toULong' call
      var tmp$ret$0 = _ULong___init__impl__c78o9k(v);
      this.t11(ULong__toString_impl_f9au7k(tmp$ret$0));
    } else {
      // Inline function 'kotlin.toULong' call
      var tmp$ret$1 = _ULong___init__impl__c78o9k(v);
      this.j11(ULong__toString_impl_f9au7k(tmp$ret$1));
    }
  };
  protoOf(ComposerForUnsignedNumbers).n11 = function (v) {
    if (this.x11_1) {
      // Inline function 'kotlin.toUByte' call
      var tmp$ret$0 = _UByte___init__impl__g9hnc4(v);
      this.t11(UByte__toString_impl_v72jg(tmp$ret$0));
    } else {
      // Inline function 'kotlin.toUByte' call
      var tmp$ret$1 = _UByte___init__impl__g9hnc4(v);
      this.j11(UByte__toString_impl_v72jg(tmp$ret$1));
    }
  };
  protoOf(ComposerForUnsignedNumbers).p11 = function (v) {
    if (this.x11_1) {
      // Inline function 'kotlin.toUShort' call
      var tmp$ret$0 = _UShort___init__impl__jigrne(v);
      this.t11(UShort__toString_impl_edaoee(tmp$ret$0));
    } else {
      // Inline function 'kotlin.toUShort' call
      var tmp$ret$1 = _UShort___init__impl__jigrne(v);
      this.j11(UShort__toString_impl_edaoee(tmp$ret$1));
    }
  };
  function ComposerForUnquotedLiterals(writer, forceQuoting) {
    Composer.call(this, writer);
    this.a12_1 = forceQuoting;
  }
  protoOf(ComposerForUnquotedLiterals).t11 = function (value) {
    if (this.a12_1) {
      protoOf(Composer).t11.call(this, value);
    } else {
      protoOf(Composer).j11.call(this, value);
    }
  };
  function ComposerWithPrettyPrint(writer, json) {
    Composer.call(this, writer);
    this.d12_1 = json;
    this.e12_1 = 0;
  }
  protoOf(ComposerWithPrettyPrint).c11 = function () {
    this.b11_1 = true;
    this.e12_1 = this.e12_1 + 1 | 0;
  };
  protoOf(ComposerWithPrettyPrint).d11 = function () {
    this.e12_1 = this.e12_1 - 1 | 0;
  };
  protoOf(ComposerWithPrettyPrint).e11 = function () {
    this.b11_1 = false;
    this.j11('\n');
    // Inline function 'kotlin.repeat' call
    var times = this.e12_1;
    // Inline function 'kotlin.contracts.contract' call
    var inductionVariable = 0;
    if (inductionVariable < times)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlinx.serialization.json.internal.ComposerWithPrettyPrint.nextItem.<anonymous>' call
        this.j11(this.d12_1.ox_1.hz_1);
      }
       while (inductionVariable < times);
  };
  protoOf(ComposerWithPrettyPrint).f11 = function () {
    if (this.b11_1)
      this.b11_1 = false;
    else {
      this.e11();
    }
  };
  protoOf(ComposerWithPrettyPrint).g11 = function () {
    this.h11(_Char___init__impl__6a9atx(32));
  };
  function readIfAbsent($this, descriptor, index) {
    $this.g12_1 = (!descriptor.fh(index) && descriptor.eh(index).rg());
    return $this.g12_1;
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
    tmp.f12_1 = new ElementMarker(descriptor, JsonElementMarker$readIfAbsent$ref(this));
    this.g12_1 = false;
  }
  protoOf(JsonElementMarker).h12 = function (index) {
    this.f12_1.xn(index);
  };
  protoOf(JsonElementMarker).i12 = function () {
    return this.f12_1.yn();
  };
  function invalidTrailingComma(_this__u8e3s4, entity) {
    entity = entity === VOID ? 'object' : entity;
    _this__u8e3s4.j12('Trailing comma before the end of JSON ' + entity, _this__u8e3s4.ey_1 - 1 | 0, "Trailing commas are non-complaint JSON and not allowed by default. Use 'allowTrailingCommas = true' in 'Json {}' builder to support them.");
  }
  function throwInvalidFloatingPointDecoded(_this__u8e3s4, result) {
    _this__u8e3s4.k12('Unexpected special floating-point value ' + toString(result) + '. By default, ' + 'non-finite floating point values are prohibited because they do not conform JSON specification', VOID, "It is possible to deserialize them using 'JsonBuilder.allowSpecialFloatingPointValues = true'");
  }
  function JsonEncodingException(message) {
    JsonException.call(this, message);
    captureStack(this, JsonEncodingException);
  }
  function InvalidKeyKindException(keyDescriptor) {
    return new JsonEncodingException("Value of type '" + keyDescriptor.ng() + "' can't be used in JSON as a key in the map. " + ("It should have either primitive or enum kind, but its kind is '" + keyDescriptor.xg().toString() + "'.\n") + "Use 'allowStructuredMapKeys = true' in 'Json {}' builder to convert such maps to [key1, value1, key2, value2,...] arrays.");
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
    var index = _this__u8e3s4.ch(name);
    if (!(index === -3))
      return index;
    if (!json.ox_1.mz_1)
      return index;
    return getJsonNameIndexSlowPath(_this__u8e3s4, json, name);
  }
  function getJsonNameIndexOrThrow(_this__u8e3s4, json, name, suffix) {
    suffix = suffix === VOID ? '' : suffix;
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var index = getJsonNameIndex(_this__u8e3s4, json, name);
    if (index === -3)
      throw SerializationException_init_$Create$(_this__u8e3s4.ng() + " does not contain element with name '" + name + "'" + suffix);
    return index;
  }
  function getJsonElementName(_this__u8e3s4, json, index) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var strategy = namingStrategy(_this__u8e3s4, json);
    return strategy == null ? _this__u8e3s4.bh(index) : serializationNamesIndices(_this__u8e3s4, json, strategy)[index];
  }
  function namingStrategy(_this__u8e3s4, json) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    return equals(_this__u8e3s4.xg(), CLASS_getInstance()) ? json.ox_1.nz_1 : null;
  }
  function deserializationNamesMap(_this__u8e3s4, descriptor) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var tmp = get_schemaCache(_this__u8e3s4);
    var tmp_0 = get_JsonDeserializationNamesKey();
    return tmp.m12(descriptor, tmp_0, deserializationNamesMap$lambda(descriptor, _this__u8e3s4));
  }
  function decodeCaseInsensitive(_this__u8e3s4, descriptor) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    return _this__u8e3s4.ox_1.oz_1 && equals(descriptor.xg(), ENUM_getInstance());
  }
  function getJsonNameIndexSlowPath(_this__u8e3s4, json, name) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var tmp0_elvis_lhs = deserializationNamesMap(json, _this__u8e3s4).y1(name);
    return tmp0_elvis_lhs == null ? -3 : tmp0_elvis_lhs;
  }
  function serializationNamesIndices(_this__u8e3s4, json, strategy) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var tmp = get_schemaCache(json);
    var tmp_0 = get_JsonSerializationNamesKey();
    return tmp.m12(_this__u8e3s4, tmp_0, serializationNamesIndices$lambda(_this__u8e3s4, strategy));
  }
  function buildDeserializationNamesMap(_this__u8e3s4, json) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    // Inline function 'kotlin.collections.mutableMapOf' call
    var builder = LinkedHashMap_init_$Create$();
    var useLowercaseEnums = decodeCaseInsensitive(json, _this__u8e3s4);
    var strategyForClasses = namingStrategy(_this__u8e3s4, json);
    var inductionVariable = 0;
    var last = _this__u8e3s4.zg();
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.filterIsInstance' call
        // Inline function 'kotlin.collections.filterIsInstanceTo' call
        var this_0 = _this__u8e3s4.dh(i);
        var destination = ArrayList_init_$Create$();
        var tmp0_iterator = this_0.i();
        while (tmp0_iterator.j()) {
          var element = tmp0_iterator.k();
          if (element instanceof JsonNames) {
            destination.d(element);
          }
        }
        var tmp1_safe_receiver = singleOrNull(destination);
        var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.n12_1;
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
          tmp_0 = _this__u8e3s4.bh(i).toLowerCase();
        } else if (!(strategyForClasses == null)) {
          tmp_0 = strategyForClasses.o12(_this__u8e3s4, i, _this__u8e3s4.bh(i));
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
    var entity = equals($this_buildDeserializationNamesMap.xg(), ENUM_getInstance()) ? 'enum value' : 'property';
    // Inline function 'kotlin.collections.contains' call
    // Inline function 'kotlin.collections.containsKey' call
    if ((isInterface(_this__u8e3s4, KtMap) ? _this__u8e3s4 : THROW_CCE()).w1(name)) {
      throw new JsonException("The suggested name '" + name + "' for " + entity + ' ' + $this_buildDeserializationNamesMap.bh(index) + ' is already one of the names for ' + entity + ' ' + ($this_buildDeserializationNamesMap.bh(getValue(_this__u8e3s4, name)) + ' in ' + toString($this_buildDeserializationNamesMap)));
    }
    // Inline function 'kotlin.collections.set' call
    _this__u8e3s4.c2(name, index);
  }
  function deserializationNamesMap$lambda($descriptor, $this_deserializationNamesMap) {
    return function () {
      return buildDeserializationNamesMap($descriptor, $this_deserializationNamesMap);
    };
  }
  function serializationNamesIndices$lambda($this_serializationNamesIndices, $strategy) {
    return function () {
      var tmp = 0;
      var tmp_0 = $this_serializationNamesIndices.zg();
      // Inline function 'kotlin.arrayOfNulls' call
      var tmp_1 = fillArrayVal(Array(tmp_0), null);
      while (tmp < tmp_0) {
        var tmp_2 = tmp;
        var baseName = $this_serializationNamesIndices.bh(tmp_2);
        tmp_1[tmp_2] = $strategy.o12($this_serializationNamesIndices, tmp_2, baseName);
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
    var newSize = imul($this.r12_1, 2);
    $this.p12_1 = copyOf($this.p12_1, newSize);
    $this.q12_1 = copyOf_0($this.q12_1, newSize);
  }
  function JsonPath() {
    var tmp = this;
    // Inline function 'kotlin.arrayOfNulls' call
    tmp.p12_1 = fillArrayVal(Array(8), null);
    var tmp_0 = this;
    var tmp_1 = 0;
    var tmp_2 = new Int32Array(8);
    while (tmp_1 < 8) {
      tmp_2[tmp_1] = -1;
      tmp_1 = tmp_1 + 1 | 0;
    }
    tmp_0.q12_1 = tmp_2;
    this.r12_1 = -1;
  }
  protoOf(JsonPath).s12 = function (sd) {
    this.r12_1 = this.r12_1 + 1 | 0;
    var depth = this.r12_1;
    if (depth === this.p12_1.length) {
      resize(this);
    }
    this.p12_1[depth] = sd;
  };
  protoOf(JsonPath).t12 = function (index) {
    this.q12_1[this.r12_1] = index;
  };
  protoOf(JsonPath).u12 = function (key) {
    var tmp;
    if (!(this.q12_1[this.r12_1] === -2)) {
      this.r12_1 = this.r12_1 + 1 | 0;
      tmp = this.r12_1 === this.p12_1.length;
    } else {
      tmp = false;
    }
    if (tmp) {
      resize(this);
    }
    this.p12_1[this.r12_1] = key;
    this.q12_1[this.r12_1] = -2;
  };
  protoOf(JsonPath).v12 = function () {
    if (this.q12_1[this.r12_1] === -2) {
      this.p12_1[this.r12_1] = Tombstone_instance;
    }
  };
  protoOf(JsonPath).w12 = function () {
    var depth = this.r12_1;
    if (this.q12_1[depth] === -2) {
      this.q12_1[depth] = -1;
      this.r12_1 = this.r12_1 - 1 | 0;
    }
    if (!(this.r12_1 === -1)) {
      this.r12_1 = this.r12_1 - 1 | 0;
    }
  };
  protoOf(JsonPath).x12 = function () {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder_init_$Create$();
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'kotlinx.serialization.json.internal.JsonPath.getPath.<anonymous>' call
    this_0.z7('$');
    // Inline function 'kotlin.repeat' call
    var times = this.r12_1 + 1 | 0;
    // Inline function 'kotlin.contracts.contract' call
    var inductionVariable = 0;
    if (inductionVariable < times)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlinx.serialization.json.internal.JsonPath.getPath.<anonymous>.<anonymous>' call
        var element = this.p12_1[index];
        if (!(element == null) ? isInterface(element, SerialDescriptor) : false) {
          if (equals(element.xg(), LIST_getInstance())) {
            if (!(this.q12_1[index] === -1)) {
              this_0.z7('[');
              this_0.ha(this.q12_1[index]);
              this_0.z7(']');
            }
          } else {
            var idx = this.q12_1[index];
            if (idx >= 0) {
              this_0.z7('.');
              this_0.z7(element.bh(idx));
            }
          }
        } else {
          if (!(element === Tombstone_instance)) {
            this_0.z7('[');
            this_0.z7("'");
            this_0.y7(element);
            this_0.z7("'");
            this_0.z7(']');
          }
        }
      }
       while (inductionVariable < times);
    return this_0.toString();
  };
  protoOf(JsonPath).toString = function () {
    return this.x12();
  };
  function encodeByWriter(json, writer, serializer, value) {
    var tmp = WriteMode_OBJ_getInstance();
    // Inline function 'kotlin.arrayOfNulls' call
    var size = get_entries().l();
    var tmp$ret$0 = fillArrayVal(Array(size), null);
    var encoder = StreamingJsonEncoder_init_$Create$(writer, json, tmp, tmp$ret$0);
    encoder.ik(serializer, value);
  }
  function readObject($this) {
    // Inline function 'kotlinx.serialization.json.internal.JsonTreeReader.readObjectImpl' call
    var lastToken = $this.g13_1.k13(6);
    if ($this.g13_1.l13() === 4) {
      $this.g13_1.k12('Unexpected leading comma');
    }
    // Inline function 'kotlin.collections.linkedMapOf' call
    var result = LinkedHashMap_init_$Create$();
    $l$loop: while ($this.g13_1.m13()) {
      var key = $this.h13_1 ? $this.g13_1.o13() : $this.g13_1.n13();
      $this.g13_1.k13(5);
      // Inline function 'kotlinx.serialization.json.internal.JsonTreeReader.readObject.<anonymous>' call
      var element = $this.p13();
      // Inline function 'kotlin.collections.set' call
      result.c2(key, element);
      lastToken = $this.g13_1.q13();
      var tmp0_subject = lastToken;
      if (tmp0_subject !== 4)
        if (tmp0_subject === 7)
          break $l$loop;
        else {
          $this.g13_1.k12('Expected end of the object or comma');
        }
    }
    if (lastToken === 6) {
      $this.g13_1.k13(7);
    } else if (lastToken === 4) {
      if (!$this.i13_1) {
        invalidTrailingComma($this.g13_1);
      }
      $this.g13_1.k13(7);
    }
    return new JsonObject(result);
  }
  function readObject_0(_this__u8e3s4, $this, $completion) {
    var tmp = new $readObjectCOROUTINE$0($this, _this__u8e3s4, $completion);
    tmp.l8_1 = Unit_instance;
    tmp.m8_1 = null;
    return tmp.r8();
  }
  function readArray($this) {
    var lastToken = $this.g13_1.q13();
    if ($this.g13_1.l13() === 4) {
      $this.g13_1.k12('Unexpected leading comma');
    }
    // Inline function 'kotlin.collections.arrayListOf' call
    var result = ArrayList_init_$Create$();
    while ($this.g13_1.m13()) {
      var element = $this.p13();
      result.d(element);
      lastToken = $this.g13_1.q13();
      if (!(lastToken === 4)) {
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.require' call
        var this_0 = $this.g13_1;
        var condition = lastToken === 9;
        var position = this_0.ey_1;
        if (!condition) {
          // Inline function 'kotlinx.serialization.json.internal.JsonTreeReader.readArray.<anonymous>' call
          var tmp$ret$1 = 'Expected end of the array or comma';
          this_0.k12(tmp$ret$1, position);
        }
      }
    }
    if (lastToken === 8) {
      $this.g13_1.k13(9);
    } else if (lastToken === 4) {
      if (!$this.i13_1) {
        invalidTrailingComma($this.g13_1, 'array');
      }
      $this.g13_1.k13(9);
    }
    return new JsonArray(result);
  }
  function readValue($this, isString) {
    var tmp;
    if ($this.h13_1 || !isString) {
      tmp = $this.g13_1.o13();
    } else {
      tmp = $this.g13_1.n13();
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
    this.n14_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(JsonTreeReader$readDeepRecursive$slambda).s14 = function ($this$$receiver, it, $completion) {
    var tmp = this.t14($this$$receiver, it, $completion);
    tmp.l8_1 = Unit_instance;
    tmp.m8_1 = null;
    return tmp.r8();
  };
  protoOf(JsonTreeReader$readDeepRecursive$slambda).x8 = function (p1, p2, $completion) {
    var tmp = p1 instanceof DeepRecursiveScope ? p1 : THROW_CCE();
    return this.s14(tmp, p2 instanceof Unit ? p2 : THROW_CCE(), $completion);
  };
  protoOf(JsonTreeReader$readDeepRecursive$slambda).r8 = function () {
    var suspendResult = this.l8_1;
    $sm: do
      try {
        var tmp = this.j8_1;
        switch (tmp) {
          case 0:
            this.k8_1 = 3;
            this.q14_1 = this.n14_1.g13_1.l13();
            if (this.q14_1 === 1) {
              this.r14_1 = readValue(this.n14_1, true);
              this.j8_1 = 2;
              continue $sm;
            } else {
              if (this.q14_1 === 0) {
                this.r14_1 = readValue(this.n14_1, false);
                this.j8_1 = 2;
                continue $sm;
              } else {
                if (this.q14_1 === 6) {
                  this.j8_1 = 1;
                  suspendResult = readObject_0(this.o14_1, this.n14_1, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                } else {
                  if (this.q14_1 === 8) {
                    this.r14_1 = readArray(this.n14_1);
                    this.j8_1 = 2;
                    continue $sm;
                  } else {
                    var tmp_0 = this;
                    this.n14_1.g13_1.k12("Can't begin reading element, unexpected token");
                  }
                }
              }
            }

            break;
          case 1:
            this.r14_1 = suspendResult;
            this.j8_1 = 2;
            continue $sm;
          case 2:
            return this.r14_1;
          case 3:
            throw this.m8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.k8_1 === 3) {
          throw e;
        } else {
          this.j8_1 = this.k8_1;
          this.m8_1 = e;
        }
      }
     while (true);
  };
  protoOf(JsonTreeReader$readDeepRecursive$slambda).t14 = function ($this$$receiver, it, completion) {
    var i = new JsonTreeReader$readDeepRecursive$slambda(this.n14_1, completion);
    i.o14_1 = $this$$receiver;
    i.p14_1 = it;
    return i;
  };
  function JsonTreeReader$readDeepRecursive$slambda_0(this$0, resultContinuation) {
    var i = new JsonTreeReader$readDeepRecursive$slambda(this$0, resultContinuation);
    var l = function ($this$$receiver, it, $completion) {
      return i.s14($this$$receiver, it, $completion);
    };
    l.$arity = 2;
    return l;
  }
  function $readObjectCOROUTINE$0(_this__u8e3s4, _this__u8e3s4_0, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.z13_1 = _this__u8e3s4;
    this.a14_1 = _this__u8e3s4_0;
  }
  protoOf($readObjectCOROUTINE$0).r8 = function () {
    var suspendResult = this.l8_1;
    $sm: do
      try {
        var tmp = this.j8_1;
        switch (tmp) {
          case 0:
            this.k8_1 = 5;
            var tmp_0 = this;
            tmp_0.b14_1 = this.z13_1;
            this.c14_1 = this.b14_1.g13_1.k13(6);
            if (this.b14_1.g13_1.l13() === 4) {
              this.b14_1.g13_1.k12('Unexpected leading comma');
            }

            var tmp_1 = this;
            tmp_1.d14_1 = LinkedHashMap_init_$Create$();
            this.j8_1 = 1;
            continue $sm;
          case 1:
            if (!this.b14_1.g13_1.m13()) {
              this.j8_1 = 4;
              continue $sm;
            }

            this.e14_1 = this.b14_1.h13_1 ? this.b14_1.g13_1.o13() : this.b14_1.g13_1.n13();
            this.b14_1.g13_1.k13(5);
            this.j8_1 = 2;
            suspendResult = this.a14_1.ld(Unit_instance, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            var element = suspendResult;
            var this_0 = this.d14_1;
            var key = this.e14_1;
            this_0.c2(key, element);
            this.c14_1 = this.b14_1.g13_1.q13();
            var tmp0_subject = this.c14_1;
            if (tmp0_subject === 4) {
              this.j8_1 = 3;
              continue $sm;
            } else {
              if (tmp0_subject === 7) {
                this.j8_1 = 4;
                continue $sm;
              } else {
                this.b14_1.g13_1.k12('Expected end of the object or comma');
              }
            }

            break;
          case 3:
            this.j8_1 = 1;
            continue $sm;
          case 4:
            if (this.c14_1 === 6) {
              this.b14_1.g13_1.k13(7);
            } else if (this.c14_1 === 4) {
              if (!this.b14_1.i13_1) {
                invalidTrailingComma(this.b14_1.g13_1);
              }
              this.b14_1.g13_1.k13(7);
            }

            return new JsonObject(this.d14_1);
          case 5:
            throw this.m8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.k8_1 === 5) {
          throw e;
        } else {
          this.j8_1 = this.k8_1;
          this.m8_1 = e;
        }
      }
     while (true);
  };
  function JsonTreeReader(configuration, lexer) {
    this.g13_1 = lexer;
    this.h13_1 = configuration.dz_1;
    this.i13_1 = configuration.pz_1;
    this.j13_1 = 0;
  }
  protoOf(JsonTreeReader).p13 = function () {
    var token = this.g13_1.l13();
    var tmp;
    if (token === 1) {
      tmp = readValue(this, true);
    } else if (token === 0) {
      tmp = readValue(this, false);
    } else if (token === 6) {
      var tmp_0;
      this.j13_1 = this.j13_1 + 1 | 0;
      if (this.j13_1 === 200) {
        tmp_0 = readDeepRecursive(this);
      } else {
        tmp_0 = readObject(this);
      }
      var result = tmp_0;
      this.j13_1 = this.j13_1 - 1 | 0;
      tmp = result;
    } else if (token === 8) {
      tmp = readArray(this);
    } else {
      this.g13_1.k12('Cannot read Json element because of unexpected ' + tokenDescription(token));
    }
    return tmp;
  };
  function classDiscriminator(_this__u8e3s4, json) {
    var tmp0_iterator = _this__u8e3s4.ah().i();
    while (tmp0_iterator.j()) {
      var annotation = tmp0_iterator.k();
      if (annotation instanceof JsonClassDiscriminator)
        return annotation.u14_1;
    }
    return json.ox_1.kz_1;
  }
  function decodeSerializableValuePolymorphic(_this__u8e3s4, deserializer) {
    var tmp;
    if (!(deserializer instanceof AbstractPolymorphicSerializer)) {
      tmp = true;
    } else {
      tmp = _this__u8e3s4.rz().ox_1.jz_1;
    }
    if (tmp) {
      return deserializer.sf(_this__u8e3s4);
    }
    var discriminator = classDiscriminator(deserializer.qf(), _this__u8e3s4.rz());
    // Inline function 'kotlinx.serialization.json.internal.cast' call
    var value = _this__u8e3s4.sz();
    var descriptor = deserializer.qf();
    if (!(value instanceof JsonObject)) {
      throw JsonDecodingException_1(-1, 'Expected ' + toString(getKClass(JsonObject)) + ' as the serialized body of ' + descriptor.ng() + ', but had ' + toString(getKClassFromExpression(value)));
    }
    var jsonTree = value;
    var tmp0_safe_receiver = jsonTree.wz(discriminator);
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
    return readPolymorphicJson(_this__u8e3s4.rz(), discriminator, jsonTree, actualSerializer);
  }
  function validateIfSealed(serializer, actualSerializer, classDiscriminator) {
    if (!(serializer instanceof SealedClassSerializer))
      return Unit_instance;
    if (jsonCachedSerialNames(actualSerializer.qf()).n1(classDiscriminator)) {
      var baseName = serializer.qf().ng();
      var actualName = actualSerializer.qf().ng();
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
    var kind = descriptor.xg();
    var tmp;
    if (kind instanceof PolymorphicKind) {
      tmp = true;
    } else {
      tmp = equals(kind, CONTEXTUAL_getInstance());
    }
    if (tmp) {
      throw IllegalArgumentException_init_$Create$('Serializer for ' + actualClass.a9() + " can't be registered as a subclass for polymorphic serialization " + ('because its kind ' + kind.toString() + ' is not concrete. To work with multiple hierarchies, register it as a base class.'));
    }
    if ($this.v14_1)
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
      throw IllegalArgumentException_init_$Create$('Serializer for ' + actualClass.a9() + ' of kind ' + kind.toString() + ' cannot be serialized polymorphically with class discriminator.');
    }
  }
  function checkDiscriminatorCollisions($this, descriptor, actualClass) {
    var inductionVariable = 0;
    var last = descriptor.zg();
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var name = descriptor.bh(i);
        if (name === $this.w14_1) {
          throw IllegalArgumentException_init_$Create$('Polymorphic serializer for ' + toString(actualClass) + " has property '" + name + "' that conflicts " + 'with JSON class discriminator. You can either change class discriminator in JsonConfiguration, ' + 'rename property with @SerialName annotation ' + 'or fall back to array polymorphism');
        }
      }
       while (inductionVariable < last);
  }
  function PolymorphismValidator(useArrayPolymorphism, discriminator) {
    this.v14_1 = useArrayPolymorphism;
    this.w14_1 = discriminator;
  }
  protoOf(PolymorphismValidator).ix = function (kClass, provider) {
  };
  protoOf(PolymorphismValidator).lx = function (baseClass, actualClass, actualSerializer) {
    var descriptor = actualSerializer.qf();
    checkKind_0(this, descriptor, actualClass);
    if (!this.v14_1) {
      checkDiscriminatorCollisions(this, descriptor, actualClass);
    }
  };
  protoOf(PolymorphismValidator).mx = function (baseClass, defaultSerializerProvider) {
  };
  protoOf(PolymorphismValidator).nx = function (baseClass, defaultDeserializerProvider) {
  };
  function Key() {
  }
  function DescriptorSchemaCache() {
    this.l12_1 = createMapForCache(16);
  }
  protoOf(DescriptorSchemaCache).x14 = function (descriptor, key, value) {
    // Inline function 'kotlin.collections.set' call
    // Inline function 'kotlin.collections.getOrPut' call
    var this_0 = this.l12_1;
    var value_0 = this_0.y1(descriptor);
    var tmp;
    if (value_0 == null) {
      // Inline function 'kotlinx.serialization.json.internal.DescriptorSchemaCache.set.<anonymous>' call
      var answer = createMapForCache(2);
      this_0.c2(descriptor, answer);
      tmp = answer;
    } else {
      tmp = value_0;
    }
    var this_1 = tmp;
    var key_0 = key instanceof Key ? key : THROW_CCE();
    var value_1 = !(value == null) ? value : THROW_CCE();
    this_1.c2(key_0, value_1);
  };
  protoOf(DescriptorSchemaCache).m12 = function (descriptor, key, defaultValue) {
    var tmp0_safe_receiver = this.y14(descriptor, key);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      return tmp0_safe_receiver;
    }
    var value = defaultValue();
    this.x14(descriptor, key, value);
    return value;
  };
  protoOf(DescriptorSchemaCache).y14 = function (descriptor, key) {
    var tmp0_safe_receiver = this.l12_1.y1(descriptor);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      tmp = tmp0_safe_receiver.y1(key instanceof Key ? key : THROW_CCE());
    }
    var tmp_0 = tmp;
    return !(tmp_0 == null) ? tmp_0 : null;
  };
  function DiscriminatorHolder(discriminatorToSkip) {
    this.z14_1 = discriminatorToSkip;
  }
  function trySkip(_this__u8e3s4, $this, unknownKey) {
    if (_this__u8e3s4 == null)
      return false;
    if (_this__u8e3s4.z14_1 === unknownKey) {
      _this__u8e3s4.z14_1 = null;
      return true;
    }
    return false;
  }
  function skipLeftoverElements($this, descriptor) {
    while (!($this.hj(descriptor) === -1)) {
    }
  }
  function checkLeadingComma($this) {
    if ($this.yx_1.l13() === 4) {
      $this.yx_1.k12('Unexpected leading comma');
    }
  }
  function decodeMapIndex($this) {
    var hasComma = false;
    var decodingKey = !(($this.ay_1 % 2 | 0) === 0);
    if (decodingKey) {
      if (!($this.ay_1 === -1)) {
        hasComma = $this.yx_1.b15();
      }
    } else {
      $this.yx_1.a15(_Char___init__impl__6a9atx(58));
    }
    var tmp;
    if ($this.yx_1.m13()) {
      if (decodingKey) {
        if ($this.ay_1 === -1) {
          // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.require' call
          var this_0 = $this.yx_1;
          var condition = !hasComma;
          var position = this_0.ey_1;
          if (!condition) {
            // Inline function 'kotlinx.serialization.json.internal.StreamingJsonDecoder.decodeMapIndex.<anonymous>' call
            var tmp$ret$0 = 'Unexpected leading comma';
            this_0.k12(tmp$ret$0, position);
          }
        } else {
          // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.require' call
          var this_1 = $this.yx_1;
          var condition_0 = hasComma;
          var position_0 = this_1.ey_1;
          if (!condition_0) {
            // Inline function 'kotlinx.serialization.json.internal.StreamingJsonDecoder.decodeMapIndex.<anonymous>' call
            var tmp$ret$1 = 'Expected comma after the key-value pair';
            this_1.k12(tmp$ret$1, position_0);
          }
        }
      }
      $this.ay_1 = $this.ay_1 + 1 | 0;
      tmp = $this.ay_1;
    } else {
      if (hasComma && !$this.wx_1.ox_1.pz_1) {
        invalidTrailingComma($this.yx_1);
      }
      tmp = -1;
    }
    return tmp;
  }
  function coerceInputValue($this, descriptor, index) {
    var tmp$ret$0;
    $l$block_3: {
      // Inline function 'kotlinx.serialization.json.internal.tryCoerceValue' call
      var this_0 = $this.wx_1;
      if (!descriptor.fh(index)) {
        tmp$ret$0 = false;
        break $l$block_3;
      }
      var elementDescriptor = descriptor.eh(index);
      var tmp;
      if (!elementDescriptor.rg()) {
        // Inline function 'kotlinx.serialization.json.internal.StreamingJsonDecoder.coerceInputValue.<anonymous>' call
        tmp = $this.yx_1.c15(true);
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_3;
      }
      if (equals(elementDescriptor.xg(), ENUM_getInstance())) {
        var tmp_0;
        if (elementDescriptor.rg()) {
          // Inline function 'kotlinx.serialization.json.internal.StreamingJsonDecoder.coerceInputValue.<anonymous>' call
          tmp_0 = $this.yx_1.c15(false);
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = false;
          break $l$block_3;
        }
        // Inline function 'kotlinx.serialization.json.internal.StreamingJsonDecoder.coerceInputValue.<anonymous>' call
        var tmp0_elvis_lhs = $this.yx_1.d15($this.cy_1.dz_1);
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
          $this.yx_1.n13();
          tmp$ret$0 = true;
          break $l$block_3;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  }
  function decodeObjectIndex($this, descriptor) {
    var hasComma = $this.yx_1.b15();
    while ($this.yx_1.m13()) {
      hasComma = false;
      var key = decodeStringKey($this);
      $this.yx_1.a15(_Char___init__impl__6a9atx(58));
      var index = getJsonNameIndex(descriptor, $this.wx_1, key);
      var tmp;
      if (!(index === -3)) {
        var tmp_0;
        if ($this.cy_1.iz_1 && coerceInputValue($this, descriptor, index)) {
          hasComma = $this.yx_1.b15();
          tmp_0 = false;
        } else {
          var tmp0_safe_receiver = $this.dy_1;
          if (tmp0_safe_receiver == null)
            null;
          else {
            tmp0_safe_receiver.h12(index);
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
    if (hasComma && !$this.wx_1.ox_1.pz_1) {
      invalidTrailingComma($this.yx_1);
    }
    var tmp1_safe_receiver = $this.dy_1;
    var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.i12();
    return tmp2_elvis_lhs == null ? -1 : tmp2_elvis_lhs;
  }
  function handleUnknown($this, key) {
    if ($this.cy_1.cz_1 || trySkip($this.by_1, $this, key)) {
      $this.yx_1.f15($this.cy_1.dz_1);
    } else {
      $this.yx_1.e15(key);
    }
    return $this.yx_1.b15();
  }
  function decodeListIndex($this) {
    var hasComma = $this.yx_1.b15();
    var tmp;
    if ($this.yx_1.m13()) {
      if (!($this.ay_1 === -1) && !hasComma) {
        $this.yx_1.k12('Expected end of the array or comma');
      }
      $this.ay_1 = $this.ay_1 + 1 | 0;
      tmp = $this.ay_1;
    } else {
      if (hasComma && !$this.wx_1.ox_1.pz_1) {
        invalidTrailingComma($this.yx_1, 'array');
      }
      tmp = -1;
    }
    return tmp;
  }
  function decodeStringKey($this) {
    var tmp;
    if ($this.cy_1.dz_1) {
      tmp = $this.yx_1.h15();
    } else {
      tmp = $this.yx_1.g15();
    }
    return tmp;
  }
  function StreamingJsonDecoder(json, mode, lexer, descriptor, discriminatorHolder) {
    AbstractDecoder.call(this);
    this.wx_1 = json;
    this.xx_1 = mode;
    this.yx_1 = lexer;
    this.zx_1 = this.wx_1.fj();
    this.ay_1 = -1;
    this.by_1 = discriminatorHolder;
    this.cy_1 = this.wx_1.ox_1;
    this.dy_1 = this.cy_1.gz_1 ? null : new JsonElementMarker(descriptor);
  }
  protoOf(StreamingJsonDecoder).rz = function () {
    return this.wx_1;
  };
  protoOf(StreamingJsonDecoder).fj = function () {
    return this.zx_1;
  };
  protoOf(StreamingJsonDecoder).sz = function () {
    return (new JsonTreeReader(this.wx_1.ox_1, this.yx_1)).p13();
  };
  protoOf(StreamingJsonDecoder).pi = function (deserializer) {
    try {
      var tmp;
      if (!(deserializer instanceof AbstractPolymorphicSerializer)) {
        tmp = true;
      } else {
        tmp = this.wx_1.ox_1.jz_1;
      }
      if (tmp) {
        return deserializer.sf(this);
      }
      var discriminator = classDiscriminator(deserializer.qf(), this.wx_1);
      var tmp0_elvis_lhs = this.yx_1.i15(discriminator, this.cy_1.dz_1);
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
          this.yx_1.k12(message, VOID, hint);
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp_3 = tmp_1;
      var actualSerializer = isInterface(tmp_3, DeserializationStrategy) ? tmp_3 : THROW_CCE();
      this.by_1 = new DiscriminatorHolder(discriminator);
      return actualSerializer.sf(this);
    } catch ($p) {
      if ($p instanceof MissingFieldException) {
        var e = $p;
        if (contains_0(ensureNotNull(e.message), 'at path'))
          throw e;
        throw new MissingFieldException(e.qg_1, plus(e.message, ' at path: ') + this.yx_1.fy_1.x12(), e);
      } else {
        throw $p;
      }
    }
  };
  protoOf(StreamingJsonDecoder).qi = function (descriptor) {
    var newMode = switchMode(this.wx_1, descriptor);
    this.yx_1.fy_1.s12(descriptor);
    this.yx_1.a15(newMode.l15_1);
    checkLeadingComma(this);
    var tmp;
    switch (newMode.e2_1) {
      case 1:
      case 2:
      case 3:
        tmp = new StreamingJsonDecoder(this.wx_1, newMode, this.yx_1, descriptor, this.by_1);
        break;
      default:
        var tmp_0;
        if (this.xx_1.equals(newMode) && this.wx_1.ox_1.gz_1) {
          tmp_0 = this;
        } else {
          tmp_0 = new StreamingJsonDecoder(this.wx_1, newMode, this.yx_1, descriptor, this.by_1);
        }

        tmp = tmp_0;
        break;
    }
    return tmp;
  };
  protoOf(StreamingJsonDecoder).ri = function (descriptor) {
    if (this.wx_1.ox_1.cz_1 && descriptor.zg() === 0) {
      skipLeftoverElements(this, descriptor);
    }
    if (this.yx_1.b15() && !this.wx_1.ox_1.pz_1) {
      invalidTrailingComma(this.yx_1, '');
    }
    this.yx_1.a15(this.xx_1.m15_1);
    this.yx_1.fy_1.w12();
  };
  protoOf(StreamingJsonDecoder).bi = function () {
    var tmp;
    var tmp0_safe_receiver = this.dy_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.g12_1;
    if (!(tmp1_elvis_lhs == null ? false : tmp1_elvis_lhs)) {
      tmp = !this.yx_1.n15();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(StreamingJsonDecoder).ci = function () {
    return null;
  };
  protoOf(StreamingJsonDecoder).cj = function (descriptor, index, deserializer, previousValue) {
    var isMapKey = this.xx_1.equals(WriteMode_MAP_getInstance()) && (index & 1) === 0;
    if (isMapKey) {
      this.yx_1.fy_1.v12();
    }
    var value = protoOf(AbstractDecoder).cj.call(this, descriptor, index, deserializer, previousValue);
    if (isMapKey) {
      this.yx_1.fy_1.u12(value);
    }
    return value;
  };
  protoOf(StreamingJsonDecoder).hj = function (descriptor) {
    var index;
    switch (this.xx_1.e2_1) {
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
    if (!this.xx_1.equals(WriteMode_MAP_getInstance())) {
      this.yx_1.fy_1.t12(index);
    }
    return index;
  };
  protoOf(StreamingJsonDecoder).di = function () {
    return this.yx_1.o15();
  };
  protoOf(StreamingJsonDecoder).ei = function () {
    var value = this.yx_1.i10();
    if (!value.equals(toLong(value.z2()))) {
      this.yx_1.k12("Failed to parse byte for input '" + value.toString() + "'");
    }
    return value.z2();
  };
  protoOf(StreamingJsonDecoder).fi = function () {
    var value = this.yx_1.i10();
    if (!value.equals(toLong(value.a3()))) {
      this.yx_1.k12("Failed to parse short for input '" + value.toString() + "'");
    }
    return value.a3();
  };
  protoOf(StreamingJsonDecoder).gi = function () {
    var value = this.yx_1.i10();
    if (!value.equals(toLong(value.y()))) {
      this.yx_1.k12("Failed to parse int for input '" + value.toString() + "'");
    }
    return value.y();
  };
  protoOf(StreamingJsonDecoder).hi = function () {
    return this.yx_1.i10();
  };
  protoOf(StreamingJsonDecoder).ii = function () {
    var tmp$ret$4;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var this_0 = this.yx_1;
      var input = this_0.o13();
      try {
        // Inline function 'kotlinx.serialization.json.internal.StreamingJsonDecoder.decodeFloat.<anonymous>' call
        // Inline function 'kotlin.text.toFloat' call
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        tmp$ret$4 = toDouble(input);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          this_0.k12("Failed to parse type '" + 'float' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    var result = tmp$ret$4;
    var specialFp = this.wx_1.ox_1.lz_1;
    if (specialFp || isFinite(result))
      return result;
    throwInvalidFloatingPointDecoded(this.yx_1, result);
  };
  protoOf(StreamingJsonDecoder).ji = function () {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var this_0 = this.yx_1;
      var input = this_0.o13();
      try {
        // Inline function 'kotlinx.serialization.json.internal.StreamingJsonDecoder.decodeDouble.<anonymous>' call
        tmp$ret$1 = toDouble(input);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          this_0.k12("Failed to parse type '" + 'double' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    var result = tmp$ret$1;
    var specialFp = this.wx_1.ox_1.lz_1;
    if (specialFp || isFinite_0(result))
      return result;
    throwInvalidFloatingPointDecoded(this.yx_1, result);
  };
  protoOf(StreamingJsonDecoder).ki = function () {
    var string = this.yx_1.o13();
    if (!(string.length === 1)) {
      this.yx_1.k12("Expected single char, but got '" + string + "'");
    }
    return charSequenceGet(string, 0);
  };
  protoOf(StreamingJsonDecoder).li = function () {
    var tmp;
    if (this.cy_1.dz_1) {
      tmp = this.yx_1.h15();
    } else {
      tmp = this.yx_1.n13();
    }
    return tmp;
  };
  protoOf(StreamingJsonDecoder).ni = function (descriptor) {
    return get_isUnsignedNumber(descriptor) ? new JsonDecoderForUnsignedTypes(this.yx_1, this.wx_1) : protoOf(AbstractDecoder).ni.call(this, descriptor);
  };
  protoOf(StreamingJsonDecoder).mi = function (enumDescriptor) {
    return getJsonNameIndexOrThrow(enumDescriptor, this.wx_1, this.li(), ' at path ' + this.yx_1.fy_1.x12());
  };
  function JsonDecoderForUnsignedTypes(lexer, json) {
    AbstractDecoder.call(this);
    this.p15_1 = lexer;
    this.q15_1 = json.fj();
  }
  protoOf(JsonDecoderForUnsignedTypes).fj = function () {
    return this.q15_1;
  };
  protoOf(JsonDecoderForUnsignedTypes).hj = function (descriptor) {
    var message = 'unsupported';
    throw IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(JsonDecoderForUnsignedTypes).gi = function () {
    var tmp$ret$2;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var this_0 = this.p15_1;
      var input = this_0.o13();
      try {
        // Inline function 'kotlinx.serialization.json.internal.JsonDecoderForUnsignedTypes.decodeInt.<anonymous>' call
        // Inline function 'kotlin.UInt.toInt' call
        var this_1 = toUInt(input);
        tmp$ret$2 = _UInt___get_data__impl__f0vqqw(this_1);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          this_0.k12("Failed to parse type '" + 'UInt' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$2;
  };
  protoOf(JsonDecoderForUnsignedTypes).hi = function () {
    var tmp$ret$2;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var this_0 = this.p15_1;
      var input = this_0.o13();
      try {
        // Inline function 'kotlinx.serialization.json.internal.JsonDecoderForUnsignedTypes.decodeLong.<anonymous>' call
        // Inline function 'kotlin.ULong.toLong' call
        var this_1 = toULong(input);
        tmp$ret$2 = _ULong___get_data__impl__fggpzb(this_1);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          this_0.k12("Failed to parse type '" + 'ULong' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$2;
  };
  protoOf(JsonDecoderForUnsignedTypes).ei = function () {
    var tmp$ret$2;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var this_0 = this.p15_1;
      var input = this_0.o13();
      try {
        // Inline function 'kotlinx.serialization.json.internal.JsonDecoderForUnsignedTypes.decodeByte.<anonymous>' call
        // Inline function 'kotlin.UByte.toByte' call
        var this_1 = toUByte(input);
        tmp$ret$2 = _UByte___get_data__impl__jof9qr(this_1);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          this_0.k12("Failed to parse type '" + 'UByte' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$2;
  };
  protoOf(JsonDecoderForUnsignedTypes).fi = function () {
    var tmp$ret$2;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var this_0 = this.p15_1;
      var input = this_0.o13();
      try {
        // Inline function 'kotlinx.serialization.json.internal.JsonDecoderForUnsignedTypes.decodeShort.<anonymous>' call
        // Inline function 'kotlin.UShort.toShort' call
        var this_1 = toUShort(input);
        tmp$ret$2 = _UShort___get_data__impl__g0245(this_1);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          this_0.k12("Failed to parse type '" + 'UShort' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$2;
  };
  function get_unsignedNumberDescriptors() {
    _init_properties_StreamingJsonEncoder_kt__pn1bsi();
    return unsignedNumberDescriptors;
  }
  var unsignedNumberDescriptors;
  function StreamingJsonEncoder_init_$Init$(output, json, mode, modeReuseCache, $this) {
    StreamingJsonEncoder.call($this, Composer_0(output, json), json, mode, modeReuseCache);
    return $this;
  }
  function StreamingJsonEncoder_init_$Create$(output, json, mode, modeReuseCache) {
    return StreamingJsonEncoder_init_$Init$(output, json, mode, modeReuseCache, objectCreate(protoOf(StreamingJsonEncoder)));
  }
  function encodeTypeInfo($this, descriptor) {
    $this.y12_1.e11();
    $this.uj(ensureNotNull($this.f13_1));
    $this.y12_1.h11(_Char___init__impl__6a9atx(58));
    $this.y12_1.g11();
    $this.uj(descriptor.ng());
  }
  function StreamingJsonEncoder(composer, json, mode, modeReuseCache) {
    AbstractEncoder.call(this);
    this.y12_1 = composer;
    this.z12_1 = json;
    this.a13_1 = mode;
    this.b13_1 = modeReuseCache;
    this.c13_1 = this.z12_1.fj();
    this.d13_1 = this.z12_1.ox_1;
    this.e13_1 = false;
    this.f13_1 = null;
    var i = this.a13_1.e2_1;
    if (!(this.b13_1 == null)) {
      if (!(this.b13_1[i] === null) || !(this.b13_1[i] === this)) {
        this.b13_1[i] = this;
      }
    }
  }
  protoOf(StreamingJsonEncoder).rz = function () {
    return this.z12_1;
  };
  protoOf(StreamingJsonEncoder).fj = function () {
    return this.c13_1;
  };
  protoOf(StreamingJsonEncoder).nk = function (descriptor, index) {
    return this.d13_1.bz_1;
  };
  protoOf(StreamingJsonEncoder).ik = function (serializer, value) {
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.encodePolymorphically' call
      if (this.rz().ox_1.jz_1) {
        serializer.rf(this, value);
        break $l$block;
      }
      var isPolymorphicSerializer = serializer instanceof AbstractPolymorphicSerializer;
      var tmp;
      if (isPolymorphicSerializer) {
        tmp = !this.rz().ox_1.qz_1.equals(ClassDiscriminatorMode_NONE_getInstance());
      } else {
        var tmp_0;
        switch (this.rz().ox_1.qz_1.e2_1) {
          case 0:
          case 2:
            tmp_0 = false;
            break;
          case 1:
            // Inline function 'kotlin.let' call

            // Inline function 'kotlin.contracts.contract' call

            // Inline function 'kotlinx.serialization.json.internal.encodePolymorphically.<anonymous>' call

            var it = serializer.qf().xg();
            tmp_0 = equals(it, CLASS_getInstance()) || equals(it, OBJECT_getInstance());
            break;
          default:
            noWhenBranchMatchedException();
            break;
        }
        tmp = tmp_0;
      }
      var needDiscriminator = tmp;
      var baseClassDiscriminator = needDiscriminator ? classDiscriminator(serializer.qf(), this.rz()) : null;
      var tmp_1;
      if (isPolymorphicSerializer) {
        var casted = serializer instanceof AbstractPolymorphicSerializer ? serializer : THROW_CCE();
        $l$block_0: {
          // Inline function 'kotlin.requireNotNull' call
          // Inline function 'kotlin.contracts.contract' call
          if (value == null) {
            // Inline function 'kotlinx.serialization.json.internal.encodePolymorphically.<anonymous>' call
            var message = 'Value for serializer ' + toString(serializer.qf()) + ' should always be non-null. Please report issue to the kotlinx.serialization tracker.';
            throw IllegalArgumentException_init_$Create$(toString(message));
          } else {
            break $l$block_0;
          }
        }
        var actual = findPolymorphicSerializer_0(casted, this, value);
        if (!(baseClassDiscriminator == null)) {
          validateIfSealed$accessor$1ad0flx(serializer, actual, baseClassDiscriminator);
        }
        checkKind(actual.qf().xg());
        tmp_1 = isInterface(actual, SerializationStrategy) ? actual : THROW_CCE();
      } else {
        tmp_1 = serializer;
      }
      var actualSerializer = tmp_1;
      if (!(baseClassDiscriminator == null)) {
        // Inline function 'kotlinx.serialization.json.internal.StreamingJsonEncoder.encodeSerializableValue.<anonymous>' call
        this.f13_1 = baseClassDiscriminator;
      }
      actualSerializer.rf(this, value);
    }
  };
  protoOf(StreamingJsonEncoder).qi = function (descriptor) {
    var newMode = switchMode(this.z12_1, descriptor);
    if (!(newMode.l15_1 === _Char___init__impl__6a9atx(0))) {
      this.y12_1.h11(newMode.l15_1);
      this.y12_1.c11();
    }
    if (!(this.f13_1 == null)) {
      encodeTypeInfo(this, descriptor);
      this.f13_1 = null;
    }
    if (this.a13_1.equals(newMode)) {
      return this;
    }
    var tmp0_safe_receiver = this.b13_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver[newMode.e2_1];
    return tmp1_elvis_lhs == null ? new StreamingJsonEncoder(this.y12_1, this.z12_1, newMode, this.b13_1) : tmp1_elvis_lhs;
  };
  protoOf(StreamingJsonEncoder).ri = function (descriptor) {
    if (!(this.a13_1.m15_1 === _Char___init__impl__6a9atx(0))) {
      this.y12_1.d11();
      this.y12_1.f11();
      this.y12_1.h11(this.a13_1.m15_1);
    }
  };
  protoOf(StreamingJsonEncoder).jj = function (descriptor, index) {
    switch (this.a13_1.e2_1) {
      case 1:
        if (!this.y12_1.b11_1) {
          this.y12_1.h11(_Char___init__impl__6a9atx(44));
        }

        this.y12_1.e11();
        break;
      case 2:
        if (!this.y12_1.b11_1) {
          var tmp = this;
          var tmp_0;
          if ((index % 2 | 0) === 0) {
            this.y12_1.h11(_Char___init__impl__6a9atx(44));
            this.y12_1.e11();
            tmp_0 = true;
          } else {
            this.y12_1.h11(_Char___init__impl__6a9atx(58));
            this.y12_1.g11();
            tmp_0 = false;
          }
          tmp.e13_1 = tmp_0;
        } else {
          this.e13_1 = true;
          this.y12_1.e11();
        }

        break;
      case 3:
        if (index === 0)
          this.e13_1 = true;
        if (index === 1) {
          this.y12_1.h11(_Char___init__impl__6a9atx(44));
          this.y12_1.g11();
          this.e13_1 = false;
        }

        break;
      default:
        if (!this.y12_1.b11_1) {
          this.y12_1.h11(_Char___init__impl__6a9atx(44));
        }

        this.y12_1.e11();
        this.uj(getJsonElementName(descriptor, this.z12_1, index));
        this.y12_1.h11(_Char___init__impl__6a9atx(58));
        this.y12_1.g11();
        break;
    }
    return true;
  };
  protoOf(StreamingJsonEncoder).jk = function (descriptor, index, serializer, value) {
    if (!(value == null) || this.d13_1.gz_1) {
      protoOf(AbstractEncoder).jk.call(this, descriptor, index, serializer, value);
    }
  };
  protoOf(StreamingJsonEncoder).wj = function (descriptor) {
    var tmp;
    if (get_isUnsignedNumber(descriptor)) {
      // Inline function 'kotlinx.serialization.json.internal.StreamingJsonEncoder.composerAs' call
      var tmp_0;
      var tmp_1 = this.y12_1;
      if (tmp_1 instanceof ComposerForUnsignedNumbers) {
        tmp_0 = this.y12_1;
      } else {
        var p0 = this.y12_1.a11_1;
        var p1 = this.e13_1;
        tmp_0 = new ComposerForUnsignedNumbers(p0, p1);
      }
      var tmp$ret$1 = tmp_0;
      tmp = new StreamingJsonEncoder(tmp$ret$1, this.z12_1, this.a13_1, null);
    } else if (get_isUnquotedLiteral(descriptor)) {
      // Inline function 'kotlinx.serialization.json.internal.StreamingJsonEncoder.composerAs' call
      var tmp_2;
      var tmp_3 = this.y12_1;
      if (tmp_3 instanceof ComposerForUnquotedLiterals) {
        tmp_2 = this.y12_1;
      } else {
        var p0_0 = this.y12_1.a11_1;
        var p1_0 = this.e13_1;
        tmp_2 = new ComposerForUnquotedLiterals(p0_0, p1_0);
      }
      var tmp$ret$3 = tmp_2;
      tmp = new StreamingJsonEncoder(tmp$ret$3, this.z12_1, this.a13_1, null);
    } else {
      tmp = protoOf(AbstractEncoder).wj.call(this, descriptor);
    }
    return tmp;
  };
  protoOf(StreamingJsonEncoder).lj = function () {
    this.y12_1.j11('null');
  };
  protoOf(StreamingJsonEncoder).mj = function (value) {
    if (this.e13_1) {
      this.uj(value.toString());
    } else {
      this.y12_1.s11(value);
    }
  };
  protoOf(StreamingJsonEncoder).nj = function (value) {
    if (this.e13_1) {
      this.uj(value.toString());
    } else {
      this.y12_1.n11(value);
    }
  };
  protoOf(StreamingJsonEncoder).oj = function (value) {
    if (this.e13_1) {
      this.uj(value.toString());
    } else {
      this.y12_1.p11(value);
    }
  };
  protoOf(StreamingJsonEncoder).pj = function (value) {
    if (this.e13_1) {
      this.uj(value.toString());
    } else {
      this.y12_1.q11(value);
    }
  };
  protoOf(StreamingJsonEncoder).qj = function (value) {
    if (this.e13_1) {
      this.uj(value.toString());
    } else {
      this.y12_1.r11(value);
    }
  };
  protoOf(StreamingJsonEncoder).rj = function (value) {
    if (this.e13_1) {
      this.uj(value.toString());
    } else {
      this.y12_1.l11(value);
    }
    if (!this.d13_1.lz_1 && !isFinite(value)) {
      throw InvalidFloatingPointEncoded(value, toString(this.y12_1.a11_1));
    }
  };
  protoOf(StreamingJsonEncoder).sj = function (value) {
    if (this.e13_1) {
      this.uj(value.toString());
    } else {
      this.y12_1.m11(value);
    }
    if (!this.d13_1.lz_1 && !isFinite_0(value)) {
      throw InvalidFloatingPointEncoded(value, toString(this.y12_1.a11_1));
    }
  };
  protoOf(StreamingJsonEncoder).tj = function (value) {
    this.uj(toString_1(value));
  };
  protoOf(StreamingJsonEncoder).uj = function (value) {
    return this.y12_1.t11(value);
  };
  protoOf(StreamingJsonEncoder).vj = function (enumDescriptor, index) {
    this.uj(enumDescriptor.bh(index));
  };
  function get_isUnsignedNumber(_this__u8e3s4) {
    _init_properties_StreamingJsonEncoder_kt__pn1bsi();
    return _this__u8e3s4.yg() && get_unsignedNumberDescriptors().n1(_this__u8e3s4);
  }
  function get_isUnquotedLiteral(_this__u8e3s4) {
    _init_properties_StreamingJsonEncoder_kt__pn1bsi();
    return _this__u8e3s4.yg() && equals(_this__u8e3s4, get_jsonUnquotedLiteralDescriptor());
  }
  var properties_initialized_StreamingJsonEncoder_kt_6ifwwk;
  function _init_properties_StreamingJsonEncoder_kt__pn1bsi() {
    if (!properties_initialized_StreamingJsonEncoder_kt_6ifwwk) {
      properties_initialized_StreamingJsonEncoder_kt_6ifwwk = true;
      unsignedNumberDescriptors = setOf([serializer_1(Companion_getInstance_0()).qf(), serializer_0(Companion_getInstance()).qf(), serializer_2(Companion_getInstance_1()).qf(), serializer_3(Companion_getInstance_2()).qf()]);
    }
  }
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
    _this__u8e3s4.a8(_Char___init__impl__6a9atx(34));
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
          _this__u8e3s4.fa(value, lastPos, i);
          _this__u8e3s4.z7(get_ESCAPE_STRINGS()[c]);
          lastPos = i + 1 | 0;
        }
      }
       while (inductionVariable <= last);
    if (!(lastPos === 0)) {
      _this__u8e3s4.fa(value, lastPos, value.length);
    } else {
      _this__u8e3s4.z7(value);
    }
    _this__u8e3s4.a8(_Char___init__impl__6a9atx(34));
  }
  function toBooleanStrictOrNull_0(_this__u8e3s4) {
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
    throw JsonDecodingException_0(-1, "Failed to parse literal as '" + primitive + "' value", toString($this.w15()));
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
    this.t15_1 = json;
    this.u15_1 = value;
    this.v15_1 = this.rz().ox_1;
  }
  protoOf(AbstractJsonTreeDecoder).rz = function () {
    return this.t15_1;
  };
  protoOf(AbstractJsonTreeDecoder).v1 = function () {
    return this.u15_1;
  };
  protoOf(AbstractJsonTreeDecoder).fj = function () {
    return this.rz().fj();
  };
  protoOf(AbstractJsonTreeDecoder).w15 = function () {
    var tmp0_safe_receiver = this.wv();
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.currentObject.<anonymous>' call
      tmp = this.x15(tmp0_safe_receiver);
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? this.v1() : tmp1_elvis_lhs;
  };
  protoOf(AbstractJsonTreeDecoder).sz = function () {
    return this.w15();
  };
  protoOf(AbstractJsonTreeDecoder).pi = function (deserializer) {
    return decodeSerializableValuePolymorphic(this, deserializer);
  };
  protoOf(AbstractJsonTreeDecoder).xv = function (parentName, childName) {
    return childName;
  };
  protoOf(AbstractJsonTreeDecoder).qi = function (descriptor) {
    var currentObject = this.w15();
    var tmp0_subject = descriptor.xg();
    var tmp;
    var tmp_0;
    if (equals(tmp0_subject, LIST_getInstance())) {
      tmp_0 = true;
    } else {
      tmp_0 = tmp0_subject instanceof PolymorphicKind;
    }
    if (tmp_0) {
      var tmp_1 = this.rz();
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      if (!(currentObject instanceof JsonArray)) {
        throw JsonDecodingException_1(-1, 'Expected ' + toString(getKClass(JsonArray)) + ' as the serialized body of ' + descriptor.ng() + ', but had ' + toString(getKClassFromExpression(currentObject)));
      }
      tmp = new JsonTreeListDecoder(tmp_1, currentObject);
    } else {
      if (equals(tmp0_subject, MAP_getInstance())) {
        // Inline function 'kotlinx.serialization.json.internal.selectMapMode' call
        var this_0 = this.rz();
        var keyDescriptor = carrierDescriptor(descriptor.eh(0), this_0.fj());
        var keyKind = keyDescriptor.xg();
        var tmp_2;
        var tmp_3;
        if (keyKind instanceof PrimitiveKind) {
          tmp_3 = true;
        } else {
          tmp_3 = equals(keyKind, ENUM_getInstance());
        }
        if (tmp_3) {
          // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.beginStructure.<anonymous>' call
          var tmp_4 = this.rz();
          // Inline function 'kotlinx.serialization.json.internal.cast' call
          if (!(currentObject instanceof JsonObject)) {
            throw JsonDecodingException_1(-1, 'Expected ' + toString(getKClass(JsonObject)) + ' as the serialized body of ' + descriptor.ng() + ', but had ' + toString(getKClassFromExpression(currentObject)));
          }
          tmp_2 = new JsonTreeMapDecoder(tmp_4, currentObject);
        } else {
          if (this_0.ox_1.ez_1) {
            // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.beginStructure.<anonymous>' call
            var tmp_5 = this.rz();
            // Inline function 'kotlinx.serialization.json.internal.cast' call
            if (!(currentObject instanceof JsonArray)) {
              throw JsonDecodingException_1(-1, 'Expected ' + toString(getKClass(JsonArray)) + ' as the serialized body of ' + descriptor.ng() + ', but had ' + toString(getKClassFromExpression(currentObject)));
            }
            tmp_2 = new JsonTreeListDecoder(tmp_5, currentObject);
          } else {
            throw InvalidKeyKindException(keyDescriptor);
          }
        }
        tmp = tmp_2;
      } else {
        var tmp_6 = this.rz();
        // Inline function 'kotlinx.serialization.json.internal.cast' call
        if (!(currentObject instanceof JsonObject)) {
          throw JsonDecodingException_1(-1, 'Expected ' + toString(getKClass(JsonObject)) + ' as the serialized body of ' + descriptor.ng() + ', but had ' + toString(getKClassFromExpression(currentObject)));
        }
        tmp = new JsonTreeDecoder(tmp_6, currentObject);
      }
    }
    return tmp;
  };
  protoOf(AbstractJsonTreeDecoder).ri = function (descriptor) {
  };
  protoOf(AbstractJsonTreeDecoder).bi = function () {
    var tmp = this.w15();
    return !(tmp instanceof JsonNull);
  };
  protoOf(AbstractJsonTreeDecoder).y15 = function (tag) {
    var currentElement = this.x15(tag);
    var tmp0_elvis_lhs = currentElement instanceof JsonPrimitive ? currentElement : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw JsonDecodingException_0(-1, 'Expected JsonPrimitive at ' + tag + ', found ' + toString(currentElement), toString(this.w15()));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(AbstractJsonTreeDecoder).z15 = function (tag, enumDescriptor) {
    return getJsonNameIndexOrThrow(enumDescriptor, this.rz(), this.y15(tag).xz());
  };
  protoOf(AbstractJsonTreeDecoder).jw = function (tag, enumDescriptor) {
    return this.z15((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE(), enumDescriptor);
  };
  protoOf(AbstractJsonTreeDecoder).a16 = function (tag) {
    return !(this.x15(tag) === JsonNull_getInstance());
  };
  protoOf(AbstractJsonTreeDecoder).zv = function (tag) {
    return this.a16((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).b16 = function (tag) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.primitive' call
      var this_0 = this.y15(tag);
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
  protoOf(AbstractJsonTreeDecoder).aw = function (tag) {
    return this.b16((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).c16 = function (tag) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.primitive' call
      var this_0 = this.y15(tag);
      try {
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.decodeTaggedByte.<anonymous>' call
        var result = get_int(this_0);
        var tmp0_elvis_lhs = (-128 <= result ? result <= 127 : false) ? toByte(result) : null;
        var tmp;
        if (tmp0_elvis_lhs == null) {
          unparsedPrimitive(this, 'byte');
        } else {
          tmp = tmp0_elvis_lhs;
        }
        tmp$ret$1 = tmp;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          unparsedPrimitive(this, 'byte');
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$1;
  };
  protoOf(AbstractJsonTreeDecoder).bw = function (tag) {
    return this.c16((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).d16 = function (tag) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.primitive' call
      var this_0 = this.y15(tag);
      try {
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.decodeTaggedShort.<anonymous>' call
        var result = get_int(this_0);
        var tmp0_elvis_lhs = (-32768 <= result ? result <= 32767 : false) ? toShort(result) : null;
        var tmp;
        if (tmp0_elvis_lhs == null) {
          unparsedPrimitive(this, 'short');
        } else {
          tmp = tmp0_elvis_lhs;
        }
        tmp$ret$1 = tmp;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          unparsedPrimitive(this, 'short');
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$1;
  };
  protoOf(AbstractJsonTreeDecoder).cw = function (tag) {
    return this.d16((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).e16 = function (tag) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.primitive' call
      var this_0 = this.y15(tag);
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
  protoOf(AbstractJsonTreeDecoder).dw = function (tag) {
    return this.e16((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).f16 = function (tag) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.primitive' call
      var this_0 = this.y15(tag);
      try {
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.decodeTaggedLong.<anonymous>' call
        var tmp0_elvis_lhs = get_long(this_0);
        var tmp;
        if (tmp0_elvis_lhs == null) {
          unparsedPrimitive(this, 'long');
        } else {
          tmp = tmp0_elvis_lhs;
        }
        tmp$ret$1 = tmp;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          unparsedPrimitive(this, 'long');
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$1;
  };
  protoOf(AbstractJsonTreeDecoder).ew = function (tag) {
    return this.f16((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).g16 = function (tag) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.primitive' call
      var this_0 = this.y15(tag);
      try {
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.decodeTaggedFloat.<anonymous>' call
        var tmp0_elvis_lhs = get_float(this_0);
        var tmp;
        if (tmp0_elvis_lhs == null) {
          unparsedPrimitive(this, 'float');
        } else {
          tmp = tmp0_elvis_lhs;
        }
        tmp$ret$1 = tmp;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          unparsedPrimitive(this, 'float');
        } else {
          throw $p;
        }
      }
    }
    var result = tmp$ret$1;
    var specialFp = this.rz().ox_1.lz_1;
    if (specialFp || isFinite(result))
      return result;
    throw InvalidFloatingPointDecoded(result, tag, toString(this.w15()));
  };
  protoOf(AbstractJsonTreeDecoder).fw = function (tag) {
    return this.g16((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).h16 = function (tag) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.primitive' call
      var this_0 = this.y15(tag);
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
    var specialFp = this.rz().ox_1.lz_1;
    if (specialFp || isFinite_0(result))
      return result;
    throw InvalidFloatingPointDecoded(result, tag, toString(this.w15()));
  };
  protoOf(AbstractJsonTreeDecoder).gw = function (tag) {
    return this.h16((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).i16 = function (tag) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.primitive' call
      var this_0 = this.y15(tag);
      try {
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.decodeTaggedChar.<anonymous>' call
        var tmp0_elvis_lhs = new Char(single(this_0.xz()));
        var tmp;
        if (tmp0_elvis_lhs == null) {
          unparsedPrimitive(this, 'char');
        } else {
          tmp = tmp0_elvis_lhs;
        }
        tmp$ret$1 = tmp.a1_1;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          unparsedPrimitive(this, 'char');
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$1;
  };
  protoOf(AbstractJsonTreeDecoder).hw = function (tag) {
    return this.i16((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).j16 = function (tag) {
    var value = this.y15(tag);
    if (!this.rz().ox_1.dz_1) {
      var literal = asLiteral(value, this, 'string');
      if (!literal.a10_1)
        throw JsonDecodingException_0(-1, "String literal for key '" + tag + "' should be quoted.\nUse 'isLenient = true' in 'Json {}' builder to accept non-compliant JSON.", toString(this.w15()));
    }
    if (value instanceof JsonNull)
      throw JsonDecodingException_0(-1, "Unexpected 'null' value instead of string literal", toString(this.w15()));
    return value.xz();
  };
  protoOf(AbstractJsonTreeDecoder).iw = function (tag) {
    return this.j16((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).k16 = function (tag, inlineDescriptor) {
    return get_isUnsignedNumber(inlineDescriptor) ? new JsonDecoderForUnsignedTypes(new StringJsonLexer(this.y15(tag).xz()), this.rz()) : protoOf(NamedValueDecoder).kw.call(this, tag, inlineDescriptor);
  };
  protoOf(AbstractJsonTreeDecoder).kw = function (tag, inlineDescriptor) {
    return this.k16((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE(), inlineDescriptor);
  };
  protoOf(AbstractJsonTreeDecoder).ni = function (descriptor) {
    return !(this.wv() == null) ? protoOf(NamedValueDecoder).ni.call(this, descriptor) : (new JsonPrimitiveDecoder(this.rz(), this.v1())).ni(descriptor);
  };
  function coerceInputValue_0($this, descriptor, index, tag) {
    var tmp$ret$0;
    $l$block_3: {
      // Inline function 'kotlinx.serialization.json.internal.tryCoerceValue' call
      var this_0 = $this.rz();
      if (!descriptor.fh(index)) {
        tmp$ret$0 = false;
        break $l$block_3;
      }
      var elementDescriptor = descriptor.eh(index);
      var tmp;
      if (!elementDescriptor.rg()) {
        // Inline function 'kotlinx.serialization.json.internal.JsonTreeDecoder.coerceInputValue.<anonymous>' call
        var tmp_0 = $this.x15(tag);
        tmp = tmp_0 instanceof JsonNull;
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_3;
      }
      if (equals(elementDescriptor.xg(), ENUM_getInstance())) {
        var tmp_1;
        if (elementDescriptor.rg()) {
          // Inline function 'kotlinx.serialization.json.internal.JsonTreeDecoder.coerceInputValue.<anonymous>' call
          var tmp_2 = $this.x15(tag);
          tmp_1 = tmp_2 instanceof JsonNull;
        } else {
          tmp_1 = false;
        }
        if (tmp_1) {
          tmp$ret$0 = false;
          break $l$block_3;
        }
        // Inline function 'kotlinx.serialization.json.internal.JsonTreeDecoder.coerceInputValue.<anonymous>' call
        var tmp_3 = $this.x15(tag);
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
    $this.u16_1 = (!$this.rz().ox_1.gz_1 && !descriptor.fh(index) && descriptor.eh(index).rg());
    return $this.u16_1;
  }
  function JsonTreeDecoder(json, value, polyDiscriminator, polyDescriptor) {
    polyDiscriminator = polyDiscriminator === VOID ? null : polyDiscriminator;
    polyDescriptor = polyDescriptor === VOID ? null : polyDescriptor;
    AbstractJsonTreeDecoder.call(this, json, value);
    this.q16_1 = value;
    this.r16_1 = polyDiscriminator;
    this.s16_1 = polyDescriptor;
    this.t16_1 = 0;
    this.u16_1 = false;
  }
  protoOf(JsonTreeDecoder).v1 = function () {
    return this.q16_1;
  };
  protoOf(JsonTreeDecoder).hj = function (descriptor) {
    while (this.t16_1 < descriptor.zg()) {
      var tmp1 = this.t16_1;
      this.t16_1 = tmp1 + 1 | 0;
      var name = this.rv(descriptor, tmp1);
      var index = this.t16_1 - 1 | 0;
      this.u16_1 = false;
      var tmp;
      var tmp_0;
      // Inline function 'kotlin.collections.contains' call
      // Inline function 'kotlin.collections.containsKey' call
      var this_0 = this.v1();
      if ((isInterface(this_0, KtMap) ? this_0 : THROW_CCE()).w1(name)) {
        tmp_0 = true;
      } else {
        tmp_0 = absenceIsNull(this, descriptor, index);
      }
      if (tmp_0) {
        tmp = !this.v15_1.iz_1 || !coerceInputValue_0(this, descriptor, index, name);
      } else {
        tmp = false;
      }
      if (tmp) {
        return index;
      }
    }
    return -1;
  };
  protoOf(JsonTreeDecoder).bi = function () {
    return !this.u16_1 && protoOf(AbstractJsonTreeDecoder).bi.call(this);
  };
  protoOf(JsonTreeDecoder).sv = function (descriptor, index) {
    var strategy = namingStrategy(descriptor, this.rz());
    var baseName = descriptor.bh(index);
    if (strategy == null) {
      if (!this.v15_1.mz_1)
        return baseName;
      if (this.v1().z1().n1(baseName))
        return baseName;
    }
    var deserializationNamesMap_0 = deserializationNamesMap(this.rz(), descriptor);
    // Inline function 'kotlin.collections.find' call
    var this_0 = this.v1().z1();
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var tmp0_iterator = this_0.i();
      while (tmp0_iterator.j()) {
        var element = tmp0_iterator.k();
        // Inline function 'kotlinx.serialization.json.internal.JsonTreeDecoder.elementName.<anonymous>' call
        if (deserializationNamesMap_0.y1(element) === index) {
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
    var fallbackName = strategy == null ? null : strategy.o12(descriptor, index, baseName);
    return fallbackName == null ? baseName : fallbackName;
  };
  protoOf(JsonTreeDecoder).x15 = function (tag) {
    return getValue(this.v1(), tag);
  };
  protoOf(JsonTreeDecoder).qi = function (descriptor) {
    if (descriptor === this.s16_1) {
      var tmp = this.rz();
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.w15();
      var descriptor_0 = this.s16_1;
      if (!(value instanceof JsonObject)) {
        throw JsonDecodingException_1(-1, 'Expected ' + toString(getKClass(JsonObject)) + ' as the serialized body of ' + descriptor_0.ng() + ', but had ' + toString(getKClassFromExpression(value)));
      }
      return new JsonTreeDecoder(tmp, value, this.r16_1, this.s16_1);
    }
    return protoOf(AbstractJsonTreeDecoder).qi.call(this, descriptor);
  };
  protoOf(JsonTreeDecoder).ri = function (descriptor) {
    var tmp;
    if (this.v15_1.cz_1) {
      tmp = true;
    } else {
      var tmp_0 = descriptor.xg();
      tmp = tmp_0 instanceof PolymorphicKind;
    }
    if (tmp)
      return Unit_instance;
    var strategy = namingStrategy(descriptor, this.rz());
    var tmp_1;
    if (strategy == null && !this.v15_1.mz_1) {
      tmp_1 = jsonCachedSerialNames(descriptor);
    } else if (!(strategy == null)) {
      tmp_1 = deserializationNamesMap(this.rz(), descriptor).z1();
    } else {
      var tmp_2 = jsonCachedSerialNames(descriptor);
      // Inline function 'kotlin.collections.orEmpty' call
      var tmp0_safe_receiver = get_schemaCache(this.rz()).y14(descriptor, get_JsonDeserializationNamesKey());
      var tmp0_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.z1();
      var tmp$ret$0 = tmp0_elvis_lhs == null ? emptySet() : tmp0_elvis_lhs;
      tmp_1 = plus_0(tmp_2, tmp$ret$0);
    }
    var names = tmp_1;
    var tmp1_iterator = this.v1().z1().i();
    while (tmp1_iterator.j()) {
      var key = tmp1_iterator.k();
      if (!names.n1(key) && !(key === this.r16_1)) {
        throw UnknownKeyException(key, this.v1().toString());
      }
    }
  };
  function JsonTreeListDecoder(json, value) {
    AbstractJsonTreeDecoder.call(this, json, value);
    this.a17_1 = value;
    this.b17_1 = this.a17_1.l();
    this.c17_1 = -1;
  }
  protoOf(JsonTreeListDecoder).v1 = function () {
    return this.a17_1;
  };
  protoOf(JsonTreeListDecoder).sv = function (descriptor, index) {
    return index.toString();
  };
  protoOf(JsonTreeListDecoder).x15 = function (tag) {
    return this.a17_1.n(toInt(tag));
  };
  protoOf(JsonTreeListDecoder).hj = function (descriptor) {
    while (this.c17_1 < (this.b17_1 - 1 | 0)) {
      this.c17_1 = this.c17_1 + 1 | 0;
      return this.c17_1;
    }
    return -1;
  };
  function JsonPrimitiveDecoder(json, value) {
    AbstractJsonTreeDecoder.call(this, json, value);
    this.i17_1 = value;
    this.lw('primitive');
  }
  protoOf(JsonPrimitiveDecoder).v1 = function () {
    return this.i17_1;
  };
  protoOf(JsonPrimitiveDecoder).hj = function (descriptor) {
    return 0;
  };
  protoOf(JsonPrimitiveDecoder).x15 = function (tag) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(tag === 'primitive')) {
      // Inline function 'kotlinx.serialization.json.internal.JsonPrimitiveDecoder.currentElement.<anonymous>' call
      var message = "This input can only handle primitives with 'primitive' tag";
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return this.i17_1;
  };
  function JsonTreeMapDecoder(json, value) {
    JsonTreeDecoder.call(this, json, value);
    this.t17_1 = value;
    this.u17_1 = toList(this.t17_1.z1());
    this.v17_1 = imul(this.u17_1.l(), 2);
    this.w17_1 = -1;
  }
  protoOf(JsonTreeMapDecoder).v1 = function () {
    return this.t17_1;
  };
  protoOf(JsonTreeMapDecoder).sv = function (descriptor, index) {
    var i = index / 2 | 0;
    return this.u17_1.n(i);
  };
  protoOf(JsonTreeMapDecoder).hj = function (descriptor) {
    while (this.w17_1 < (this.v17_1 - 1 | 0)) {
      this.w17_1 = this.w17_1 + 1 | 0;
      return this.w17_1;
    }
    return -1;
  };
  protoOf(JsonTreeMapDecoder).x15 = function (tag) {
    return (this.w17_1 % 2 | 0) === 0 ? JsonPrimitive_0(tag) : getValue(this.t17_1, tag);
  };
  protoOf(JsonTreeMapDecoder).ri = function (descriptor) {
  };
  function readPolymorphicJson(_this__u8e3s4, discriminator, element, deserializer) {
    return (new JsonTreeDecoder(_this__u8e3s4, element, discriminator, deserializer.qf())).pi(deserializer);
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
    this.l15_1 = begin;
    this.m15_1 = end;
  }
  function switchMode(_this__u8e3s4, desc) {
    var tmp0_subject = desc.xg();
    var tmp;
    if (tmp0_subject instanceof PolymorphicKind) {
      tmp = WriteMode_POLY_OBJ_getInstance();
    } else {
      if (equals(tmp0_subject, LIST_getInstance())) {
        tmp = WriteMode_LIST_getInstance();
      } else {
        if (equals(tmp0_subject, MAP_getInstance())) {
          // Inline function 'kotlinx.serialization.json.internal.selectMapMode' call
          var keyDescriptor = carrierDescriptor(desc.eh(0), _this__u8e3s4.fj());
          var keyKind = keyDescriptor.xg();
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
            if (_this__u8e3s4.ox_1.ez_1) {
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
    if (equals(_this__u8e3s4.xg(), CONTEXTUAL_getInstance())) {
      var tmp0_safe_receiver = getContextualDescriptor(module_0, _this__u8e3s4);
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : carrierDescriptor(tmp0_safe_receiver, module_0);
      tmp = tmp1_elvis_lhs == null ? _this__u8e3s4 : tmp1_elvis_lhs;
    } else if (_this__u8e3s4.yg()) {
      tmp = carrierDescriptor(_this__u8e3s4.eh(0), module_0);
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
    $this.x17(lastPosition, current);
    return appendEsc($this, current + 1 | 0);
  }
  function decodedString($this, lastPosition, currentPosition) {
    $this.x17(lastPosition, currentPosition);
    var result = $this.hy_1.toString();
    $this.hy_1.ka(0);
    return result;
  }
  function takePeeked($this) {
    // Inline function 'kotlin.also' call
    var this_0 = ensureNotNull($this.gy_1);
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.takePeeked.<anonymous>' call
    $this.gy_1 = null;
    return this_0;
  }
  function wasUnquotedString($this) {
    return !(charSequenceGet($this.y17(), $this.ey_1 - 1 | 0) === _Char___init__impl__6a9atx(34));
  }
  function appendEsc($this, startPosition) {
    var currentPosition = startPosition;
    currentPosition = $this.z17(currentPosition);
    if (currentPosition === -1) {
      $this.k12('Expected escape sequence to continue, got EOF');
    }
    var tmp = $this.y17();
    var tmp0 = currentPosition;
    currentPosition = tmp0 + 1 | 0;
    var currentChar = charSequenceGet(tmp, tmp0);
    if (currentChar === _Char___init__impl__6a9atx(117)) {
      return appendHex($this, $this.y17(), currentPosition);
    }
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char__toInt_impl_vasixd(currentChar);
    var c = escapeToChar(tmp$ret$0);
    if (c === _Char___init__impl__6a9atx(0)) {
      $this.k12("Invalid escaped char '" + toString_1(currentChar) + "'");
    }
    $this.hy_1.a8(c);
    return currentPosition;
  }
  function appendHex($this, source, startPos) {
    if ((startPos + 4 | 0) >= charSequenceLength(source)) {
      $this.ey_1 = startPos;
      $this.a18();
      if (($this.ey_1 + 4 | 0) >= charSequenceLength(source)) {
        $this.k12('Unexpected EOF during unicode escape');
      }
      return appendHex($this, source, $this.ey_1);
    }
    $this.hy_1.a8(numberToChar((((fromHexChar($this, source, startPos) << 12) + (fromHexChar($this, source, startPos + 1 | 0) << 8) | 0) + (fromHexChar($this, source, startPos + 2 | 0) << 4) | 0) + fromHexChar($this, source, startPos + 3 | 0) | 0));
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
      $this.k12("Invalid toHexChar char '" + toString_1(character) + "' in unicode escape");
    }
    return tmp;
  }
  function consumeBoolean2($this, start) {
    var current = $this.z17(start);
    if (current >= charSequenceLength($this.y17()) || current === -1) {
      $this.k12('EOF');
    }
    // Inline function 'kotlin.code' call
    var tmp = $this.y17();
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
        $this.k12("Expected valid boolean literal prefix, but had '" + $this.o13() + "'");
      }
    }
    return tmp_0;
  }
  function consumeBooleanLiteral($this, literalSuffix, current) {
    if ((charSequenceLength($this.y17()) - current | 0) < literalSuffix.length) {
      $this.k12('Unexpected end of boolean literal');
    }
    var inductionVariable = 0;
    var last = charSequenceLength(literalSuffix) - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var expected = charSequenceGet(literalSuffix, i);
        var actual = charSequenceGet($this.y17(), current + i | 0);
        // Inline function 'kotlin.code' call
        var tmp = Char__toInt_impl_vasixd(expected);
        // Inline function 'kotlin.code' call
        if (!(tmp === (Char__toInt_impl_vasixd(actual) | 32))) {
          $this.k12("Expected valid boolean literal prefix, but had '" + $this.o13() + "'");
        }
      }
       while (inductionVariable <= last);
    $this.ey_1 = current + literalSuffix.length | 0;
  }
  function consumeNumericLiteral$calculateExponent(exponentAccumulator, isExponentPositive) {
    var tmp;
    switch (isExponentPositive) {
      case false:
        // Inline function 'kotlin.math.pow' call

        var x = -exponentAccumulator.b3();
        tmp = Math.pow(10.0, x);
        break;
      case true:
        // Inline function 'kotlin.math.pow' call

        var x_0 = exponentAccumulator.b3();
        tmp = Math.pow(10.0, x_0);
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  }
  function AbstractJsonLexer() {
    this.ey_1 = 0;
    this.fy_1 = new JsonPath();
    this.gy_1 = null;
    this.hy_1 = StringBuilder_init_$Create$();
  }
  protoOf(AbstractJsonLexer).a18 = function () {
  };
  protoOf(AbstractJsonLexer).b18 = function (c) {
    return (((c === _Char___init__impl__6a9atx(125) ? true : c === _Char___init__impl__6a9atx(93)) ? true : c === _Char___init__impl__6a9atx(58)) ? true : c === _Char___init__impl__6a9atx(44)) ? false : true;
  };
  protoOf(AbstractJsonLexer).iy = function () {
    var nextToken = this.q13();
    if (!(nextToken === 10)) {
      this.k12('Expected EOF after parsing, but had ' + toString_1(charSequenceGet(this.y17(), this.ey_1 - 1 | 0)) + ' instead');
    }
  };
  protoOf(AbstractJsonLexer).k13 = function (expected) {
    var token = this.q13();
    if (!(token === expected)) {
      this.c18(expected);
    }
    return token;
  };
  protoOf(AbstractJsonLexer).a15 = function (expected) {
    this.a18();
    var source = this.y17();
    var cpos = this.ey_1;
    $l$loop_0: while (true) {
      cpos = this.z17(cpos);
      if (cpos === -1)
        break $l$loop_0;
      var tmp0 = cpos;
      cpos = tmp0 + 1 | 0;
      var c = charSequenceGet(source, tmp0);
      if (c === _Char___init__impl__6a9atx(32) || c === _Char___init__impl__6a9atx(10) || c === _Char___init__impl__6a9atx(13) || c === _Char___init__impl__6a9atx(9))
        continue $l$loop_0;
      this.ey_1 = cpos;
      if (c === expected)
        return Unit_instance;
      this.d18(expected);
    }
    this.ey_1 = cpos;
    this.d18(expected);
  };
  protoOf(AbstractJsonLexer).d18 = function (expected) {
    if (this.ey_1 > 0 && expected === _Char___init__impl__6a9atx(34)) {
      var tmp$ret$1;
      $l$block: {
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.withPositionRollback' call
        var snapshot = this.ey_1;
        try {
          // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.unexpectedToken.<anonymous>' call
          this.ey_1 = this.ey_1 - 1 | 0;
          tmp$ret$1 = this.o13();
          break $l$block;
        }finally {
          this.ey_1 = snapshot;
        }
      }
      var inputLiteral = tmp$ret$1;
      if (inputLiteral === 'null') {
        this.j12("Expected string literal but 'null' literal was found", this.ey_1 - 1 | 0, "Use 'coerceInputValues = true' in 'Json {}' builder to coerce nulls if property has a default value.");
      }
    }
    this.c18(charToTokenClass(expected));
  };
  protoOf(AbstractJsonLexer).e18 = function (expectedToken, wasConsumed) {
    var expected = tokenDescription(expectedToken);
    var position = wasConsumed ? this.ey_1 - 1 | 0 : this.ey_1;
    var s = this.ey_1 === charSequenceLength(this.y17()) || position < 0 ? 'EOF' : toString_1(charSequenceGet(this.y17(), position));
    this.k12('Expected ' + expected + ", but had '" + s + "' instead", position);
  };
  protoOf(AbstractJsonLexer).c18 = function (expectedToken, wasConsumed, $super) {
    wasConsumed = wasConsumed === VOID ? true : wasConsumed;
    return $super === VOID ? this.e18(expectedToken, wasConsumed) : $super.e18.call(this, expectedToken, wasConsumed);
  };
  protoOf(AbstractJsonLexer).l13 = function () {
    var source = this.y17();
    var cpos = this.ey_1;
    $l$loop_0: while (true) {
      cpos = this.z17(cpos);
      if (cpos === -1)
        break $l$loop_0;
      var ch = charSequenceGet(source, cpos);
      if (ch === _Char___init__impl__6a9atx(32) || ch === _Char___init__impl__6a9atx(10) || ch === _Char___init__impl__6a9atx(13) || ch === _Char___init__impl__6a9atx(9)) {
        cpos = cpos + 1 | 0;
        continue $l$loop_0;
      }
      this.ey_1 = cpos;
      return charToTokenClass(ch);
    }
    this.ey_1 = cpos;
    return 10;
  };
  protoOf(AbstractJsonLexer).c15 = function (doConsume) {
    var current = this.f18();
    current = this.z17(current);
    var len = charSequenceLength(this.y17()) - current | 0;
    if (len < 4 || current === -1)
      return false;
    var inductionVariable = 0;
    if (inductionVariable <= 3)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!(charSequenceGet('null', i) === charSequenceGet(this.y17(), current + i | 0)))
          return false;
      }
       while (inductionVariable <= 3);
    if (len > 4 && charToTokenClass(charSequenceGet(this.y17(), current + 4 | 0)) === 0)
      return false;
    if (doConsume) {
      this.ey_1 = current + 4 | 0;
    }
    return true;
  };
  protoOf(AbstractJsonLexer).n15 = function (doConsume, $super) {
    doConsume = doConsume === VOID ? true : doConsume;
    return $super === VOID ? this.c15(doConsume) : $super.c15.call(this, doConsume);
  };
  protoOf(AbstractJsonLexer).f18 = function () {
    var current = this.ey_1;
    $l$loop_0: while (true) {
      current = this.z17(current);
      if (current === -1)
        break $l$loop_0;
      var c = charSequenceGet(this.y17(), current);
      if (c === _Char___init__impl__6a9atx(32) || c === _Char___init__impl__6a9atx(10) || c === _Char___init__impl__6a9atx(13) || c === _Char___init__impl__6a9atx(9)) {
        current = current + 1 | 0;
      } else {
        break $l$loop_0;
      }
    }
    this.ey_1 = current;
    return current;
  };
  protoOf(AbstractJsonLexer).d15 = function (isLenient) {
    var token = this.l13();
    var tmp;
    if (isLenient) {
      if (!(token === 1) && !(token === 0))
        return null;
      tmp = this.o13();
    } else {
      if (!(token === 1))
        return null;
      tmp = this.n13();
    }
    var string = tmp;
    this.gy_1 = string;
    return string;
  };
  protoOf(AbstractJsonLexer).g18 = function () {
    this.gy_1 = null;
  };
  protoOf(AbstractJsonLexer).h18 = function (startPos, endPos) {
    // Inline function 'kotlin.text.substring' call
    var this_0 = this.y17();
    return toString(charSequenceSubSequence(this_0, startPos, endPos));
  };
  protoOf(AbstractJsonLexer).n13 = function () {
    if (!(this.gy_1 == null)) {
      return takePeeked(this);
    }
    return this.g15();
  };
  protoOf(AbstractJsonLexer).consumeString2 = function (source, startPosition, current) {
    var currentPosition = current;
    var lastPosition = startPosition;
    var char = charSequenceGet(source, currentPosition);
    var usedAppend = false;
    while (!(char === _Char___init__impl__6a9atx(34))) {
      if (char === _Char___init__impl__6a9atx(92)) {
        usedAppend = true;
        currentPosition = this.z17(appendEscape(this, lastPosition, currentPosition));
        if (currentPosition === -1) {
          this.k12('Unexpected EOF', currentPosition);
        }
        lastPosition = currentPosition;
      } else {
        currentPosition = currentPosition + 1 | 0;
        if (currentPosition >= charSequenceLength(source)) {
          usedAppend = true;
          this.x17(lastPosition, currentPosition);
          currentPosition = this.z17(currentPosition);
          if (currentPosition === -1) {
            this.k12('Unexpected EOF', currentPosition);
          }
          lastPosition = currentPosition;
        }
      }
      char = charSequenceGet(source, currentPosition);
    }
    var tmp;
    if (!usedAppend) {
      tmp = this.h18(lastPosition, currentPosition);
    } else {
      tmp = decodedString(this, lastPosition, currentPosition);
    }
    var string = tmp;
    this.ey_1 = currentPosition + 1 | 0;
    return string;
  };
  protoOf(AbstractJsonLexer).h15 = function () {
    var result = this.o13();
    if (result === 'null' && wasUnquotedString(this)) {
      this.k12("Unexpected 'null' value instead of string literal");
    }
    return result;
  };
  protoOf(AbstractJsonLexer).o13 = function () {
    if (!(this.gy_1 == null)) {
      return takePeeked(this);
    }
    var current = this.f18();
    if (current >= charSequenceLength(this.y17()) || current === -1) {
      this.k12('EOF', current);
    }
    var token = charToTokenClass(charSequenceGet(this.y17(), current));
    if (token === 1) {
      return this.n13();
    }
    if (!(token === 0)) {
      this.k12('Expected beginning of the string, but got ' + toString_1(charSequenceGet(this.y17(), current)));
    }
    var usedAppend = false;
    while (charToTokenClass(charSequenceGet(this.y17(), current)) === 0) {
      current = current + 1 | 0;
      if (current >= charSequenceLength(this.y17())) {
        usedAppend = true;
        this.x17(this.ey_1, current);
        var eof = this.z17(current);
        if (eof === -1) {
          this.ey_1 = current;
          return decodedString(this, 0, 0);
        } else {
          current = eof;
        }
      }
    }
    var tmp;
    if (!usedAppend) {
      tmp = this.h18(this.ey_1, current);
    } else {
      tmp = decodedString(this, this.ey_1, current);
    }
    var result = tmp;
    this.ey_1 = current;
    return result;
  };
  protoOf(AbstractJsonLexer).x17 = function (fromIndex, toIndex) {
    this.hy_1.fa(this.y17(), fromIndex, toIndex);
  };
  protoOf(AbstractJsonLexer).f15 = function (allowLenientStrings) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var tokenStack = ArrayList_init_$Create$();
    var lastToken = this.l13();
    if (!(lastToken === 8) && !(lastToken === 6)) {
      this.o13();
      return Unit_instance;
    }
    $l$loop: while (true) {
      lastToken = this.l13();
      if (lastToken === 1) {
        if (allowLenientStrings) {
          this.o13();
        } else {
          this.g15();
        }
        continue $l$loop;
      }
      var tmp0_subject = lastToken;
      if (tmp0_subject === 8 ? true : tmp0_subject === 6) {
        tokenStack.d(lastToken);
      } else if (tmp0_subject === 9) {
        if (!(last(tokenStack) === 8))
          throw JsonDecodingException_0(this.ey_1, 'found ] instead of } at path: ' + this.fy_1.toString(), this.y17());
        removeLast(tokenStack);
      } else if (tmp0_subject === 7) {
        if (!(last(tokenStack) === 6))
          throw JsonDecodingException_0(this.ey_1, 'found } instead of ] at path: ' + this.fy_1.toString(), this.y17());
        removeLast(tokenStack);
      } else if (tmp0_subject === 10) {
        this.k12('Unexpected end of input due to malformed JSON during ignoring unknown keys');
      }
      this.q13();
      if (tokenStack.l() === 0)
        return Unit_instance;
    }
  };
  protoOf(AbstractJsonLexer).toString = function () {
    return "JsonReader(source='" + toString(this.y17()) + "', currentPosition=" + this.ey_1 + ')';
  };
  protoOf(AbstractJsonLexer).e15 = function (key) {
    var processed = this.h18(0, this.ey_1);
    var lastIndexOf_0 = lastIndexOf(processed, key);
    this.j12("Encountered an unknown key '" + key + "'", lastIndexOf_0, "Use 'ignoreUnknownKeys = true' in 'Json {}' builder to ignore unknown keys.");
  };
  protoOf(AbstractJsonLexer).j12 = function (message, position, hint) {
    var tmp;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(hint) === 0) {
      tmp = '';
    } else {
      tmp = '\n' + hint;
    }
    var hintMessage = tmp;
    throw JsonDecodingException_0(position, message + ' at path: ' + this.fy_1.x12() + hintMessage, this.y17());
  };
  protoOf(AbstractJsonLexer).k12 = function (message, position, hint, $super) {
    position = position === VOID ? this.ey_1 : position;
    hint = hint === VOID ? '' : hint;
    return $super === VOID ? this.j12(message, position, hint) : $super.j12.call(this, message, position, hint);
  };
  protoOf(AbstractJsonLexer).i10 = function () {
    var current = this.f18();
    current = this.z17(current);
    if (current >= charSequenceLength(this.y17()) || current === -1) {
      this.k12('EOF');
    }
    var tmp;
    if (charSequenceGet(this.y17(), current) === _Char___init__impl__6a9atx(34)) {
      current = current + 1 | 0;
      if (current === charSequenceLength(this.y17())) {
        this.k12('EOF');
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
    $l$loop_4: while (!(current === charSequenceLength(this.y17()))) {
      var ch = charSequenceGet(this.y17(), current);
      if ((ch === _Char___init__impl__6a9atx(101) || ch === _Char___init__impl__6a9atx(69)) && !hasExponent) {
        if (current === start) {
          this.k12('Unexpected symbol ' + toString_1(ch) + ' in numeric literal');
        }
        isExponentPositive = true;
        hasExponent = true;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      if (ch === _Char___init__impl__6a9atx(45) && hasExponent) {
        if (current === start) {
          this.k12("Unexpected symbol '-' in numeric literal");
        }
        isExponentPositive = false;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      if (ch === _Char___init__impl__6a9atx(43) && hasExponent) {
        if (current === start) {
          this.k12("Unexpected symbol '+' in numeric literal");
        }
        isExponentPositive = true;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      if (ch === _Char___init__impl__6a9atx(45)) {
        if (!(current === start)) {
          this.k12("Unexpected symbol '-' in numeric literal");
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
        this.k12("Unexpected symbol '" + toString_1(ch) + "' in numeric literal");
      }
      if (hasExponent) {
        // Inline function 'kotlin.Long.plus' call
        // Inline function 'kotlin.Long.times' call
        exponentAccumulator = exponentAccumulator.o2(toLong(10)).m2(toLong(digit));
        continue $l$loop_4;
      }
      // Inline function 'kotlin.Long.minus' call
      // Inline function 'kotlin.Long.times' call
      accumulator = accumulator.o2(toLong(10)).n2(toLong(digit));
      if (accumulator.w(new Long(0, 0)) > 0) {
        this.k12('Numeric value overflow');
      }
    }
    var hasChars = !(current === start);
    if (start === current || (isNegative && start === (current - 1 | 0))) {
      this.k12('Expected numeric literal');
    }
    if (hasQuotation) {
      if (!hasChars) {
        this.k12('EOF');
      }
      if (!(charSequenceGet(this.y17(), current) === _Char___init__impl__6a9atx(34))) {
        this.k12('Expected closing quotation mark');
      }
      current = current + 1 | 0;
    }
    this.ey_1 = current;
    if (hasExponent) {
      var doubleAccumulator = accumulator.b3() * consumeNumericLiteral$calculateExponent(exponentAccumulator, isExponentPositive);
      if (doubleAccumulator > (new Long(-1, 2147483647)).b3() || doubleAccumulator < (new Long(0, -2147483648)).b3()) {
        this.k12('Numeric value overflow');
      }
      // Inline function 'kotlin.math.floor' call
      if (!(Math.floor(doubleAccumulator) === doubleAccumulator)) {
        this.k12("Can't convert " + doubleAccumulator + ' to Long');
      }
      accumulator = numberToLong(doubleAccumulator);
    }
    var tmp_0;
    if (isNegative) {
      tmp_0 = accumulator;
    } else if (!accumulator.equals(new Long(0, -2147483648))) {
      tmp_0 = accumulator.r2();
    } else {
      this.k12('Numeric value overflow');
    }
    return tmp_0;
  };
  protoOf(AbstractJsonLexer).o15 = function () {
    var current = this.f18();
    if (current === charSequenceLength(this.y17())) {
      this.k12('EOF');
    }
    var tmp;
    if (charSequenceGet(this.y17(), current) === _Char___init__impl__6a9atx(34)) {
      current = current + 1 | 0;
      tmp = true;
    } else {
      tmp = false;
    }
    var hasQuotation = tmp;
    var result = consumeBoolean2(this, current);
    if (hasQuotation) {
      if (this.ey_1 === charSequenceLength(this.y17())) {
        this.k12('EOF');
      }
      if (!(charSequenceGet(this.y17(), this.ey_1) === _Char___init__impl__6a9atx(34))) {
        this.k12('Expected closing quotation mark');
      }
      this.ey_1 = this.ey_1 + 1 | 0;
    }
    return result;
  };
  function charToTokenClass(c) {
    var tmp;
    // Inline function 'kotlin.code' call
    if (Char__toInt_impl_vasixd(c) < 126) {
      var tmp_0 = CharMappings_getInstance().j18_1;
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
    return c < 117 ? CharMappings_getInstance().i18_1[c] : _Char___init__impl__6a9atx(0);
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
      $this.i18_1[tmp$ret$0] = numberToChar(c);
    }
  }
  function initC2ESC_0($this, c, esc) {
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char__toInt_impl_vasixd(c);
    return initC2ESC($this, tmp$ret$0, esc);
  }
  function initC2TC($this, c, cl) {
    $this.j18_1[c] = cl;
  }
  function initC2TC_0($this, c, cl) {
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char__toInt_impl_vasixd(c);
    return initC2TC($this, tmp$ret$0, cl);
  }
  function CharMappings() {
    CharMappings_instance = this;
    this.i18_1 = charArray(117);
    this.j18_1 = new Int8Array(126);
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
    this.o18_1 = source;
  }
  protoOf(StringJsonLexer).y17 = function () {
    return this.o18_1;
  };
  protoOf(StringJsonLexer).z17 = function (position) {
    return position < this.o18_1.length ? position : -1;
  };
  protoOf(StringJsonLexer).q13 = function () {
    var source = this.o18_1;
    $l$loop: while (!(this.ey_1 === -1) && this.ey_1 < source.length) {
      var tmp1 = this.ey_1;
      this.ey_1 = tmp1 + 1 | 0;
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
  protoOf(StringJsonLexer).b15 = function () {
    var current = this.f18();
    if (current === this.o18_1.length || current === -1)
      return false;
    if (charSequenceGet(this.o18_1, current) === _Char___init__impl__6a9atx(44)) {
      this.ey_1 = this.ey_1 + 1 | 0;
      return true;
    }
    return false;
  };
  protoOf(StringJsonLexer).m13 = function () {
    var current = this.ey_1;
    if (current === -1)
      return false;
    $l$loop: while (current < this.o18_1.length) {
      var c = charSequenceGet(this.o18_1, current);
      if (c === _Char___init__impl__6a9atx(32) || c === _Char___init__impl__6a9atx(10) || c === _Char___init__impl__6a9atx(13) || c === _Char___init__impl__6a9atx(9)) {
        current = current + 1 | 0;
        continue $l$loop;
      }
      this.ey_1 = current;
      return this.b18(c);
    }
    this.ey_1 = current;
    return false;
  };
  protoOf(StringJsonLexer).f18 = function () {
    var current = this.ey_1;
    if (current === -1)
      return current;
    $l$loop: while (current < this.o18_1.length) {
      var c = charSequenceGet(this.o18_1, current);
      if (c === _Char___init__impl__6a9atx(32) || c === _Char___init__impl__6a9atx(10) || c === _Char___init__impl__6a9atx(13) || c === _Char___init__impl__6a9atx(9)) {
        current = current + 1 | 0;
      } else {
        break $l$loop;
      }
    }
    this.ey_1 = current;
    return current;
  };
  protoOf(StringJsonLexer).a15 = function (expected) {
    if (this.ey_1 === -1) {
      this.d18(expected);
    }
    var source = this.o18_1;
    $l$loop: while (this.ey_1 < source.length) {
      var tmp1 = this.ey_1;
      this.ey_1 = tmp1 + 1 | 0;
      var c = charSequenceGet(source, tmp1);
      if (c === _Char___init__impl__6a9atx(32) || c === _Char___init__impl__6a9atx(10) || c === _Char___init__impl__6a9atx(13) || c === _Char___init__impl__6a9atx(9))
        continue $l$loop;
      if (c === expected)
        return Unit_instance;
      this.d18(expected);
    }
    this.ey_1 = -1;
    this.d18(expected);
  };
  protoOf(StringJsonLexer).g15 = function () {
    this.a15(_Char___init__impl__6a9atx(34));
    var current = this.ey_1;
    var closingQuote = indexOf(this.o18_1, _Char___init__impl__6a9atx(34), current);
    if (closingQuote === -1) {
      this.o13();
      this.e18(1, false);
    }
    var inductionVariable = current;
    if (inductionVariable < closingQuote)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (charSequenceGet(this.o18_1, i) === _Char___init__impl__6a9atx(92)) {
          return this.consumeString2(this.o18_1, this.ey_1, i);
        }
      }
       while (inductionVariable < closingQuote);
    this.ey_1 = closingQuote + 1 | 0;
    // Inline function 'kotlin.text.substring' call
    // Inline function 'kotlin.js.asDynamic' call
    return this.o18_1.substring(current, closingQuote);
  };
  protoOf(StringJsonLexer).i15 = function (keyToMatch, isLenient) {
    var positionSnapshot = this.ey_1;
    try {
      if (!(this.q13() === 6))
        return null;
      var firstKey = this.d15(isLenient);
      if (!(firstKey === keyToMatch))
        return null;
      this.g18();
      if (!(this.q13() === 5))
        return null;
      return this.d15(isLenient);
    }finally {
      this.ey_1 = positionSnapshot;
      this.g18();
    }
  };
  function get_schemaCache(_this__u8e3s4) {
    return _this__u8e3s4.qx_1;
  }
  function JsonToStringWriter() {
    this.ux_1 = StringBuilder_init_$Create$_0(128);
  }
  protoOf(JsonToStringWriter).o11 = function (value) {
    this.ux_1.ia(value);
  };
  protoOf(JsonToStringWriter).i11 = function (char) {
    this.ux_1.a8(char);
  };
  protoOf(JsonToStringWriter).k11 = function (text) {
    this.ux_1.z7(text);
  };
  protoOf(JsonToStringWriter).u11 = function (text) {
    printQuoted(this.ux_1, text);
  };
  protoOf(JsonToStringWriter).vx = function () {
    this.ux_1.la();
  };
  protoOf(JsonToStringWriter).toString = function () {
    return this.ux_1.toString();
  };
  function createMapForCache(initialCapacity) {
    return HashMap_init_$Create$(initialCapacity);
  }
  //region block: post-declaration
  protoOf(JsonObject).asJsReadonlyMapView = asJsReadonlyMapView;
  protoOf(JsonArray).asJsReadonlyArrayView = asJsReadonlyArrayView;
  protoOf(defer$1).rg = get_isNullable;
  protoOf(defer$1).yg = get_isInline;
  protoOf(defer$1).ah = get_annotations;
  protoOf(PolymorphismValidator).kx = contextual;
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
  _.$_$.a = Default_getInstance;
  _.$_$.b = Json_0;
  _.$_$.c = get_jsonObject;
  _.$_$.d = get_jsonPrimitive;
  //endregion
  return _;
}));

//# sourceMappingURL=kotlinx-serialization-kotlinx-serialization-json.js.map
