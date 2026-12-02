(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-serialization-kotlinx-serialization-core'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'kotlinx-serialization-kotlinx-serialization-core'.");
    }
    globalThis['kotlinx-serialization-kotlinx-serialization-core'] = factory(typeof globalThis['kotlinx-serialization-kotlinx-serialization-core'] === 'undefined' ? {} : globalThis['kotlinx-serialization-kotlinx-serialization-core'], globalThis['kotlin-kotlin-stdlib']);
  }
}(function (_, kotlin_kotlin) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var protoOf = kotlin_kotlin.$_$.x6;
  var initMetadataForInterface = kotlin_kotlin.$_$.d6;
  var VOID = kotlin_kotlin.$_$.c;
  var getKClassFromExpression = kotlin_kotlin.$_$.a;
  var initMetadataForClass = kotlin_kotlin.$_$.a6;
  var IllegalArgumentException_init_$Init$ = kotlin_kotlin.$_$.p;
  var objectCreate = kotlin_kotlin.$_$.w6;
  var captureStack = kotlin_kotlin.$_$.l5;
  var IllegalArgumentException_init_$Init$_0 = kotlin_kotlin.$_$.q;
  var IllegalArgumentException_init_$Init$_1 = kotlin_kotlin.$_$.s;
  var IllegalArgumentException = kotlin_kotlin.$_$.u8;
  var toString = kotlin_kotlin.$_$.b7;
  var THROW_CCE = kotlin_kotlin.$_$.w8;
  var isInterface = kotlin_kotlin.$_$.o6;
  var emptyList = kotlin_kotlin.$_$.c4;
  var isBlank = kotlin_kotlin.$_$.q7;
  var IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.r;
  var equals = kotlin_kotlin.$_$.t5;
  var toList = kotlin_kotlin.$_$.c5;
  var ArrayList_init_$Create$ = kotlin_kotlin.$_$.f;
  var HashSet_init_$Create$ = kotlin_kotlin.$_$.k;
  var Unit_instance = kotlin_kotlin.$_$.e3;
  var toHashSet = kotlin_kotlin.$_$.a5;
  var copyToArray = kotlin_kotlin.$_$.b4;
  var toBooleanArray = kotlin_kotlin.$_$.z4;
  var withIndex = kotlin_kotlin.$_$.f5;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.o3;
  var ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.e;
  var to = kotlin_kotlin.$_$.s9;
  var toMap = kotlin_kotlin.$_$.d5;
  var lazy = kotlin_kotlin.$_$.o9;
  var contentEquals = kotlin_kotlin.$_$.p3;
  var until = kotlin_kotlin.$_$.j7;
  var joinToString = kotlin_kotlin.$_$.j4;
  var KProperty1 = kotlin_kotlin.$_$.l7;
  var getPropertyCallableRef = kotlin_kotlin.$_$.x5;
  var initMetadataForObject = kotlin_kotlin.$_$.f6;
  var ensureNotNull = kotlin_kotlin.$_$.j9;
  var getStringHashCode = kotlin_kotlin.$_$.y5;
  var Long = kotlin_kotlin.$_$.v8;
  var Char = kotlin_kotlin.$_$.p8;
  var Duration__toIsoString_impl_9h6wsm = kotlin_kotlin.$_$.w;
  var Duration = kotlin_kotlin.$_$.o8;
  var Companion_getInstance = kotlin_kotlin.$_$.w2;
  var toIntOrNull = kotlin_kotlin.$_$.e8;
  var hashCode = kotlin_kotlin.$_$.z5;
  var IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.t;
  var ArrayList = kotlin_kotlin.$_$.f3;
  var ArrayList_init_$Create$_1 = kotlin_kotlin.$_$.g;
  var KtList = kotlin_kotlin.$_$.j3;
  var KtMap = kotlin_kotlin.$_$.l3;
  var LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.l;
  var LinkedHashMap = kotlin_kotlin.$_$.h3;
  var LinkedHashMap_init_$Create$_0 = kotlin_kotlin.$_$.m;
  var isArray = kotlin_kotlin.$_$.g6;
  var arrayIterator = kotlin_kotlin.$_$.j5;
  var asList = kotlin_kotlin.$_$.n3;
  var Collection = kotlin_kotlin.$_$.g3;
  var step = kotlin_kotlin.$_$.i7;
  var KtMutableMap = kotlin_kotlin.$_$.m3;
  var getValue = kotlin_kotlin.$_$.f4;
  var longArray = kotlin_kotlin.$_$.r6;
  var initMetadataForCompanion = kotlin_kotlin.$_$.b6;
  var get_lastIndex = kotlin_kotlin.$_$.k4;
  var countTrailingZeroBits = kotlin_kotlin.$_$.h9;
  var indexOf = kotlin_kotlin.$_$.g4;
  var contentToString = kotlin_kotlin.$_$.r3;
  var Enum = kotlin_kotlin.$_$.s8;
  var fillArrayVal = kotlin_kotlin.$_$.u5;
  var LazyThreadSafetyMode_PUBLICATION_getInstance = kotlin_kotlin.$_$.d;
  var lazy_0 = kotlin_kotlin.$_$.n9;
  var HashSet_init_$Create$_0 = kotlin_kotlin.$_$.j;
  var HashMap_init_$Create$ = kotlin_kotlin.$_$.i;
  var booleanArray = kotlin_kotlin.$_$.k5;
  var emptyMap = kotlin_kotlin.$_$.d4;
  var contentHashCode = kotlin_kotlin.$_$.q3;
  var Companion_getInstance_0 = kotlin_kotlin.$_$.x2;
  var isCharArray = kotlin_kotlin.$_$.j6;
  var charArray = kotlin_kotlin.$_$.n5;
  var DoubleCompanionObject_instance = kotlin_kotlin.$_$.q2;
  var isDoubleArray = kotlin_kotlin.$_$.l6;
  var FloatCompanionObject_instance = kotlin_kotlin.$_$.r2;
  var isFloatArray = kotlin_kotlin.$_$.m6;
  var Companion_getInstance_1 = kotlin_kotlin.$_$.y2;
  var isLongArray = kotlin_kotlin.$_$.p6;
  var Companion_getInstance_2 = kotlin_kotlin.$_$.c3;
  var _ULongArray___get_size__impl__ju6dtr = kotlin_kotlin.$_$.d2;
  var ULongArray = kotlin_kotlin.$_$.c9;
  var _ULongArray___init__impl__twm1l3 = kotlin_kotlin.$_$.z1;
  var _ULong___init__impl__c78o9k = kotlin_kotlin.$_$.w1;
  var ULongArray__get_impl_pr71q9 = kotlin_kotlin.$_$.b2;
  var _ULong___get_data__impl__fggpzb = kotlin_kotlin.$_$.x1;
  var IntCompanionObject_instance = kotlin_kotlin.$_$.s2;
  var isIntArray = kotlin_kotlin.$_$.n6;
  var Companion_getInstance_3 = kotlin_kotlin.$_$.b3;
  var _UIntArray___get_size__impl__r6l8ci = kotlin_kotlin.$_$.u1;
  var UIntArray = kotlin_kotlin.$_$.a9;
  var _UIntArray___init__impl__ghjpc6 = kotlin_kotlin.$_$.q1;
  var _UInt___init__impl__l7qpdl = kotlin_kotlin.$_$.n1;
  var UIntArray__get_impl_gp5kza = kotlin_kotlin.$_$.s1;
  var _UInt___get_data__impl__f0vqqw = kotlin_kotlin.$_$.o1;
  var ShortCompanionObject_instance = kotlin_kotlin.$_$.t2;
  var isShortArray = kotlin_kotlin.$_$.q6;
  var Companion_getInstance_4 = kotlin_kotlin.$_$.d3;
  var _UShortArray___get_size__impl__jqto1b = kotlin_kotlin.$_$.m2;
  var UShortArray = kotlin_kotlin.$_$.e9;
  var _UShortArray___init__impl__9b26ef = kotlin_kotlin.$_$.i2;
  var _UShort___init__impl__jigrne = kotlin_kotlin.$_$.f2;
  var UShortArray__get_impl_fnbhmx = kotlin_kotlin.$_$.k2;
  var _UShort___get_data__impl__g0245 = kotlin_kotlin.$_$.g2;
  var ByteCompanionObject_instance = kotlin_kotlin.$_$.p2;
  var isByteArray = kotlin_kotlin.$_$.i6;
  var Companion_getInstance_5 = kotlin_kotlin.$_$.a3;
  var _UByteArray___get_size__impl__h6pkdv = kotlin_kotlin.$_$.l1;
  var UByteArray = kotlin_kotlin.$_$.y8;
  var _UByteArray___init__impl__ip4y9n = kotlin_kotlin.$_$.i1;
  var _UByte___init__impl__g9hnc4 = kotlin_kotlin.$_$.e1;
  var UByteArray__get_impl_t5f3hv = kotlin_kotlin.$_$.j1;
  var _UByte___get_data__impl__jof9qr = kotlin_kotlin.$_$.f1;
  var BooleanCompanionObject_instance = kotlin_kotlin.$_$.o2;
  var isBooleanArray = kotlin_kotlin.$_$.h6;
  var coerceAtLeast = kotlin_kotlin.$_$.e7;
  var copyOf = kotlin_kotlin.$_$.v3;
  var copyOf_0 = kotlin_kotlin.$_$.x3;
  var copyOf_1 = kotlin_kotlin.$_$.y3;
  var copyOf_2 = kotlin_kotlin.$_$.t3;
  var _ULongArray___get_storage__impl__28e64j = kotlin_kotlin.$_$.e2;
  var _ULongArray___init__impl__twm1l3_0 = kotlin_kotlin.$_$.a2;
  var ULongArray__set_impl_z19mvh = kotlin_kotlin.$_$.c2;
  var copyOf_3 = kotlin_kotlin.$_$.a4;
  var _UIntArray___get_storage__impl__92a0v0 = kotlin_kotlin.$_$.v1;
  var _UIntArray___init__impl__ghjpc6_0 = kotlin_kotlin.$_$.r1;
  var UIntArray__set_impl_7f2zu2 = kotlin_kotlin.$_$.t1;
  var copyOf_4 = kotlin_kotlin.$_$.s3;
  var _UShortArray___get_storage__impl__t2jpv5 = kotlin_kotlin.$_$.n2;
  var _UShortArray___init__impl__9b26ef_0 = kotlin_kotlin.$_$.j2;
  var UShortArray__set_impl_6d8whp = kotlin_kotlin.$_$.l2;
  var copyOf_5 = kotlin_kotlin.$_$.w3;
  var _UByteArray___get_storage__impl__d4kctt = kotlin_kotlin.$_$.m1;
  var _UByteArray___init__impl__ip4y9n_0 = kotlin_kotlin.$_$.h1;
  var UByteArray__set_impl_jvcicn = kotlin_kotlin.$_$.k1;
  var copyOf_6 = kotlin_kotlin.$_$.u3;
  var Unit = kotlin_kotlin.$_$.g9;
  var trimIndent = kotlin_kotlin.$_$.m8;
  var equals_0 = kotlin_kotlin.$_$.o7;
  var charSequenceLength = kotlin_kotlin.$_$.p5;
  var charSequenceGet = kotlin_kotlin.$_$.o5;
  var toString_0 = kotlin_kotlin.$_$.a1;
  var titlecase = kotlin_kotlin.$_$.a8;
  var isLowerCase = kotlin_kotlin.$_$.s7;
  var PrimitiveClasses_getInstance = kotlin_kotlin.$_$.v2;
  var StringCompanionObject_instance = kotlin_kotlin.$_$.u2;
  var getKClass = kotlin_kotlin.$_$.b;
  var ULong = kotlin_kotlin.$_$.d9;
  var UInt = kotlin_kotlin.$_$.b9;
  var UShort = kotlin_kotlin.$_$.f9;
  var UByte = kotlin_kotlin.$_$.z8;
  var mapOf = kotlin_kotlin.$_$.q4;
  var lastOrNull = kotlin_kotlin.$_$.m4;
  var get_lastIndex_0 = kotlin_kotlin.$_$.l4;
  var KClass = kotlin_kotlin.$_$.k7;
  var get_indices = kotlin_kotlin.$_$.i4;
  var IndexOutOfBoundsException_init_$Create$ = kotlin_kotlin.$_$.u;
  var get_indices_0 = kotlin_kotlin.$_$.h4;
  //endregion
  //region block: pre-declaration
  initMetadataForInterface(SerializationStrategy, 'SerializationStrategy');
  initMetadataForInterface(DeserializationStrategy, 'DeserializationStrategy');
  initMetadataForInterface(KSerializer, 'KSerializer', VOID, VOID, [SerializationStrategy, DeserializationStrategy]);
  initMetadataForClass(AbstractPolymorphicSerializer, 'AbstractPolymorphicSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(SealedClassSerializer, 'SealedClassSerializer', VOID, AbstractPolymorphicSerializer);
  initMetadataForClass(SerializationException, 'SerializationException', SerializationException_init_$Create$, IllegalArgumentException);
  initMetadataForClass(UnknownFieldException, 'UnknownFieldException', VOID, SerializationException);
  initMetadataForClass(MissingFieldException, 'MissingFieldException', VOID, SerializationException);
  function get_isNullable() {
    return false;
  }
  function get_isInline() {
    return false;
  }
  function get_annotations() {
    return emptyList();
  }
  initMetadataForInterface(SerialDescriptor, 'SerialDescriptor');
  initMetadataForClass(ContextDescriptor, 'ContextDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(elementDescriptors$1);
  initMetadataForClass(_no_name_provided__qut3iv);
  initMetadataForClass(elementNames$1);
  initMetadataForClass(_no_name_provided__qut3iv_0);
  initMetadataForClass(ClassSerialDescriptorBuilder, 'ClassSerialDescriptorBuilder');
  initMetadataForInterface(CachedNames, 'CachedNames');
  initMetadataForClass(SerialDescriptorImpl, 'SerialDescriptorImpl', VOID, VOID, [SerialDescriptor, CachedNames]);
  initMetadataForClass(SerialKind, 'SerialKind');
  initMetadataForObject(ENUM, 'ENUM', VOID, SerialKind);
  initMetadataForObject(CONTEXTUAL, 'CONTEXTUAL', VOID, SerialKind);
  initMetadataForClass(PrimitiveKind, 'PrimitiveKind', VOID, SerialKind);
  initMetadataForObject(BOOLEAN, 'BOOLEAN', VOID, PrimitiveKind);
  initMetadataForObject(BYTE, 'BYTE', VOID, PrimitiveKind);
  initMetadataForObject(CHAR, 'CHAR', VOID, PrimitiveKind);
  initMetadataForObject(SHORT, 'SHORT', VOID, PrimitiveKind);
  initMetadataForObject(INT, 'INT', VOID, PrimitiveKind);
  initMetadataForObject(LONG, 'LONG', VOID, PrimitiveKind);
  initMetadataForObject(FLOAT, 'FLOAT', VOID, PrimitiveKind);
  initMetadataForObject(DOUBLE, 'DOUBLE', VOID, PrimitiveKind);
  initMetadataForObject(STRING, 'STRING', VOID, PrimitiveKind);
  initMetadataForClass(StructureKind, 'StructureKind', VOID, SerialKind);
  initMetadataForObject(CLASS, 'CLASS', VOID, StructureKind);
  initMetadataForObject(LIST, 'LIST', VOID, StructureKind);
  initMetadataForObject(MAP, 'MAP', VOID, StructureKind);
  initMetadataForObject(OBJECT, 'OBJECT', VOID, StructureKind);
  initMetadataForClass(PolymorphicKind, 'PolymorphicKind', VOID, SerialKind);
  initMetadataForObject(SEALED, 'SEALED', VOID, PolymorphicKind);
  function decodeSerializableValue(deserializer) {
    return deserializer.sf(this);
  }
  initMetadataForInterface(Decoder, 'Decoder');
  function decodeSequentially() {
    return false;
  }
  function decodeCollectionSize(descriptor) {
    return -1;
  }
  function decodeSerializableElement$default(descriptor, index, deserializer, previousValue, $super) {
    previousValue = previousValue === VOID ? null : previousValue;
    return $super === VOID ? this.si(descriptor, index, deserializer, previousValue) : $super.si.call(this, descriptor, index, deserializer, previousValue);
  }
  initMetadataForInterface(CompositeDecoder, 'CompositeDecoder');
  initMetadataForClass(AbstractDecoder, 'AbstractDecoder', VOID, VOID, [Decoder, CompositeDecoder]);
  function encodeNotNullMark() {
  }
  function beginCollection(descriptor, collectionSize) {
    return this.gi(descriptor);
  }
  function encodeSerializableValue(serializer, value) {
    serializer.rf(this, value);
  }
  function encodeNullableSerializableValue(serializer, value) {
    var isNullabilitySupported = serializer.qf().xf();
    if (isNullabilitySupported) {
      return this.yj(isInterface(serializer, SerializationStrategy) ? serializer : THROW_CCE(), value);
    }
    if (value == null) {
      this.bj();
    } else {
      this.bk();
      this.yj(serializer, value);
    }
  }
  initMetadataForInterface(Encoder, 'Encoder');
  function shouldEncodeElementDefault(descriptor, index) {
    return true;
  }
  initMetadataForInterface(CompositeEncoder, 'CompositeEncoder');
  initMetadataForClass(AbstractEncoder, 'AbstractEncoder', VOID, VOID, [Encoder, CompositeEncoder]);
  initMetadataForObject(NothingSerializer_0, 'NothingSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(DurationSerializer, 'DurationSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(ListLikeDescriptor, 'ListLikeDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(ArrayListClassDesc, 'ArrayListClassDesc', VOID, ListLikeDescriptor);
  initMetadataForClass(MapLikeDescriptor, 'MapLikeDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(LinkedHashMapClassDesc, 'LinkedHashMapClassDesc', VOID, MapLikeDescriptor);
  initMetadataForClass(ArrayClassDesc, 'ArrayClassDesc', VOID, ListLikeDescriptor);
  initMetadataForClass(PrimitiveArrayDescriptor, 'PrimitiveArrayDescriptor', VOID, ListLikeDescriptor);
  initMetadataForClass(AbstractCollectionSerializer, 'AbstractCollectionSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(CollectionLikeSerializer, 'CollectionLikeSerializer', VOID, AbstractCollectionSerializer);
  initMetadataForClass(CollectionSerializer, 'CollectionSerializer', VOID, CollectionLikeSerializer);
  initMetadataForClass(ArrayListSerializer, 'ArrayListSerializer', VOID, CollectionSerializer);
  initMetadataForClass(MapLikeSerializer, 'MapLikeSerializer', VOID, AbstractCollectionSerializer);
  initMetadataForClass(LinkedHashMapSerializer, 'LinkedHashMapSerializer', VOID, MapLikeSerializer);
  initMetadataForClass(ReferenceArraySerializer, 'ReferenceArraySerializer', VOID, CollectionLikeSerializer);
  initMetadataForClass(PrimitiveArraySerializer, 'PrimitiveArraySerializer', VOID, CollectionLikeSerializer);
  initMetadataForClass(PrimitiveArrayBuilder, 'PrimitiveArrayBuilder');
  initMetadataForCompanion(Companion);
  initMetadataForClass(ElementMarker, 'ElementMarker');
  initMetadataForClass(EnumSerializer, 'EnumSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(PluginGeneratedSerialDescriptor, 'PluginGeneratedSerialDescriptor', VOID, VOID, [SerialDescriptor, CachedNames]);
  initMetadataForClass(EnumDescriptor, 'EnumDescriptor', VOID, PluginGeneratedSerialDescriptor);
  initMetadataForClass(InlineClassDescriptor, 'InlineClassDescriptor', VOID, PluginGeneratedSerialDescriptor);
  function typeParametersSerializers() {
    return get_EMPTY_SERIALIZER_ARRAY();
  }
  initMetadataForInterface(GeneratedSerializer, 'GeneratedSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(InlinePrimitiveDescriptor$1, VOID, VOID, VOID, [GeneratedSerializer]);
  initMetadataForObject(NoOpEncoder, 'NoOpEncoder', VOID, AbstractEncoder);
  initMetadataForObject(NothingSerialDescriptor, 'NothingSerialDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(NullableSerializer, 'NullableSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(SerialDescriptorForNullable, 'SerialDescriptorForNullable', VOID, VOID, [SerialDescriptor, CachedNames]);
  initMetadataForClass(ObjectSerializer, 'ObjectSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(CharArraySerializer_0, 'CharArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer, PrimitiveArraySerializer]);
  initMetadataForObject(DoubleArraySerializer_0, 'DoubleArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer, PrimitiveArraySerializer]);
  initMetadataForObject(FloatArraySerializer_0, 'FloatArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer, PrimitiveArraySerializer]);
  initMetadataForObject(LongArraySerializer_0, 'LongArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer, PrimitiveArraySerializer]);
  initMetadataForObject(ULongArraySerializer_0, 'ULongArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer, PrimitiveArraySerializer]);
  initMetadataForObject(IntArraySerializer_0, 'IntArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer, PrimitiveArraySerializer]);
  initMetadataForObject(UIntArraySerializer_0, 'UIntArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer, PrimitiveArraySerializer]);
  initMetadataForObject(ShortArraySerializer_0, 'ShortArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer, PrimitiveArraySerializer]);
  initMetadataForObject(UShortArraySerializer_0, 'UShortArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer, PrimitiveArraySerializer]);
  initMetadataForObject(ByteArraySerializer_0, 'ByteArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer, PrimitiveArraySerializer]);
  initMetadataForObject(UByteArraySerializer_0, 'UByteArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer, PrimitiveArraySerializer]);
  initMetadataForObject(BooleanArraySerializer_0, 'BooleanArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer, PrimitiveArraySerializer]);
  initMetadataForClass(CharArrayBuilder, 'CharArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(DoubleArrayBuilder, 'DoubleArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(FloatArrayBuilder, 'FloatArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(LongArrayBuilder, 'LongArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(ULongArrayBuilder, 'ULongArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(IntArrayBuilder, 'IntArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(UIntArrayBuilder, 'UIntArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(ShortArrayBuilder, 'ShortArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(UShortArrayBuilder, 'UShortArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(ByteArrayBuilder, 'ByteArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(UByteArrayBuilder, 'UByteArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(BooleanArrayBuilder, 'BooleanArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForObject(StringSerializer, 'StringSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(CharSerializer, 'CharSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(DoubleSerializer, 'DoubleSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(FloatSerializer, 'FloatSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(LongSerializer, 'LongSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(IntSerializer, 'IntSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(ShortSerializer, 'ShortSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(ByteSerializer, 'ByteSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(BooleanSerializer, 'BooleanSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UnitSerializer, 'UnitSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(PrimitiveSerialDescriptor_0, 'PrimitiveSerialDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(TaggedDecoder, 'TaggedDecoder', VOID, VOID, [Decoder, CompositeDecoder]);
  initMetadataForClass(NamedValueDecoder, 'NamedValueDecoder', VOID, TaggedDecoder);
  initMetadataForObject(ULongSerializer, 'ULongSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UIntSerializer, 'UIntSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UShortSerializer, 'UShortSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UByteSerializer, 'UByteSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(SerializersModule, 'SerializersModule');
  initMetadataForClass(SerialModuleImpl, 'SerialModuleImpl', VOID, SerializersModule);
  initMetadataForClass(ContextualProvider, 'ContextualProvider');
  initMetadataForClass(Argless, 'Argless', VOID, ContextualProvider);
  initMetadataForClass(WithTypeArguments, 'WithTypeArguments', VOID, ContextualProvider);
  function contextual(kClass, serializer) {
    return this.zw(kClass, SerializersModuleCollector$contextual$lambda(serializer));
  }
  initMetadataForInterface(SerializersModuleCollector, 'SerializersModuleCollector');
  initMetadataForClass(SerializableWith, 'SerializableWith', VOID, VOID, VOID, VOID, 0);
  //endregion
  function KSerializer() {
  }
  function SerializationStrategy() {
  }
  function DeserializationStrategy() {
  }
  function findPolymorphicSerializer(_this__u8e3s4, encoder, value) {
    var tmp0_elvis_lhs = _this__u8e3s4.tf(encoder, value);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throwSubtypeNotRegistered(getKClassFromExpression(value), _this__u8e3s4.uf());
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function findPolymorphicSerializer_0(_this__u8e3s4, decoder, klassName) {
    var tmp0_elvis_lhs = _this__u8e3s4.vf(decoder, klassName);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throwSubtypeNotRegistered_0(klassName, _this__u8e3s4.uf());
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function SealedClassSerializer() {
  }
  function SerializationException_init_$Init$($this) {
    IllegalArgumentException_init_$Init$($this);
    SerializationException.call($this);
    return $this;
  }
  function SerializationException_init_$Create$() {
    var tmp = SerializationException_init_$Init$(objectCreate(protoOf(SerializationException)));
    captureStack(tmp, SerializationException_init_$Create$);
    return tmp;
  }
  function SerializationException_init_$Init$_0(message, $this) {
    IllegalArgumentException_init_$Init$_0(message, $this);
    SerializationException.call($this);
    return $this;
  }
  function SerializationException_init_$Create$_0(message) {
    var tmp = SerializationException_init_$Init$_0(message, objectCreate(protoOf(SerializationException)));
    captureStack(tmp, SerializationException_init_$Create$_0);
    return tmp;
  }
  function SerializationException_init_$Init$_1(message, cause, $this) {
    IllegalArgumentException_init_$Init$_1(message, cause, $this);
    SerializationException.call($this);
    return $this;
  }
  function SerializationException() {
    captureStack(this, SerializationException);
  }
  function UnknownFieldException_init_$Init$(index, $this) {
    UnknownFieldException.call($this, 'An unknown field for index ' + index);
    return $this;
  }
  function UnknownFieldException_init_$Create$(index) {
    var tmp = UnknownFieldException_init_$Init$(index, objectCreate(protoOf(UnknownFieldException)));
    captureStack(tmp, UnknownFieldException_init_$Create$);
    return tmp;
  }
  function UnknownFieldException(message) {
    SerializationException_init_$Init$_0(message, this);
    captureStack(this, UnknownFieldException);
  }
  function MissingFieldException_init_$Init$(missingFields, serialName, $this) {
    MissingFieldException.call($this, missingFields, missingFields.i() === 1 ? "Field '" + missingFields.n(0) + "' is required for type with serial name '" + serialName + "', but it was missing" : 'Fields ' + toString(missingFields) + " are required for type with serial name '" + serialName + "', but they were missing", null);
    return $this;
  }
  function MissingFieldException_init_$Create$(missingFields, serialName) {
    var tmp = MissingFieldException_init_$Init$(missingFields, serialName, objectCreate(protoOf(MissingFieldException)));
    captureStack(tmp, MissingFieldException_init_$Create$);
    return tmp;
  }
  function MissingFieldException(missingFields, message, cause) {
    SerializationException_init_$Init$_1(message, cause, this);
    captureStack(this, MissingFieldException);
    this.wf_1 = missingFields;
  }
  function get_nullable(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4.qf().xf()) {
      tmp = isInterface(_this__u8e3s4, KSerializer) ? _this__u8e3s4 : THROW_CCE();
    } else {
      tmp = new NullableSerializer(_this__u8e3s4);
    }
    return tmp;
  }
  function serializer(_this__u8e3s4) {
    return StringSerializer_getInstance();
  }
  function serializer_0(_this__u8e3s4) {
    return CharSerializer_getInstance();
  }
  function CharArraySerializer() {
    return CharArraySerializer_getInstance();
  }
  function serializer_1(_this__u8e3s4) {
    return DoubleSerializer_getInstance();
  }
  function DoubleArraySerializer() {
    return DoubleArraySerializer_getInstance();
  }
  function serializer_2(_this__u8e3s4) {
    return FloatSerializer_getInstance();
  }
  function FloatArraySerializer() {
    return FloatArraySerializer_getInstance();
  }
  function serializer_3(_this__u8e3s4) {
    return LongSerializer_getInstance();
  }
  function LongArraySerializer() {
    return LongArraySerializer_getInstance();
  }
  function serializer_4(_this__u8e3s4) {
    return ULongSerializer_getInstance();
  }
  function ULongArraySerializer() {
    return ULongArraySerializer_getInstance();
  }
  function serializer_5(_this__u8e3s4) {
    return IntSerializer_getInstance();
  }
  function IntArraySerializer() {
    return IntArraySerializer_getInstance();
  }
  function serializer_6(_this__u8e3s4) {
    return UIntSerializer_getInstance();
  }
  function UIntArraySerializer() {
    return UIntArraySerializer_getInstance();
  }
  function serializer_7(_this__u8e3s4) {
    return ShortSerializer_getInstance();
  }
  function ShortArraySerializer() {
    return ShortArraySerializer_getInstance();
  }
  function serializer_8(_this__u8e3s4) {
    return UShortSerializer_getInstance();
  }
  function UShortArraySerializer() {
    return UShortArraySerializer_getInstance();
  }
  function serializer_9(_this__u8e3s4) {
    return ByteSerializer_getInstance();
  }
  function ByteArraySerializer() {
    return ByteArraySerializer_getInstance();
  }
  function serializer_10(_this__u8e3s4) {
    return UByteSerializer_getInstance();
  }
  function UByteArraySerializer() {
    return UByteArraySerializer_getInstance();
  }
  function serializer_11(_this__u8e3s4) {
    return BooleanSerializer_getInstance();
  }
  function BooleanArraySerializer() {
    return BooleanArraySerializer_getInstance();
  }
  function serializer_12(_this__u8e3s4) {
    return UnitSerializer_getInstance();
  }
  function NothingSerializer() {
    return NothingSerializer_getInstance();
  }
  function serializer_13(_this__u8e3s4) {
    return DurationSerializer_getInstance();
  }
  function MapSerializer(keySerializer, valueSerializer) {
    return new LinkedHashMapSerializer(keySerializer, valueSerializer);
  }
  function ListSerializer(elementSerializer) {
    return new ArrayListSerializer(elementSerializer);
  }
  function ContextDescriptor() {
  }
  function getContextualDescriptor(_this__u8e3s4, descriptor) {
    var tmp0_safe_receiver = get_capturedKClass(descriptor);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'kotlinx.serialization.descriptors.getContextualDescriptor.<anonymous>' call
      var tmp0_safe_receiver_0 = _this__u8e3s4.yf(tmp0_safe_receiver);
      tmp = tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0.qf();
    }
    return tmp;
  }
  function get_capturedKClass(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4 instanceof ContextDescriptor) {
      tmp = _this__u8e3s4.cg_1;
    } else {
      if (_this__u8e3s4 instanceof SerialDescriptorForNullable) {
        tmp = get_capturedKClass(_this__u8e3s4.zf_1);
      } else {
        tmp = null;
      }
    }
    return tmp;
  }
  function SerialDescriptor() {
  }
  function get_elementDescriptors(_this__u8e3s4) {
    // Inline function 'kotlin.collections.Iterable' call
    return new _no_name_provided__qut3iv(_this__u8e3s4);
  }
  function get_elementNames(_this__u8e3s4) {
    // Inline function 'kotlin.collections.Iterable' call
    return new _no_name_provided__qut3iv_0(_this__u8e3s4);
  }
  function elementDescriptors$1($this_elementDescriptors) {
    this.og_1 = $this_elementDescriptors;
    this.ng_1 = $this_elementDescriptors.gg();
  }
  protoOf(elementDescriptors$1).g = function () {
    return this.ng_1 > 0;
  };
  protoOf(elementDescriptors$1).h = function () {
    var tmp = this.og_1.gg();
    var tmp1 = this.ng_1;
    this.ng_1 = tmp1 - 1 | 0;
    return this.og_1.lg(tmp - tmp1 | 0);
  };
  function _no_name_provided__qut3iv($this_elementDescriptors) {
    this.pg_1 = $this_elementDescriptors;
  }
  protoOf(_no_name_provided__qut3iv).f = function () {
    // Inline function 'kotlinx.serialization.descriptors.<get-elementDescriptors>.<anonymous>' call
    return new elementDescriptors$1(this.pg_1);
  };
  function elementNames$1($this_elementNames) {
    this.rg_1 = $this_elementNames;
    this.qg_1 = $this_elementNames.gg();
  }
  protoOf(elementNames$1).g = function () {
    return this.qg_1 > 0;
  };
  protoOf(elementNames$1).h = function () {
    var tmp = this.rg_1.gg();
    var tmp1 = this.qg_1;
    this.qg_1 = tmp1 - 1 | 0;
    return this.rg_1.ig(tmp - tmp1 | 0);
  };
  function _no_name_provided__qut3iv_0($this_elementNames) {
    this.sg_1 = $this_elementNames;
  }
  protoOf(_no_name_provided__qut3iv_0).f = function () {
    // Inline function 'kotlinx.serialization.descriptors.<get-elementNames>.<anonymous>' call
    return new elementNames$1(this.sg_1);
  };
  function buildSerialDescriptor(serialName, kind, typeParameters, builder) {
    var tmp;
    if (builder === VOID) {
      tmp = buildSerialDescriptor$lambda;
    } else {
      tmp = builder;
    }
    builder = tmp;
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.text.isNotBlank' call
    // Inline function 'kotlin.contracts.contract' call
    if (!!isBlank(serialName)) {
      // Inline function 'kotlinx.serialization.descriptors.buildSerialDescriptor.<anonymous>' call
      var message = 'Blank serial names are prohibited';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!!equals(kind, CLASS_getInstance())) {
      // Inline function 'kotlinx.serialization.descriptors.buildSerialDescriptor.<anonymous>' call
      var message_0 = "For StructureKind.CLASS please use 'buildClassSerialDescriptor' instead";
      throw IllegalArgumentException_init_$Create$(toString(message_0));
    }
    var sdBuilder = new ClassSerialDescriptorBuilder(serialName);
    builder(sdBuilder);
    return new SerialDescriptorImpl(serialName, kind, sdBuilder.wg_1.i(), toList(typeParameters), sdBuilder);
  }
  function ClassSerialDescriptorBuilder(serialName) {
    this.tg_1 = serialName;
    this.ug_1 = false;
    this.vg_1 = emptyList();
    this.wg_1 = ArrayList_init_$Create$();
    this.xg_1 = HashSet_init_$Create$();
    this.yg_1 = ArrayList_init_$Create$();
    this.zg_1 = ArrayList_init_$Create$();
    this.ah_1 = ArrayList_init_$Create$();
  }
  protoOf(ClassSerialDescriptorBuilder).bh = function (elementName, descriptor, annotations, isOptional) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!this.xg_1.d(elementName)) {
      // Inline function 'kotlinx.serialization.descriptors.ClassSerialDescriptorBuilder.element.<anonymous>' call
      var message = "Element with name '" + elementName + "' is already registered in " + this.tg_1;
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.collections.plusAssign' call
    this.wg_1.d(elementName);
    // Inline function 'kotlin.collections.plusAssign' call
    this.yg_1.d(descriptor);
    // Inline function 'kotlin.collections.plusAssign' call
    this.zg_1.d(annotations);
    // Inline function 'kotlin.collections.plusAssign' call
    this.ah_1.d(isOptional);
  };
  protoOf(ClassSerialDescriptorBuilder).ch = function (elementName, descriptor, annotations, isOptional, $super) {
    annotations = annotations === VOID ? emptyList() : annotations;
    isOptional = isOptional === VOID ? false : isOptional;
    var tmp;
    if ($super === VOID) {
      this.bh(elementName, descriptor, annotations, isOptional);
      tmp = Unit_instance;
    } else {
      tmp = $super.bh.call(this, elementName, descriptor, annotations, isOptional);
    }
    return tmp;
  };
  function _get__hashCode__tgwhef($this) {
    // Inline function 'kotlin.getValue' call
    var this_0 = $this.oh_1;
    _hashCode$factory();
    return this_0.v1();
  }
  function SerialDescriptorImpl$_hashCode$delegate$lambda(this$0) {
    return function () {
      return hashCodeImpl(this$0, this$0.nh_1);
    };
  }
  function SerialDescriptorImpl$toString$lambda(this$0) {
    return function (it) {
      return this$0.ig(it) + ': ' + this$0.lg(it).dg();
    };
  }
  function SerialDescriptorImpl(serialName, kind, elementsCount, typeParameters, builder) {
    this.dh_1 = serialName;
    this.eh_1 = kind;
    this.fh_1 = elementsCount;
    this.gh_1 = builder.vg_1;
    this.hh_1 = toHashSet(builder.wg_1);
    var tmp = this;
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_0 = builder.wg_1;
    tmp.ih_1 = copyToArray(this_0);
    this.jh_1 = compactArray(builder.yg_1);
    var tmp_0 = this;
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_1 = builder.zg_1;
    tmp_0.kh_1 = copyToArray(this_1);
    this.lh_1 = toBooleanArray(builder.ah_1);
    var tmp_1 = this;
    // Inline function 'kotlin.collections.map' call
    var this_2 = withIndex(this.ih_1);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
    var tmp0_iterator = this_2.f();
    while (tmp0_iterator.g()) {
      var item = tmp0_iterator.h();
      // Inline function 'kotlinx.serialization.descriptors.SerialDescriptorImpl.name2Index.<anonymous>' call
      var tmp$ret$2 = to(item.nb_1, item.mb_1);
      destination.d(tmp$ret$2);
    }
    tmp_1.mh_1 = toMap(destination);
    this.nh_1 = compactArray(typeParameters);
    var tmp_2 = this;
    tmp_2.oh_1 = lazy(SerialDescriptorImpl$_hashCode$delegate$lambda(this));
  }
  protoOf(SerialDescriptorImpl).dg = function () {
    return this.dh_1;
  };
  protoOf(SerialDescriptorImpl).eg = function () {
    return this.eh_1;
  };
  protoOf(SerialDescriptorImpl).gg = function () {
    return this.fh_1;
  };
  protoOf(SerialDescriptorImpl).hg = function () {
    return this.gh_1;
  };
  protoOf(SerialDescriptorImpl).ph = function () {
    return this.hh_1;
  };
  protoOf(SerialDescriptorImpl).ig = function (index) {
    return getChecked(this.ih_1, index);
  };
  protoOf(SerialDescriptorImpl).jg = function (name) {
    var tmp0_elvis_lhs = this.mh_1.y1(name);
    return tmp0_elvis_lhs == null ? -3 : tmp0_elvis_lhs;
  };
  protoOf(SerialDescriptorImpl).kg = function (index) {
    return getChecked(this.kh_1, index);
  };
  protoOf(SerialDescriptorImpl).lg = function (index) {
    return getChecked(this.jh_1, index);
  };
  protoOf(SerialDescriptorImpl).mg = function (index) {
    return getChecked_0(this.lh_1, index);
  };
  protoOf(SerialDescriptorImpl).equals = function (other) {
    var tmp$ret$0;
    $l$block_5: {
      // Inline function 'kotlinx.serialization.internal.equalsImpl' call
      if (this === other) {
        tmp$ret$0 = true;
        break $l$block_5;
      }
      if (!(other instanceof SerialDescriptorImpl)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.dg() === other.dg())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      // Inline function 'kotlinx.serialization.descriptors.SerialDescriptorImpl.equals.<anonymous>' call
      if (!contentEquals(this.nh_1, other.nh_1)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.gg() === other.gg())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      var inductionVariable = 0;
      var last = this.gg();
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(this.lg(index).dg() === other.lg(index).dg())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
          if (!equals(this.lg(index).eg(), other.lg(index).eg())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
        }
         while (inductionVariable < last);
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(SerialDescriptorImpl).hashCode = function () {
    return _get__hashCode__tgwhef(this);
  };
  protoOf(SerialDescriptorImpl).toString = function () {
    var tmp = until(0, this.fh_1);
    var tmp_0 = this.dh_1 + '(';
    return joinToString(tmp, ', ', tmp_0, ')', VOID, VOID, SerialDescriptorImpl$toString$lambda(this));
  };
  function PrimitiveSerialDescriptor(serialName, kind) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.text.isNotBlank' call
    // Inline function 'kotlin.contracts.contract' call
    if (!!isBlank(serialName)) {
      // Inline function 'kotlinx.serialization.descriptors.PrimitiveSerialDescriptor.<anonymous>' call
      var message = 'Blank serial names are prohibited';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return PrimitiveDescriptorSafe(serialName, kind);
  }
  function buildSerialDescriptor$lambda($this$null) {
    return Unit_instance;
  }
  function _hashCode$factory() {
    return getPropertyCallableRef('_hashCode', 1, KProperty1, function (receiver) {
      return _get__hashCode__tgwhef(receiver);
    }, null);
  }
  function ENUM() {
    ENUM_instance = this;
    SerialKind.call(this);
  }
  var ENUM_instance;
  function ENUM_getInstance() {
    if (ENUM_instance == null)
      new ENUM();
    return ENUM_instance;
  }
  function CONTEXTUAL() {
    CONTEXTUAL_instance = this;
    SerialKind.call(this);
  }
  var CONTEXTUAL_instance;
  function CONTEXTUAL_getInstance() {
    if (CONTEXTUAL_instance == null)
      new CONTEXTUAL();
    return CONTEXTUAL_instance;
  }
  function SerialKind() {
  }
  protoOf(SerialKind).toString = function () {
    return ensureNotNull(getKClassFromExpression(this).a9());
  };
  protoOf(SerialKind).hashCode = function () {
    return getStringHashCode(this.toString());
  };
  function BOOLEAN() {
    BOOLEAN_instance = this;
    PrimitiveKind.call(this);
  }
  var BOOLEAN_instance;
  function BOOLEAN_getInstance() {
    if (BOOLEAN_instance == null)
      new BOOLEAN();
    return BOOLEAN_instance;
  }
  function BYTE() {
    BYTE_instance = this;
    PrimitiveKind.call(this);
  }
  var BYTE_instance;
  function BYTE_getInstance() {
    if (BYTE_instance == null)
      new BYTE();
    return BYTE_instance;
  }
  function CHAR() {
    CHAR_instance = this;
    PrimitiveKind.call(this);
  }
  var CHAR_instance;
  function CHAR_getInstance() {
    if (CHAR_instance == null)
      new CHAR();
    return CHAR_instance;
  }
  function SHORT() {
    SHORT_instance = this;
    PrimitiveKind.call(this);
  }
  var SHORT_instance;
  function SHORT_getInstance() {
    if (SHORT_instance == null)
      new SHORT();
    return SHORT_instance;
  }
  function INT() {
    INT_instance = this;
    PrimitiveKind.call(this);
  }
  var INT_instance;
  function INT_getInstance() {
    if (INT_instance == null)
      new INT();
    return INT_instance;
  }
  function LONG() {
    LONG_instance = this;
    PrimitiveKind.call(this);
  }
  var LONG_instance;
  function LONG_getInstance() {
    if (LONG_instance == null)
      new LONG();
    return LONG_instance;
  }
  function FLOAT() {
    FLOAT_instance = this;
    PrimitiveKind.call(this);
  }
  var FLOAT_instance;
  function FLOAT_getInstance() {
    if (FLOAT_instance == null)
      new FLOAT();
    return FLOAT_instance;
  }
  function DOUBLE() {
    DOUBLE_instance = this;
    PrimitiveKind.call(this);
  }
  var DOUBLE_instance;
  function DOUBLE_getInstance() {
    if (DOUBLE_instance == null)
      new DOUBLE();
    return DOUBLE_instance;
  }
  function STRING() {
    STRING_instance = this;
    PrimitiveKind.call(this);
  }
  var STRING_instance;
  function STRING_getInstance() {
    if (STRING_instance == null)
      new STRING();
    return STRING_instance;
  }
  function PrimitiveKind() {
    SerialKind.call(this);
  }
  function CLASS() {
    CLASS_instance = this;
    StructureKind.call(this);
  }
  var CLASS_instance;
  function CLASS_getInstance() {
    if (CLASS_instance == null)
      new CLASS();
    return CLASS_instance;
  }
  function LIST() {
    LIST_instance = this;
    StructureKind.call(this);
  }
  var LIST_instance;
  function LIST_getInstance() {
    if (LIST_instance == null)
      new LIST();
    return LIST_instance;
  }
  function MAP() {
    MAP_instance = this;
    StructureKind.call(this);
  }
  var MAP_instance;
  function MAP_getInstance() {
    if (MAP_instance == null)
      new MAP();
    return MAP_instance;
  }
  function OBJECT() {
    OBJECT_instance = this;
    StructureKind.call(this);
  }
  var OBJECT_instance;
  function OBJECT_getInstance() {
    if (OBJECT_instance == null)
      new OBJECT();
    return OBJECT_instance;
  }
  function StructureKind() {
    SerialKind.call(this);
  }
  function SEALED() {
    SEALED_instance = this;
    PolymorphicKind.call(this);
  }
  var SEALED_instance;
  function SEALED_getInstance() {
    if (SEALED_instance == null)
      new SEALED();
    return SEALED_instance;
  }
  function PolymorphicKind() {
    SerialKind.call(this);
  }
  function AbstractDecoder() {
  }
  protoOf(AbstractDecoder).qh = function () {
    throw SerializationException_init_$Create$_0(toString(getKClassFromExpression(this)) + " can't retrieve untyped values");
  };
  protoOf(AbstractDecoder).rh = function () {
    return true;
  };
  protoOf(AbstractDecoder).sh = function () {
    return null;
  };
  protoOf(AbstractDecoder).th = function () {
    var tmp = this.qh();
    return typeof tmp === 'boolean' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).uh = function () {
    var tmp = this.qh();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).vh = function () {
    var tmp = this.qh();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).wh = function () {
    var tmp = this.qh();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).xh = function () {
    var tmp = this.qh();
    return tmp instanceof Long ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).yh = function () {
    var tmp = this.qh();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).zh = function () {
    var tmp = this.qh();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).ai = function () {
    var tmp = this.qh();
    return tmp instanceof Char ? tmp.a1_1 : THROW_CCE();
  };
  protoOf(AbstractDecoder).bi = function () {
    var tmp = this.qh();
    return typeof tmp === 'string' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).ci = function (enumDescriptor) {
    var tmp = this.qh();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).di = function (descriptor) {
    return this;
  };
  protoOf(AbstractDecoder).ei = function (deserializer, previousValue) {
    return this.fi(deserializer);
  };
  protoOf(AbstractDecoder).gi = function (descriptor) {
    return this;
  };
  protoOf(AbstractDecoder).hi = function (descriptor) {
  };
  protoOf(AbstractDecoder).ii = function (descriptor, index) {
    return this.th();
  };
  protoOf(AbstractDecoder).ji = function (descriptor, index) {
    return this.uh();
  };
  protoOf(AbstractDecoder).ki = function (descriptor, index) {
    return this.vh();
  };
  protoOf(AbstractDecoder).li = function (descriptor, index) {
    return this.wh();
  };
  protoOf(AbstractDecoder).mi = function (descriptor, index) {
    return this.xh();
  };
  protoOf(AbstractDecoder).ni = function (descriptor, index) {
    return this.yh();
  };
  protoOf(AbstractDecoder).oi = function (descriptor, index) {
    return this.zh();
  };
  protoOf(AbstractDecoder).pi = function (descriptor, index) {
    return this.ai();
  };
  protoOf(AbstractDecoder).qi = function (descriptor, index) {
    return this.bi();
  };
  protoOf(AbstractDecoder).ri = function (descriptor, index) {
    return this.di(descriptor.lg(index));
  };
  protoOf(AbstractDecoder).si = function (descriptor, index, deserializer, previousValue) {
    return this.ei(deserializer, previousValue);
  };
  protoOf(AbstractDecoder).ui = function (descriptor, index, deserializer, previousValue) {
    // Inline function 'kotlinx.serialization.encoding.decodeIfNullable' call
    var isNullabilitySupported = deserializer.qf().xf();
    var tmp;
    if (isNullabilitySupported || this.rh()) {
      // Inline function 'kotlinx.serialization.encoding.AbstractDecoder.decodeNullableSerializableElement.<anonymous>' call
      tmp = this.ei(deserializer, previousValue);
    } else {
      tmp = this.sh();
    }
    return tmp;
  };
  function AbstractEncoder() {
  }
  protoOf(AbstractEncoder).gi = function (descriptor) {
    return this;
  };
  protoOf(AbstractEncoder).hi = function (descriptor) {
  };
  protoOf(AbstractEncoder).zi = function (descriptor, index) {
    return true;
  };
  protoOf(AbstractEncoder).aj = function (value) {
    throw SerializationException_init_$Create$_0('Non-serializable ' + toString(getKClassFromExpression(value)) + ' is not supported by ' + toString(getKClassFromExpression(this)) + ' encoder');
  };
  protoOf(AbstractEncoder).bj = function () {
    throw SerializationException_init_$Create$_0("'null' is not supported by default");
  };
  protoOf(AbstractEncoder).cj = function (value) {
    return this.aj(value);
  };
  protoOf(AbstractEncoder).dj = function (value) {
    return this.aj(value);
  };
  protoOf(AbstractEncoder).ej = function (value) {
    return this.aj(value);
  };
  protoOf(AbstractEncoder).fj = function (value) {
    return this.aj(value);
  };
  protoOf(AbstractEncoder).gj = function (value) {
    return this.aj(value);
  };
  protoOf(AbstractEncoder).hj = function (value) {
    return this.aj(value);
  };
  protoOf(AbstractEncoder).ij = function (value) {
    return this.aj(value);
  };
  protoOf(AbstractEncoder).jj = function (value) {
    return this.aj(new Char(value));
  };
  protoOf(AbstractEncoder).kj = function (value) {
    return this.aj(value);
  };
  protoOf(AbstractEncoder).lj = function (enumDescriptor, index) {
    return this.aj(index);
  };
  protoOf(AbstractEncoder).mj = function (descriptor) {
    return this;
  };
  protoOf(AbstractEncoder).nj = function (descriptor, index, value) {
    if (this.zi(descriptor, index)) {
      this.cj(value);
    }
  };
  protoOf(AbstractEncoder).oj = function (descriptor, index, value) {
    if (this.zi(descriptor, index)) {
      this.dj(value);
    }
  };
  protoOf(AbstractEncoder).pj = function (descriptor, index, value) {
    if (this.zi(descriptor, index)) {
      this.ej(value);
    }
  };
  protoOf(AbstractEncoder).qj = function (descriptor, index, value) {
    if (this.zi(descriptor, index)) {
      this.fj(value);
    }
  };
  protoOf(AbstractEncoder).rj = function (descriptor, index, value) {
    if (this.zi(descriptor, index)) {
      this.gj(value);
    }
  };
  protoOf(AbstractEncoder).sj = function (descriptor, index, value) {
    if (this.zi(descriptor, index)) {
      this.hj(value);
    }
  };
  protoOf(AbstractEncoder).tj = function (descriptor, index, value) {
    if (this.zi(descriptor, index)) {
      this.ij(value);
    }
  };
  protoOf(AbstractEncoder).uj = function (descriptor, index, value) {
    if (this.zi(descriptor, index)) {
      this.jj(value);
    }
  };
  protoOf(AbstractEncoder).vj = function (descriptor, index, value) {
    if (this.zi(descriptor, index)) {
      this.kj(value);
    }
  };
  protoOf(AbstractEncoder).wj = function (descriptor, index) {
    return this.zi(descriptor, index) ? this.mj(descriptor.lg(index)) : NoOpEncoder_getInstance();
  };
  protoOf(AbstractEncoder).xj = function (descriptor, index, serializer, value) {
    if (this.zi(descriptor, index)) {
      this.yj(serializer, value);
    }
  };
  protoOf(AbstractEncoder).zj = function (descriptor, index, serializer, value) {
    if (this.zi(descriptor, index)) {
      this.ak(serializer, value);
    }
  };
  function Decoder() {
  }
  function CompositeDecoder() {
  }
  function Encoder() {
  }
  function CompositeEncoder() {
  }
  function AbstractPolymorphicSerializer() {
  }
  protoOf(AbstractPolymorphicSerializer).vf = function (decoder, klassName) {
    return decoder.vi().ek(this.uf(), klassName);
  };
  protoOf(AbstractPolymorphicSerializer).tf = function (encoder, value) {
    return encoder.vi().fk(this.uf(), value);
  };
  function throwSubtypeNotRegistered(subClass, baseClass) {
    var tmp0_elvis_lhs = subClass.a9();
    throwSubtypeNotRegistered_0(tmp0_elvis_lhs == null ? toString(subClass) : tmp0_elvis_lhs, baseClass);
  }
  function throwSubtypeNotRegistered_0(subClassName, baseClass) {
    var scope = "in the polymorphic scope of '" + baseClass.a9() + "'";
    throw SerializationException_init_$Create$_0(subClassName == null ? 'Class discriminator was missing and no default serializers were registered ' + scope + '.' : "Serializer for subclass '" + subClassName + "' is not found " + scope + '.\n' + ("Check if class with serial name '" + subClassName + "' exists and serializer is registered in a corresponding SerializersModule.\n") + ("To be registered automatically, class '" + subClassName + "' has to be '@Serializable', and the base class '" + baseClass.a9() + "' has to be sealed and '@Serializable'."));
  }
  function NothingSerializer_0() {
    NothingSerializer_instance = this;
    this.gk_1 = NothingSerialDescriptor_getInstance();
  }
  protoOf(NothingSerializer_0).qf = function () {
    return this.gk_1;
  };
  protoOf(NothingSerializer_0).hk = function (encoder, value) {
    throw SerializationException_init_$Create$_0("'kotlin.Nothing' cannot be serialized");
  };
  protoOf(NothingSerializer_0).rf = function (encoder, value) {
    var tmp;
    if (false) {
      tmp = value;
    } else {
      tmp = THROW_CCE();
    }
    return this.hk(encoder, tmp);
  };
  protoOf(NothingSerializer_0).sf = function (decoder) {
    throw SerializationException_init_$Create$_0("'kotlin.Nothing' does not have instances");
  };
  var NothingSerializer_instance;
  function NothingSerializer_getInstance() {
    if (NothingSerializer_instance == null)
      new NothingSerializer_0();
    return NothingSerializer_instance;
  }
  function DurationSerializer() {
    DurationSerializer_instance = this;
    this.ik_1 = new PrimitiveSerialDescriptor_0('kotlin.time.Duration', STRING_getInstance());
  }
  protoOf(DurationSerializer).qf = function () {
    return this.ik_1;
  };
  protoOf(DurationSerializer).jk = function (encoder, value) {
    encoder.kj(Duration__toIsoString_impl_9h6wsm(value));
  };
  protoOf(DurationSerializer).rf = function (encoder, value) {
    return this.jk(encoder, value instanceof Duration ? value.jd_1 : THROW_CCE());
  };
  protoOf(DurationSerializer).kk = function (decoder) {
    return Companion_getInstance().id(decoder.bi());
  };
  protoOf(DurationSerializer).sf = function (decoder) {
    return new Duration(this.kk(decoder));
  };
  var DurationSerializer_instance;
  function DurationSerializer_getInstance() {
    if (DurationSerializer_instance == null)
      new DurationSerializer();
    return DurationSerializer_instance;
  }
  function CachedNames() {
  }
  function ArrayListClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(ArrayListClassDesc).dg = function () {
    return 'kotlin.collections.ArrayList';
  };
  function LinkedHashMapClassDesc(keyDesc, valueDesc) {
    MapLikeDescriptor.call(this, 'kotlin.collections.LinkedHashMap', keyDesc, valueDesc);
  }
  function ArrayClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(ArrayClassDesc).dg = function () {
    return 'kotlin.Array';
  };
  function ListLikeDescriptor(elementDescriptor) {
    this.nk_1 = elementDescriptor;
    this.ok_1 = 1;
  }
  protoOf(ListLikeDescriptor).eg = function () {
    return LIST_getInstance();
  };
  protoOf(ListLikeDescriptor).gg = function () {
    return this.ok_1;
  };
  protoOf(ListLikeDescriptor).ig = function (index) {
    return index.toString();
  };
  protoOf(ListLikeDescriptor).jg = function (name) {
    var tmp0_elvis_lhs = toIntOrNull(name);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalArgumentException_init_$Create$(name + ' is not a valid list index');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(ListLikeDescriptor).mg = function (index) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(index >= 0)) {
      // Inline function 'kotlinx.serialization.internal.ListLikeDescriptor.isElementOptional.<anonymous>' call
      var message = 'Illegal index ' + index + ', ' + this.dg() + ' expects only non-negative indices';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return false;
  };
  protoOf(ListLikeDescriptor).kg = function (index) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(index >= 0)) {
      // Inline function 'kotlinx.serialization.internal.ListLikeDescriptor.getElementAnnotations.<anonymous>' call
      var message = 'Illegal index ' + index + ', ' + this.dg() + ' expects only non-negative indices';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return emptyList();
  };
  protoOf(ListLikeDescriptor).lg = function (index) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(index >= 0)) {
      // Inline function 'kotlinx.serialization.internal.ListLikeDescriptor.getElementDescriptor.<anonymous>' call
      var message = 'Illegal index ' + index + ', ' + this.dg() + ' expects only non-negative indices';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return this.nk_1;
  };
  protoOf(ListLikeDescriptor).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ListLikeDescriptor))
      return false;
    if (equals(this.nk_1, other.nk_1) && this.dg() === other.dg())
      return true;
    return false;
  };
  protoOf(ListLikeDescriptor).hashCode = function () {
    return imul(hashCode(this.nk_1), 31) + getStringHashCode(this.dg()) | 0;
  };
  protoOf(ListLikeDescriptor).toString = function () {
    return this.dg() + '(' + toString(this.nk_1) + ')';
  };
  function MapLikeDescriptor(serialName, keyDescriptor, valueDescriptor) {
    this.pk_1 = serialName;
    this.qk_1 = keyDescriptor;
    this.rk_1 = valueDescriptor;
    this.sk_1 = 2;
  }
  protoOf(MapLikeDescriptor).dg = function () {
    return this.pk_1;
  };
  protoOf(MapLikeDescriptor).eg = function () {
    return MAP_getInstance();
  };
  protoOf(MapLikeDescriptor).gg = function () {
    return this.sk_1;
  };
  protoOf(MapLikeDescriptor).ig = function (index) {
    return index.toString();
  };
  protoOf(MapLikeDescriptor).jg = function (name) {
    var tmp0_elvis_lhs = toIntOrNull(name);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalArgumentException_init_$Create$(name + ' is not a valid map index');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(MapLikeDescriptor).mg = function (index) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(index >= 0)) {
      // Inline function 'kotlinx.serialization.internal.MapLikeDescriptor.isElementOptional.<anonymous>' call
      var message = 'Illegal index ' + index + ', ' + this.dg() + ' expects only non-negative indices';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return false;
  };
  protoOf(MapLikeDescriptor).kg = function (index) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(index >= 0)) {
      // Inline function 'kotlinx.serialization.internal.MapLikeDescriptor.getElementAnnotations.<anonymous>' call
      var message = 'Illegal index ' + index + ', ' + this.dg() + ' expects only non-negative indices';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return emptyList();
  };
  protoOf(MapLikeDescriptor).lg = function (index) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(index >= 0)) {
      // Inline function 'kotlinx.serialization.internal.MapLikeDescriptor.getElementDescriptor.<anonymous>' call
      var message = 'Illegal index ' + index + ', ' + this.dg() + ' expects only non-negative indices';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    var tmp;
    switch (index % 2 | 0) {
      case 0:
        tmp = this.qk_1;
        break;
      case 1:
        tmp = this.rk_1;
        break;
      default:
        var message_0 = 'Unreached';
        throw IllegalStateException_init_$Create$(toString(message_0));
    }
    return tmp;
  };
  protoOf(MapLikeDescriptor).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof MapLikeDescriptor))
      return false;
    if (!(this.dg() === other.dg()))
      return false;
    if (!equals(this.qk_1, other.qk_1))
      return false;
    if (!equals(this.rk_1, other.rk_1))
      return false;
    return true;
  };
  protoOf(MapLikeDescriptor).hashCode = function () {
    var result = getStringHashCode(this.dg());
    result = imul(31, result) + hashCode(this.qk_1) | 0;
    result = imul(31, result) + hashCode(this.rk_1) | 0;
    return result;
  };
  protoOf(MapLikeDescriptor).toString = function () {
    return this.dg() + '(' + toString(this.qk_1) + ', ' + toString(this.rk_1) + ')';
  };
  function PrimitiveArrayDescriptor(primitive) {
    ListLikeDescriptor.call(this, primitive);
    this.xk_1 = primitive.dg() + 'Array';
  }
  protoOf(PrimitiveArrayDescriptor).dg = function () {
    return this.xk_1;
  };
  function ArrayListSerializer(element) {
    CollectionSerializer.call(this, element);
    this.zk_1 = new ArrayListClassDesc(element.qf());
  }
  protoOf(ArrayListSerializer).qf = function () {
    return this.zk_1;
  };
  protoOf(ArrayListSerializer).al = function () {
    // Inline function 'kotlin.collections.arrayListOf' call
    return ArrayList_init_$Create$();
  };
  protoOf(ArrayListSerializer).bl = function (_this__u8e3s4) {
    return _this__u8e3s4.i();
  };
  protoOf(ArrayListSerializer).cl = function (_this__u8e3s4) {
    return this.bl(_this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ArrayListSerializer).dl = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(ArrayListSerializer).el = function (_this__u8e3s4) {
    return this.dl(_this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ArrayListSerializer).fl = function (_this__u8e3s4) {
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : null;
    return tmp0_elvis_lhs == null ? ArrayList_init_$Create$_1(_this__u8e3s4) : tmp0_elvis_lhs;
  };
  protoOf(ArrayListSerializer).gl = function (_this__u8e3s4) {
    return this.fl((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, KtList) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ArrayListSerializer).hl = function (_this__u8e3s4, size) {
    return _this__u8e3s4.j5(size);
  };
  protoOf(ArrayListSerializer).il = function (_this__u8e3s4, size) {
    return this.hl(_this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE(), size);
  };
  protoOf(ArrayListSerializer).jl = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.q4(index, element);
  };
  protoOf(ArrayListSerializer).kl = function (_this__u8e3s4, index, element) {
    var tmp = _this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE();
    return this.jl(tmp, index, (element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  function LinkedHashMapSerializer(kSerializer, vSerializer) {
    MapLikeSerializer.call(this, kSerializer, vSerializer);
    this.wl_1 = new LinkedHashMapClassDesc(kSerializer.qf(), vSerializer.qf());
  }
  protoOf(LinkedHashMapSerializer).qf = function () {
    return this.wl_1;
  };
  protoOf(LinkedHashMapSerializer).xl = function (_this__u8e3s4) {
    return _this__u8e3s4.i();
  };
  protoOf(LinkedHashMapSerializer).yl = function (_this__u8e3s4) {
    return this.xl((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, KtMap) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).zl = function (_this__u8e3s4) {
    // Inline function 'kotlin.collections.iterator' call
    return _this__u8e3s4.b2().f();
  };
  protoOf(LinkedHashMapSerializer).am = function (_this__u8e3s4) {
    return this.zl((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, KtMap) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).al = function () {
    return LinkedHashMap_init_$Create$();
  };
  protoOf(LinkedHashMapSerializer).bm = function (_this__u8e3s4) {
    return imul(_this__u8e3s4.i(), 2);
  };
  protoOf(LinkedHashMapSerializer).cl = function (_this__u8e3s4) {
    return this.bm(_this__u8e3s4 instanceof LinkedHashMap ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).cm = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(LinkedHashMapSerializer).el = function (_this__u8e3s4) {
    return this.cm(_this__u8e3s4 instanceof LinkedHashMap ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).dm = function (_this__u8e3s4) {
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof LinkedHashMap ? _this__u8e3s4 : null;
    return tmp0_elvis_lhs == null ? LinkedHashMap_init_$Create$_0(_this__u8e3s4) : tmp0_elvis_lhs;
  };
  protoOf(LinkedHashMapSerializer).gl = function (_this__u8e3s4) {
    return this.dm((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, KtMap) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).em = function (_this__u8e3s4, size) {
  };
  protoOf(LinkedHashMapSerializer).il = function (_this__u8e3s4, size) {
    return this.em(_this__u8e3s4 instanceof LinkedHashMap ? _this__u8e3s4 : THROW_CCE(), size);
  };
  function ReferenceArraySerializer(kClass, eSerializer) {
    CollectionLikeSerializer.call(this, eSerializer);
    this.km_1 = kClass;
    this.lm_1 = new ArrayClassDesc(eSerializer.qf());
  }
  protoOf(ReferenceArraySerializer).qf = function () {
    return this.lm_1;
  };
  protoOf(ReferenceArraySerializer).mm = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(ReferenceArraySerializer).yl = function (_this__u8e3s4) {
    return this.mm((!(_this__u8e3s4 == null) ? isArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).nm = function (_this__u8e3s4) {
    return arrayIterator(_this__u8e3s4);
  };
  protoOf(ReferenceArraySerializer).am = function (_this__u8e3s4) {
    return this.nm((!(_this__u8e3s4 == null) ? isArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).al = function () {
    // Inline function 'kotlin.collections.arrayListOf' call
    return ArrayList_init_$Create$();
  };
  protoOf(ReferenceArraySerializer).om = function (_this__u8e3s4) {
    return _this__u8e3s4.i();
  };
  protoOf(ReferenceArraySerializer).cl = function (_this__u8e3s4) {
    return this.om(_this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).pm = function (_this__u8e3s4) {
    return toNativeArrayImpl(_this__u8e3s4, this.km_1);
  };
  protoOf(ReferenceArraySerializer).el = function (_this__u8e3s4) {
    return this.pm(_this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).qm = function (_this__u8e3s4) {
    return ArrayList_init_$Create$_1(asList(_this__u8e3s4));
  };
  protoOf(ReferenceArraySerializer).gl = function (_this__u8e3s4) {
    return this.qm((!(_this__u8e3s4 == null) ? isArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).rm = function (_this__u8e3s4, size) {
    return _this__u8e3s4.j5(size);
  };
  protoOf(ReferenceArraySerializer).il = function (_this__u8e3s4, size) {
    return this.rm(_this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE(), size);
  };
  protoOf(ReferenceArraySerializer).sm = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.q4(index, element);
  };
  protoOf(ReferenceArraySerializer).kl = function (_this__u8e3s4, index, element) {
    var tmp = _this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE();
    return this.sm(tmp, index, (element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  function CollectionSerializer(element) {
    CollectionLikeSerializer.call(this, element);
  }
  protoOf(CollectionSerializer).ml = function (_this__u8e3s4) {
    return _this__u8e3s4.i();
  };
  protoOf(CollectionSerializer).yl = function (_this__u8e3s4) {
    return this.ml((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, Collection) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(CollectionSerializer).nl = function (_this__u8e3s4) {
    return _this__u8e3s4.f();
  };
  protoOf(CollectionSerializer).am = function (_this__u8e3s4) {
    return this.nl((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, Collection) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  function MapLikeSerializer(keySerializer, valueSerializer) {
    AbstractCollectionSerializer.call(this);
    this.fm_1 = keySerializer;
    this.gm_1 = valueSerializer;
  }
  protoOf(MapLikeSerializer).hm = function (decoder, builder, startIndex, size) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(size >= 0)) {
      // Inline function 'kotlinx.serialization.internal.MapLikeSerializer.readAll.<anonymous>' call
      var message = 'Size must be known in advance when using READ_ALL';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    var progression = step(until(0, imul(size, 2)), 2);
    var inductionVariable = progression.q_1;
    var last = progression.r_1;
    var step_0 = progression.s_1;
    if (step_0 > 0 && inductionVariable <= last || (step_0 < 0 && last <= inductionVariable))
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + step_0 | 0;
        this.im(decoder, startIndex + index | 0, builder, false);
      }
       while (!(index === last));
  };
  protoOf(MapLikeSerializer).ql = function (decoder, builder, startIndex, size) {
    return this.hm(decoder, (!(builder == null) ? isInterface(builder, KtMutableMap) : false) ? builder : THROW_CCE(), startIndex, size);
  };
  protoOf(MapLikeSerializer).im = function (decoder, index, builder, checkIndex) {
    var key = decoder.ti(this.qf(), index, this.fm_1);
    var tmp;
    if (checkIndex) {
      // Inline function 'kotlin.also' call
      var this_0 = decoder.xi(this.qf());
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'kotlinx.serialization.internal.MapLikeSerializer.readElement.<anonymous>' call
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.contracts.contract' call
      if (!(this_0 === (index + 1 | 0))) {
        // Inline function 'kotlinx.serialization.internal.MapLikeSerializer.readElement.<anonymous>.<anonymous>' call
        var message = 'Value must follow key in a map, index for key: ' + index + ', returned index for value: ' + this_0;
        throw IllegalArgumentException_init_$Create$(toString(message));
      }
      tmp = this_0;
    } else {
      tmp = index + 1 | 0;
    }
    var vIndex = tmp;
    var tmp_0;
    var tmp_1;
    if (builder.w1(key)) {
      var tmp_2 = this.gm_1.qf().eg();
      tmp_1 = !(tmp_2 instanceof PrimitiveKind);
    } else {
      tmp_1 = false;
    }
    if (tmp_1) {
      tmp_0 = decoder.si(this.qf(), vIndex, this.gm_1, getValue(builder, key));
    } else {
      tmp_0 = decoder.ti(this.qf(), vIndex, this.gm_1);
    }
    var value = tmp_0;
    // Inline function 'kotlin.collections.set' call
    builder.c2(key, value);
  };
  protoOf(MapLikeSerializer).rl = function (decoder, index, builder, checkIndex) {
    return this.im(decoder, index, (!(builder == null) ? isInterface(builder, KtMutableMap) : false) ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(MapLikeSerializer).pl = function (encoder, value) {
    var size = this.yl(value);
    // Inline function 'kotlinx.serialization.encoding.encodeCollection' call
    var descriptor = this.qf();
    var composite = encoder.ck(descriptor, size);
    // Inline function 'kotlinx.serialization.internal.MapLikeSerializer.serialize.<anonymous>' call
    var iterator = this.am(value);
    var index = 0;
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var tmp0_iterator = iterator;
    while (tmp0_iterator.g()) {
      var element = tmp0_iterator.h();
      // Inline function 'kotlinx.serialization.internal.MapLikeSerializer.serialize.<anonymous>.<anonymous>' call
      // Inline function 'kotlin.collections.component1' call
      var k = element.u1();
      // Inline function 'kotlin.collections.component2' call
      var v = element.v1();
      var tmp = this.qf();
      var tmp0 = index;
      index = tmp0 + 1 | 0;
      composite.xj(tmp, tmp0, this.fm_1, k);
      var tmp_0 = this.qf();
      var tmp1 = index;
      index = tmp1 + 1 | 0;
      composite.xj(tmp_0, tmp1, this.gm_1, v);
    }
    composite.hi(descriptor);
  };
  protoOf(MapLikeSerializer).rf = function (encoder, value) {
    return this.pl(encoder, (value == null ? true : !(value == null)) ? value : THROW_CCE());
  };
  function CollectionLikeSerializer(elementSerializer) {
    AbstractCollectionSerializer.call(this);
    this.ol_1 = elementSerializer;
  }
  protoOf(CollectionLikeSerializer).pl = function (encoder, value) {
    var size = this.yl(value);
    // Inline function 'kotlinx.serialization.encoding.encodeCollection' call
    var descriptor = this.qf();
    var composite = encoder.ck(descriptor, size);
    // Inline function 'kotlinx.serialization.internal.CollectionLikeSerializer.serialize.<anonymous>' call
    var iterator = this.am(value);
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        composite.xj(this.qf(), index, this.ol_1, iterator.h());
      }
       while (inductionVariable < size);
    composite.hi(descriptor);
  };
  protoOf(CollectionLikeSerializer).rf = function (encoder, value) {
    return this.pl(encoder, (value == null ? true : !(value == null)) ? value : THROW_CCE());
  };
  protoOf(CollectionLikeSerializer).ql = function (decoder, builder, startIndex, size) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(size >= 0)) {
      // Inline function 'kotlinx.serialization.internal.CollectionLikeSerializer.readAll.<anonymous>' call
      var message = 'Size must be known in advance when using READ_ALL';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.rl(decoder, startIndex + index | 0, builder, false);
      }
       while (inductionVariable < size);
  };
  protoOf(CollectionLikeSerializer).rl = function (decoder, index, builder, checkIndex) {
    this.kl(builder, index, decoder.ti(this.qf(), index, this.ol_1));
  };
  function readSize($this, decoder, builder) {
    var size = decoder.yi($this.qf());
    $this.il(builder, size);
    return size;
  }
  function AbstractCollectionSerializer() {
  }
  protoOf(AbstractCollectionSerializer).tl = function (decoder, previous) {
    var tmp1_elvis_lhs = previous == null ? null : this.gl(previous);
    var builder = tmp1_elvis_lhs == null ? this.al() : tmp1_elvis_lhs;
    var startIndex = this.cl(builder);
    var compositeDecoder = decoder.gi(this.qf());
    if (compositeDecoder.wi()) {
      this.ql(compositeDecoder, builder, startIndex, readSize(this, compositeDecoder, builder));
    } else {
      $l$loop: while (true) {
        var index = compositeDecoder.xi(this.qf());
        if (index === -1)
          break $l$loop;
        this.sl(compositeDecoder, startIndex + index | 0, builder);
      }
    }
    compositeDecoder.hi(this.qf());
    return this.el(builder);
  };
  protoOf(AbstractCollectionSerializer).sf = function (decoder) {
    return this.tl(decoder, null);
  };
  protoOf(AbstractCollectionSerializer).sl = function (decoder, index, builder, checkIndex, $super) {
    checkIndex = checkIndex === VOID ? true : checkIndex;
    var tmp;
    if ($super === VOID) {
      this.rl(decoder, index, builder, checkIndex);
      tmp = Unit_instance;
    } else {
      tmp = $super.rl.call(this, decoder, index, builder, checkIndex);
    }
    return tmp;
  };
  function PrimitiveArraySerializer(primitiveSerializer) {
    CollectionLikeSerializer.call(this, primitiveSerializer);
    this.um_1 = new PrimitiveArrayDescriptor(primitiveSerializer.qf());
  }
  protoOf(PrimitiveArraySerializer).qf = function () {
    return this.um_1;
  };
  protoOf(PrimitiveArraySerializer).vm = function (_this__u8e3s4) {
    return _this__u8e3s4.wm();
  };
  protoOf(PrimitiveArraySerializer).cl = function (_this__u8e3s4) {
    return this.vm(_this__u8e3s4 instanceof PrimitiveArrayBuilder ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(PrimitiveArraySerializer).xm = function (_this__u8e3s4) {
    return _this__u8e3s4.ym();
  };
  protoOf(PrimitiveArraySerializer).el = function (_this__u8e3s4) {
    return this.xm(_this__u8e3s4 instanceof PrimitiveArrayBuilder ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(PrimitiveArraySerializer).zm = function (_this__u8e3s4, size) {
    return _this__u8e3s4.an(size);
  };
  protoOf(PrimitiveArraySerializer).il = function (_this__u8e3s4, size) {
    return this.zm(_this__u8e3s4 instanceof PrimitiveArrayBuilder ? _this__u8e3s4 : THROW_CCE(), size);
  };
  protoOf(PrimitiveArraySerializer).bn = function (_this__u8e3s4) {
    var message = 'This method lead to boxing and must not be used, use writeContents instead';
    throw IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(PrimitiveArraySerializer).am = function (_this__u8e3s4) {
    return this.bn((_this__u8e3s4 == null ? true : !(_this__u8e3s4 == null)) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(PrimitiveArraySerializer).cn = function (_this__u8e3s4, index, element) {
    var message = 'This method lead to boxing and must not be used, use Builder.append instead';
    throw IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(PrimitiveArraySerializer).kl = function (_this__u8e3s4, index, element) {
    var tmp = _this__u8e3s4 instanceof PrimitiveArrayBuilder ? _this__u8e3s4 : THROW_CCE();
    return this.cn(tmp, index, (element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  protoOf(PrimitiveArraySerializer).al = function () {
    return this.gl(this.dn());
  };
  protoOf(PrimitiveArraySerializer).gn = function (encoder, value) {
    var size = this.yl(value);
    // Inline function 'kotlinx.serialization.encoding.encodeCollection' call
    var descriptor = this.um_1;
    var composite = encoder.ck(descriptor, size);
    // Inline function 'kotlinx.serialization.internal.PrimitiveArraySerializer.serialize.<anonymous>' call
    this.fn(composite, value, size);
    composite.hi(descriptor);
  };
  protoOf(PrimitiveArraySerializer).rf = function (encoder, value) {
    return this.gn(encoder, (value == null ? true : !(value == null)) ? value : THROW_CCE());
  };
  protoOf(PrimitiveArraySerializer).pl = function (encoder, value) {
    return this.gn(encoder, (value == null ? true : !(value == null)) ? value : THROW_CCE());
  };
  protoOf(PrimitiveArraySerializer).sf = function (decoder) {
    return this.tl(decoder, null);
  };
  function PrimitiveArrayBuilder() {
  }
  protoOf(PrimitiveArrayBuilder).hn = function (requiredCapacity, $super) {
    requiredCapacity = requiredCapacity === VOID ? this.wm() + 1 | 0 : requiredCapacity;
    var tmp;
    if ($super === VOID) {
      this.an(requiredCapacity);
      tmp = Unit_instance;
    } else {
      tmp = $super.an.call(this, requiredCapacity);
    }
    return tmp;
  };
  function Companion() {
    Companion_instance = this;
    this.in_1 = longArray(0);
  }
  var Companion_instance;
  function Companion_getInstance_6() {
    if (Companion_instance == null)
      new Companion();
    return Companion_instance;
  }
  function prepareHighMarksArray($this, elementsCount) {
    var slotsCount = (elementsCount - 1 | 0) >>> 6 | 0;
    var elementsInLastSlot = elementsCount & 63;
    var highMarks = longArray(slotsCount);
    if (!(elementsInLastSlot === 0)) {
      highMarks[get_lastIndex(highMarks)] = (new Long(-1, -1)).t2(elementsCount);
    }
    return highMarks;
  }
  function markHigh($this, index) {
    var slot = (index >>> 6 | 0) - 1 | 0;
    var offsetInSlot = index & 63;
    $this.mn_1[slot] = $this.mn_1[slot].x2((new Long(1, 0)).t2(offsetInSlot));
  }
  function nextUnmarkedHighIndex($this) {
    var inductionVariable = 0;
    var last = $this.mn_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var slot = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var slotOffset = imul(slot + 1 | 0, 64);
        var slotMarks = $this.mn_1[slot];
        while (!slotMarks.equals(new Long(-1, -1))) {
          var indexInSlot = countTrailingZeroBits(slotMarks.s2());
          slotMarks = slotMarks.x2((new Long(1, 0)).t2(indexInSlot));
          var index = slotOffset + indexInSlot | 0;
          if ($this.kn_1($this.jn_1, index)) {
            $this.mn_1[slot] = slotMarks;
            return index;
          }
        }
        $this.mn_1[slot] = slotMarks;
      }
       while (inductionVariable <= last);
    return -1;
  }
  function ElementMarker(descriptor, readIfAbsent) {
    Companion_getInstance_6();
    this.jn_1 = descriptor;
    this.kn_1 = readIfAbsent;
    var elementsCount = this.jn_1.gg();
    if (elementsCount <= 64) {
      var tmp = this;
      var tmp_0;
      if (elementsCount === 64) {
        tmp_0 = new Long(0, 0);
      } else {
        tmp_0 = (new Long(-1, -1)).t2(elementsCount);
      }
      tmp.ln_1 = tmp_0;
      this.mn_1 = Companion_getInstance_6().in_1;
    } else {
      this.ln_1 = new Long(0, 0);
      this.mn_1 = prepareHighMarksArray(this, elementsCount);
    }
  }
  protoOf(ElementMarker).nn = function (index) {
    if (index < 64) {
      this.ln_1 = this.ln_1.x2((new Long(1, 0)).t2(index));
    } else {
      markHigh(this, index);
    }
  };
  protoOf(ElementMarker).on = function () {
    var elementsCount = this.jn_1.gg();
    while (!this.ln_1.equals(new Long(-1, -1))) {
      var index = countTrailingZeroBits(this.ln_1.s2());
      this.ln_1 = this.ln_1.x2((new Long(1, 0)).t2(index));
      if (this.kn_1(this.jn_1, index)) {
        return index;
      }
    }
    if (elementsCount > 64) {
      return nextUnmarkedHighIndex(this);
    }
    return -1;
  };
  function createSimpleEnumSerializer(serialName, values) {
    return new EnumSerializer(serialName, values);
  }
  function createUnmarkedDescriptor($this, serialName) {
    var d = new EnumDescriptor(serialName, $this.pn_1.length);
    // Inline function 'kotlin.collections.forEach' call
    var indexedObject = $this.pn_1;
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var element = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlinx.serialization.internal.EnumSerializer.createUnmarkedDescriptor.<anonymous>' call
      d.eo(element.d2_1);
    }
    return d;
  }
  function EnumSerializer$descriptor$delegate$lambda(this$0, $serialName) {
    return function () {
      var tmp0_elvis_lhs = this$0.qn_1;
      return tmp0_elvis_lhs == null ? createUnmarkedDescriptor(this$0, $serialName) : tmp0_elvis_lhs;
    };
  }
  function EnumSerializer(serialName, values) {
    this.pn_1 = values;
    this.qn_1 = null;
    var tmp = this;
    tmp.rn_1 = lazy(EnumSerializer$descriptor$delegate$lambda(this, serialName));
  }
  protoOf(EnumSerializer).qf = function () {
    // Inline function 'kotlin.getValue' call
    var this_0 = this.rn_1;
    descriptor$factory();
    return this_0.v1();
  };
  protoOf(EnumSerializer).fo = function (encoder, value) {
    var index = indexOf(this.pn_1, value);
    if (index === -1) {
      throw SerializationException_init_$Create$_0(toString(value) + ' is not a valid enum ' + this.qf().dg() + ', ' + ('must be one of ' + contentToString(this.pn_1)));
    }
    encoder.lj(this.qf(), index);
  };
  protoOf(EnumSerializer).rf = function (encoder, value) {
    return this.fo(encoder, value instanceof Enum ? value : THROW_CCE());
  };
  protoOf(EnumSerializer).sf = function (decoder) {
    var index = decoder.ci(this.qf());
    if (!(0 <= index ? index <= (this.pn_1.length - 1 | 0) : false)) {
      throw SerializationException_init_$Create$_0('' + index + ' is not among valid ' + this.qf().dg() + ' enum values, ' + ('values size is ' + this.pn_1.length));
    }
    return this.pn_1[index];
  };
  protoOf(EnumSerializer).toString = function () {
    return 'kotlinx.serialization.internal.EnumSerializer<' + this.qf().dg() + '>';
  };
  function _get_elementDescriptors__y23q9p($this) {
    // Inline function 'kotlin.getValue' call
    var this_0 = $this.to_1;
    elementDescriptors$factory();
    return this_0.v1();
  }
  function EnumDescriptor$elementDescriptors$delegate$lambda($elementsCount, $name, this$0) {
    return function () {
      var tmp = 0;
      var tmp_0 = $elementsCount;
      // Inline function 'kotlin.arrayOfNulls' call
      var tmp_1 = fillArrayVal(Array(tmp_0), null);
      while (tmp < tmp_0) {
        var tmp_2 = tmp;
        tmp_1[tmp_2] = buildSerialDescriptor($name + '.' + this$0.ig(tmp_2), OBJECT_getInstance(), []);
        tmp = tmp + 1 | 0;
      }
      return tmp_1;
    };
  }
  function EnumDescriptor(name, elementsCount) {
    PluginGeneratedSerialDescriptor.call(this, name, VOID, elementsCount);
    this.so_1 = ENUM_getInstance();
    var tmp = this;
    tmp.to_1 = lazy(EnumDescriptor$elementDescriptors$delegate$lambda(elementsCount, name, this));
  }
  protoOf(EnumDescriptor).eg = function () {
    return this.so_1;
  };
  protoOf(EnumDescriptor).lg = function (index) {
    return getChecked(_get_elementDescriptors__y23q9p(this), index);
  };
  protoOf(EnumDescriptor).equals = function (other) {
    if (this === other)
      return true;
    if (other == null)
      return false;
    if (!(!(other == null) ? isInterface(other, SerialDescriptor) : false))
      return false;
    if (!(other.eg() === ENUM_getInstance()))
      return false;
    if (!(this.dg() === other.dg()))
      return false;
    if (!equals(cachedSerialNames(this), cachedSerialNames(other)))
      return false;
    return true;
  };
  protoOf(EnumDescriptor).toString = function () {
    return joinToString(get_elementNames(this), ', ', this.dg() + '(', ')');
  };
  protoOf(EnumDescriptor).hashCode = function () {
    var result = getStringHashCode(this.dg());
    // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
    // Inline function 'kotlin.collections.fold' call
    var accumulator = 1;
    var tmp0_iterator = get_elementNames(this).f();
    while (tmp0_iterator.g()) {
      var element = tmp0_iterator.h();
      // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy.<anonymous>' call
      var hash = accumulator;
      var tmp = imul(31, hash);
      // Inline function 'kotlin.hashCode' call
      // Inline function 'kotlinx.serialization.internal.EnumDescriptor.hashCode.<anonymous>' call
      var tmp1_elvis_lhs = element == null ? null : hashCode(element);
      accumulator = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    var elementsHashCode = accumulator;
    result = imul(31, result) + elementsHashCode | 0;
    return result;
  };
  function descriptor$factory() {
    return getPropertyCallableRef('descriptor', 1, KProperty1, function (receiver) {
      return receiver.qf();
    }, null);
  }
  function elementDescriptors$factory() {
    return getPropertyCallableRef('elementDescriptors', 1, KProperty1, function (receiver) {
      return _get_elementDescriptors__y23q9p(receiver);
    }, null);
  }
  function InlinePrimitiveDescriptor(name, primitiveSerializer) {
    return new InlineClassDescriptor(name, new InlinePrimitiveDescriptor$1(primitiveSerializer));
  }
  function InlineClassDescriptor(name, generatedSerializer) {
    PluginGeneratedSerialDescriptor.call(this, name, generatedSerializer, 1);
    this.ip_1 = true;
  }
  protoOf(InlineClassDescriptor).fg = function () {
    return this.ip_1;
  };
  protoOf(InlineClassDescriptor).hashCode = function () {
    return imul(protoOf(PluginGeneratedSerialDescriptor).hashCode.call(this), 31);
  };
  protoOf(InlineClassDescriptor).equals = function (other) {
    var tmp$ret$0;
    $l$block_5: {
      // Inline function 'kotlinx.serialization.internal.equalsImpl' call
      if (this === other) {
        tmp$ret$0 = true;
        break $l$block_5;
      }
      if (!(other instanceof InlineClassDescriptor)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.dg() === other.dg())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      // Inline function 'kotlinx.serialization.internal.InlineClassDescriptor.equals.<anonymous>' call
      if (!(other.ip_1 && contentEquals(this.uo(), other.uo()))) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.gg() === other.gg())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      var inductionVariable = 0;
      var last = this.gg();
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(this.lg(index).dg() === other.lg(index).dg())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
          if (!equals(this.lg(index).eg(), other.lg(index).eg())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
        }
         while (inductionVariable < last);
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  function InlinePrimitiveDescriptor$1($primitiveSerializer) {
    this.jp_1 = $primitiveSerializer;
  }
  protoOf(InlinePrimitiveDescriptor$1).kp = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [this.jp_1];
  };
  protoOf(InlinePrimitiveDescriptor$1).qf = function () {
    var message = 'unsupported';
    throw IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(InlinePrimitiveDescriptor$1).rf = function (encoder, value) {
    // Inline function 'kotlin.error' call
    var message = 'unsupported';
    throw IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(InlinePrimitiveDescriptor$1).sf = function (decoder) {
    // Inline function 'kotlin.error' call
    var message = 'unsupported';
    throw IllegalStateException_init_$Create$(toString(message));
  };
  function jsonCachedSerialNames(_this__u8e3s4) {
    return cachedSerialNames(_this__u8e3s4);
  }
  function NoOpEncoder() {
    NoOpEncoder_instance = this;
    AbstractEncoder.call(this);
    this.mp_1 = EmptySerializersModule_0();
  }
  protoOf(NoOpEncoder).vi = function () {
    return this.mp_1;
  };
  protoOf(NoOpEncoder).aj = function (value) {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).bj = function () {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).cj = function (value) {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).dj = function (value) {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).ej = function (value) {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).fj = function (value) {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).gj = function (value) {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).hj = function (value) {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).ij = function (value) {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).jj = function (value) {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).kj = function (value) {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).lj = function (enumDescriptor, index) {
    return Unit_instance;
  };
  var NoOpEncoder_instance;
  function NoOpEncoder_getInstance() {
    if (NoOpEncoder_instance == null)
      new NoOpEncoder();
    return NoOpEncoder_instance;
  }
  function error($this) {
    throw IllegalStateException_init_$Create$('Descriptor for type `kotlin.Nothing` does not have elements');
  }
  function NothingSerialDescriptor() {
    NothingSerialDescriptor_instance = this;
    this.np_1 = OBJECT_getInstance();
    this.op_1 = 'kotlin.Nothing';
  }
  protoOf(NothingSerialDescriptor).eg = function () {
    return this.np_1;
  };
  protoOf(NothingSerialDescriptor).dg = function () {
    return this.op_1;
  };
  protoOf(NothingSerialDescriptor).gg = function () {
    return 0;
  };
  protoOf(NothingSerialDescriptor).ig = function (index) {
    error(this);
  };
  protoOf(NothingSerialDescriptor).jg = function (name) {
    error(this);
  };
  protoOf(NothingSerialDescriptor).mg = function (index) {
    error(this);
  };
  protoOf(NothingSerialDescriptor).lg = function (index) {
    error(this);
  };
  protoOf(NothingSerialDescriptor).kg = function (index) {
    error(this);
  };
  protoOf(NothingSerialDescriptor).toString = function () {
    return 'NothingSerialDescriptor';
  };
  protoOf(NothingSerialDescriptor).equals = function (other) {
    return this === other;
  };
  protoOf(NothingSerialDescriptor).hashCode = function () {
    return getStringHashCode(this.op_1) + imul(31, this.np_1.hashCode()) | 0;
  };
  var NothingSerialDescriptor_instance;
  function NothingSerialDescriptor_getInstance() {
    if (NothingSerialDescriptor_instance == null)
      new NothingSerialDescriptor();
    return NothingSerialDescriptor_instance;
  }
  function NullableSerializer(serializer) {
    this.pp_1 = serializer;
    this.qp_1 = new SerialDescriptorForNullable(this.pp_1.qf());
  }
  protoOf(NullableSerializer).qf = function () {
    return this.qp_1;
  };
  protoOf(NullableSerializer).rp = function (encoder, value) {
    if (!(value == null)) {
      encoder.bk();
      encoder.yj(this.pp_1, value);
    } else {
      encoder.bj();
    }
  };
  protoOf(NullableSerializer).rf = function (encoder, value) {
    return this.rp(encoder, (value == null ? true : !(value == null)) ? value : THROW_CCE());
  };
  protoOf(NullableSerializer).sf = function (decoder) {
    return decoder.rh() ? decoder.fi(this.pp_1) : decoder.sh();
  };
  protoOf(NullableSerializer).equals = function (other) {
    if (this === other)
      return true;
    if (other == null || !getKClassFromExpression(this).equals(getKClassFromExpression(other)))
      return false;
    if (!(other instanceof NullableSerializer))
      THROW_CCE();
    if (!equals(this.pp_1, other.pp_1))
      return false;
    return true;
  };
  protoOf(NullableSerializer).hashCode = function () {
    return hashCode(this.pp_1);
  };
  function SerialDescriptorForNullable(original) {
    this.zf_1 = original;
    this.ag_1 = this.zf_1.dg() + '?';
    this.bg_1 = cachedSerialNames(this.zf_1);
  }
  protoOf(SerialDescriptorForNullable).hg = function () {
    return this.zf_1.hg();
  };
  protoOf(SerialDescriptorForNullable).gg = function () {
    return this.zf_1.gg();
  };
  protoOf(SerialDescriptorForNullable).fg = function () {
    return this.zf_1.fg();
  };
  protoOf(SerialDescriptorForNullable).eg = function () {
    return this.zf_1.eg();
  };
  protoOf(SerialDescriptorForNullable).kg = function (index) {
    return this.zf_1.kg(index);
  };
  protoOf(SerialDescriptorForNullable).lg = function (index) {
    return this.zf_1.lg(index);
  };
  protoOf(SerialDescriptorForNullable).jg = function (name) {
    return this.zf_1.jg(name);
  };
  protoOf(SerialDescriptorForNullable).ig = function (index) {
    return this.zf_1.ig(index);
  };
  protoOf(SerialDescriptorForNullable).mg = function (index) {
    return this.zf_1.mg(index);
  };
  protoOf(SerialDescriptorForNullable).dg = function () {
    return this.ag_1;
  };
  protoOf(SerialDescriptorForNullable).ph = function () {
    return this.bg_1;
  };
  protoOf(SerialDescriptorForNullable).xf = function () {
    return true;
  };
  protoOf(SerialDescriptorForNullable).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof SerialDescriptorForNullable))
      return false;
    if (!equals(this.zf_1, other.zf_1))
      return false;
    return true;
  };
  protoOf(SerialDescriptorForNullable).toString = function () {
    return toString(this.zf_1) + '?';
  };
  protoOf(SerialDescriptorForNullable).hashCode = function () {
    return imul(hashCode(this.zf_1), 31);
  };
  function ObjectSerializer$descriptor$delegate$lambda$lambda(this$0) {
    return function ($this$buildSerialDescriptor) {
      $this$buildSerialDescriptor.vg_1 = this$0.tp_1;
      return Unit_instance;
    };
  }
  function ObjectSerializer$descriptor$delegate$lambda($serialName, this$0) {
    return function () {
      var tmp = OBJECT_getInstance();
      return buildSerialDescriptor($serialName, tmp, [], ObjectSerializer$descriptor$delegate$lambda$lambda(this$0));
    };
  }
  function ObjectSerializer(serialName, objectInstance) {
    this.sp_1 = objectInstance;
    this.tp_1 = emptyList();
    var tmp = this;
    var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    tmp.up_1 = lazy_0(tmp_0, ObjectSerializer$descriptor$delegate$lambda(serialName, this));
  }
  protoOf(ObjectSerializer).qf = function () {
    // Inline function 'kotlin.getValue' call
    var this_0 = this.up_1;
    descriptor$factory_0();
    return this_0.v1();
  };
  protoOf(ObjectSerializer).vp = function (encoder, value) {
    encoder.gi(this.qf()).hi(this.qf());
  };
  protoOf(ObjectSerializer).rf = function (encoder, value) {
    return this.vp(encoder, !(value == null) ? value : THROW_CCE());
  };
  protoOf(ObjectSerializer).sf = function (decoder) {
    // Inline function 'kotlinx.serialization.encoding.decodeStructure' call
    var descriptor = this.qf();
    var composite = decoder.gi(descriptor);
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlinx.serialization.internal.ObjectSerializer.deserialize.<anonymous>' call
      if (composite.wi()) {
        tmp$ret$0 = Unit_instance;
        break $l$block_0;
      }
      var index = composite.xi(this.qf());
      if (index === -1) {
        tmp$ret$0 = Unit_instance;
        break $l$block_0;
      } else
        throw SerializationException_init_$Create$_0('Unexpected index ' + index);
    }
    var result = tmp$ret$0;
    composite.hi(descriptor);
    return this.sp_1;
  };
  function descriptor$factory_0() {
    return getPropertyCallableRef('descriptor', 1, KProperty1, function (receiver) {
      return receiver.qf();
    }, null);
  }
  function get_EMPTY_DESCRIPTOR_ARRAY() {
    _init_properties_Platform_common_kt__3qzecs();
    return EMPTY_DESCRIPTOR_ARRAY;
  }
  var EMPTY_DESCRIPTOR_ARRAY;
  function cachedSerialNames(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    if (isInterface(_this__u8e3s4, CachedNames))
      return _this__u8e3s4.ph();
    var result = HashSet_init_$Create$_0(_this__u8e3s4.gg());
    var inductionVariable = 0;
    var last = _this__u8e3s4.gg();
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.plusAssign' call
        var element = _this__u8e3s4.ig(i);
        result.d(element);
      }
       while (inductionVariable < last);
    return result;
  }
  function compactArray(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    // Inline function 'kotlin.takeUnless' call
    // Inline function 'kotlin.contracts.contract' call
    var tmp;
    // Inline function 'kotlinx.serialization.internal.compactArray.<anonymous>' call
    // Inline function 'kotlin.collections.isNullOrEmpty' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(_this__u8e3s4 == null || _this__u8e3s4.o())) {
      tmp = _this__u8e3s4;
    } else {
      tmp = null;
    }
    var tmp0_safe_receiver = tmp;
    var tmp_0;
    if (tmp0_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.collections.toTypedArray' call
      tmp_0 = copyToArray(tmp0_safe_receiver);
    }
    var tmp1_elvis_lhs = tmp_0;
    return tmp1_elvis_lhs == null ? get_EMPTY_DESCRIPTOR_ARRAY() : tmp1_elvis_lhs;
  }
  var properties_initialized_Platform_common_kt_i7q4ty;
  function _init_properties_Platform_common_kt__3qzecs() {
    if (!properties_initialized_Platform_common_kt_i7q4ty) {
      properties_initialized_Platform_common_kt_i7q4ty = true;
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      EMPTY_DESCRIPTOR_ARRAY = [];
    }
  }
  function throwMissingFieldException(seen, goldenMask, descriptor) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var missingFields = ArrayList_init_$Create$();
    var missingFieldsBits = goldenMask & ~seen;
    var inductionVariable = 0;
    if (inductionVariable < 32)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!((missingFieldsBits & 1) === 0)) {
          // Inline function 'kotlin.collections.plusAssign' call
          var element = descriptor.ig(i);
          missingFields.d(element);
        }
        missingFieldsBits = missingFieldsBits >>> 1 | 0;
      }
       while (inductionVariable < 32);
    throw MissingFieldException_init_$Create$(missingFields, descriptor.dg());
  }
  function _get_childSerializers__7vnyfa($this) {
    // Inline function 'kotlin.getValue' call
    var this_0 = $this.bo_1;
    childSerializers$factory();
    return this_0.v1();
  }
  function _get__hashCode__tgwhef_0($this) {
    // Inline function 'kotlin.getValue' call
    var this_0 = $this.do_1;
    _hashCode$factory_0();
    return this_0.v1();
  }
  function buildIndices($this) {
    var indices = HashMap_init_$Create$();
    var inductionVariable = 0;
    var last = $this.wn_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.set' call
        var key = $this.wn_1[i];
        indices.c2(key, i);
      }
       while (inductionVariable <= last);
    return indices;
  }
  function PluginGeneratedSerialDescriptor$childSerializers$delegate$lambda(this$0) {
    return function () {
      var tmp0_safe_receiver = this$0.tn_1;
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.kp();
      return tmp1_elvis_lhs == null ? get_EMPTY_SERIALIZER_ARRAY() : tmp1_elvis_lhs;
    };
  }
  function PluginGeneratedSerialDescriptor$typeParameterDescriptors$delegate$lambda(this$0) {
    return function () {
      var tmp0_safe_receiver = this$0.tn_1;
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.lp();
      var tmp;
      if (tmp1_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.collections.map' call
        // Inline function 'kotlin.collections.mapTo' call
        var destination = ArrayList_init_$Create$_0(tmp1_safe_receiver.length);
        var inductionVariable = 0;
        var last = tmp1_safe_receiver.length;
        while (inductionVariable < last) {
          var item = tmp1_safe_receiver[inductionVariable];
          inductionVariable = inductionVariable + 1 | 0;
          // Inline function 'kotlinx.serialization.internal.PluginGeneratedSerialDescriptor.typeParameterDescriptors$delegate.<anonymous>.<anonymous>' call
          var tmp$ret$0 = item.qf();
          destination.d(tmp$ret$0);
        }
        tmp = destination;
      }
      return compactArray(tmp);
    };
  }
  function PluginGeneratedSerialDescriptor$_hashCode$delegate$lambda(this$0) {
    return function () {
      return hashCodeImpl(this$0, this$0.uo());
    };
  }
  function PluginGeneratedSerialDescriptor$toString$lambda(this$0) {
    return function (i) {
      return this$0.ig(i) + ': ' + this$0.lg(i).dg();
    };
  }
  function PluginGeneratedSerialDescriptor(serialName, generatedSerializer, elementsCount) {
    generatedSerializer = generatedSerializer === VOID ? null : generatedSerializer;
    this.sn_1 = serialName;
    this.tn_1 = generatedSerializer;
    this.un_1 = elementsCount;
    this.vn_1 = -1;
    var tmp = this;
    var tmp_0 = 0;
    var tmp_1 = this.un_1;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_2 = fillArrayVal(Array(tmp_1), null);
    while (tmp_0 < tmp_1) {
      tmp_2[tmp_0] = '[UNINITIALIZED]';
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.wn_1 = tmp_2;
    var tmp_3 = this;
    // Inline function 'kotlin.arrayOfNulls' call
    var size = this.un_1;
    tmp_3.xn_1 = fillArrayVal(Array(size), null);
    this.yn_1 = null;
    this.zn_1 = booleanArray(this.un_1);
    this.ao_1 = emptyMap();
    var tmp_4 = this;
    var tmp_5 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    tmp_4.bo_1 = lazy_0(tmp_5, PluginGeneratedSerialDescriptor$childSerializers$delegate$lambda(this));
    var tmp_6 = this;
    var tmp_7 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    tmp_6.co_1 = lazy_0(tmp_7, PluginGeneratedSerialDescriptor$typeParameterDescriptors$delegate$lambda(this));
    var tmp_8 = this;
    var tmp_9 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    tmp_8.do_1 = lazy_0(tmp_9, PluginGeneratedSerialDescriptor$_hashCode$delegate$lambda(this));
  }
  protoOf(PluginGeneratedSerialDescriptor).dg = function () {
    return this.sn_1;
  };
  protoOf(PluginGeneratedSerialDescriptor).gg = function () {
    return this.un_1;
  };
  protoOf(PluginGeneratedSerialDescriptor).eg = function () {
    return CLASS_getInstance();
  };
  protoOf(PluginGeneratedSerialDescriptor).hg = function () {
    var tmp0_elvis_lhs = this.yn_1;
    return tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
  };
  protoOf(PluginGeneratedSerialDescriptor).ph = function () {
    return this.ao_1.z1();
  };
  protoOf(PluginGeneratedSerialDescriptor).uo = function () {
    // Inline function 'kotlin.getValue' call
    var this_0 = this.co_1;
    typeParameterDescriptors$factory();
    return this_0.v1();
  };
  protoOf(PluginGeneratedSerialDescriptor).vo = function (name, isOptional) {
    this.vn_1 = this.vn_1 + 1 | 0;
    this.wn_1[this.vn_1] = name;
    this.zn_1[this.vn_1] = isOptional;
    this.xn_1[this.vn_1] = null;
    if (this.vn_1 === (this.un_1 - 1 | 0)) {
      this.ao_1 = buildIndices(this);
    }
  };
  protoOf(PluginGeneratedSerialDescriptor).eo = function (name, isOptional, $super) {
    isOptional = isOptional === VOID ? false : isOptional;
    var tmp;
    if ($super === VOID) {
      this.vo(name, isOptional);
      tmp = Unit_instance;
    } else {
      tmp = $super.vo.call(this, name, isOptional);
    }
    return tmp;
  };
  protoOf(PluginGeneratedSerialDescriptor).lg = function (index) {
    return getChecked(_get_childSerializers__7vnyfa(this), index).qf();
  };
  protoOf(PluginGeneratedSerialDescriptor).mg = function (index) {
    return getChecked_0(this.zn_1, index);
  };
  protoOf(PluginGeneratedSerialDescriptor).kg = function (index) {
    var tmp0_elvis_lhs = getChecked(this.xn_1, index);
    return tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
  };
  protoOf(PluginGeneratedSerialDescriptor).ig = function (index) {
    return getChecked(this.wn_1, index);
  };
  protoOf(PluginGeneratedSerialDescriptor).jg = function (name) {
    var tmp0_elvis_lhs = this.ao_1.y1(name);
    return tmp0_elvis_lhs == null ? -3 : tmp0_elvis_lhs;
  };
  protoOf(PluginGeneratedSerialDescriptor).equals = function (other) {
    var tmp$ret$0;
    $l$block_5: {
      // Inline function 'kotlinx.serialization.internal.equalsImpl' call
      if (this === other) {
        tmp$ret$0 = true;
        break $l$block_5;
      }
      if (!(other instanceof PluginGeneratedSerialDescriptor)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.dg() === other.dg())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      // Inline function 'kotlinx.serialization.internal.PluginGeneratedSerialDescriptor.equals.<anonymous>' call
      if (!contentEquals(this.uo(), other.uo())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.gg() === other.gg())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      var inductionVariable = 0;
      var last = this.gg();
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(this.lg(index).dg() === other.lg(index).dg())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
          if (!equals(this.lg(index).eg(), other.lg(index).eg())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
        }
         while (inductionVariable < last);
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(PluginGeneratedSerialDescriptor).hashCode = function () {
    return _get__hashCode__tgwhef_0(this);
  };
  protoOf(PluginGeneratedSerialDescriptor).toString = function () {
    var tmp = until(0, this.un_1);
    var tmp_0 = this.dg() + '(';
    return joinToString(tmp, ', ', tmp_0, ')', VOID, VOID, PluginGeneratedSerialDescriptor$toString$lambda(this));
  };
  function hashCodeImpl(_this__u8e3s4, typeParams) {
    var result = getStringHashCode(_this__u8e3s4.dg());
    result = imul(31, result) + contentHashCode(typeParams) | 0;
    var elementDescriptors = get_elementDescriptors(_this__u8e3s4);
    // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
    // Inline function 'kotlin.collections.fold' call
    var accumulator = 1;
    var tmp0_iterator = elementDescriptors.f();
    while (tmp0_iterator.g()) {
      var element = tmp0_iterator.h();
      // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy.<anonymous>' call
      var hash = accumulator;
      var tmp = imul(31, hash);
      // Inline function 'kotlin.hashCode' call
      // Inline function 'kotlinx.serialization.internal.hashCodeImpl.<anonymous>' call
      var tmp0_safe_receiver = element.dg();
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
      accumulator = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    var namesHash = accumulator;
    // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
    // Inline function 'kotlin.collections.fold' call
    var accumulator_0 = 1;
    var tmp0_iterator_0 = elementDescriptors.f();
    while (tmp0_iterator_0.g()) {
      var element_0 = tmp0_iterator_0.h();
      // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy.<anonymous>' call
      var hash_0 = accumulator_0;
      var tmp_0 = imul(31, hash_0);
      // Inline function 'kotlin.hashCode' call
      // Inline function 'kotlinx.serialization.internal.hashCodeImpl.<anonymous>' call
      var tmp0_safe_receiver_0 = element_0.eg();
      var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode(tmp0_safe_receiver_0);
      accumulator_0 = tmp_0 + (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0) | 0;
    }
    var kindHash = accumulator_0;
    result = imul(31, result) + namesHash | 0;
    result = imul(31, result) + kindHash | 0;
    return result;
  }
  function childSerializers$factory() {
    return getPropertyCallableRef('childSerializers', 1, KProperty1, function (receiver) {
      return _get_childSerializers__7vnyfa(receiver);
    }, null);
  }
  function typeParameterDescriptors$factory() {
    return getPropertyCallableRef('typeParameterDescriptors', 1, KProperty1, function (receiver) {
      return receiver.uo();
    }, null);
  }
  function _hashCode$factory_0() {
    return getPropertyCallableRef('_hashCode', 1, KProperty1, function (receiver) {
      return _get__hashCode__tgwhef_0(receiver);
    }, null);
  }
  function get_EMPTY_SERIALIZER_ARRAY() {
    _init_properties_PluginHelperInterfaces_kt__xgvzfp();
    return EMPTY_SERIALIZER_ARRAY;
  }
  var EMPTY_SERIALIZER_ARRAY;
  function GeneratedSerializer() {
  }
  var properties_initialized_PluginHelperInterfaces_kt_ap8in1;
  function _init_properties_PluginHelperInterfaces_kt__xgvzfp() {
    if (!properties_initialized_PluginHelperInterfaces_kt_ap8in1) {
      properties_initialized_PluginHelperInterfaces_kt_ap8in1 = true;
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      EMPTY_SERIALIZER_ARRAY = [];
    }
  }
  function CharArraySerializer_0() {
    CharArraySerializer_instance = this;
    PrimitiveArraySerializer.call(this, serializer_0(Companion_getInstance_0()));
  }
  protoOf(CharArraySerializer_0).yp = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(CharArraySerializer_0).yl = function (_this__u8e3s4) {
    return this.yp((!(_this__u8e3s4 == null) ? isCharArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(CharArraySerializer_0).zp = function (_this__u8e3s4) {
    return new CharArrayBuilder(_this__u8e3s4);
  };
  protoOf(CharArraySerializer_0).gl = function (_this__u8e3s4) {
    return this.zp((!(_this__u8e3s4 == null) ? isCharArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(CharArraySerializer_0).dn = function () {
    return charArray(0);
  };
  protoOf(CharArraySerializer_0).aq = function (decoder, index, builder, checkIndex) {
    builder.dq(decoder.pi(this.um_1, index));
  };
  protoOf(CharArraySerializer_0).rl = function (decoder, index, builder, checkIndex) {
    return this.aq(decoder, index, builder instanceof CharArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(CharArraySerializer_0).en = function (decoder, index, builder, checkIndex) {
    return this.aq(decoder, index, builder instanceof CharArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(CharArraySerializer_0).eq = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.uj(this.um_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(CharArraySerializer_0).fn = function (encoder, content, size) {
    return this.eq(encoder, (!(content == null) ? isCharArray(content) : false) ? content : THROW_CCE(), size);
  };
  var CharArraySerializer_instance;
  function CharArraySerializer_getInstance() {
    if (CharArraySerializer_instance == null)
      new CharArraySerializer_0();
    return CharArraySerializer_instance;
  }
  function DoubleArraySerializer_0() {
    DoubleArraySerializer_instance = this;
    PrimitiveArraySerializer.call(this, serializer_1(DoubleCompanionObject_instance));
  }
  protoOf(DoubleArraySerializer_0).hq = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(DoubleArraySerializer_0).yl = function (_this__u8e3s4) {
    return this.hq((!(_this__u8e3s4 == null) ? isDoubleArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(DoubleArraySerializer_0).iq = function (_this__u8e3s4) {
    return new DoubleArrayBuilder(_this__u8e3s4);
  };
  protoOf(DoubleArraySerializer_0).gl = function (_this__u8e3s4) {
    return this.iq((!(_this__u8e3s4 == null) ? isDoubleArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(DoubleArraySerializer_0).dn = function () {
    return new Float64Array(0);
  };
  protoOf(DoubleArraySerializer_0).jq = function (decoder, index, builder, checkIndex) {
    builder.mq(decoder.oi(this.um_1, index));
  };
  protoOf(DoubleArraySerializer_0).rl = function (decoder, index, builder, checkIndex) {
    return this.jq(decoder, index, builder instanceof DoubleArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(DoubleArraySerializer_0).en = function (decoder, index, builder, checkIndex) {
    return this.jq(decoder, index, builder instanceof DoubleArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(DoubleArraySerializer_0).nq = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.tj(this.um_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(DoubleArraySerializer_0).fn = function (encoder, content, size) {
    return this.nq(encoder, (!(content == null) ? isDoubleArray(content) : false) ? content : THROW_CCE(), size);
  };
  var DoubleArraySerializer_instance;
  function DoubleArraySerializer_getInstance() {
    if (DoubleArraySerializer_instance == null)
      new DoubleArraySerializer_0();
    return DoubleArraySerializer_instance;
  }
  function FloatArraySerializer_0() {
    FloatArraySerializer_instance = this;
    PrimitiveArraySerializer.call(this, serializer_2(FloatCompanionObject_instance));
  }
  protoOf(FloatArraySerializer_0).qq = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(FloatArraySerializer_0).yl = function (_this__u8e3s4) {
    return this.qq((!(_this__u8e3s4 == null) ? isFloatArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(FloatArraySerializer_0).rq = function (_this__u8e3s4) {
    return new FloatArrayBuilder(_this__u8e3s4);
  };
  protoOf(FloatArraySerializer_0).gl = function (_this__u8e3s4) {
    return this.rq((!(_this__u8e3s4 == null) ? isFloatArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(FloatArraySerializer_0).dn = function () {
    return new Float32Array(0);
  };
  protoOf(FloatArraySerializer_0).sq = function (decoder, index, builder, checkIndex) {
    builder.vq(decoder.ni(this.um_1, index));
  };
  protoOf(FloatArraySerializer_0).rl = function (decoder, index, builder, checkIndex) {
    return this.sq(decoder, index, builder instanceof FloatArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(FloatArraySerializer_0).en = function (decoder, index, builder, checkIndex) {
    return this.sq(decoder, index, builder instanceof FloatArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(FloatArraySerializer_0).wq = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.sj(this.um_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(FloatArraySerializer_0).fn = function (encoder, content, size) {
    return this.wq(encoder, (!(content == null) ? isFloatArray(content) : false) ? content : THROW_CCE(), size);
  };
  var FloatArraySerializer_instance;
  function FloatArraySerializer_getInstance() {
    if (FloatArraySerializer_instance == null)
      new FloatArraySerializer_0();
    return FloatArraySerializer_instance;
  }
  function LongArraySerializer_0() {
    LongArraySerializer_instance = this;
    PrimitiveArraySerializer.call(this, serializer_3(Companion_getInstance_1()));
  }
  protoOf(LongArraySerializer_0).zq = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(LongArraySerializer_0).yl = function (_this__u8e3s4) {
    return this.zq((!(_this__u8e3s4 == null) ? isLongArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(LongArraySerializer_0).ar = function (_this__u8e3s4) {
    return new LongArrayBuilder(_this__u8e3s4);
  };
  protoOf(LongArraySerializer_0).gl = function (_this__u8e3s4) {
    return this.ar((!(_this__u8e3s4 == null) ? isLongArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(LongArraySerializer_0).dn = function () {
    return longArray(0);
  };
  protoOf(LongArraySerializer_0).br = function (decoder, index, builder, checkIndex) {
    builder.er(decoder.mi(this.um_1, index));
  };
  protoOf(LongArraySerializer_0).rl = function (decoder, index, builder, checkIndex) {
    return this.br(decoder, index, builder instanceof LongArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(LongArraySerializer_0).en = function (decoder, index, builder, checkIndex) {
    return this.br(decoder, index, builder instanceof LongArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(LongArraySerializer_0).fr = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.rj(this.um_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(LongArraySerializer_0).fn = function (encoder, content, size) {
    return this.fr(encoder, (!(content == null) ? isLongArray(content) : false) ? content : THROW_CCE(), size);
  };
  var LongArraySerializer_instance;
  function LongArraySerializer_getInstance() {
    if (LongArraySerializer_instance == null)
      new LongArraySerializer_0();
    return LongArraySerializer_instance;
  }
  function ULongArraySerializer_0() {
    ULongArraySerializer_instance = this;
    PrimitiveArraySerializer.call(this, serializer_4(Companion_getInstance_2()));
  }
  protoOf(ULongArraySerializer_0).ir = function (_this__u8e3s4) {
    return _ULongArray___get_size__impl__ju6dtr(_this__u8e3s4);
  };
  protoOf(ULongArraySerializer_0).yl = function (_this__u8e3s4) {
    return this.ir(_this__u8e3s4 instanceof ULongArray ? _this__u8e3s4.df_1 : THROW_CCE());
  };
  protoOf(ULongArraySerializer_0).jr = function (_this__u8e3s4) {
    return new ULongArrayBuilder(_this__u8e3s4);
  };
  protoOf(ULongArraySerializer_0).gl = function (_this__u8e3s4) {
    return this.jr(_this__u8e3s4 instanceof ULongArray ? _this__u8e3s4.df_1 : THROW_CCE());
  };
  protoOf(ULongArraySerializer_0).kr = function () {
    return _ULongArray___init__impl__twm1l3(0);
  };
  protoOf(ULongArraySerializer_0).dn = function () {
    return new ULongArray(this.kr());
  };
  protoOf(ULongArraySerializer_0).lr = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toULong' call
    var this_0 = decoder.ri(this.um_1, index).xh();
    var tmp$ret$0 = _ULong___init__impl__c78o9k(this_0);
    builder.or(tmp$ret$0);
  };
  protoOf(ULongArraySerializer_0).rl = function (decoder, index, builder, checkIndex) {
    return this.lr(decoder, index, builder instanceof ULongArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(ULongArraySerializer_0).en = function (decoder, index, builder, checkIndex) {
    return this.lr(decoder, index, builder instanceof ULongArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(ULongArraySerializer_0).pr = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = encoder.wj(this.um_1, i);
        // Inline function 'kotlin.ULong.toLong' call
        var this_0 = ULongArray__get_impl_pr71q9(content, i);
        var tmp$ret$0 = _ULong___get_data__impl__fggpzb(this_0);
        tmp.gj(tmp$ret$0);
      }
       while (inductionVariable < size);
  };
  protoOf(ULongArraySerializer_0).fn = function (encoder, content, size) {
    return this.pr(encoder, content instanceof ULongArray ? content.df_1 : THROW_CCE(), size);
  };
  var ULongArraySerializer_instance;
  function ULongArraySerializer_getInstance() {
    if (ULongArraySerializer_instance == null)
      new ULongArraySerializer_0();
    return ULongArraySerializer_instance;
  }
  function IntArraySerializer_0() {
    IntArraySerializer_instance = this;
    PrimitiveArraySerializer.call(this, serializer_5(IntCompanionObject_instance));
  }
  protoOf(IntArraySerializer_0).sr = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(IntArraySerializer_0).yl = function (_this__u8e3s4) {
    return this.sr((!(_this__u8e3s4 == null) ? isIntArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(IntArraySerializer_0).tr = function (_this__u8e3s4) {
    return new IntArrayBuilder(_this__u8e3s4);
  };
  protoOf(IntArraySerializer_0).gl = function (_this__u8e3s4) {
    return this.tr((!(_this__u8e3s4 == null) ? isIntArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(IntArraySerializer_0).dn = function () {
    return new Int32Array(0);
  };
  protoOf(IntArraySerializer_0).ur = function (decoder, index, builder, checkIndex) {
    builder.xr(decoder.li(this.um_1, index));
  };
  protoOf(IntArraySerializer_0).rl = function (decoder, index, builder, checkIndex) {
    return this.ur(decoder, index, builder instanceof IntArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(IntArraySerializer_0).en = function (decoder, index, builder, checkIndex) {
    return this.ur(decoder, index, builder instanceof IntArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(IntArraySerializer_0).yr = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.qj(this.um_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(IntArraySerializer_0).fn = function (encoder, content, size) {
    return this.yr(encoder, (!(content == null) ? isIntArray(content) : false) ? content : THROW_CCE(), size);
  };
  var IntArraySerializer_instance;
  function IntArraySerializer_getInstance() {
    if (IntArraySerializer_instance == null)
      new IntArraySerializer_0();
    return IntArraySerializer_instance;
  }
  function UIntArraySerializer_0() {
    UIntArraySerializer_instance = this;
    PrimitiveArraySerializer.call(this, serializer_6(Companion_getInstance_3()));
  }
  protoOf(UIntArraySerializer_0).bs = function (_this__u8e3s4) {
    return _UIntArray___get_size__impl__r6l8ci(_this__u8e3s4);
  };
  protoOf(UIntArraySerializer_0).yl = function (_this__u8e3s4) {
    return this.bs(_this__u8e3s4 instanceof UIntArray ? _this__u8e3s4.se_1 : THROW_CCE());
  };
  protoOf(UIntArraySerializer_0).cs = function (_this__u8e3s4) {
    return new UIntArrayBuilder(_this__u8e3s4);
  };
  protoOf(UIntArraySerializer_0).gl = function (_this__u8e3s4) {
    return this.cs(_this__u8e3s4 instanceof UIntArray ? _this__u8e3s4.se_1 : THROW_CCE());
  };
  protoOf(UIntArraySerializer_0).ds = function () {
    return _UIntArray___init__impl__ghjpc6(0);
  };
  protoOf(UIntArraySerializer_0).dn = function () {
    return new UIntArray(this.ds());
  };
  protoOf(UIntArraySerializer_0).es = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toUInt' call
    var this_0 = decoder.ri(this.um_1, index).wh();
    var tmp$ret$0 = _UInt___init__impl__l7qpdl(this_0);
    builder.hs(tmp$ret$0);
  };
  protoOf(UIntArraySerializer_0).rl = function (decoder, index, builder, checkIndex) {
    return this.es(decoder, index, builder instanceof UIntArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(UIntArraySerializer_0).en = function (decoder, index, builder, checkIndex) {
    return this.es(decoder, index, builder instanceof UIntArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(UIntArraySerializer_0).is = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = encoder.wj(this.um_1, i);
        // Inline function 'kotlin.UInt.toInt' call
        var this_0 = UIntArray__get_impl_gp5kza(content, i);
        var tmp$ret$0 = _UInt___get_data__impl__f0vqqw(this_0);
        tmp.fj(tmp$ret$0);
      }
       while (inductionVariable < size);
  };
  protoOf(UIntArraySerializer_0).fn = function (encoder, content, size) {
    return this.is(encoder, content instanceof UIntArray ? content.se_1 : THROW_CCE(), size);
  };
  var UIntArraySerializer_instance;
  function UIntArraySerializer_getInstance() {
    if (UIntArraySerializer_instance == null)
      new UIntArraySerializer_0();
    return UIntArraySerializer_instance;
  }
  function ShortArraySerializer_0() {
    ShortArraySerializer_instance = this;
    PrimitiveArraySerializer.call(this, serializer_7(ShortCompanionObject_instance));
  }
  protoOf(ShortArraySerializer_0).ls = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(ShortArraySerializer_0).yl = function (_this__u8e3s4) {
    return this.ls((!(_this__u8e3s4 == null) ? isShortArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ShortArraySerializer_0).ms = function (_this__u8e3s4) {
    return new ShortArrayBuilder(_this__u8e3s4);
  };
  protoOf(ShortArraySerializer_0).gl = function (_this__u8e3s4) {
    return this.ms((!(_this__u8e3s4 == null) ? isShortArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ShortArraySerializer_0).dn = function () {
    return new Int16Array(0);
  };
  protoOf(ShortArraySerializer_0).ns = function (decoder, index, builder, checkIndex) {
    builder.qs(decoder.ki(this.um_1, index));
  };
  protoOf(ShortArraySerializer_0).rl = function (decoder, index, builder, checkIndex) {
    return this.ns(decoder, index, builder instanceof ShortArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(ShortArraySerializer_0).en = function (decoder, index, builder, checkIndex) {
    return this.ns(decoder, index, builder instanceof ShortArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(ShortArraySerializer_0).rs = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.pj(this.um_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(ShortArraySerializer_0).fn = function (encoder, content, size) {
    return this.rs(encoder, (!(content == null) ? isShortArray(content) : false) ? content : THROW_CCE(), size);
  };
  var ShortArraySerializer_instance;
  function ShortArraySerializer_getInstance() {
    if (ShortArraySerializer_instance == null)
      new ShortArraySerializer_0();
    return ShortArraySerializer_instance;
  }
  function UShortArraySerializer_0() {
    UShortArraySerializer_instance = this;
    PrimitiveArraySerializer.call(this, serializer_8(Companion_getInstance_4()));
  }
  protoOf(UShortArraySerializer_0).us = function (_this__u8e3s4) {
    return _UShortArray___get_size__impl__jqto1b(_this__u8e3s4);
  };
  protoOf(UShortArraySerializer_0).yl = function (_this__u8e3s4) {
    return this.us(_this__u8e3s4 instanceof UShortArray ? _this__u8e3s4.of_1 : THROW_CCE());
  };
  protoOf(UShortArraySerializer_0).vs = function (_this__u8e3s4) {
    return new UShortArrayBuilder(_this__u8e3s4);
  };
  protoOf(UShortArraySerializer_0).gl = function (_this__u8e3s4) {
    return this.vs(_this__u8e3s4 instanceof UShortArray ? _this__u8e3s4.of_1 : THROW_CCE());
  };
  protoOf(UShortArraySerializer_0).ws = function () {
    return _UShortArray___init__impl__9b26ef(0);
  };
  protoOf(UShortArraySerializer_0).dn = function () {
    return new UShortArray(this.ws());
  };
  protoOf(UShortArraySerializer_0).xs = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toUShort' call
    var this_0 = decoder.ri(this.um_1, index).vh();
    var tmp$ret$0 = _UShort___init__impl__jigrne(this_0);
    builder.at(tmp$ret$0);
  };
  protoOf(UShortArraySerializer_0).rl = function (decoder, index, builder, checkIndex) {
    return this.xs(decoder, index, builder instanceof UShortArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(UShortArraySerializer_0).en = function (decoder, index, builder, checkIndex) {
    return this.xs(decoder, index, builder instanceof UShortArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(UShortArraySerializer_0).bt = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = encoder.wj(this.um_1, i);
        // Inline function 'kotlin.UShort.toShort' call
        var this_0 = UShortArray__get_impl_fnbhmx(content, i);
        var tmp$ret$0 = _UShort___get_data__impl__g0245(this_0);
        tmp.ej(tmp$ret$0);
      }
       while (inductionVariable < size);
  };
  protoOf(UShortArraySerializer_0).fn = function (encoder, content, size) {
    return this.bt(encoder, content instanceof UShortArray ? content.of_1 : THROW_CCE(), size);
  };
  var UShortArraySerializer_instance;
  function UShortArraySerializer_getInstance() {
    if (UShortArraySerializer_instance == null)
      new UShortArraySerializer_0();
    return UShortArraySerializer_instance;
  }
  function ByteArraySerializer_0() {
    ByteArraySerializer_instance = this;
    PrimitiveArraySerializer.call(this, serializer_9(ByteCompanionObject_instance));
  }
  protoOf(ByteArraySerializer_0).et = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(ByteArraySerializer_0).yl = function (_this__u8e3s4) {
    return this.et((!(_this__u8e3s4 == null) ? isByteArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ByteArraySerializer_0).ft = function (_this__u8e3s4) {
    return new ByteArrayBuilder(_this__u8e3s4);
  };
  protoOf(ByteArraySerializer_0).gl = function (_this__u8e3s4) {
    return this.ft((!(_this__u8e3s4 == null) ? isByteArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ByteArraySerializer_0).dn = function () {
    return new Int8Array(0);
  };
  protoOf(ByteArraySerializer_0).gt = function (decoder, index, builder, checkIndex) {
    builder.jt(decoder.ji(this.um_1, index));
  };
  protoOf(ByteArraySerializer_0).rl = function (decoder, index, builder, checkIndex) {
    return this.gt(decoder, index, builder instanceof ByteArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(ByteArraySerializer_0).en = function (decoder, index, builder, checkIndex) {
    return this.gt(decoder, index, builder instanceof ByteArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(ByteArraySerializer_0).kt = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.oj(this.um_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(ByteArraySerializer_0).fn = function (encoder, content, size) {
    return this.kt(encoder, (!(content == null) ? isByteArray(content) : false) ? content : THROW_CCE(), size);
  };
  var ByteArraySerializer_instance;
  function ByteArraySerializer_getInstance() {
    if (ByteArraySerializer_instance == null)
      new ByteArraySerializer_0();
    return ByteArraySerializer_instance;
  }
  function UByteArraySerializer_0() {
    UByteArraySerializer_instance = this;
    PrimitiveArraySerializer.call(this, serializer_10(Companion_getInstance_5()));
  }
  protoOf(UByteArraySerializer_0).nt = function (_this__u8e3s4) {
    return _UByteArray___get_size__impl__h6pkdv(_this__u8e3s4);
  };
  protoOf(UByteArraySerializer_0).yl = function (_this__u8e3s4) {
    return this.nt(_this__u8e3s4 instanceof UByteArray ? _this__u8e3s4.he_1 : THROW_CCE());
  };
  protoOf(UByteArraySerializer_0).ot = function (_this__u8e3s4) {
    return new UByteArrayBuilder(_this__u8e3s4);
  };
  protoOf(UByteArraySerializer_0).gl = function (_this__u8e3s4) {
    return this.ot(_this__u8e3s4 instanceof UByteArray ? _this__u8e3s4.he_1 : THROW_CCE());
  };
  protoOf(UByteArraySerializer_0).pt = function () {
    return _UByteArray___init__impl__ip4y9n(0);
  };
  protoOf(UByteArraySerializer_0).dn = function () {
    return new UByteArray(this.pt());
  };
  protoOf(UByteArraySerializer_0).qt = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toUByte' call
    var this_0 = decoder.ri(this.um_1, index).uh();
    var tmp$ret$0 = _UByte___init__impl__g9hnc4(this_0);
    builder.tt(tmp$ret$0);
  };
  protoOf(UByteArraySerializer_0).rl = function (decoder, index, builder, checkIndex) {
    return this.qt(decoder, index, builder instanceof UByteArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(UByteArraySerializer_0).en = function (decoder, index, builder, checkIndex) {
    return this.qt(decoder, index, builder instanceof UByteArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(UByteArraySerializer_0).ut = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = encoder.wj(this.um_1, i);
        // Inline function 'kotlin.UByte.toByte' call
        var this_0 = UByteArray__get_impl_t5f3hv(content, i);
        var tmp$ret$0 = _UByte___get_data__impl__jof9qr(this_0);
        tmp.dj(tmp$ret$0);
      }
       while (inductionVariable < size);
  };
  protoOf(UByteArraySerializer_0).fn = function (encoder, content, size) {
    return this.ut(encoder, content instanceof UByteArray ? content.he_1 : THROW_CCE(), size);
  };
  var UByteArraySerializer_instance;
  function UByteArraySerializer_getInstance() {
    if (UByteArraySerializer_instance == null)
      new UByteArraySerializer_0();
    return UByteArraySerializer_instance;
  }
  function BooleanArraySerializer_0() {
    BooleanArraySerializer_instance = this;
    PrimitiveArraySerializer.call(this, serializer_11(BooleanCompanionObject_instance));
  }
  protoOf(BooleanArraySerializer_0).xt = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(BooleanArraySerializer_0).yl = function (_this__u8e3s4) {
    return this.xt((!(_this__u8e3s4 == null) ? isBooleanArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(BooleanArraySerializer_0).yt = function (_this__u8e3s4) {
    return new BooleanArrayBuilder(_this__u8e3s4);
  };
  protoOf(BooleanArraySerializer_0).gl = function (_this__u8e3s4) {
    return this.yt((!(_this__u8e3s4 == null) ? isBooleanArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(BooleanArraySerializer_0).dn = function () {
    return booleanArray(0);
  };
  protoOf(BooleanArraySerializer_0).zt = function (decoder, index, builder, checkIndex) {
    builder.cu(decoder.ii(this.um_1, index));
  };
  protoOf(BooleanArraySerializer_0).rl = function (decoder, index, builder, checkIndex) {
    return this.zt(decoder, index, builder instanceof BooleanArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(BooleanArraySerializer_0).en = function (decoder, index, builder, checkIndex) {
    return this.zt(decoder, index, builder instanceof BooleanArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(BooleanArraySerializer_0).du = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.nj(this.um_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(BooleanArraySerializer_0).fn = function (encoder, content, size) {
    return this.du(encoder, (!(content == null) ? isBooleanArray(content) : false) ? content : THROW_CCE(), size);
  };
  var BooleanArraySerializer_instance;
  function BooleanArraySerializer_getInstance() {
    if (BooleanArraySerializer_instance == null)
      new BooleanArraySerializer_0();
    return BooleanArraySerializer_instance;
  }
  function CharArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.bq_1 = bufferWithData;
    this.cq_1 = bufferWithData.length;
    this.an(10);
  }
  protoOf(CharArrayBuilder).wm = function () {
    return this.cq_1;
  };
  protoOf(CharArrayBuilder).an = function (requiredCapacity) {
    if (this.bq_1.length < requiredCapacity)
      this.bq_1 = copyOf(this.bq_1, coerceAtLeast(requiredCapacity, imul(this.bq_1.length, 2)));
  };
  protoOf(CharArrayBuilder).dq = function (c) {
    this.hn();
    var tmp = this.bq_1;
    var tmp1 = this.cq_1;
    this.cq_1 = tmp1 + 1 | 0;
    tmp[tmp1] = c;
  };
  protoOf(CharArrayBuilder).ym = function () {
    return copyOf(this.bq_1, this.cq_1);
  };
  function DoubleArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.kq_1 = bufferWithData;
    this.lq_1 = bufferWithData.length;
    this.an(10);
  }
  protoOf(DoubleArrayBuilder).wm = function () {
    return this.lq_1;
  };
  protoOf(DoubleArrayBuilder).an = function (requiredCapacity) {
    if (this.kq_1.length < requiredCapacity)
      this.kq_1 = copyOf_0(this.kq_1, coerceAtLeast(requiredCapacity, imul(this.kq_1.length, 2)));
  };
  protoOf(DoubleArrayBuilder).mq = function (c) {
    this.hn();
    var tmp = this.kq_1;
    var tmp1 = this.lq_1;
    this.lq_1 = tmp1 + 1 | 0;
    tmp[tmp1] = c;
  };
  protoOf(DoubleArrayBuilder).ym = function () {
    return copyOf_0(this.kq_1, this.lq_1);
  };
  function FloatArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.tq_1 = bufferWithData;
    this.uq_1 = bufferWithData.length;
    this.an(10);
  }
  protoOf(FloatArrayBuilder).wm = function () {
    return this.uq_1;
  };
  protoOf(FloatArrayBuilder).an = function (requiredCapacity) {
    if (this.tq_1.length < requiredCapacity)
      this.tq_1 = copyOf_1(this.tq_1, coerceAtLeast(requiredCapacity, imul(this.tq_1.length, 2)));
  };
  protoOf(FloatArrayBuilder).vq = function (c) {
    this.hn();
    var tmp = this.tq_1;
    var tmp1 = this.uq_1;
    this.uq_1 = tmp1 + 1 | 0;
    tmp[tmp1] = c;
  };
  protoOf(FloatArrayBuilder).ym = function () {
    return copyOf_1(this.tq_1, this.uq_1);
  };
  function LongArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.cr_1 = bufferWithData;
    this.dr_1 = bufferWithData.length;
    this.an(10);
  }
  protoOf(LongArrayBuilder).wm = function () {
    return this.dr_1;
  };
  protoOf(LongArrayBuilder).an = function (requiredCapacity) {
    if (this.cr_1.length < requiredCapacity)
      this.cr_1 = copyOf_2(this.cr_1, coerceAtLeast(requiredCapacity, imul(this.cr_1.length, 2)));
  };
  protoOf(LongArrayBuilder).er = function (c) {
    this.hn();
    var tmp = this.cr_1;
    var tmp1 = this.dr_1;
    this.dr_1 = tmp1 + 1 | 0;
    tmp[tmp1] = c;
  };
  protoOf(LongArrayBuilder).ym = function () {
    return copyOf_2(this.cr_1, this.dr_1);
  };
  function ULongArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.mr_1 = bufferWithData;
    this.nr_1 = _ULongArray___get_size__impl__ju6dtr(bufferWithData);
    this.an(10);
  }
  protoOf(ULongArrayBuilder).wm = function () {
    return this.nr_1;
  };
  protoOf(ULongArrayBuilder).an = function (requiredCapacity) {
    if (_ULongArray___get_size__impl__ju6dtr(this.mr_1) < requiredCapacity) {
      var tmp = this;
      // Inline function 'kotlin.collections.copyOf' call
      var this_0 = this.mr_1;
      var newSize = coerceAtLeast(requiredCapacity, imul(_ULongArray___get_size__impl__ju6dtr(this.mr_1), 2));
      tmp.mr_1 = _ULongArray___init__impl__twm1l3_0(copyOf_2(_ULongArray___get_storage__impl__28e64j(this_0), newSize));
    }
  };
  protoOf(ULongArrayBuilder).or = function (c) {
    this.hn();
    var tmp = this.mr_1;
    var tmp1 = this.nr_1;
    this.nr_1 = tmp1 + 1 | 0;
    ULongArray__set_impl_z19mvh(tmp, tmp1, c);
  };
  protoOf(ULongArrayBuilder).eu = function () {
    // Inline function 'kotlin.collections.copyOf' call
    var this_0 = this.mr_1;
    var newSize = this.nr_1;
    return _ULongArray___init__impl__twm1l3_0(copyOf_2(_ULongArray___get_storage__impl__28e64j(this_0), newSize));
  };
  protoOf(ULongArrayBuilder).ym = function () {
    return new ULongArray(this.eu());
  };
  function IntArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.vr_1 = bufferWithData;
    this.wr_1 = bufferWithData.length;
    this.an(10);
  }
  protoOf(IntArrayBuilder).wm = function () {
    return this.wr_1;
  };
  protoOf(IntArrayBuilder).an = function (requiredCapacity) {
    if (this.vr_1.length < requiredCapacity)
      this.vr_1 = copyOf_3(this.vr_1, coerceAtLeast(requiredCapacity, imul(this.vr_1.length, 2)));
  };
  protoOf(IntArrayBuilder).xr = function (c) {
    this.hn();
    var tmp = this.vr_1;
    var tmp1 = this.wr_1;
    this.wr_1 = tmp1 + 1 | 0;
    tmp[tmp1] = c;
  };
  protoOf(IntArrayBuilder).ym = function () {
    return copyOf_3(this.vr_1, this.wr_1);
  };
  function UIntArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.fs_1 = bufferWithData;
    this.gs_1 = _UIntArray___get_size__impl__r6l8ci(bufferWithData);
    this.an(10);
  }
  protoOf(UIntArrayBuilder).wm = function () {
    return this.gs_1;
  };
  protoOf(UIntArrayBuilder).an = function (requiredCapacity) {
    if (_UIntArray___get_size__impl__r6l8ci(this.fs_1) < requiredCapacity) {
      var tmp = this;
      // Inline function 'kotlin.collections.copyOf' call
      var this_0 = this.fs_1;
      var newSize = coerceAtLeast(requiredCapacity, imul(_UIntArray___get_size__impl__r6l8ci(this.fs_1), 2));
      tmp.fs_1 = _UIntArray___init__impl__ghjpc6_0(copyOf_3(_UIntArray___get_storage__impl__92a0v0(this_0), newSize));
    }
  };
  protoOf(UIntArrayBuilder).hs = function (c) {
    this.hn();
    var tmp = this.fs_1;
    var tmp1 = this.gs_1;
    this.gs_1 = tmp1 + 1 | 0;
    UIntArray__set_impl_7f2zu2(tmp, tmp1, c);
  };
  protoOf(UIntArrayBuilder).fu = function () {
    // Inline function 'kotlin.collections.copyOf' call
    var this_0 = this.fs_1;
    var newSize = this.gs_1;
    return _UIntArray___init__impl__ghjpc6_0(copyOf_3(_UIntArray___get_storage__impl__92a0v0(this_0), newSize));
  };
  protoOf(UIntArrayBuilder).ym = function () {
    return new UIntArray(this.fu());
  };
  function ShortArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.os_1 = bufferWithData;
    this.ps_1 = bufferWithData.length;
    this.an(10);
  }
  protoOf(ShortArrayBuilder).wm = function () {
    return this.ps_1;
  };
  protoOf(ShortArrayBuilder).an = function (requiredCapacity) {
    if (this.os_1.length < requiredCapacity)
      this.os_1 = copyOf_4(this.os_1, coerceAtLeast(requiredCapacity, imul(this.os_1.length, 2)));
  };
  protoOf(ShortArrayBuilder).qs = function (c) {
    this.hn();
    var tmp = this.os_1;
    var tmp1 = this.ps_1;
    this.ps_1 = tmp1 + 1 | 0;
    tmp[tmp1] = c;
  };
  protoOf(ShortArrayBuilder).ym = function () {
    return copyOf_4(this.os_1, this.ps_1);
  };
  function UShortArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.ys_1 = bufferWithData;
    this.zs_1 = _UShortArray___get_size__impl__jqto1b(bufferWithData);
    this.an(10);
  }
  protoOf(UShortArrayBuilder).wm = function () {
    return this.zs_1;
  };
  protoOf(UShortArrayBuilder).an = function (requiredCapacity) {
    if (_UShortArray___get_size__impl__jqto1b(this.ys_1) < requiredCapacity) {
      var tmp = this;
      // Inline function 'kotlin.collections.copyOf' call
      var this_0 = this.ys_1;
      var newSize = coerceAtLeast(requiredCapacity, imul(_UShortArray___get_size__impl__jqto1b(this.ys_1), 2));
      tmp.ys_1 = _UShortArray___init__impl__9b26ef_0(copyOf_4(_UShortArray___get_storage__impl__t2jpv5(this_0), newSize));
    }
  };
  protoOf(UShortArrayBuilder).at = function (c) {
    this.hn();
    var tmp = this.ys_1;
    var tmp1 = this.zs_1;
    this.zs_1 = tmp1 + 1 | 0;
    UShortArray__set_impl_6d8whp(tmp, tmp1, c);
  };
  protoOf(UShortArrayBuilder).gu = function () {
    // Inline function 'kotlin.collections.copyOf' call
    var this_0 = this.ys_1;
    var newSize = this.zs_1;
    return _UShortArray___init__impl__9b26ef_0(copyOf_4(_UShortArray___get_storage__impl__t2jpv5(this_0), newSize));
  };
  protoOf(UShortArrayBuilder).ym = function () {
    return new UShortArray(this.gu());
  };
  function ByteArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.ht_1 = bufferWithData;
    this.it_1 = bufferWithData.length;
    this.an(10);
  }
  protoOf(ByteArrayBuilder).wm = function () {
    return this.it_1;
  };
  protoOf(ByteArrayBuilder).an = function (requiredCapacity) {
    if (this.ht_1.length < requiredCapacity)
      this.ht_1 = copyOf_5(this.ht_1, coerceAtLeast(requiredCapacity, imul(this.ht_1.length, 2)));
  };
  protoOf(ByteArrayBuilder).jt = function (c) {
    this.hn();
    var tmp = this.ht_1;
    var tmp1 = this.it_1;
    this.it_1 = tmp1 + 1 | 0;
    tmp[tmp1] = c;
  };
  protoOf(ByteArrayBuilder).ym = function () {
    return copyOf_5(this.ht_1, this.it_1);
  };
  function UByteArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.rt_1 = bufferWithData;
    this.st_1 = _UByteArray___get_size__impl__h6pkdv(bufferWithData);
    this.an(10);
  }
  protoOf(UByteArrayBuilder).wm = function () {
    return this.st_1;
  };
  protoOf(UByteArrayBuilder).an = function (requiredCapacity) {
    if (_UByteArray___get_size__impl__h6pkdv(this.rt_1) < requiredCapacity) {
      var tmp = this;
      // Inline function 'kotlin.collections.copyOf' call
      var this_0 = this.rt_1;
      var newSize = coerceAtLeast(requiredCapacity, imul(_UByteArray___get_size__impl__h6pkdv(this.rt_1), 2));
      tmp.rt_1 = _UByteArray___init__impl__ip4y9n_0(copyOf_5(_UByteArray___get_storage__impl__d4kctt(this_0), newSize));
    }
  };
  protoOf(UByteArrayBuilder).tt = function (c) {
    this.hn();
    var tmp = this.rt_1;
    var tmp1 = this.st_1;
    this.st_1 = tmp1 + 1 | 0;
    UByteArray__set_impl_jvcicn(tmp, tmp1, c);
  };
  protoOf(UByteArrayBuilder).hu = function () {
    // Inline function 'kotlin.collections.copyOf' call
    var this_0 = this.rt_1;
    var newSize = this.st_1;
    return _UByteArray___init__impl__ip4y9n_0(copyOf_5(_UByteArray___get_storage__impl__d4kctt(this_0), newSize));
  };
  protoOf(UByteArrayBuilder).ym = function () {
    return new UByteArray(this.hu());
  };
  function BooleanArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.au_1 = bufferWithData;
    this.bu_1 = bufferWithData.length;
    this.an(10);
  }
  protoOf(BooleanArrayBuilder).wm = function () {
    return this.bu_1;
  };
  protoOf(BooleanArrayBuilder).an = function (requiredCapacity) {
    if (this.au_1.length < requiredCapacity)
      this.au_1 = copyOf_6(this.au_1, coerceAtLeast(requiredCapacity, imul(this.au_1.length, 2)));
  };
  protoOf(BooleanArrayBuilder).cu = function (c) {
    this.hn();
    var tmp = this.au_1;
    var tmp1 = this.bu_1;
    this.bu_1 = tmp1 + 1 | 0;
    tmp[tmp1] = c;
  };
  protoOf(BooleanArrayBuilder).ym = function () {
    return copyOf_6(this.au_1, this.bu_1);
  };
  function get_BUILTIN_SERIALIZERS() {
    _init_properties_Primitives_kt__k0eto4();
    return BUILTIN_SERIALIZERS;
  }
  var BUILTIN_SERIALIZERS;
  function StringSerializer() {
    StringSerializer_instance = this;
    this.iu_1 = new PrimitiveSerialDescriptor_0('kotlin.String', STRING_getInstance());
  }
  protoOf(StringSerializer).qf = function () {
    return this.iu_1;
  };
  protoOf(StringSerializer).ju = function (encoder, value) {
    return encoder.kj(value);
  };
  protoOf(StringSerializer).rf = function (encoder, value) {
    return this.ju(encoder, (!(value == null) ? typeof value === 'string' : false) ? value : THROW_CCE());
  };
  protoOf(StringSerializer).sf = function (decoder) {
    return decoder.bi();
  };
  var StringSerializer_instance;
  function StringSerializer_getInstance() {
    if (StringSerializer_instance == null)
      new StringSerializer();
    return StringSerializer_instance;
  }
  function CharSerializer() {
    CharSerializer_instance = this;
    this.ku_1 = new PrimitiveSerialDescriptor_0('kotlin.Char', CHAR_getInstance());
  }
  protoOf(CharSerializer).qf = function () {
    return this.ku_1;
  };
  protoOf(CharSerializer).lu = function (encoder, value) {
    return encoder.jj(value);
  };
  protoOf(CharSerializer).rf = function (encoder, value) {
    return this.lu(encoder, value instanceof Char ? value.a1_1 : THROW_CCE());
  };
  protoOf(CharSerializer).mu = function (decoder) {
    return decoder.ai();
  };
  protoOf(CharSerializer).sf = function (decoder) {
    return new Char(this.mu(decoder));
  };
  var CharSerializer_instance;
  function CharSerializer_getInstance() {
    if (CharSerializer_instance == null)
      new CharSerializer();
    return CharSerializer_instance;
  }
  function DoubleSerializer() {
    DoubleSerializer_instance = this;
    this.nu_1 = new PrimitiveSerialDescriptor_0('kotlin.Double', DOUBLE_getInstance());
  }
  protoOf(DoubleSerializer).qf = function () {
    return this.nu_1;
  };
  protoOf(DoubleSerializer).ou = function (encoder, value) {
    return encoder.ij(value);
  };
  protoOf(DoubleSerializer).rf = function (encoder, value) {
    return this.ou(encoder, (!(value == null) ? typeof value === 'number' : false) ? value : THROW_CCE());
  };
  protoOf(DoubleSerializer).sf = function (decoder) {
    return decoder.zh();
  };
  var DoubleSerializer_instance;
  function DoubleSerializer_getInstance() {
    if (DoubleSerializer_instance == null)
      new DoubleSerializer();
    return DoubleSerializer_instance;
  }
  function FloatSerializer() {
    FloatSerializer_instance = this;
    this.pu_1 = new PrimitiveSerialDescriptor_0('kotlin.Float', FLOAT_getInstance());
  }
  protoOf(FloatSerializer).qf = function () {
    return this.pu_1;
  };
  protoOf(FloatSerializer).qu = function (encoder, value) {
    return encoder.hj(value);
  };
  protoOf(FloatSerializer).rf = function (encoder, value) {
    return this.qu(encoder, (!(value == null) ? typeof value === 'number' : false) ? value : THROW_CCE());
  };
  protoOf(FloatSerializer).sf = function (decoder) {
    return decoder.yh();
  };
  var FloatSerializer_instance;
  function FloatSerializer_getInstance() {
    if (FloatSerializer_instance == null)
      new FloatSerializer();
    return FloatSerializer_instance;
  }
  function LongSerializer() {
    LongSerializer_instance = this;
    this.ru_1 = new PrimitiveSerialDescriptor_0('kotlin.Long', LONG_getInstance());
  }
  protoOf(LongSerializer).qf = function () {
    return this.ru_1;
  };
  protoOf(LongSerializer).su = function (encoder, value) {
    return encoder.gj(value);
  };
  protoOf(LongSerializer).rf = function (encoder, value) {
    return this.su(encoder, value instanceof Long ? value : THROW_CCE());
  };
  protoOf(LongSerializer).sf = function (decoder) {
    return decoder.xh();
  };
  var LongSerializer_instance;
  function LongSerializer_getInstance() {
    if (LongSerializer_instance == null)
      new LongSerializer();
    return LongSerializer_instance;
  }
  function IntSerializer() {
    IntSerializer_instance = this;
    this.tu_1 = new PrimitiveSerialDescriptor_0('kotlin.Int', INT_getInstance());
  }
  protoOf(IntSerializer).qf = function () {
    return this.tu_1;
  };
  protoOf(IntSerializer).uu = function (encoder, value) {
    return encoder.fj(value);
  };
  protoOf(IntSerializer).rf = function (encoder, value) {
    return this.uu(encoder, (!(value == null) ? typeof value === 'number' : false) ? value : THROW_CCE());
  };
  protoOf(IntSerializer).sf = function (decoder) {
    return decoder.wh();
  };
  var IntSerializer_instance;
  function IntSerializer_getInstance() {
    if (IntSerializer_instance == null)
      new IntSerializer();
    return IntSerializer_instance;
  }
  function ShortSerializer() {
    ShortSerializer_instance = this;
    this.vu_1 = new PrimitiveSerialDescriptor_0('kotlin.Short', SHORT_getInstance());
  }
  protoOf(ShortSerializer).qf = function () {
    return this.vu_1;
  };
  protoOf(ShortSerializer).wu = function (encoder, value) {
    return encoder.ej(value);
  };
  protoOf(ShortSerializer).rf = function (encoder, value) {
    return this.wu(encoder, (!(value == null) ? typeof value === 'number' : false) ? value : THROW_CCE());
  };
  protoOf(ShortSerializer).sf = function (decoder) {
    return decoder.vh();
  };
  var ShortSerializer_instance;
  function ShortSerializer_getInstance() {
    if (ShortSerializer_instance == null)
      new ShortSerializer();
    return ShortSerializer_instance;
  }
  function ByteSerializer() {
    ByteSerializer_instance = this;
    this.xu_1 = new PrimitiveSerialDescriptor_0('kotlin.Byte', BYTE_getInstance());
  }
  protoOf(ByteSerializer).qf = function () {
    return this.xu_1;
  };
  protoOf(ByteSerializer).yu = function (encoder, value) {
    return encoder.dj(value);
  };
  protoOf(ByteSerializer).rf = function (encoder, value) {
    return this.yu(encoder, (!(value == null) ? typeof value === 'number' : false) ? value : THROW_CCE());
  };
  protoOf(ByteSerializer).sf = function (decoder) {
    return decoder.uh();
  };
  var ByteSerializer_instance;
  function ByteSerializer_getInstance() {
    if (ByteSerializer_instance == null)
      new ByteSerializer();
    return ByteSerializer_instance;
  }
  function BooleanSerializer() {
    BooleanSerializer_instance = this;
    this.zu_1 = new PrimitiveSerialDescriptor_0('kotlin.Boolean', BOOLEAN_getInstance());
  }
  protoOf(BooleanSerializer).qf = function () {
    return this.zu_1;
  };
  protoOf(BooleanSerializer).av = function (encoder, value) {
    return encoder.cj(value);
  };
  protoOf(BooleanSerializer).rf = function (encoder, value) {
    return this.av(encoder, (!(value == null) ? typeof value === 'boolean' : false) ? value : THROW_CCE());
  };
  protoOf(BooleanSerializer).sf = function (decoder) {
    return decoder.th();
  };
  var BooleanSerializer_instance;
  function BooleanSerializer_getInstance() {
    if (BooleanSerializer_instance == null)
      new BooleanSerializer();
    return BooleanSerializer_instance;
  }
  function UnitSerializer() {
    UnitSerializer_instance = this;
    this.bv_1 = new ObjectSerializer('kotlin.Unit', Unit_instance);
  }
  protoOf(UnitSerializer).qf = function () {
    return this.bv_1.qf();
  };
  protoOf(UnitSerializer).cv = function (decoder) {
    this.bv_1.sf(decoder);
  };
  protoOf(UnitSerializer).sf = function (decoder) {
    this.cv(decoder);
    return Unit_instance;
  };
  protoOf(UnitSerializer).dv = function (encoder, value) {
    this.bv_1.vp(encoder, Unit_instance);
  };
  protoOf(UnitSerializer).rf = function (encoder, value) {
    return this.dv(encoder, value instanceof Unit ? value : THROW_CCE());
  };
  var UnitSerializer_instance;
  function UnitSerializer_getInstance() {
    if (UnitSerializer_instance == null)
      new UnitSerializer();
    return UnitSerializer_instance;
  }
  function error_0($this) {
    throw IllegalStateException_init_$Create$('Primitive descriptor does not have elements');
  }
  function PrimitiveSerialDescriptor_0(serialName, kind) {
    this.ev_1 = serialName;
    this.fv_1 = kind;
  }
  protoOf(PrimitiveSerialDescriptor_0).dg = function () {
    return this.ev_1;
  };
  protoOf(PrimitiveSerialDescriptor_0).eg = function () {
    return this.fv_1;
  };
  protoOf(PrimitiveSerialDescriptor_0).gg = function () {
    return 0;
  };
  protoOf(PrimitiveSerialDescriptor_0).ig = function (index) {
    error_0(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).jg = function (name) {
    error_0(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).mg = function (index) {
    error_0(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).lg = function (index) {
    error_0(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).kg = function (index) {
    error_0(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).toString = function () {
    return 'PrimitiveDescriptor(' + this.ev_1 + ')';
  };
  protoOf(PrimitiveSerialDescriptor_0).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof PrimitiveSerialDescriptor_0))
      return false;
    if (this.ev_1 === other.ev_1 && equals(this.fv_1, other.fv_1))
      return true;
    return false;
  };
  protoOf(PrimitiveSerialDescriptor_0).hashCode = function () {
    return getStringHashCode(this.ev_1) + imul(31, this.fv_1.hashCode()) | 0;
  };
  function PrimitiveDescriptorSafe(serialName, kind) {
    _init_properties_Primitives_kt__k0eto4();
    checkName(serialName);
    return new PrimitiveSerialDescriptor_0(serialName, kind);
  }
  function checkName(serialName) {
    _init_properties_Primitives_kt__k0eto4();
    var keys = get_BUILTIN_SERIALIZERS().z1();
    var tmp0_iterator = keys.f();
    while (tmp0_iterator.g()) {
      var primitive = tmp0_iterator.h();
      var simpleName = capitalize(ensureNotNull(primitive.a9()));
      var qualifiedName = 'kotlin.' + simpleName;
      if (equals_0(serialName, qualifiedName, true) || equals_0(serialName, simpleName, true)) {
        throw IllegalArgumentException_init_$Create$(trimIndent('\n                The name of serial descriptor should uniquely identify associated serializer.\n                For serial name ' + serialName + ' there already exist ' + capitalize(simpleName) + 'Serializer.\n                Please refer to SerialDescriptor documentation for additional information.\n            '));
      }
    }
  }
  function capitalize(_this__u8e3s4) {
    _init_properties_Primitives_kt__k0eto4();
    // Inline function 'kotlin.text.replaceFirstChar' call
    var tmp;
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(_this__u8e3s4) > 0) {
      // Inline function 'kotlinx.serialization.internal.capitalize.<anonymous>' call
      var it = charSequenceGet(_this__u8e3s4, 0);
      var tmp$ret$1 = isLowerCase(it) ? titlecase(it) : toString_0(it);
      var tmp_0 = toString(tmp$ret$1);
      // Inline function 'kotlin.text.substring' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = tmp_0 + _this__u8e3s4.substring(1);
    } else {
      tmp = _this__u8e3s4;
    }
    return tmp;
  }
  var properties_initialized_Primitives_kt_6dpii6;
  function _init_properties_Primitives_kt__k0eto4() {
    if (!properties_initialized_Primitives_kt_6dpii6) {
      properties_initialized_Primitives_kt_6dpii6 = true;
      BUILTIN_SERIALIZERS = mapOf([to(PrimitiveClasses_getInstance().v9(), serializer(StringCompanionObject_instance)), to(getKClass(Char), serializer_0(Companion_getInstance_0())), to(PrimitiveClasses_getInstance().y9(), CharArraySerializer()), to(PrimitiveClasses_getInstance().t9(), serializer_1(DoubleCompanionObject_instance)), to(PrimitiveClasses_getInstance().ea(), DoubleArraySerializer()), to(PrimitiveClasses_getInstance().s9(), serializer_2(FloatCompanionObject_instance)), to(PrimitiveClasses_getInstance().da(), FloatArraySerializer()), to(getKClass(Long), serializer_3(Companion_getInstance_1())), to(PrimitiveClasses_getInstance().ca(), LongArraySerializer()), to(getKClass(ULong), serializer_4(Companion_getInstance_2())), to(getKClass(ULongArray), ULongArraySerializer()), to(PrimitiveClasses_getInstance().r9(), serializer_5(IntCompanionObject_instance)), to(PrimitiveClasses_getInstance().ba(), IntArraySerializer()), to(getKClass(UInt), serializer_6(Companion_getInstance_3())), to(getKClass(UIntArray), UIntArraySerializer()), to(PrimitiveClasses_getInstance().q9(), serializer_7(ShortCompanionObject_instance)), to(PrimitiveClasses_getInstance().aa(), ShortArraySerializer()), to(getKClass(UShort), serializer_8(Companion_getInstance_4())), to(getKClass(UShortArray), UShortArraySerializer()), to(PrimitiveClasses_getInstance().p9(), serializer_9(ByteCompanionObject_instance)), to(PrimitiveClasses_getInstance().z9(), ByteArraySerializer()), to(getKClass(UByte), serializer_10(Companion_getInstance_5())), to(getKClass(UByteArray), UByteArraySerializer()), to(PrimitiveClasses_getInstance().o9(), serializer_11(BooleanCompanionObject_instance)), to(PrimitiveClasses_getInstance().x9(), BooleanArraySerializer()), to(getKClass(Unit), serializer_12(Unit_instance)), to(PrimitiveClasses_getInstance().n9(), NothingSerializer()), to(getKClass(Duration), serializer_13(Companion_getInstance()))]);
    }
  }
  function NamedValueDecoder() {
    TaggedDecoder.call(this);
  }
  protoOf(NamedValueDecoder).iv = function (_this__u8e3s4, index) {
    return this.kv(this.jv(_this__u8e3s4, index));
  };
  protoOf(NamedValueDecoder).kv = function (nestedName) {
    var tmp0_elvis_lhs = this.nv();
    return this.ov(tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs, nestedName);
  };
  protoOf(NamedValueDecoder).jv = function (descriptor, index) {
    return descriptor.ig(index);
  };
  protoOf(NamedValueDecoder).ov = function (parentName, childName) {
    var tmp;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(parentName) === 0) {
      tmp = childName;
    } else {
      tmp = parentName + '.' + childName;
    }
    return tmp;
  };
  function tagBlock($this, tag, block) {
    $this.cw(tag);
    var r = block();
    if (!$this.mv_1) {
      $this.dw();
    }
    $this.mv_1 = false;
    return r;
  }
  function TaggedDecoder$decodeSerializableElement$lambda(this$0, $deserializer, $previousValue) {
    return function () {
      return this$0.ei($deserializer, $previousValue);
    };
  }
  function TaggedDecoder$decodeNullableSerializableElement$lambda(this$0, $deserializer, $previousValue) {
    return function () {
      // Inline function 'kotlinx.serialization.encoding.decodeIfNullable' call
      var this_0 = this$0;
      var isNullabilitySupported = $deserializer.qf().xf();
      var tmp;
      if (isNullabilitySupported || this_0.rh()) {
        // Inline function 'kotlinx.serialization.internal.TaggedDecoder.decodeNullableSerializableElement.<anonymous>.<anonymous>' call
        tmp = this$0.ei($deserializer, $previousValue);
      } else {
        tmp = this_0.sh();
      }
      return tmp;
    };
  }
  function TaggedDecoder() {
    var tmp = this;
    // Inline function 'kotlin.collections.arrayListOf' call
    tmp.lv_1 = ArrayList_init_$Create$();
    this.mv_1 = false;
  }
  protoOf(TaggedDecoder).vi = function () {
    return EmptySerializersModule_0();
  };
  protoOf(TaggedDecoder).pv = function (tag) {
    throw SerializationException_init_$Create$_0(toString(getKClassFromExpression(this)) + " can't retrieve untyped values");
  };
  protoOf(TaggedDecoder).qv = function (tag) {
    return true;
  };
  protoOf(TaggedDecoder).rv = function (tag) {
    var tmp = this.pv(tag);
    return typeof tmp === 'boolean' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).sv = function (tag) {
    var tmp = this.pv(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).tv = function (tag) {
    var tmp = this.pv(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).uv = function (tag) {
    var tmp = this.pv(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).vv = function (tag) {
    var tmp = this.pv(tag);
    return tmp instanceof Long ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).wv = function (tag) {
    var tmp = this.pv(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).xv = function (tag) {
    var tmp = this.pv(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).yv = function (tag) {
    var tmp = this.pv(tag);
    return tmp instanceof Char ? tmp.a1_1 : THROW_CCE();
  };
  protoOf(TaggedDecoder).zv = function (tag) {
    var tmp = this.pv(tag);
    return typeof tmp === 'string' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).aw = function (tag, enumDescriptor) {
    var tmp = this.pv(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).bw = function (tag, inlineDescriptor) {
    // Inline function 'kotlin.apply' call
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'kotlinx.serialization.internal.TaggedDecoder.decodeTaggedInline.<anonymous>' call
    this.cw(tag);
    return this;
  };
  protoOf(TaggedDecoder).ei = function (deserializer, previousValue) {
    return this.fi(deserializer);
  };
  protoOf(TaggedDecoder).di = function (descriptor) {
    return this.bw(this.dw(), descriptor);
  };
  protoOf(TaggedDecoder).rh = function () {
    var tmp0_elvis_lhs = this.nv();
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var currentTag = tmp;
    return this.qv(currentTag);
  };
  protoOf(TaggedDecoder).sh = function () {
    return null;
  };
  protoOf(TaggedDecoder).th = function () {
    return this.rv(this.dw());
  };
  protoOf(TaggedDecoder).uh = function () {
    return this.sv(this.dw());
  };
  protoOf(TaggedDecoder).vh = function () {
    return this.tv(this.dw());
  };
  protoOf(TaggedDecoder).wh = function () {
    return this.uv(this.dw());
  };
  protoOf(TaggedDecoder).xh = function () {
    return this.vv(this.dw());
  };
  protoOf(TaggedDecoder).yh = function () {
    return this.wv(this.dw());
  };
  protoOf(TaggedDecoder).zh = function () {
    return this.xv(this.dw());
  };
  protoOf(TaggedDecoder).ai = function () {
    return this.yv(this.dw());
  };
  protoOf(TaggedDecoder).bi = function () {
    return this.zv(this.dw());
  };
  protoOf(TaggedDecoder).ci = function (enumDescriptor) {
    return this.aw(this.dw(), enumDescriptor);
  };
  protoOf(TaggedDecoder).gi = function (descriptor) {
    return this;
  };
  protoOf(TaggedDecoder).hi = function (descriptor) {
  };
  protoOf(TaggedDecoder).ii = function (descriptor, index) {
    return this.rv(this.iv(descriptor, index));
  };
  protoOf(TaggedDecoder).ji = function (descriptor, index) {
    return this.sv(this.iv(descriptor, index));
  };
  protoOf(TaggedDecoder).ki = function (descriptor, index) {
    return this.tv(this.iv(descriptor, index));
  };
  protoOf(TaggedDecoder).li = function (descriptor, index) {
    return this.uv(this.iv(descriptor, index));
  };
  protoOf(TaggedDecoder).mi = function (descriptor, index) {
    return this.vv(this.iv(descriptor, index));
  };
  protoOf(TaggedDecoder).ni = function (descriptor, index) {
    return this.wv(this.iv(descriptor, index));
  };
  protoOf(TaggedDecoder).oi = function (descriptor, index) {
    return this.xv(this.iv(descriptor, index));
  };
  protoOf(TaggedDecoder).pi = function (descriptor, index) {
    return this.yv(this.iv(descriptor, index));
  };
  protoOf(TaggedDecoder).qi = function (descriptor, index) {
    return this.zv(this.iv(descriptor, index));
  };
  protoOf(TaggedDecoder).ri = function (descriptor, index) {
    return this.bw(this.iv(descriptor, index), descriptor.lg(index));
  };
  protoOf(TaggedDecoder).si = function (descriptor, index, deserializer, previousValue) {
    var tmp = this.iv(descriptor, index);
    return tagBlock(this, tmp, TaggedDecoder$decodeSerializableElement$lambda(this, deserializer, previousValue));
  };
  protoOf(TaggedDecoder).ui = function (descriptor, index, deserializer, previousValue) {
    var tmp = this.iv(descriptor, index);
    return tagBlock(this, tmp, TaggedDecoder$decodeNullableSerializableElement$lambda(this, deserializer, previousValue));
  };
  protoOf(TaggedDecoder).nv = function () {
    return lastOrNull(this.lv_1);
  };
  protoOf(TaggedDecoder).cw = function (name) {
    this.lv_1.d(name);
  };
  protoOf(TaggedDecoder).dw = function () {
    var r = this.lv_1.t4(get_lastIndex_0(this.lv_1));
    this.mv_1 = true;
    return r;
  };
  function ULongSerializer() {
    ULongSerializer_instance = this;
    this.ew_1 = InlinePrimitiveDescriptor('kotlin.ULong', serializer_3(Companion_getInstance_1()));
  }
  protoOf(ULongSerializer).qf = function () {
    return this.ew_1;
  };
  protoOf(ULongSerializer).fw = function (encoder, value) {
    var tmp = encoder.mj(this.ew_1);
    // Inline function 'kotlin.ULong.toLong' call
    var tmp$ret$0 = _ULong___get_data__impl__fggpzb(value);
    tmp.gj(tmp$ret$0);
  };
  protoOf(ULongSerializer).rf = function (encoder, value) {
    return this.fw(encoder, value instanceof ULong ? value.ye_1 : THROW_CCE());
  };
  protoOf(ULongSerializer).gw = function (decoder) {
    // Inline function 'kotlin.toULong' call
    var this_0 = decoder.di(this.ew_1).xh();
    return _ULong___init__impl__c78o9k(this_0);
  };
  protoOf(ULongSerializer).sf = function (decoder) {
    return new ULong(this.gw(decoder));
  };
  var ULongSerializer_instance;
  function ULongSerializer_getInstance() {
    if (ULongSerializer_instance == null)
      new ULongSerializer();
    return ULongSerializer_instance;
  }
  function UIntSerializer() {
    UIntSerializer_instance = this;
    this.hw_1 = InlinePrimitiveDescriptor('kotlin.UInt', serializer_5(IntCompanionObject_instance));
  }
  protoOf(UIntSerializer).qf = function () {
    return this.hw_1;
  };
  protoOf(UIntSerializer).iw = function (encoder, value) {
    var tmp = encoder.mj(this.hw_1);
    // Inline function 'kotlin.UInt.toInt' call
    var tmp$ret$0 = _UInt___get_data__impl__f0vqqw(value);
    tmp.fj(tmp$ret$0);
  };
  protoOf(UIntSerializer).rf = function (encoder, value) {
    return this.iw(encoder, value instanceof UInt ? value.ne_1 : THROW_CCE());
  };
  protoOf(UIntSerializer).jw = function (decoder) {
    // Inline function 'kotlin.toUInt' call
    var this_0 = decoder.di(this.hw_1).wh();
    return _UInt___init__impl__l7qpdl(this_0);
  };
  protoOf(UIntSerializer).sf = function (decoder) {
    return new UInt(this.jw(decoder));
  };
  var UIntSerializer_instance;
  function UIntSerializer_getInstance() {
    if (UIntSerializer_instance == null)
      new UIntSerializer();
    return UIntSerializer_instance;
  }
  function UShortSerializer() {
    UShortSerializer_instance = this;
    this.kw_1 = InlinePrimitiveDescriptor('kotlin.UShort', serializer_7(ShortCompanionObject_instance));
  }
  protoOf(UShortSerializer).qf = function () {
    return this.kw_1;
  };
  protoOf(UShortSerializer).lw = function (encoder, value) {
    var tmp = encoder.mj(this.kw_1);
    // Inline function 'kotlin.UShort.toShort' call
    var tmp$ret$0 = _UShort___get_data__impl__g0245(value);
    tmp.ej(tmp$ret$0);
  };
  protoOf(UShortSerializer).rf = function (encoder, value) {
    return this.lw(encoder, value instanceof UShort ? value.jf_1 : THROW_CCE());
  };
  protoOf(UShortSerializer).mw = function (decoder) {
    // Inline function 'kotlin.toUShort' call
    var this_0 = decoder.di(this.kw_1).vh();
    return _UShort___init__impl__jigrne(this_0);
  };
  protoOf(UShortSerializer).sf = function (decoder) {
    return new UShort(this.mw(decoder));
  };
  var UShortSerializer_instance;
  function UShortSerializer_getInstance() {
    if (UShortSerializer_instance == null)
      new UShortSerializer();
    return UShortSerializer_instance;
  }
  function UByteSerializer() {
    UByteSerializer_instance = this;
    this.nw_1 = InlinePrimitiveDescriptor('kotlin.UByte', serializer_9(ByteCompanionObject_instance));
  }
  protoOf(UByteSerializer).qf = function () {
    return this.nw_1;
  };
  protoOf(UByteSerializer).ow = function (encoder, value) {
    var tmp = encoder.mj(this.nw_1);
    // Inline function 'kotlin.UByte.toByte' call
    var tmp$ret$0 = _UByte___get_data__impl__jof9qr(value);
    tmp.dj(tmp$ret$0);
  };
  protoOf(UByteSerializer).rf = function (encoder, value) {
    return this.ow(encoder, value instanceof UByte ? value.ce_1 : THROW_CCE());
  };
  protoOf(UByteSerializer).pw = function (decoder) {
    // Inline function 'kotlin.toUByte' call
    var this_0 = decoder.di(this.nw_1).uh();
    return _UByte___init__impl__g9hnc4(this_0);
  };
  protoOf(UByteSerializer).sf = function (decoder) {
    return new UByte(this.pw(decoder));
  };
  var UByteSerializer_instance;
  function UByteSerializer_getInstance() {
    if (UByteSerializer_instance == null)
      new UByteSerializer();
    return UByteSerializer_instance;
  }
  function get_EmptySerializersModuleLegacyJs() {
    _init_properties_SerializersModule_kt__u78ha3();
    return EmptySerializersModule;
  }
  var EmptySerializersModule;
  function SerializersModule() {
  }
  protoOf(SerializersModule).yf = function (kClass, typeArgumentsSerializers, $super) {
    typeArgumentsSerializers = typeArgumentsSerializers === VOID ? emptyList() : typeArgumentsSerializers;
    return $super === VOID ? this.qw(kClass, typeArgumentsSerializers) : $super.qw.call(this, kClass, typeArgumentsSerializers);
  };
  function SerialModuleImpl(class2ContextualFactory, polyBase2Serializers, polyBase2DefaultSerializerProvider, polyBase2NamedSerializers, polyBase2DefaultDeserializerProvider) {
    SerializersModule.call(this);
    this.sw_1 = class2ContextualFactory;
    this.tw_1 = polyBase2Serializers;
    this.uw_1 = polyBase2DefaultSerializerProvider;
    this.vw_1 = polyBase2NamedSerializers;
    this.ww_1 = polyBase2DefaultDeserializerProvider;
  }
  protoOf(SerialModuleImpl).fk = function (baseClass, value) {
    if (!baseClass.b9(value))
      return null;
    var tmp0_safe_receiver = this.tw_1.y1(baseClass);
    var tmp = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.y1(getKClassFromExpression(value));
    var registered = (!(tmp == null) ? isInterface(tmp, SerializationStrategy) : false) ? tmp : null;
    if (!(registered == null))
      return registered;
    var tmp_0 = this.uw_1.y1(baseClass);
    var tmp1_safe_receiver = (!(tmp_0 == null) ? typeof tmp_0 === 'function' : false) ? tmp_0 : null;
    return tmp1_safe_receiver == null ? null : tmp1_safe_receiver(value);
  };
  protoOf(SerialModuleImpl).ek = function (baseClass, serializedClassName) {
    var tmp0_safe_receiver = this.vw_1.y1(baseClass);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.collections.get' call
      tmp = (isInterface(tmp0_safe_receiver, KtMap) ? tmp0_safe_receiver : THROW_CCE()).y1(serializedClassName);
    }
    var tmp_0 = tmp;
    var registered = (!(tmp_0 == null) ? isInterface(tmp_0, KSerializer) : false) ? tmp_0 : null;
    if (!(registered == null))
      return registered;
    var tmp_1 = this.ww_1.y1(baseClass);
    var tmp1_safe_receiver = (!(tmp_1 == null) ? typeof tmp_1 === 'function' : false) ? tmp_1 : null;
    return tmp1_safe_receiver == null ? null : tmp1_safe_receiver(serializedClassName);
  };
  protoOf(SerialModuleImpl).qw = function (kClass, typeArgumentsSerializers) {
    var tmp0_safe_receiver = this.sw_1.y1(kClass);
    var tmp = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.xw(typeArgumentsSerializers);
    return (tmp == null ? true : isInterface(tmp, KSerializer)) ? tmp : null;
  };
  protoOf(SerialModuleImpl).rw = function (collector) {
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var tmp0_iterator = this.sw_1.b2().f();
    while (tmp0_iterator.g()) {
      var element = tmp0_iterator.h();
      // Inline function 'kotlinx.serialization.modules.SerialModuleImpl.dumpTo.<anonymous>' call
      // Inline function 'kotlin.collections.component1' call
      var kclass = element.u1();
      // Inline function 'kotlin.collections.component2' call
      var serial = element.v1();
      if (serial instanceof Argless) {
        var tmp = isInterface(kclass, KClass) ? kclass : THROW_CCE();
        var tmp_0 = serial.ax_1;
        collector.bx(tmp, isInterface(tmp_0, KSerializer) ? tmp_0 : THROW_CCE());
      } else {
        if (serial instanceof WithTypeArguments) {
          collector.zw(kclass, serial.yw_1);
        }
      }
    }
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var tmp0_iterator_0 = this.tw_1.b2().f();
    while (tmp0_iterator_0.g()) {
      var element_0 = tmp0_iterator_0.h();
      // Inline function 'kotlinx.serialization.modules.SerialModuleImpl.dumpTo.<anonymous>' call
      // Inline function 'kotlin.collections.component1' call
      var baseClass = element_0.u1();
      // Inline function 'kotlin.collections.component2' call
      var classMap = element_0.v1();
      // Inline function 'kotlin.collections.forEach' call
      // Inline function 'kotlin.collections.iterator' call
      var tmp0_iterator_1 = classMap.b2().f();
      while (tmp0_iterator_1.g()) {
        var element_1 = tmp0_iterator_1.h();
        // Inline function 'kotlinx.serialization.modules.SerialModuleImpl.dumpTo.<anonymous>.<anonymous>' call
        // Inline function 'kotlin.collections.component1' call
        var actualClass = element_1.u1();
        // Inline function 'kotlin.collections.component2' call
        var serializer = element_1.v1();
        var tmp_1 = isInterface(baseClass, KClass) ? baseClass : THROW_CCE();
        var tmp_2 = isInterface(actualClass, KClass) ? actualClass : THROW_CCE();
        // Inline function 'kotlinx.serialization.internal.cast' call
        var tmp$ret$9 = isInterface(serializer, KSerializer) ? serializer : THROW_CCE();
        collector.cx(tmp_1, tmp_2, tmp$ret$9);
      }
    }
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var tmp0_iterator_2 = this.uw_1.b2().f();
    while (tmp0_iterator_2.g()) {
      var element_2 = tmp0_iterator_2.h();
      // Inline function 'kotlinx.serialization.modules.SerialModuleImpl.dumpTo.<anonymous>' call
      // Inline function 'kotlin.collections.component1' call
      var baseClass_0 = element_2.u1();
      // Inline function 'kotlin.collections.component2' call
      var provider = element_2.v1();
      var tmp_3 = isInterface(baseClass_0, KClass) ? baseClass_0 : THROW_CCE();
      collector.dx(tmp_3, typeof provider === 'function' ? provider : THROW_CCE());
    }
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var tmp0_iterator_3 = this.ww_1.b2().f();
    while (tmp0_iterator_3.g()) {
      var element_3 = tmp0_iterator_3.h();
      // Inline function 'kotlinx.serialization.modules.SerialModuleImpl.dumpTo.<anonymous>' call
      // Inline function 'kotlin.collections.component1' call
      var baseClass_1 = element_3.u1();
      // Inline function 'kotlin.collections.component2' call
      var provider_0 = element_3.v1();
      var tmp_4 = isInterface(baseClass_1, KClass) ? baseClass_1 : THROW_CCE();
      collector.ex(tmp_4, typeof provider_0 === 'function' ? provider_0 : THROW_CCE());
    }
  };
  function Argless() {
  }
  function WithTypeArguments() {
  }
  function ContextualProvider() {
  }
  var properties_initialized_SerializersModule_kt_fjigjn;
  function _init_properties_SerializersModule_kt__u78ha3() {
    if (!properties_initialized_SerializersModule_kt_fjigjn) {
      properties_initialized_SerializersModule_kt_fjigjn = true;
      EmptySerializersModule = new SerialModuleImpl(emptyMap(), emptyMap(), emptyMap(), emptyMap(), emptyMap());
    }
  }
  function EmptySerializersModule_0() {
    return get_EmptySerializersModuleLegacyJs();
  }
  function SerializersModuleCollector$contextual$lambda($serializer) {
    return function (it) {
      return $serializer;
    };
  }
  function SerializersModuleCollector() {
  }
  function SerializableWith() {
  }
  function toNativeArrayImpl(_this__u8e3s4, eClass) {
    // Inline function 'kotlin.collections.toTypedArray' call
    return copyToArray(_this__u8e3s4);
  }
  function getChecked(_this__u8e3s4, index) {
    if (!(0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false))
      throw IndexOutOfBoundsException_init_$Create$('Index ' + index + ' out of bounds ' + get_indices(_this__u8e3s4).toString());
    return _this__u8e3s4[index];
  }
  function getChecked_0(_this__u8e3s4, index) {
    if (!(0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false))
      throw IndexOutOfBoundsException_init_$Create$('Index ' + index + ' out of bounds ' + get_indices_0(_this__u8e3s4).toString());
    return _this__u8e3s4[index];
  }
  //region block: post-declaration
  protoOf(SerialDescriptorImpl).xf = get_isNullable;
  protoOf(SerialDescriptorImpl).fg = get_isInline;
  protoOf(AbstractDecoder).ti = decodeSerializableElement$default;
  protoOf(AbstractDecoder).fi = decodeSerializableValue;
  protoOf(AbstractDecoder).wi = decodeSequentially;
  protoOf(AbstractDecoder).yi = decodeCollectionSize;
  protoOf(AbstractEncoder).bk = encodeNotNullMark;
  protoOf(AbstractEncoder).ck = beginCollection;
  protoOf(AbstractEncoder).yj = encodeSerializableValue;
  protoOf(AbstractEncoder).ak = encodeNullableSerializableValue;
  protoOf(AbstractEncoder).dk = shouldEncodeElementDefault;
  protoOf(ListLikeDescriptor).xf = get_isNullable;
  protoOf(ListLikeDescriptor).fg = get_isInline;
  protoOf(ListLikeDescriptor).hg = get_annotations;
  protoOf(MapLikeDescriptor).xf = get_isNullable;
  protoOf(MapLikeDescriptor).fg = get_isInline;
  protoOf(MapLikeDescriptor).hg = get_annotations;
  protoOf(PluginGeneratedSerialDescriptor).xf = get_isNullable;
  protoOf(PluginGeneratedSerialDescriptor).fg = get_isInline;
  protoOf(InlinePrimitiveDescriptor$1).lp = typeParametersSerializers;
  protoOf(NothingSerialDescriptor).xf = get_isNullable;
  protoOf(NothingSerialDescriptor).fg = get_isInline;
  protoOf(NothingSerialDescriptor).hg = get_annotations;
  protoOf(PrimitiveSerialDescriptor_0).xf = get_isNullable;
  protoOf(PrimitiveSerialDescriptor_0).fg = get_isInline;
  protoOf(PrimitiveSerialDescriptor_0).hg = get_annotations;
  protoOf(TaggedDecoder).ti = decodeSerializableElement$default;
  protoOf(TaggedDecoder).fi = decodeSerializableValue;
  protoOf(TaggedDecoder).wi = decodeSequentially;
  protoOf(TaggedDecoder).yi = decodeCollectionSize;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = SerializationException_init_$Init$_0;
  _.$_$.b = SerializationException_init_$Create$_0;
  _.$_$.c = UnknownFieldException_init_$Create$;
  _.$_$.d = SEALED_getInstance;
  _.$_$.e = STRING_getInstance;
  _.$_$.f = CONTEXTUAL_getInstance;
  _.$_$.g = ENUM_getInstance;
  _.$_$.h = CLASS_getInstance;
  _.$_$.i = LIST_getInstance;
  _.$_$.j = MAP_getInstance;
  _.$_$.k = OBJECT_getInstance;
  _.$_$.l = BooleanSerializer_getInstance;
  _.$_$.m = DoubleSerializer_getInstance;
  _.$_$.n = IntSerializer_getInstance;
  _.$_$.o = StringSerializer_getInstance;
  _.$_$.p = ListSerializer;
  _.$_$.q = MapSerializer;
  _.$_$.r = get_nullable;
  _.$_$.s = serializer;
  _.$_$.t = serializer_8;
  _.$_$.u = serializer_6;
  _.$_$.v = serializer_10;
  _.$_$.w = serializer_4;
  _.$_$.x = PolymorphicKind;
  _.$_$.y = PrimitiveKind;
  _.$_$.z = PrimitiveSerialDescriptor;
  _.$_$.a1 = get_annotations;
  _.$_$.b1 = get_isInline;
  _.$_$.c1 = get_isNullable;
  _.$_$.d1 = SerialDescriptor;
  _.$_$.e1 = ENUM;
  _.$_$.f1 = buildSerialDescriptor;
  _.$_$.g1 = getContextualDescriptor;
  _.$_$.h1 = AbstractDecoder;
  _.$_$.i1 = AbstractEncoder;
  _.$_$.j1 = CompositeDecoder;
  _.$_$.k1 = CompositeEncoder;
  _.$_$.l1 = Decoder;
  _.$_$.m1 = Encoder;
  _.$_$.n1 = AbstractPolymorphicSerializer;
  _.$_$.o1 = ArrayListSerializer;
  _.$_$.p1 = ElementMarker;
  _.$_$.q1 = typeParametersSerializers;
  _.$_$.r1 = GeneratedSerializer;
  _.$_$.s1 = InlinePrimitiveDescriptor;
  _.$_$.t1 = LinkedHashMapSerializer;
  _.$_$.u1 = NamedValueDecoder;
  _.$_$.v1 = PluginGeneratedSerialDescriptor;
  _.$_$.w1 = ReferenceArraySerializer;
  _.$_$.x1 = createSimpleEnumSerializer;
  _.$_$.y1 = jsonCachedSerialNames;
  _.$_$.z1 = throwMissingFieldException;
  _.$_$.a2 = EmptySerializersModule_0;
  _.$_$.b2 = contextual;
  _.$_$.c2 = SerializersModuleCollector;
  _.$_$.d2 = DeserializationStrategy;
  _.$_$.e2 = KSerializer;
  _.$_$.f2 = MissingFieldException;
  _.$_$.g2 = SealedClassSerializer;
  _.$_$.h2 = SerializationException;
  _.$_$.i2 = SerializationStrategy;
  _.$_$.j2 = findPolymorphicSerializer_0;
  _.$_$.k2 = findPolymorphicSerializer;
  //endregion
  return _;
}));

//# sourceMappingURL=kotlinx-serialization-kotlinx-serialization-core.js.map
