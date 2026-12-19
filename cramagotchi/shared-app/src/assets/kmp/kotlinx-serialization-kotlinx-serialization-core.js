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
  var protoOf = kotlin_kotlin.$_$.a7;
  var initMetadataForInterface = kotlin_kotlin.$_$.g6;
  var VOID = kotlin_kotlin.$_$.c;
  var getKClassFromExpression = kotlin_kotlin.$_$.a;
  var asList = kotlin_kotlin.$_$.o3;
  var objectCreate = kotlin_kotlin.$_$.z6;
  var Unit_instance = kotlin_kotlin.$_$.f3;
  var StringCompanionObject_instance = kotlin_kotlin.$_$.v2;
  var THROW_CCE = kotlin_kotlin.$_$.z8;
  var initMetadataForClass = kotlin_kotlin.$_$.d6;
  var emptyList = kotlin_kotlin.$_$.d4;
  var LazyThreadSafetyMode_PUBLICATION_getInstance = kotlin_kotlin.$_$.d;
  var lazy = kotlin_kotlin.$_$.q9;
  var IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.s;
  var zip = kotlin_kotlin.$_$.i5;
  var toMap = kotlin_kotlin.$_$.f5;
  var LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.m;
  var toString = kotlin_kotlin.$_$.e7;
  var IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.u;
  var mapCapacity = kotlin_kotlin.$_$.r4;
  var LinkedHashMap_init_$Create$_0 = kotlin_kotlin.$_$.l;
  var KtMap = kotlin_kotlin.$_$.m3;
  var isInterface = kotlin_kotlin.$_$.r6;
  var KProperty1 = kotlin_kotlin.$_$.o7;
  var getPropertyCallableRef = kotlin_kotlin.$_$.a6;
  var IllegalArgumentException_init_$Init$ = kotlin_kotlin.$_$.q;
  var captureStack = kotlin_kotlin.$_$.o5;
  var IllegalArgumentException_init_$Init$_0 = kotlin_kotlin.$_$.r;
  var IllegalArgumentException_init_$Init$_1 = kotlin_kotlin.$_$.t;
  var IllegalArgumentException = kotlin_kotlin.$_$.x8;
  var isBlank = kotlin_kotlin.$_$.t7;
  var equals = kotlin_kotlin.$_$.w5;
  var toList = kotlin_kotlin.$_$.e5;
  var ArrayList_init_$Create$ = kotlin_kotlin.$_$.f;
  var HashSet_init_$Create$ = kotlin_kotlin.$_$.k;
  var toHashSet = kotlin_kotlin.$_$.c5;
  var copyToArray = kotlin_kotlin.$_$.c4;
  var toBooleanArray = kotlin_kotlin.$_$.b5;
  var withIndex = kotlin_kotlin.$_$.h5;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.p3;
  var ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.e;
  var to = kotlin_kotlin.$_$.v9;
  var lazy_0 = kotlin_kotlin.$_$.r9;
  var contentEquals = kotlin_kotlin.$_$.q3;
  var until = kotlin_kotlin.$_$.m7;
  var joinToString = kotlin_kotlin.$_$.k4;
  var initMetadataForObject = kotlin_kotlin.$_$.i6;
  var ensureNotNull = kotlin_kotlin.$_$.m9;
  var getStringHashCode = kotlin_kotlin.$_$.b6;
  var Long = kotlin_kotlin.$_$.y8;
  var Char = kotlin_kotlin.$_$.s8;
  var Duration__toIsoString_impl_9h6wsm = kotlin_kotlin.$_$.x;
  var Duration = kotlin_kotlin.$_$.r8;
  var Companion_getInstance = kotlin_kotlin.$_$.x2;
  var toIntOrNull = kotlin_kotlin.$_$.h8;
  var hashCode = kotlin_kotlin.$_$.c6;
  var ArrayList = kotlin_kotlin.$_$.g3;
  var ArrayList_init_$Create$_1 = kotlin_kotlin.$_$.g;
  var KtList = kotlin_kotlin.$_$.k3;
  var LinkedHashMap = kotlin_kotlin.$_$.i3;
  var LinkedHashMap_init_$Create$_1 = kotlin_kotlin.$_$.n;
  var isArray = kotlin_kotlin.$_$.j6;
  var arrayIterator = kotlin_kotlin.$_$.m5;
  var Collection = kotlin_kotlin.$_$.h3;
  var step = kotlin_kotlin.$_$.l7;
  var KtMutableMap = kotlin_kotlin.$_$.n3;
  var getValue = kotlin_kotlin.$_$.g4;
  var longArray = kotlin_kotlin.$_$.u6;
  var initMetadataForCompanion = kotlin_kotlin.$_$.e6;
  var get_lastIndex = kotlin_kotlin.$_$.l4;
  var countTrailingZeroBits = kotlin_kotlin.$_$.k9;
  var indexOf = kotlin_kotlin.$_$.h4;
  var contentToString = kotlin_kotlin.$_$.s3;
  var Enum = kotlin_kotlin.$_$.v8;
  var fillArrayVal = kotlin_kotlin.$_$.x5;
  var HashSet_init_$Create$_0 = kotlin_kotlin.$_$.j;
  var HashMap_init_$Create$ = kotlin_kotlin.$_$.i;
  var booleanArray = kotlin_kotlin.$_$.n5;
  var emptyMap = kotlin_kotlin.$_$.e4;
  var contentHashCode = kotlin_kotlin.$_$.r3;
  var Companion_getInstance_0 = kotlin_kotlin.$_$.y2;
  var isCharArray = kotlin_kotlin.$_$.m6;
  var charArray = kotlin_kotlin.$_$.q5;
  var DoubleCompanionObject_instance = kotlin_kotlin.$_$.r2;
  var isDoubleArray = kotlin_kotlin.$_$.o6;
  var FloatCompanionObject_instance = kotlin_kotlin.$_$.s2;
  var isFloatArray = kotlin_kotlin.$_$.p6;
  var Companion_getInstance_1 = kotlin_kotlin.$_$.z2;
  var isLongArray = kotlin_kotlin.$_$.s6;
  var Companion_getInstance_2 = kotlin_kotlin.$_$.d3;
  var _ULongArray___get_size__impl__ju6dtr = kotlin_kotlin.$_$.e2;
  var ULongArray = kotlin_kotlin.$_$.f9;
  var _ULongArray___init__impl__twm1l3 = kotlin_kotlin.$_$.a2;
  var _ULong___init__impl__c78o9k = kotlin_kotlin.$_$.x1;
  var ULongArray__get_impl_pr71q9 = kotlin_kotlin.$_$.c2;
  var _ULong___get_data__impl__fggpzb = kotlin_kotlin.$_$.y1;
  var IntCompanionObject_instance = kotlin_kotlin.$_$.t2;
  var isIntArray = kotlin_kotlin.$_$.q6;
  var Companion_getInstance_3 = kotlin_kotlin.$_$.c3;
  var _UIntArray___get_size__impl__r6l8ci = kotlin_kotlin.$_$.v1;
  var UIntArray = kotlin_kotlin.$_$.d9;
  var _UIntArray___init__impl__ghjpc6 = kotlin_kotlin.$_$.r1;
  var _UInt___init__impl__l7qpdl = kotlin_kotlin.$_$.o1;
  var UIntArray__get_impl_gp5kza = kotlin_kotlin.$_$.t1;
  var _UInt___get_data__impl__f0vqqw = kotlin_kotlin.$_$.p1;
  var ShortCompanionObject_instance = kotlin_kotlin.$_$.u2;
  var isShortArray = kotlin_kotlin.$_$.t6;
  var Companion_getInstance_4 = kotlin_kotlin.$_$.e3;
  var _UShortArray___get_size__impl__jqto1b = kotlin_kotlin.$_$.n2;
  var UShortArray = kotlin_kotlin.$_$.h9;
  var _UShortArray___init__impl__9b26ef = kotlin_kotlin.$_$.j2;
  var _UShort___init__impl__jigrne = kotlin_kotlin.$_$.g2;
  var UShortArray__get_impl_fnbhmx = kotlin_kotlin.$_$.l2;
  var _UShort___get_data__impl__g0245 = kotlin_kotlin.$_$.h2;
  var ByteCompanionObject_instance = kotlin_kotlin.$_$.q2;
  var isByteArray = kotlin_kotlin.$_$.l6;
  var Companion_getInstance_5 = kotlin_kotlin.$_$.b3;
  var _UByteArray___get_size__impl__h6pkdv = kotlin_kotlin.$_$.m1;
  var UByteArray = kotlin_kotlin.$_$.b9;
  var _UByteArray___init__impl__ip4y9n = kotlin_kotlin.$_$.j1;
  var _UByte___init__impl__g9hnc4 = kotlin_kotlin.$_$.f1;
  var UByteArray__get_impl_t5f3hv = kotlin_kotlin.$_$.k1;
  var _UByte___get_data__impl__jof9qr = kotlin_kotlin.$_$.g1;
  var BooleanCompanionObject_instance = kotlin_kotlin.$_$.p2;
  var isBooleanArray = kotlin_kotlin.$_$.k6;
  var coerceAtLeast = kotlin_kotlin.$_$.h7;
  var copyOf = kotlin_kotlin.$_$.w3;
  var copyOf_0 = kotlin_kotlin.$_$.y3;
  var copyOf_1 = kotlin_kotlin.$_$.z3;
  var copyOf_2 = kotlin_kotlin.$_$.u3;
  var _ULongArray___get_storage__impl__28e64j = kotlin_kotlin.$_$.f2;
  var _ULongArray___init__impl__twm1l3_0 = kotlin_kotlin.$_$.b2;
  var ULongArray__set_impl_z19mvh = kotlin_kotlin.$_$.d2;
  var copyOf_3 = kotlin_kotlin.$_$.b4;
  var _UIntArray___get_storage__impl__92a0v0 = kotlin_kotlin.$_$.w1;
  var _UIntArray___init__impl__ghjpc6_0 = kotlin_kotlin.$_$.s1;
  var UIntArray__set_impl_7f2zu2 = kotlin_kotlin.$_$.u1;
  var copyOf_4 = kotlin_kotlin.$_$.t3;
  var _UShortArray___get_storage__impl__t2jpv5 = kotlin_kotlin.$_$.o2;
  var _UShortArray___init__impl__9b26ef_0 = kotlin_kotlin.$_$.k2;
  var UShortArray__set_impl_6d8whp = kotlin_kotlin.$_$.m2;
  var copyOf_5 = kotlin_kotlin.$_$.x3;
  var _UByteArray___get_storage__impl__d4kctt = kotlin_kotlin.$_$.n1;
  var _UByteArray___init__impl__ip4y9n_0 = kotlin_kotlin.$_$.i1;
  var UByteArray__set_impl_jvcicn = kotlin_kotlin.$_$.l1;
  var copyOf_6 = kotlin_kotlin.$_$.v3;
  var Unit = kotlin_kotlin.$_$.j9;
  var trimIndent = kotlin_kotlin.$_$.p8;
  var equals_0 = kotlin_kotlin.$_$.r7;
  var charSequenceLength = kotlin_kotlin.$_$.s5;
  var charSequenceGet = kotlin_kotlin.$_$.r5;
  var toString_0 = kotlin_kotlin.$_$.b1;
  var titlecase = kotlin_kotlin.$_$.d8;
  var isLowerCase = kotlin_kotlin.$_$.v7;
  var PrimitiveClasses_getInstance = kotlin_kotlin.$_$.w2;
  var getKClass = kotlin_kotlin.$_$.b;
  var ULong = kotlin_kotlin.$_$.g9;
  var UInt = kotlin_kotlin.$_$.e9;
  var UShort = kotlin_kotlin.$_$.i9;
  var UByte = kotlin_kotlin.$_$.c9;
  var mapOf = kotlin_kotlin.$_$.s4;
  var lastOrNull = kotlin_kotlin.$_$.n4;
  var get_lastIndex_0 = kotlin_kotlin.$_$.m4;
  var KClass = kotlin_kotlin.$_$.n7;
  var get_indices = kotlin_kotlin.$_$.j4;
  var IndexOutOfBoundsException_init_$Create$ = kotlin_kotlin.$_$.v;
  var get_indices_0 = kotlin_kotlin.$_$.i4;
  //endregion
  //region block: pre-declaration
  initMetadataForInterface(SerializationStrategy, 'SerializationStrategy');
  initMetadataForInterface(DeserializationStrategy, 'DeserializationStrategy');
  initMetadataForInterface(KSerializer, 'KSerializer', VOID, VOID, [SerializationStrategy, DeserializationStrategy]);
  initMetadataForClass(_no_name_provided__qut3iv);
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
  initMetadataForClass(_no_name_provided__qut3iv_0);
  initMetadataForClass(elementNames$1);
  initMetadataForClass(_no_name_provided__qut3iv_1);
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
    return $super === VOID ? this.cj(descriptor, index, deserializer, previousValue) : $super.cj.call(this, descriptor, index, deserializer, previousValue);
  }
  initMetadataForInterface(CompositeDecoder, 'CompositeDecoder');
  initMetadataForClass(AbstractDecoder, 'AbstractDecoder', VOID, VOID, [Decoder, CompositeDecoder]);
  function encodeNotNullMark() {
  }
  function beginCollection(descriptor, collectionSize) {
    return this.qi(descriptor);
  }
  function encodeSerializableValue(serializer, value) {
    serializer.rf(this, value);
  }
  function encodeNullableSerializableValue(serializer, value) {
    var isNullabilitySupported = serializer.qf().rg();
    if (isNullabilitySupported) {
      return this.ik(isInterface(serializer, SerializationStrategy) ? serializer : THROW_CCE(), value);
    }
    if (value == null) {
      this.lj();
    } else {
      this.lk();
      this.ik(serializer, value);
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
    return this.ix(kClass, SerializersModuleCollector$contextual$lambda(serializer));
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
  function SealedClassSerializer_init_$Init$(serialName, baseClass, subclasses, subclassSerializers, classAnnotations, $this) {
    SealedClassSerializer.call($this, serialName, baseClass, subclasses, subclassSerializers);
    $this.xf_1 = asList(classAnnotations);
    return $this;
  }
  function SealedClassSerializer_init_$Create$(serialName, baseClass, subclasses, subclassSerializers, classAnnotations) {
    return SealedClassSerializer_init_$Init$(serialName, baseClass, subclasses, subclassSerializers, classAnnotations, objectCreate(protoOf(SealedClassSerializer)));
  }
  function SealedClassSerializer$descriptor$delegate$lambda$lambda$lambda(this$0) {
    return function ($this$buildSerialDescriptor) {
      // Inline function 'kotlin.collections.iterator' call
      var tmp0_iterator = this$0.ag_1.b2().i();
      while (tmp0_iterator.j()) {
        var element = tmp0_iterator.k();
        // Inline function 'kotlinx.serialization.SealedClassSerializer.descriptor$delegate.<anonymous>.<anonymous>.<anonymous>.<anonymous>' call
        // Inline function 'kotlin.collections.component1' call
        var name = element.u1();
        // Inline function 'kotlin.collections.component2' call
        var serializer = element.v1();
        $this$buildSerialDescriptor.jg(name, serializer.qf());
      }
      return Unit_instance;
    };
  }
  function SealedClassSerializer$descriptor$delegate$lambda$lambda(this$0) {
    return function ($this$buildSerialDescriptor) {
      $this$buildSerialDescriptor.jg('type', serializer(StringCompanionObject_instance).qf());
      var tmp = 'kotlinx.serialization.Sealed<' + this$0.wf_1.a9() + '>';
      var tmp_0 = CONTEXTUAL_getInstance();
      var elementDescriptor = buildSerialDescriptor(tmp, tmp_0, [], SealedClassSerializer$descriptor$delegate$lambda$lambda$lambda(this$0));
      $this$buildSerialDescriptor.jg('value', elementDescriptor);
      $this$buildSerialDescriptor.dg_1 = this$0.xf_1;
      return Unit_instance;
    };
  }
  function SealedClassSerializer$descriptor$delegate$lambda($serialName, this$0) {
    return function () {
      var tmp = SEALED_getInstance();
      return buildSerialDescriptor($serialName, tmp, [], SealedClassSerializer$descriptor$delegate$lambda$lambda(this$0));
    };
  }
  function _no_name_provided__qut3iv($this) {
    this.kg_1 = $this;
  }
  protoOf(_no_name_provided__qut3iv).lg = function () {
    return this.kg_1.i();
  };
  protoOf(_no_name_provided__qut3iv).mg = function (element) {
    // Inline function 'kotlinx.serialization.SealedClassSerializer.<anonymous>' call
    return element.v1().qf().ng();
  };
  protoOf(_no_name_provided__qut3iv).og = function (element) {
    return this.mg((element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  function SealedClassSerializer(serialName, baseClass, subclasses, subclassSerializers) {
    AbstractPolymorphicSerializer.call(this);
    this.wf_1 = baseClass;
    this.xf_1 = emptyList();
    var tmp = this;
    var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    tmp.yf_1 = lazy(tmp_0, SealedClassSerializer$descriptor$delegate$lambda(serialName, this));
    if (!(subclasses.length === subclassSerializers.length)) {
      throw IllegalArgumentException_init_$Create$('All subclasses of sealed class ' + this.wf_1.a9() + ' should be marked @Serializable');
    }
    this.zf_1 = toMap(zip(subclasses, subclassSerializers));
    var tmp_1 = this;
    // Inline function 'kotlin.collections.mapValues' call
    // Inline function 'kotlin.collections.aggregate' call
    // Inline function 'kotlin.collections.groupingBy' call
    var this_0 = this.zf_1.b2();
    // Inline function 'kotlin.collections.aggregateTo' call
    var this_1 = new _no_name_provided__qut3iv(this_0);
    // Inline function 'kotlin.collections.mutableMapOf' call
    var destination = LinkedHashMap_init_$Create$();
    // Inline function 'kotlin.collections.iterator' call
    var tmp0_iterator = this_1.lg();
    while (tmp0_iterator.j()) {
      var e = tmp0_iterator.k();
      var key = this_1.og(e);
      var accumulator = destination.y1(key);
      // Inline function 'kotlin.collections.set' call
      // Inline function 'kotlinx.serialization.SealedClassSerializer.<anonymous>' call
      accumulator == null && !destination.w1(key);
      if (!(accumulator == null)) {
        // Inline function 'kotlin.error' call
        var message = "Multiple sealed subclasses of '" + toString(this.wf_1) + "' have the same serial name '" + key + "':" + (" '" + toString(accumulator.u1()) + "', '" + toString(e.u1()) + "'");
        throw IllegalStateException_init_$Create$(toString(message));
      }
      destination.c2(key, e);
    }
    // Inline function 'kotlin.collections.mapValuesTo' call
    var destination_0 = LinkedHashMap_init_$Create$_0(mapCapacity(destination.l()));
    // Inline function 'kotlin.collections.associateByTo' call
    var tmp0_iterator_0 = destination.b2().i();
    while (tmp0_iterator_0.j()) {
      var element = tmp0_iterator_0.k();
      // Inline function 'kotlin.collections.mapValuesTo.<anonymous>' call
      var tmp_2 = element.u1();
      // Inline function 'kotlinx.serialization.SealedClassSerializer.<anonymous>' call
      var tmp$ret$7 = element.v1().v1();
      destination_0.c2(tmp_2, tmp$ret$7);
    }
    tmp_1.ag_1 = destination_0;
  }
  protoOf(SealedClassSerializer).uf = function () {
    return this.wf_1;
  };
  protoOf(SealedClassSerializer).qf = function () {
    // Inline function 'kotlin.getValue' call
    var this_0 = this.yf_1;
    descriptor$factory();
    return this_0.v1();
  };
  protoOf(SealedClassSerializer).vf = function (decoder, klassName) {
    // Inline function 'kotlin.collections.get' call
    var this_0 = this.ag_1;
    var tmp0_elvis_lhs = (isInterface(this_0, KtMap) ? this_0 : THROW_CCE()).y1(klassName);
    return tmp0_elvis_lhs == null ? protoOf(AbstractPolymorphicSerializer).vf.call(this, decoder, klassName) : tmp0_elvis_lhs;
  };
  protoOf(SealedClassSerializer).tf = function (encoder, value) {
    var tmp0_elvis_lhs = this.zf_1.y1(getKClassFromExpression(value));
    var tmp1_safe_receiver = tmp0_elvis_lhs == null ? protoOf(AbstractPolymorphicSerializer).tf.call(this, encoder, value) : tmp0_elvis_lhs;
    var tmp;
    if (tmp1_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlinx.serialization.internal.cast' call
      tmp = isInterface(tmp1_safe_receiver, SerializationStrategy) ? tmp1_safe_receiver : THROW_CCE();
    }
    return tmp;
  };
  function descriptor$factory() {
    return getPropertyCallableRef('descriptor', 1, KProperty1, function (receiver) {
      return receiver.qf();
    }, null);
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
    MissingFieldException.call($this, missingFields, missingFields.l() === 1 ? "Field '" + missingFields.n(0) + "' is required for type with serial name '" + serialName + "', but it was missing" : 'Fields ' + toString(missingFields) + " are required for type with serial name '" + serialName + "', but they were missing", null);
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
    this.qg_1 = missingFields;
  }
  function get_nullable(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4.qf().rg()) {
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
  function ListSerializer(elementSerializer) {
    return new ArrayListSerializer(elementSerializer);
  }
  function MapSerializer(keySerializer, valueSerializer) {
    return new LinkedHashMapSerializer(keySerializer, valueSerializer);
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
      var tmp0_safe_receiver_0 = _this__u8e3s4.sg(tmp0_safe_receiver);
      tmp = tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0.qf();
    }
    return tmp;
  }
  function get_capturedKClass(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4 instanceof ContextDescriptor) {
      tmp = _this__u8e3s4.wg_1;
    } else {
      if (_this__u8e3s4 instanceof SerialDescriptorForNullable) {
        tmp = get_capturedKClass(_this__u8e3s4.tg_1);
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
    return new _no_name_provided__qut3iv_0(_this__u8e3s4);
  }
  function get_elementNames(_this__u8e3s4) {
    // Inline function 'kotlin.collections.Iterable' call
    return new _no_name_provided__qut3iv_1(_this__u8e3s4);
  }
  function elementDescriptors$1($this_elementDescriptors) {
    this.hh_1 = $this_elementDescriptors;
    this.gh_1 = $this_elementDescriptors.zg();
  }
  protoOf(elementDescriptors$1).j = function () {
    return this.gh_1 > 0;
  };
  protoOf(elementDescriptors$1).k = function () {
    var tmp = this.hh_1.zg();
    var tmp1 = this.gh_1;
    this.gh_1 = tmp1 - 1 | 0;
    return this.hh_1.eh(tmp - tmp1 | 0);
  };
  function _no_name_provided__qut3iv_0($this_elementDescriptors) {
    this.ih_1 = $this_elementDescriptors;
  }
  protoOf(_no_name_provided__qut3iv_0).i = function () {
    // Inline function 'kotlinx.serialization.descriptors.<get-elementDescriptors>.<anonymous>' call
    return new elementDescriptors$1(this.ih_1);
  };
  function elementNames$1($this_elementNames) {
    this.kh_1 = $this_elementNames;
    this.jh_1 = $this_elementNames.zg();
  }
  protoOf(elementNames$1).j = function () {
    return this.jh_1 > 0;
  };
  protoOf(elementNames$1).k = function () {
    var tmp = this.kh_1.zg();
    var tmp1 = this.jh_1;
    this.jh_1 = tmp1 - 1 | 0;
    return this.kh_1.bh(tmp - tmp1 | 0);
  };
  function _no_name_provided__qut3iv_1($this_elementNames) {
    this.lh_1 = $this_elementNames;
  }
  protoOf(_no_name_provided__qut3iv_1).i = function () {
    // Inline function 'kotlinx.serialization.descriptors.<get-elementNames>.<anonymous>' call
    return new elementNames$1(this.lh_1);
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
    return new SerialDescriptorImpl(serialName, kind, sdBuilder.eg_1.l(), toList(typeParameters), sdBuilder);
  }
  function ClassSerialDescriptorBuilder(serialName) {
    this.bg_1 = serialName;
    this.cg_1 = false;
    this.dg_1 = emptyList();
    this.eg_1 = ArrayList_init_$Create$();
    this.fg_1 = HashSet_init_$Create$();
    this.gg_1 = ArrayList_init_$Create$();
    this.hg_1 = ArrayList_init_$Create$();
    this.ig_1 = ArrayList_init_$Create$();
  }
  protoOf(ClassSerialDescriptorBuilder).mh = function (elementName, descriptor, annotations, isOptional) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!this.fg_1.d(elementName)) {
      // Inline function 'kotlinx.serialization.descriptors.ClassSerialDescriptorBuilder.element.<anonymous>' call
      var message = "Element with name '" + elementName + "' is already registered in " + this.bg_1;
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.collections.plusAssign' call
    this.eg_1.d(elementName);
    // Inline function 'kotlin.collections.plusAssign' call
    this.gg_1.d(descriptor);
    // Inline function 'kotlin.collections.plusAssign' call
    this.hg_1.d(annotations);
    // Inline function 'kotlin.collections.plusAssign' call
    this.ig_1.d(isOptional);
  };
  protoOf(ClassSerialDescriptorBuilder).jg = function (elementName, descriptor, annotations, isOptional, $super) {
    annotations = annotations === VOID ? emptyList() : annotations;
    isOptional = isOptional === VOID ? false : isOptional;
    var tmp;
    if ($super === VOID) {
      this.mh(elementName, descriptor, annotations, isOptional);
      tmp = Unit_instance;
    } else {
      tmp = $super.mh.call(this, elementName, descriptor, annotations, isOptional);
    }
    return tmp;
  };
  function _get__hashCode__tgwhef($this) {
    // Inline function 'kotlin.getValue' call
    var this_0 = $this.yh_1;
    _hashCode$factory();
    return this_0.v1();
  }
  function SerialDescriptorImpl$_hashCode$delegate$lambda(this$0) {
    return function () {
      return hashCodeImpl(this$0, this$0.xh_1);
    };
  }
  function SerialDescriptorImpl$toString$lambda(this$0) {
    return function (it) {
      return this$0.bh(it) + ': ' + this$0.eh(it).ng();
    };
  }
  function SerialDescriptorImpl(serialName, kind, elementsCount, typeParameters, builder) {
    this.nh_1 = serialName;
    this.oh_1 = kind;
    this.ph_1 = elementsCount;
    this.qh_1 = builder.dg_1;
    this.rh_1 = toHashSet(builder.eg_1);
    var tmp = this;
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_0 = builder.eg_1;
    tmp.sh_1 = copyToArray(this_0);
    this.th_1 = compactArray(builder.gg_1);
    var tmp_0 = this;
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_1 = builder.hg_1;
    tmp_0.uh_1 = copyToArray(this_1);
    this.vh_1 = toBooleanArray(builder.ig_1);
    var tmp_1 = this;
    // Inline function 'kotlin.collections.map' call
    var this_2 = withIndex(this.sh_1);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
    var tmp0_iterator = this_2.i();
    while (tmp0_iterator.j()) {
      var item = tmp0_iterator.k();
      // Inline function 'kotlinx.serialization.descriptors.SerialDescriptorImpl.name2Index.<anonymous>' call
      var tmp$ret$2 = to(item.nb_1, item.mb_1);
      destination.d(tmp$ret$2);
    }
    tmp_1.wh_1 = toMap(destination);
    this.xh_1 = compactArray(typeParameters);
    var tmp_2 = this;
    tmp_2.yh_1 = lazy_0(SerialDescriptorImpl$_hashCode$delegate$lambda(this));
  }
  protoOf(SerialDescriptorImpl).ng = function () {
    return this.nh_1;
  };
  protoOf(SerialDescriptorImpl).xg = function () {
    return this.oh_1;
  };
  protoOf(SerialDescriptorImpl).zg = function () {
    return this.ph_1;
  };
  protoOf(SerialDescriptorImpl).ah = function () {
    return this.qh_1;
  };
  protoOf(SerialDescriptorImpl).zh = function () {
    return this.rh_1;
  };
  protoOf(SerialDescriptorImpl).bh = function (index) {
    return getChecked(this.sh_1, index);
  };
  protoOf(SerialDescriptorImpl).ch = function (name) {
    var tmp0_elvis_lhs = this.wh_1.y1(name);
    return tmp0_elvis_lhs == null ? -3 : tmp0_elvis_lhs;
  };
  protoOf(SerialDescriptorImpl).dh = function (index) {
    return getChecked(this.uh_1, index);
  };
  protoOf(SerialDescriptorImpl).eh = function (index) {
    return getChecked(this.th_1, index);
  };
  protoOf(SerialDescriptorImpl).fh = function (index) {
    return getChecked_0(this.vh_1, index);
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
      if (!(this.ng() === other.ng())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      // Inline function 'kotlinx.serialization.descriptors.SerialDescriptorImpl.equals.<anonymous>' call
      if (!contentEquals(this.xh_1, other.xh_1)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.zg() === other.zg())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      var inductionVariable = 0;
      var last = this.zg();
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(this.eh(index).ng() === other.eh(index).ng())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
          if (!equals(this.eh(index).xg(), other.eh(index).xg())) {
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
    var tmp = until(0, this.ph_1);
    var tmp_0 = this.nh_1 + '(';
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
  protoOf(AbstractDecoder).ai = function () {
    throw SerializationException_init_$Create$_0(toString(getKClassFromExpression(this)) + " can't retrieve untyped values");
  };
  protoOf(AbstractDecoder).bi = function () {
    return true;
  };
  protoOf(AbstractDecoder).ci = function () {
    return null;
  };
  protoOf(AbstractDecoder).di = function () {
    var tmp = this.ai();
    return typeof tmp === 'boolean' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).ei = function () {
    var tmp = this.ai();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).fi = function () {
    var tmp = this.ai();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).gi = function () {
    var tmp = this.ai();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).hi = function () {
    var tmp = this.ai();
    return tmp instanceof Long ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).ii = function () {
    var tmp = this.ai();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).ji = function () {
    var tmp = this.ai();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).ki = function () {
    var tmp = this.ai();
    return tmp instanceof Char ? tmp.a1_1 : THROW_CCE();
  };
  protoOf(AbstractDecoder).li = function () {
    var tmp = this.ai();
    return typeof tmp === 'string' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).mi = function (enumDescriptor) {
    var tmp = this.ai();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).ni = function (descriptor) {
    return this;
  };
  protoOf(AbstractDecoder).oi = function (deserializer, previousValue) {
    return this.pi(deserializer);
  };
  protoOf(AbstractDecoder).qi = function (descriptor) {
    return this;
  };
  protoOf(AbstractDecoder).ri = function (descriptor) {
  };
  protoOf(AbstractDecoder).si = function (descriptor, index) {
    return this.di();
  };
  protoOf(AbstractDecoder).ti = function (descriptor, index) {
    return this.ei();
  };
  protoOf(AbstractDecoder).ui = function (descriptor, index) {
    return this.fi();
  };
  protoOf(AbstractDecoder).vi = function (descriptor, index) {
    return this.gi();
  };
  protoOf(AbstractDecoder).wi = function (descriptor, index) {
    return this.hi();
  };
  protoOf(AbstractDecoder).xi = function (descriptor, index) {
    return this.ii();
  };
  protoOf(AbstractDecoder).yi = function (descriptor, index) {
    return this.ji();
  };
  protoOf(AbstractDecoder).zi = function (descriptor, index) {
    return this.ki();
  };
  protoOf(AbstractDecoder).aj = function (descriptor, index) {
    return this.li();
  };
  protoOf(AbstractDecoder).bj = function (descriptor, index) {
    return this.ni(descriptor.eh(index));
  };
  protoOf(AbstractDecoder).cj = function (descriptor, index, deserializer, previousValue) {
    return this.oi(deserializer, previousValue);
  };
  protoOf(AbstractDecoder).ej = function (descriptor, index, deserializer, previousValue) {
    // Inline function 'kotlinx.serialization.encoding.decodeIfNullable' call
    var isNullabilitySupported = deserializer.qf().rg();
    var tmp;
    if (isNullabilitySupported || this.bi()) {
      // Inline function 'kotlinx.serialization.encoding.AbstractDecoder.decodeNullableSerializableElement.<anonymous>' call
      tmp = this.oi(deserializer, previousValue);
    } else {
      tmp = this.ci();
    }
    return tmp;
  };
  function AbstractEncoder() {
  }
  protoOf(AbstractEncoder).qi = function (descriptor) {
    return this;
  };
  protoOf(AbstractEncoder).ri = function (descriptor) {
  };
  protoOf(AbstractEncoder).jj = function (descriptor, index) {
    return true;
  };
  protoOf(AbstractEncoder).kj = function (value) {
    throw SerializationException_init_$Create$_0('Non-serializable ' + toString(getKClassFromExpression(value)) + ' is not supported by ' + toString(getKClassFromExpression(this)) + ' encoder');
  };
  protoOf(AbstractEncoder).lj = function () {
    throw SerializationException_init_$Create$_0("'null' is not supported by default");
  };
  protoOf(AbstractEncoder).mj = function (value) {
    return this.kj(value);
  };
  protoOf(AbstractEncoder).nj = function (value) {
    return this.kj(value);
  };
  protoOf(AbstractEncoder).oj = function (value) {
    return this.kj(value);
  };
  protoOf(AbstractEncoder).pj = function (value) {
    return this.kj(value);
  };
  protoOf(AbstractEncoder).qj = function (value) {
    return this.kj(value);
  };
  protoOf(AbstractEncoder).rj = function (value) {
    return this.kj(value);
  };
  protoOf(AbstractEncoder).sj = function (value) {
    return this.kj(value);
  };
  protoOf(AbstractEncoder).tj = function (value) {
    return this.kj(new Char(value));
  };
  protoOf(AbstractEncoder).uj = function (value) {
    return this.kj(value);
  };
  protoOf(AbstractEncoder).vj = function (enumDescriptor, index) {
    return this.kj(index);
  };
  protoOf(AbstractEncoder).wj = function (descriptor) {
    return this;
  };
  protoOf(AbstractEncoder).xj = function (descriptor, index, value) {
    if (this.jj(descriptor, index)) {
      this.mj(value);
    }
  };
  protoOf(AbstractEncoder).yj = function (descriptor, index, value) {
    if (this.jj(descriptor, index)) {
      this.nj(value);
    }
  };
  protoOf(AbstractEncoder).zj = function (descriptor, index, value) {
    if (this.jj(descriptor, index)) {
      this.oj(value);
    }
  };
  protoOf(AbstractEncoder).ak = function (descriptor, index, value) {
    if (this.jj(descriptor, index)) {
      this.pj(value);
    }
  };
  protoOf(AbstractEncoder).bk = function (descriptor, index, value) {
    if (this.jj(descriptor, index)) {
      this.qj(value);
    }
  };
  protoOf(AbstractEncoder).ck = function (descriptor, index, value) {
    if (this.jj(descriptor, index)) {
      this.rj(value);
    }
  };
  protoOf(AbstractEncoder).dk = function (descriptor, index, value) {
    if (this.jj(descriptor, index)) {
      this.sj(value);
    }
  };
  protoOf(AbstractEncoder).ek = function (descriptor, index, value) {
    if (this.jj(descriptor, index)) {
      this.tj(value);
    }
  };
  protoOf(AbstractEncoder).fk = function (descriptor, index, value) {
    if (this.jj(descriptor, index)) {
      this.uj(value);
    }
  };
  protoOf(AbstractEncoder).gk = function (descriptor, index) {
    return this.jj(descriptor, index) ? this.wj(descriptor.eh(index)) : NoOpEncoder_getInstance();
  };
  protoOf(AbstractEncoder).hk = function (descriptor, index, serializer, value) {
    if (this.jj(descriptor, index)) {
      this.ik(serializer, value);
    }
  };
  protoOf(AbstractEncoder).jk = function (descriptor, index, serializer, value) {
    if (this.jj(descriptor, index)) {
      this.kk(serializer, value);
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
  function decodeSequentially_0($this, compositeDecoder) {
    var klassName = compositeDecoder.aj($this.qf(), 0);
    var serializer = findPolymorphicSerializer_0($this, compositeDecoder, klassName);
    return compositeDecoder.dj($this.qf(), 1, serializer);
  }
  function AbstractPolymorphicSerializer() {
  }
  protoOf(AbstractPolymorphicSerializer).pg = function (encoder, value) {
    var actualSerializer = findPolymorphicSerializer(this, encoder, value);
    // Inline function 'kotlinx.serialization.encoding.encodeStructure' call
    var descriptor = this.qf();
    var composite = encoder.qi(descriptor);
    // Inline function 'kotlinx.serialization.internal.AbstractPolymorphicSerializer.serialize.<anonymous>' call
    composite.fk(this.qf(), 0, actualSerializer.qf().ng());
    var tmp = this.qf();
    // Inline function 'kotlinx.serialization.internal.cast' call
    var tmp$ret$0 = isInterface(actualSerializer, SerializationStrategy) ? actualSerializer : THROW_CCE();
    composite.hk(tmp, 1, tmp$ret$0, value);
    composite.ri(descriptor);
  };
  protoOf(AbstractPolymorphicSerializer).rf = function (encoder, value) {
    return this.pg(encoder, !(value == null) ? value : THROW_CCE());
  };
  protoOf(AbstractPolymorphicSerializer).sf = function (decoder) {
    // Inline function 'kotlinx.serialization.encoding.decodeStructure' call
    var descriptor = this.qf();
    var composite = decoder.qi(descriptor);
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.internal.AbstractPolymorphicSerializer.deserialize.<anonymous>' call
      var klassName = null;
      var value = null;
      if (composite.gj()) {
        tmp$ret$0 = decodeSequentially_0(this, composite);
        break $l$block;
      }
      mainLoop: while (true) {
        var index = composite.hj(this.qf());
        switch (index) {
          case -1:
            break mainLoop;
          case 0:
            klassName = composite.aj(this.qf(), index);
            break;
          case 1:
            var tmp$ret$2;
            $l$block_0: {
              // Inline function 'kotlin.requireNotNull' call
              var value_0 = klassName;
              // Inline function 'kotlin.contracts.contract' call
              if (value_0 == null) {
                // Inline function 'kotlinx.serialization.internal.AbstractPolymorphicSerializer.deserialize.<anonymous>.<anonymous>' call
                var message = 'Cannot read polymorphic value before its type token';
                throw IllegalArgumentException_init_$Create$(toString(message));
              } else {
                tmp$ret$2 = value_0;
                break $l$block_0;
              }
            }

            klassName = tmp$ret$2;
            var serializer = findPolymorphicSerializer_0(this, composite, klassName);
            value = composite.dj(this.qf(), index, serializer);
            break;
          default:
            var tmp0_elvis_lhs = klassName;
            throw SerializationException_init_$Create$_0('Invalid index in polymorphic deserialization of ' + (tmp0_elvis_lhs == null ? 'unknown class' : tmp0_elvis_lhs) + ('\n Expected 0, 1 or DECODE_DONE(-1), but found ' + index));
        }
      }
      var tmp$ret$4;
      $l$block_1: {
        // Inline function 'kotlin.requireNotNull' call
        var value_1 = value;
        // Inline function 'kotlin.contracts.contract' call
        if (value_1 == null) {
          // Inline function 'kotlinx.serialization.internal.AbstractPolymorphicSerializer.deserialize.<anonymous>.<anonymous>' call
          var message_0 = 'Polymorphic value has not been read for class ' + klassName;
          throw IllegalArgumentException_init_$Create$(toString(message_0));
        } else {
          tmp$ret$4 = value_1;
          break $l$block_1;
        }
      }
      var tmp = tmp$ret$4;
      tmp$ret$0 = !(tmp == null) ? tmp : THROW_CCE();
    }
    var result = tmp$ret$0;
    composite.ri(descriptor);
    return result;
  };
  protoOf(AbstractPolymorphicSerializer).vf = function (decoder, klassName) {
    return decoder.fj().ok(this.uf(), klassName);
  };
  protoOf(AbstractPolymorphicSerializer).tf = function (encoder, value) {
    return encoder.fj().pk(this.uf(), value);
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
    this.qk_1 = NothingSerialDescriptor_getInstance();
  }
  protoOf(NothingSerializer_0).qf = function () {
    return this.qk_1;
  };
  protoOf(NothingSerializer_0).rk = function (encoder, value) {
    throw SerializationException_init_$Create$_0("'kotlin.Nothing' cannot be serialized");
  };
  protoOf(NothingSerializer_0).rf = function (encoder, value) {
    var tmp;
    if (false) {
      tmp = value;
    } else {
      tmp = THROW_CCE();
    }
    return this.rk(encoder, tmp);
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
    this.sk_1 = new PrimitiveSerialDescriptor_0('kotlin.time.Duration', STRING_getInstance());
  }
  protoOf(DurationSerializer).qf = function () {
    return this.sk_1;
  };
  protoOf(DurationSerializer).tk = function (encoder, value) {
    encoder.uj(Duration__toIsoString_impl_9h6wsm(value));
  };
  protoOf(DurationSerializer).rf = function (encoder, value) {
    return this.tk(encoder, value instanceof Duration ? value.jd_1 : THROW_CCE());
  };
  protoOf(DurationSerializer).uk = function (decoder) {
    return Companion_getInstance().id(decoder.li());
  };
  protoOf(DurationSerializer).sf = function (decoder) {
    return new Duration(this.uk(decoder));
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
  protoOf(ArrayListClassDesc).ng = function () {
    return 'kotlin.collections.ArrayList';
  };
  function LinkedHashMapClassDesc(keyDesc, valueDesc) {
    MapLikeDescriptor.call(this, 'kotlin.collections.LinkedHashMap', keyDesc, valueDesc);
  }
  function ArrayClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(ArrayClassDesc).ng = function () {
    return 'kotlin.Array';
  };
  function ListLikeDescriptor(elementDescriptor) {
    this.xk_1 = elementDescriptor;
    this.yk_1 = 1;
  }
  protoOf(ListLikeDescriptor).xg = function () {
    return LIST_getInstance();
  };
  protoOf(ListLikeDescriptor).zg = function () {
    return this.yk_1;
  };
  protoOf(ListLikeDescriptor).bh = function (index) {
    return index.toString();
  };
  protoOf(ListLikeDescriptor).ch = function (name) {
    var tmp0_elvis_lhs = toIntOrNull(name);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalArgumentException_init_$Create$(name + ' is not a valid list index');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(ListLikeDescriptor).fh = function (index) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(index >= 0)) {
      // Inline function 'kotlinx.serialization.internal.ListLikeDescriptor.isElementOptional.<anonymous>' call
      var message = 'Illegal index ' + index + ', ' + this.ng() + ' expects only non-negative indices';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return false;
  };
  protoOf(ListLikeDescriptor).dh = function (index) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(index >= 0)) {
      // Inline function 'kotlinx.serialization.internal.ListLikeDescriptor.getElementAnnotations.<anonymous>' call
      var message = 'Illegal index ' + index + ', ' + this.ng() + ' expects only non-negative indices';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return emptyList();
  };
  protoOf(ListLikeDescriptor).eh = function (index) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(index >= 0)) {
      // Inline function 'kotlinx.serialization.internal.ListLikeDescriptor.getElementDescriptor.<anonymous>' call
      var message = 'Illegal index ' + index + ', ' + this.ng() + ' expects only non-negative indices';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return this.xk_1;
  };
  protoOf(ListLikeDescriptor).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ListLikeDescriptor))
      return false;
    if (equals(this.xk_1, other.xk_1) && this.ng() === other.ng())
      return true;
    return false;
  };
  protoOf(ListLikeDescriptor).hashCode = function () {
    return imul(hashCode(this.xk_1), 31) + getStringHashCode(this.ng()) | 0;
  };
  protoOf(ListLikeDescriptor).toString = function () {
    return this.ng() + '(' + toString(this.xk_1) + ')';
  };
  function MapLikeDescriptor(serialName, keyDescriptor, valueDescriptor) {
    this.zk_1 = serialName;
    this.al_1 = keyDescriptor;
    this.bl_1 = valueDescriptor;
    this.cl_1 = 2;
  }
  protoOf(MapLikeDescriptor).ng = function () {
    return this.zk_1;
  };
  protoOf(MapLikeDescriptor).xg = function () {
    return MAP_getInstance();
  };
  protoOf(MapLikeDescriptor).zg = function () {
    return this.cl_1;
  };
  protoOf(MapLikeDescriptor).bh = function (index) {
    return index.toString();
  };
  protoOf(MapLikeDescriptor).ch = function (name) {
    var tmp0_elvis_lhs = toIntOrNull(name);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalArgumentException_init_$Create$(name + ' is not a valid map index');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(MapLikeDescriptor).fh = function (index) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(index >= 0)) {
      // Inline function 'kotlinx.serialization.internal.MapLikeDescriptor.isElementOptional.<anonymous>' call
      var message = 'Illegal index ' + index + ', ' + this.ng() + ' expects only non-negative indices';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return false;
  };
  protoOf(MapLikeDescriptor).dh = function (index) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(index >= 0)) {
      // Inline function 'kotlinx.serialization.internal.MapLikeDescriptor.getElementAnnotations.<anonymous>' call
      var message = 'Illegal index ' + index + ', ' + this.ng() + ' expects only non-negative indices';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return emptyList();
  };
  protoOf(MapLikeDescriptor).eh = function (index) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(index >= 0)) {
      // Inline function 'kotlinx.serialization.internal.MapLikeDescriptor.getElementDescriptor.<anonymous>' call
      var message = 'Illegal index ' + index + ', ' + this.ng() + ' expects only non-negative indices';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    var tmp;
    switch (index % 2 | 0) {
      case 0:
        tmp = this.al_1;
        break;
      case 1:
        tmp = this.bl_1;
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
    if (!(this.ng() === other.ng()))
      return false;
    if (!equals(this.al_1, other.al_1))
      return false;
    if (!equals(this.bl_1, other.bl_1))
      return false;
    return true;
  };
  protoOf(MapLikeDescriptor).hashCode = function () {
    var result = getStringHashCode(this.ng());
    result = imul(31, result) + hashCode(this.al_1) | 0;
    result = imul(31, result) + hashCode(this.bl_1) | 0;
    return result;
  };
  protoOf(MapLikeDescriptor).toString = function () {
    return this.ng() + '(' + toString(this.al_1) + ', ' + toString(this.bl_1) + ')';
  };
  function PrimitiveArrayDescriptor(primitive) {
    ListLikeDescriptor.call(this, primitive);
    this.hl_1 = primitive.ng() + 'Array';
  }
  protoOf(PrimitiveArrayDescriptor).ng = function () {
    return this.hl_1;
  };
  function ArrayListSerializer(element) {
    CollectionSerializer.call(this, element);
    this.jl_1 = new ArrayListClassDesc(element.qf());
  }
  protoOf(ArrayListSerializer).qf = function () {
    return this.jl_1;
  };
  protoOf(ArrayListSerializer).kl = function () {
    // Inline function 'kotlin.collections.arrayListOf' call
    return ArrayList_init_$Create$();
  };
  protoOf(ArrayListSerializer).ll = function (_this__u8e3s4) {
    return _this__u8e3s4.l();
  };
  protoOf(ArrayListSerializer).ml = function (_this__u8e3s4) {
    return this.ll(_this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ArrayListSerializer).nl = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(ArrayListSerializer).ol = function (_this__u8e3s4) {
    return this.nl(_this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ArrayListSerializer).pl = function (_this__u8e3s4) {
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : null;
    return tmp0_elvis_lhs == null ? ArrayList_init_$Create$_1(_this__u8e3s4) : tmp0_elvis_lhs;
  };
  protoOf(ArrayListSerializer).ql = function (_this__u8e3s4) {
    return this.pl((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, KtList) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ArrayListSerializer).rl = function (_this__u8e3s4, size) {
    return _this__u8e3s4.j5(size);
  };
  protoOf(ArrayListSerializer).sl = function (_this__u8e3s4, size) {
    return this.rl(_this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE(), size);
  };
  protoOf(ArrayListSerializer).tl = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.q4(index, element);
  };
  protoOf(ArrayListSerializer).ul = function (_this__u8e3s4, index, element) {
    var tmp = _this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE();
    return this.tl(tmp, index, (element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  function LinkedHashMapSerializer(kSerializer, vSerializer) {
    MapLikeSerializer.call(this, kSerializer, vSerializer);
    this.gm_1 = new LinkedHashMapClassDesc(kSerializer.qf(), vSerializer.qf());
  }
  protoOf(LinkedHashMapSerializer).qf = function () {
    return this.gm_1;
  };
  protoOf(LinkedHashMapSerializer).hm = function (_this__u8e3s4) {
    return _this__u8e3s4.l();
  };
  protoOf(LinkedHashMapSerializer).im = function (_this__u8e3s4) {
    return this.hm((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, KtMap) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).jm = function (_this__u8e3s4) {
    // Inline function 'kotlin.collections.iterator' call
    return _this__u8e3s4.b2().i();
  };
  protoOf(LinkedHashMapSerializer).km = function (_this__u8e3s4) {
    return this.jm((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, KtMap) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).kl = function () {
    return LinkedHashMap_init_$Create$();
  };
  protoOf(LinkedHashMapSerializer).lm = function (_this__u8e3s4) {
    return imul(_this__u8e3s4.l(), 2);
  };
  protoOf(LinkedHashMapSerializer).ml = function (_this__u8e3s4) {
    return this.lm(_this__u8e3s4 instanceof LinkedHashMap ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).mm = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(LinkedHashMapSerializer).ol = function (_this__u8e3s4) {
    return this.mm(_this__u8e3s4 instanceof LinkedHashMap ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).nm = function (_this__u8e3s4) {
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof LinkedHashMap ? _this__u8e3s4 : null;
    return tmp0_elvis_lhs == null ? LinkedHashMap_init_$Create$_1(_this__u8e3s4) : tmp0_elvis_lhs;
  };
  protoOf(LinkedHashMapSerializer).ql = function (_this__u8e3s4) {
    return this.nm((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, KtMap) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).om = function (_this__u8e3s4, size) {
  };
  protoOf(LinkedHashMapSerializer).sl = function (_this__u8e3s4, size) {
    return this.om(_this__u8e3s4 instanceof LinkedHashMap ? _this__u8e3s4 : THROW_CCE(), size);
  };
  function ReferenceArraySerializer(kClass, eSerializer) {
    CollectionLikeSerializer.call(this, eSerializer);
    this.um_1 = kClass;
    this.vm_1 = new ArrayClassDesc(eSerializer.qf());
  }
  protoOf(ReferenceArraySerializer).qf = function () {
    return this.vm_1;
  };
  protoOf(ReferenceArraySerializer).wm = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(ReferenceArraySerializer).im = function (_this__u8e3s4) {
    return this.wm((!(_this__u8e3s4 == null) ? isArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).xm = function (_this__u8e3s4) {
    return arrayIterator(_this__u8e3s4);
  };
  protoOf(ReferenceArraySerializer).km = function (_this__u8e3s4) {
    return this.xm((!(_this__u8e3s4 == null) ? isArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).kl = function () {
    // Inline function 'kotlin.collections.arrayListOf' call
    return ArrayList_init_$Create$();
  };
  protoOf(ReferenceArraySerializer).ym = function (_this__u8e3s4) {
    return _this__u8e3s4.l();
  };
  protoOf(ReferenceArraySerializer).ml = function (_this__u8e3s4) {
    return this.ym(_this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).zm = function (_this__u8e3s4) {
    return toNativeArrayImpl(_this__u8e3s4, this.um_1);
  };
  protoOf(ReferenceArraySerializer).ol = function (_this__u8e3s4) {
    return this.zm(_this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).an = function (_this__u8e3s4) {
    return ArrayList_init_$Create$_1(asList(_this__u8e3s4));
  };
  protoOf(ReferenceArraySerializer).ql = function (_this__u8e3s4) {
    return this.an((!(_this__u8e3s4 == null) ? isArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).bn = function (_this__u8e3s4, size) {
    return _this__u8e3s4.j5(size);
  };
  protoOf(ReferenceArraySerializer).sl = function (_this__u8e3s4, size) {
    return this.bn(_this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE(), size);
  };
  protoOf(ReferenceArraySerializer).cn = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.q4(index, element);
  };
  protoOf(ReferenceArraySerializer).ul = function (_this__u8e3s4, index, element) {
    var tmp = _this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE();
    return this.cn(tmp, index, (element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  function CollectionSerializer(element) {
    CollectionLikeSerializer.call(this, element);
  }
  protoOf(CollectionSerializer).wl = function (_this__u8e3s4) {
    return _this__u8e3s4.l();
  };
  protoOf(CollectionSerializer).im = function (_this__u8e3s4) {
    return this.wl((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, Collection) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(CollectionSerializer).xl = function (_this__u8e3s4) {
    return _this__u8e3s4.i();
  };
  protoOf(CollectionSerializer).km = function (_this__u8e3s4) {
    return this.xl((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, Collection) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  function MapLikeSerializer(keySerializer, valueSerializer) {
    AbstractCollectionSerializer.call(this);
    this.pm_1 = keySerializer;
    this.qm_1 = valueSerializer;
  }
  protoOf(MapLikeSerializer).rm = function (decoder, builder, startIndex, size) {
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
        this.sm(decoder, startIndex + index | 0, builder, false);
      }
       while (!(index === last));
  };
  protoOf(MapLikeSerializer).am = function (decoder, builder, startIndex, size) {
    return this.rm(decoder, (!(builder == null) ? isInterface(builder, KtMutableMap) : false) ? builder : THROW_CCE(), startIndex, size);
  };
  protoOf(MapLikeSerializer).sm = function (decoder, index, builder, checkIndex) {
    var key = decoder.dj(this.qf(), index, this.pm_1);
    var tmp;
    if (checkIndex) {
      // Inline function 'kotlin.also' call
      var this_0 = decoder.hj(this.qf());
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
      var tmp_2 = this.qm_1.qf().xg();
      tmp_1 = !(tmp_2 instanceof PrimitiveKind);
    } else {
      tmp_1 = false;
    }
    if (tmp_1) {
      tmp_0 = decoder.cj(this.qf(), vIndex, this.qm_1, getValue(builder, key));
    } else {
      tmp_0 = decoder.dj(this.qf(), vIndex, this.qm_1);
    }
    var value = tmp_0;
    // Inline function 'kotlin.collections.set' call
    builder.c2(key, value);
  };
  protoOf(MapLikeSerializer).bm = function (decoder, index, builder, checkIndex) {
    return this.sm(decoder, index, (!(builder == null) ? isInterface(builder, KtMutableMap) : false) ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(MapLikeSerializer).zl = function (encoder, value) {
    var size = this.im(value);
    // Inline function 'kotlinx.serialization.encoding.encodeCollection' call
    var descriptor = this.qf();
    var composite = encoder.mk(descriptor, size);
    // Inline function 'kotlinx.serialization.internal.MapLikeSerializer.serialize.<anonymous>' call
    var iterator = this.km(value);
    var index = 0;
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var tmp0_iterator = iterator;
    while (tmp0_iterator.j()) {
      var element = tmp0_iterator.k();
      // Inline function 'kotlinx.serialization.internal.MapLikeSerializer.serialize.<anonymous>.<anonymous>' call
      // Inline function 'kotlin.collections.component1' call
      var k = element.u1();
      // Inline function 'kotlin.collections.component2' call
      var v = element.v1();
      var tmp = this.qf();
      var tmp0 = index;
      index = tmp0 + 1 | 0;
      composite.hk(tmp, tmp0, this.pm_1, k);
      var tmp_0 = this.qf();
      var tmp1 = index;
      index = tmp1 + 1 | 0;
      composite.hk(tmp_0, tmp1, this.qm_1, v);
    }
    composite.ri(descriptor);
  };
  protoOf(MapLikeSerializer).rf = function (encoder, value) {
    return this.zl(encoder, (value == null ? true : !(value == null)) ? value : THROW_CCE());
  };
  function CollectionLikeSerializer(elementSerializer) {
    AbstractCollectionSerializer.call(this);
    this.yl_1 = elementSerializer;
  }
  protoOf(CollectionLikeSerializer).zl = function (encoder, value) {
    var size = this.im(value);
    // Inline function 'kotlinx.serialization.encoding.encodeCollection' call
    var descriptor = this.qf();
    var composite = encoder.mk(descriptor, size);
    // Inline function 'kotlinx.serialization.internal.CollectionLikeSerializer.serialize.<anonymous>' call
    var iterator = this.km(value);
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        composite.hk(this.qf(), index, this.yl_1, iterator.k());
      }
       while (inductionVariable < size);
    composite.ri(descriptor);
  };
  protoOf(CollectionLikeSerializer).rf = function (encoder, value) {
    return this.zl(encoder, (value == null ? true : !(value == null)) ? value : THROW_CCE());
  };
  protoOf(CollectionLikeSerializer).am = function (decoder, builder, startIndex, size) {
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
        this.bm(decoder, startIndex + index | 0, builder, false);
      }
       while (inductionVariable < size);
  };
  protoOf(CollectionLikeSerializer).bm = function (decoder, index, builder, checkIndex) {
    this.ul(builder, index, decoder.dj(this.qf(), index, this.yl_1));
  };
  function readSize($this, decoder, builder) {
    var size = decoder.ij($this.qf());
    $this.sl(builder, size);
    return size;
  }
  function AbstractCollectionSerializer() {
  }
  protoOf(AbstractCollectionSerializer).dm = function (decoder, previous) {
    var tmp1_elvis_lhs = previous == null ? null : this.ql(previous);
    var builder = tmp1_elvis_lhs == null ? this.kl() : tmp1_elvis_lhs;
    var startIndex = this.ml(builder);
    var compositeDecoder = decoder.qi(this.qf());
    if (compositeDecoder.gj()) {
      this.am(compositeDecoder, builder, startIndex, readSize(this, compositeDecoder, builder));
    } else {
      $l$loop: while (true) {
        var index = compositeDecoder.hj(this.qf());
        if (index === -1)
          break $l$loop;
        this.cm(compositeDecoder, startIndex + index | 0, builder);
      }
    }
    compositeDecoder.ri(this.qf());
    return this.ol(builder);
  };
  protoOf(AbstractCollectionSerializer).sf = function (decoder) {
    return this.dm(decoder, null);
  };
  protoOf(AbstractCollectionSerializer).cm = function (decoder, index, builder, checkIndex, $super) {
    checkIndex = checkIndex === VOID ? true : checkIndex;
    var tmp;
    if ($super === VOID) {
      this.bm(decoder, index, builder, checkIndex);
      tmp = Unit_instance;
    } else {
      tmp = $super.bm.call(this, decoder, index, builder, checkIndex);
    }
    return tmp;
  };
  function PrimitiveArraySerializer(primitiveSerializer) {
    CollectionLikeSerializer.call(this, primitiveSerializer);
    this.en_1 = new PrimitiveArrayDescriptor(primitiveSerializer.qf());
  }
  protoOf(PrimitiveArraySerializer).qf = function () {
    return this.en_1;
  };
  protoOf(PrimitiveArraySerializer).fn = function (_this__u8e3s4) {
    return _this__u8e3s4.gn();
  };
  protoOf(PrimitiveArraySerializer).ml = function (_this__u8e3s4) {
    return this.fn(_this__u8e3s4 instanceof PrimitiveArrayBuilder ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(PrimitiveArraySerializer).hn = function (_this__u8e3s4) {
    return _this__u8e3s4.in();
  };
  protoOf(PrimitiveArraySerializer).ol = function (_this__u8e3s4) {
    return this.hn(_this__u8e3s4 instanceof PrimitiveArrayBuilder ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(PrimitiveArraySerializer).jn = function (_this__u8e3s4, size) {
    return _this__u8e3s4.kn(size);
  };
  protoOf(PrimitiveArraySerializer).sl = function (_this__u8e3s4, size) {
    return this.jn(_this__u8e3s4 instanceof PrimitiveArrayBuilder ? _this__u8e3s4 : THROW_CCE(), size);
  };
  protoOf(PrimitiveArraySerializer).ln = function (_this__u8e3s4) {
    var message = 'This method lead to boxing and must not be used, use writeContents instead';
    throw IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(PrimitiveArraySerializer).km = function (_this__u8e3s4) {
    return this.ln((_this__u8e3s4 == null ? true : !(_this__u8e3s4 == null)) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(PrimitiveArraySerializer).mn = function (_this__u8e3s4, index, element) {
    var message = 'This method lead to boxing and must not be used, use Builder.append instead';
    throw IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(PrimitiveArraySerializer).ul = function (_this__u8e3s4, index, element) {
    var tmp = _this__u8e3s4 instanceof PrimitiveArrayBuilder ? _this__u8e3s4 : THROW_CCE();
    return this.mn(tmp, index, (element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  protoOf(PrimitiveArraySerializer).kl = function () {
    return this.ql(this.nn());
  };
  protoOf(PrimitiveArraySerializer).qn = function (encoder, value) {
    var size = this.im(value);
    // Inline function 'kotlinx.serialization.encoding.encodeCollection' call
    var descriptor = this.en_1;
    var composite = encoder.mk(descriptor, size);
    // Inline function 'kotlinx.serialization.internal.PrimitiveArraySerializer.serialize.<anonymous>' call
    this.pn(composite, value, size);
    composite.ri(descriptor);
  };
  protoOf(PrimitiveArraySerializer).rf = function (encoder, value) {
    return this.qn(encoder, (value == null ? true : !(value == null)) ? value : THROW_CCE());
  };
  protoOf(PrimitiveArraySerializer).zl = function (encoder, value) {
    return this.qn(encoder, (value == null ? true : !(value == null)) ? value : THROW_CCE());
  };
  protoOf(PrimitiveArraySerializer).sf = function (decoder) {
    return this.dm(decoder, null);
  };
  function PrimitiveArrayBuilder() {
  }
  protoOf(PrimitiveArrayBuilder).rn = function (requiredCapacity, $super) {
    requiredCapacity = requiredCapacity === VOID ? this.gn() + 1 | 0 : requiredCapacity;
    var tmp;
    if ($super === VOID) {
      this.kn(requiredCapacity);
      tmp = Unit_instance;
    } else {
      tmp = $super.kn.call(this, requiredCapacity);
    }
    return tmp;
  };
  function Companion() {
    Companion_instance = this;
    this.sn_1 = longArray(0);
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
    $this.wn_1[slot] = $this.wn_1[slot].x2((new Long(1, 0)).t2(offsetInSlot));
  }
  function nextUnmarkedHighIndex($this) {
    var inductionVariable = 0;
    var last = $this.wn_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var slot = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var slotOffset = imul(slot + 1 | 0, 64);
        var slotMarks = $this.wn_1[slot];
        while (!slotMarks.equals(new Long(-1, -1))) {
          var indexInSlot = countTrailingZeroBits(slotMarks.s2());
          slotMarks = slotMarks.x2((new Long(1, 0)).t2(indexInSlot));
          var index = slotOffset + indexInSlot | 0;
          if ($this.un_1($this.tn_1, index)) {
            $this.wn_1[slot] = slotMarks;
            return index;
          }
        }
        $this.wn_1[slot] = slotMarks;
      }
       while (inductionVariable <= last);
    return -1;
  }
  function ElementMarker(descriptor, readIfAbsent) {
    Companion_getInstance_6();
    this.tn_1 = descriptor;
    this.un_1 = readIfAbsent;
    var elementsCount = this.tn_1.zg();
    if (elementsCount <= 64) {
      var tmp = this;
      var tmp_0;
      if (elementsCount === 64) {
        tmp_0 = new Long(0, 0);
      } else {
        tmp_0 = (new Long(-1, -1)).t2(elementsCount);
      }
      tmp.vn_1 = tmp_0;
      this.wn_1 = Companion_getInstance_6().sn_1;
    } else {
      this.vn_1 = new Long(0, 0);
      this.wn_1 = prepareHighMarksArray(this, elementsCount);
    }
  }
  protoOf(ElementMarker).xn = function (index) {
    if (index < 64) {
      this.vn_1 = this.vn_1.x2((new Long(1, 0)).t2(index));
    } else {
      markHigh(this, index);
    }
  };
  protoOf(ElementMarker).yn = function () {
    var elementsCount = this.tn_1.zg();
    while (!this.vn_1.equals(new Long(-1, -1))) {
      var index = countTrailingZeroBits(this.vn_1.s2());
      this.vn_1 = this.vn_1.x2((new Long(1, 0)).t2(index));
      if (this.un_1(this.tn_1, index)) {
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
    var d = new EnumDescriptor(serialName, $this.zn_1.length);
    // Inline function 'kotlin.collections.forEach' call
    var indexedObject = $this.zn_1;
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var element = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlinx.serialization.internal.EnumSerializer.createUnmarkedDescriptor.<anonymous>' call
      d.oo(element.d2_1);
    }
    return d;
  }
  function EnumSerializer$descriptor$delegate$lambda(this$0, $serialName) {
    return function () {
      var tmp0_elvis_lhs = this$0.ao_1;
      return tmp0_elvis_lhs == null ? createUnmarkedDescriptor(this$0, $serialName) : tmp0_elvis_lhs;
    };
  }
  function EnumSerializer(serialName, values) {
    this.zn_1 = values;
    this.ao_1 = null;
    var tmp = this;
    tmp.bo_1 = lazy_0(EnumSerializer$descriptor$delegate$lambda(this, serialName));
  }
  protoOf(EnumSerializer).qf = function () {
    // Inline function 'kotlin.getValue' call
    var this_0 = this.bo_1;
    descriptor$factory_0();
    return this_0.v1();
  };
  protoOf(EnumSerializer).po = function (encoder, value) {
    var index = indexOf(this.zn_1, value);
    if (index === -1) {
      throw SerializationException_init_$Create$_0(toString(value) + ' is not a valid enum ' + this.qf().ng() + ', ' + ('must be one of ' + contentToString(this.zn_1)));
    }
    encoder.vj(this.qf(), index);
  };
  protoOf(EnumSerializer).rf = function (encoder, value) {
    return this.po(encoder, value instanceof Enum ? value : THROW_CCE());
  };
  protoOf(EnumSerializer).sf = function (decoder) {
    var index = decoder.mi(this.qf());
    if (!(0 <= index ? index <= (this.zn_1.length - 1 | 0) : false)) {
      throw SerializationException_init_$Create$_0('' + index + ' is not among valid ' + this.qf().ng() + ' enum values, ' + ('values size is ' + this.zn_1.length));
    }
    return this.zn_1[index];
  };
  protoOf(EnumSerializer).toString = function () {
    return 'kotlinx.serialization.internal.EnumSerializer<' + this.qf().ng() + '>';
  };
  function _get_elementDescriptors__y23q9p($this) {
    // Inline function 'kotlin.getValue' call
    var this_0 = $this.dp_1;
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
        tmp_1[tmp_2] = buildSerialDescriptor($name + '.' + this$0.bh(tmp_2), OBJECT_getInstance(), []);
        tmp = tmp + 1 | 0;
      }
      return tmp_1;
    };
  }
  function EnumDescriptor(name, elementsCount) {
    PluginGeneratedSerialDescriptor.call(this, name, VOID, elementsCount);
    this.cp_1 = ENUM_getInstance();
    var tmp = this;
    tmp.dp_1 = lazy_0(EnumDescriptor$elementDescriptors$delegate$lambda(elementsCount, name, this));
  }
  protoOf(EnumDescriptor).xg = function () {
    return this.cp_1;
  };
  protoOf(EnumDescriptor).eh = function (index) {
    return getChecked(_get_elementDescriptors__y23q9p(this), index);
  };
  protoOf(EnumDescriptor).equals = function (other) {
    if (this === other)
      return true;
    if (other == null)
      return false;
    if (!(!(other == null) ? isInterface(other, SerialDescriptor) : false))
      return false;
    if (!(other.xg() === ENUM_getInstance()))
      return false;
    if (!(this.ng() === other.ng()))
      return false;
    if (!equals(cachedSerialNames(this), cachedSerialNames(other)))
      return false;
    return true;
  };
  protoOf(EnumDescriptor).toString = function () {
    return joinToString(get_elementNames(this), ', ', this.ng() + '(', ')');
  };
  protoOf(EnumDescriptor).hashCode = function () {
    var result = getStringHashCode(this.ng());
    // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
    // Inline function 'kotlin.collections.fold' call
    var accumulator = 1;
    var tmp0_iterator = get_elementNames(this).i();
    while (tmp0_iterator.j()) {
      var element = tmp0_iterator.k();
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
  function descriptor$factory_0() {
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
    this.sp_1 = true;
  }
  protoOf(InlineClassDescriptor).yg = function () {
    return this.sp_1;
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
      if (!(this.ng() === other.ng())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      // Inline function 'kotlinx.serialization.internal.InlineClassDescriptor.equals.<anonymous>' call
      if (!(other.sp_1 && contentEquals(this.ep(), other.ep()))) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.zg() === other.zg())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      var inductionVariable = 0;
      var last = this.zg();
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(this.eh(index).ng() === other.eh(index).ng())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
          if (!equals(this.eh(index).xg(), other.eh(index).xg())) {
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
    this.tp_1 = $primitiveSerializer;
  }
  protoOf(InlinePrimitiveDescriptor$1).up = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [this.tp_1];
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
    this.wp_1 = EmptySerializersModule_0();
  }
  protoOf(NoOpEncoder).fj = function () {
    return this.wp_1;
  };
  protoOf(NoOpEncoder).kj = function (value) {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).lj = function () {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).mj = function (value) {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).nj = function (value) {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).oj = function (value) {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).pj = function (value) {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).qj = function (value) {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).rj = function (value) {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).sj = function (value) {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).tj = function (value) {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).uj = function (value) {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).vj = function (enumDescriptor, index) {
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
    this.xp_1 = OBJECT_getInstance();
    this.yp_1 = 'kotlin.Nothing';
  }
  protoOf(NothingSerialDescriptor).xg = function () {
    return this.xp_1;
  };
  protoOf(NothingSerialDescriptor).ng = function () {
    return this.yp_1;
  };
  protoOf(NothingSerialDescriptor).zg = function () {
    return 0;
  };
  protoOf(NothingSerialDescriptor).bh = function (index) {
    error(this);
  };
  protoOf(NothingSerialDescriptor).ch = function (name) {
    error(this);
  };
  protoOf(NothingSerialDescriptor).fh = function (index) {
    error(this);
  };
  protoOf(NothingSerialDescriptor).eh = function (index) {
    error(this);
  };
  protoOf(NothingSerialDescriptor).dh = function (index) {
    error(this);
  };
  protoOf(NothingSerialDescriptor).toString = function () {
    return 'NothingSerialDescriptor';
  };
  protoOf(NothingSerialDescriptor).equals = function (other) {
    return this === other;
  };
  protoOf(NothingSerialDescriptor).hashCode = function () {
    return getStringHashCode(this.yp_1) + imul(31, this.xp_1.hashCode()) | 0;
  };
  var NothingSerialDescriptor_instance;
  function NothingSerialDescriptor_getInstance() {
    if (NothingSerialDescriptor_instance == null)
      new NothingSerialDescriptor();
    return NothingSerialDescriptor_instance;
  }
  function NullableSerializer(serializer) {
    this.zp_1 = serializer;
    this.aq_1 = new SerialDescriptorForNullable(this.zp_1.qf());
  }
  protoOf(NullableSerializer).qf = function () {
    return this.aq_1;
  };
  protoOf(NullableSerializer).bq = function (encoder, value) {
    if (!(value == null)) {
      encoder.lk();
      encoder.ik(this.zp_1, value);
    } else {
      encoder.lj();
    }
  };
  protoOf(NullableSerializer).rf = function (encoder, value) {
    return this.bq(encoder, (value == null ? true : !(value == null)) ? value : THROW_CCE());
  };
  protoOf(NullableSerializer).sf = function (decoder) {
    return decoder.bi() ? decoder.pi(this.zp_1) : decoder.ci();
  };
  protoOf(NullableSerializer).equals = function (other) {
    if (this === other)
      return true;
    if (other == null || !getKClassFromExpression(this).equals(getKClassFromExpression(other)))
      return false;
    if (!(other instanceof NullableSerializer))
      THROW_CCE();
    if (!equals(this.zp_1, other.zp_1))
      return false;
    return true;
  };
  protoOf(NullableSerializer).hashCode = function () {
    return hashCode(this.zp_1);
  };
  function SerialDescriptorForNullable(original) {
    this.tg_1 = original;
    this.ug_1 = this.tg_1.ng() + '?';
    this.vg_1 = cachedSerialNames(this.tg_1);
  }
  protoOf(SerialDescriptorForNullable).ah = function () {
    return this.tg_1.ah();
  };
  protoOf(SerialDescriptorForNullable).zg = function () {
    return this.tg_1.zg();
  };
  protoOf(SerialDescriptorForNullable).yg = function () {
    return this.tg_1.yg();
  };
  protoOf(SerialDescriptorForNullable).xg = function () {
    return this.tg_1.xg();
  };
  protoOf(SerialDescriptorForNullable).dh = function (index) {
    return this.tg_1.dh(index);
  };
  protoOf(SerialDescriptorForNullable).eh = function (index) {
    return this.tg_1.eh(index);
  };
  protoOf(SerialDescriptorForNullable).ch = function (name) {
    return this.tg_1.ch(name);
  };
  protoOf(SerialDescriptorForNullable).bh = function (index) {
    return this.tg_1.bh(index);
  };
  protoOf(SerialDescriptorForNullable).fh = function (index) {
    return this.tg_1.fh(index);
  };
  protoOf(SerialDescriptorForNullable).ng = function () {
    return this.ug_1;
  };
  protoOf(SerialDescriptorForNullable).zh = function () {
    return this.vg_1;
  };
  protoOf(SerialDescriptorForNullable).rg = function () {
    return true;
  };
  protoOf(SerialDescriptorForNullable).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof SerialDescriptorForNullable))
      return false;
    if (!equals(this.tg_1, other.tg_1))
      return false;
    return true;
  };
  protoOf(SerialDescriptorForNullable).toString = function () {
    return toString(this.tg_1) + '?';
  };
  protoOf(SerialDescriptorForNullable).hashCode = function () {
    return imul(hashCode(this.tg_1), 31);
  };
  function ObjectSerializer$descriptor$delegate$lambda$lambda(this$0) {
    return function ($this$buildSerialDescriptor) {
      $this$buildSerialDescriptor.dg_1 = this$0.dq_1;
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
    this.cq_1 = objectInstance;
    this.dq_1 = emptyList();
    var tmp = this;
    var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    tmp.eq_1 = lazy(tmp_0, ObjectSerializer$descriptor$delegate$lambda(serialName, this));
  }
  protoOf(ObjectSerializer).qf = function () {
    // Inline function 'kotlin.getValue' call
    var this_0 = this.eq_1;
    descriptor$factory_1();
    return this_0.v1();
  };
  protoOf(ObjectSerializer).pg = function (encoder, value) {
    encoder.qi(this.qf()).ri(this.qf());
  };
  protoOf(ObjectSerializer).rf = function (encoder, value) {
    return this.pg(encoder, !(value == null) ? value : THROW_CCE());
  };
  protoOf(ObjectSerializer).sf = function (decoder) {
    // Inline function 'kotlinx.serialization.encoding.decodeStructure' call
    var descriptor = this.qf();
    var composite = decoder.qi(descriptor);
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlinx.serialization.internal.ObjectSerializer.deserialize.<anonymous>' call
      if (composite.gj()) {
        tmp$ret$0 = Unit_instance;
        break $l$block_0;
      }
      var index = composite.hj(this.qf());
      if (index === -1) {
        tmp$ret$0 = Unit_instance;
        break $l$block_0;
      } else
        throw SerializationException_init_$Create$_0('Unexpected index ' + index);
    }
    var result = tmp$ret$0;
    composite.ri(descriptor);
    return this.cq_1;
  };
  function descriptor$factory_1() {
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
      return _this__u8e3s4.zh();
    var result = HashSet_init_$Create$_0(_this__u8e3s4.zg());
    var inductionVariable = 0;
    var last = _this__u8e3s4.zg();
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.plusAssign' call
        var element = _this__u8e3s4.bh(i);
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
          var element = descriptor.bh(i);
          missingFields.d(element);
        }
        missingFieldsBits = missingFieldsBits >>> 1 | 0;
      }
       while (inductionVariable < 32);
    throw MissingFieldException_init_$Create$(missingFields, descriptor.ng());
  }
  function _get_childSerializers__7vnyfa($this) {
    // Inline function 'kotlin.getValue' call
    var this_0 = $this.lo_1;
    childSerializers$factory();
    return this_0.v1();
  }
  function _get__hashCode__tgwhef_0($this) {
    // Inline function 'kotlin.getValue' call
    var this_0 = $this.no_1;
    _hashCode$factory_0();
    return this_0.v1();
  }
  function buildIndices($this) {
    var indices = HashMap_init_$Create$();
    var inductionVariable = 0;
    var last = $this.go_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.set' call
        var key = $this.go_1[i];
        indices.c2(key, i);
      }
       while (inductionVariable <= last);
    return indices;
  }
  function PluginGeneratedSerialDescriptor$childSerializers$delegate$lambda(this$0) {
    return function () {
      var tmp0_safe_receiver = this$0.do_1;
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.up();
      return tmp1_elvis_lhs == null ? get_EMPTY_SERIALIZER_ARRAY() : tmp1_elvis_lhs;
    };
  }
  function PluginGeneratedSerialDescriptor$typeParameterDescriptors$delegate$lambda(this$0) {
    return function () {
      var tmp0_safe_receiver = this$0.do_1;
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.vp();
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
      return hashCodeImpl(this$0, this$0.ep());
    };
  }
  function PluginGeneratedSerialDescriptor$toString$lambda(this$0) {
    return function (i) {
      return this$0.bh(i) + ': ' + this$0.eh(i).ng();
    };
  }
  function PluginGeneratedSerialDescriptor(serialName, generatedSerializer, elementsCount) {
    generatedSerializer = generatedSerializer === VOID ? null : generatedSerializer;
    this.co_1 = serialName;
    this.do_1 = generatedSerializer;
    this.eo_1 = elementsCount;
    this.fo_1 = -1;
    var tmp = this;
    var tmp_0 = 0;
    var tmp_1 = this.eo_1;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_2 = fillArrayVal(Array(tmp_1), null);
    while (tmp_0 < tmp_1) {
      tmp_2[tmp_0] = '[UNINITIALIZED]';
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.go_1 = tmp_2;
    var tmp_3 = this;
    // Inline function 'kotlin.arrayOfNulls' call
    var size = this.eo_1;
    tmp_3.ho_1 = fillArrayVal(Array(size), null);
    this.io_1 = null;
    this.jo_1 = booleanArray(this.eo_1);
    this.ko_1 = emptyMap();
    var tmp_4 = this;
    var tmp_5 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    tmp_4.lo_1 = lazy(tmp_5, PluginGeneratedSerialDescriptor$childSerializers$delegate$lambda(this));
    var tmp_6 = this;
    var tmp_7 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    tmp_6.mo_1 = lazy(tmp_7, PluginGeneratedSerialDescriptor$typeParameterDescriptors$delegate$lambda(this));
    var tmp_8 = this;
    var tmp_9 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    tmp_8.no_1 = lazy(tmp_9, PluginGeneratedSerialDescriptor$_hashCode$delegate$lambda(this));
  }
  protoOf(PluginGeneratedSerialDescriptor).ng = function () {
    return this.co_1;
  };
  protoOf(PluginGeneratedSerialDescriptor).zg = function () {
    return this.eo_1;
  };
  protoOf(PluginGeneratedSerialDescriptor).xg = function () {
    return CLASS_getInstance();
  };
  protoOf(PluginGeneratedSerialDescriptor).ah = function () {
    var tmp0_elvis_lhs = this.io_1;
    return tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
  };
  protoOf(PluginGeneratedSerialDescriptor).zh = function () {
    return this.ko_1.z1();
  };
  protoOf(PluginGeneratedSerialDescriptor).ep = function () {
    // Inline function 'kotlin.getValue' call
    var this_0 = this.mo_1;
    typeParameterDescriptors$factory();
    return this_0.v1();
  };
  protoOf(PluginGeneratedSerialDescriptor).fp = function (name, isOptional) {
    this.fo_1 = this.fo_1 + 1 | 0;
    this.go_1[this.fo_1] = name;
    this.jo_1[this.fo_1] = isOptional;
    this.ho_1[this.fo_1] = null;
    if (this.fo_1 === (this.eo_1 - 1 | 0)) {
      this.ko_1 = buildIndices(this);
    }
  };
  protoOf(PluginGeneratedSerialDescriptor).oo = function (name, isOptional, $super) {
    isOptional = isOptional === VOID ? false : isOptional;
    var tmp;
    if ($super === VOID) {
      this.fp(name, isOptional);
      tmp = Unit_instance;
    } else {
      tmp = $super.fp.call(this, name, isOptional);
    }
    return tmp;
  };
  protoOf(PluginGeneratedSerialDescriptor).eh = function (index) {
    return getChecked(_get_childSerializers__7vnyfa(this), index).qf();
  };
  protoOf(PluginGeneratedSerialDescriptor).fh = function (index) {
    return getChecked_0(this.jo_1, index);
  };
  protoOf(PluginGeneratedSerialDescriptor).dh = function (index) {
    var tmp0_elvis_lhs = getChecked(this.ho_1, index);
    return tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
  };
  protoOf(PluginGeneratedSerialDescriptor).bh = function (index) {
    return getChecked(this.go_1, index);
  };
  protoOf(PluginGeneratedSerialDescriptor).ch = function (name) {
    var tmp0_elvis_lhs = this.ko_1.y1(name);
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
      if (!(this.ng() === other.ng())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      // Inline function 'kotlinx.serialization.internal.PluginGeneratedSerialDescriptor.equals.<anonymous>' call
      if (!contentEquals(this.ep(), other.ep())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.zg() === other.zg())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      var inductionVariable = 0;
      var last = this.zg();
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(this.eh(index).ng() === other.eh(index).ng())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
          if (!equals(this.eh(index).xg(), other.eh(index).xg())) {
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
    var tmp = until(0, this.eo_1);
    var tmp_0 = this.ng() + '(';
    return joinToString(tmp, ', ', tmp_0, ')', VOID, VOID, PluginGeneratedSerialDescriptor$toString$lambda(this));
  };
  function hashCodeImpl(_this__u8e3s4, typeParams) {
    var result = getStringHashCode(_this__u8e3s4.ng());
    result = imul(31, result) + contentHashCode(typeParams) | 0;
    var elementDescriptors = get_elementDescriptors(_this__u8e3s4);
    // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
    // Inline function 'kotlin.collections.fold' call
    var accumulator = 1;
    var tmp0_iterator = elementDescriptors.i();
    while (tmp0_iterator.j()) {
      var element = tmp0_iterator.k();
      // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy.<anonymous>' call
      var hash = accumulator;
      var tmp = imul(31, hash);
      // Inline function 'kotlin.hashCode' call
      // Inline function 'kotlinx.serialization.internal.hashCodeImpl.<anonymous>' call
      var tmp0_safe_receiver = element.ng();
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
      accumulator = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    var namesHash = accumulator;
    // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
    // Inline function 'kotlin.collections.fold' call
    var accumulator_0 = 1;
    var tmp0_iterator_0 = elementDescriptors.i();
    while (tmp0_iterator_0.j()) {
      var element_0 = tmp0_iterator_0.k();
      // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy.<anonymous>' call
      var hash_0 = accumulator_0;
      var tmp_0 = imul(31, hash_0);
      // Inline function 'kotlin.hashCode' call
      // Inline function 'kotlinx.serialization.internal.hashCodeImpl.<anonymous>' call
      var tmp0_safe_receiver_0 = element_0.xg();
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
      return receiver.ep();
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
  protoOf(CharArraySerializer_0).hq = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(CharArraySerializer_0).im = function (_this__u8e3s4) {
    return this.hq((!(_this__u8e3s4 == null) ? isCharArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(CharArraySerializer_0).iq = function (_this__u8e3s4) {
    return new CharArrayBuilder(_this__u8e3s4);
  };
  protoOf(CharArraySerializer_0).ql = function (_this__u8e3s4) {
    return this.iq((!(_this__u8e3s4 == null) ? isCharArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(CharArraySerializer_0).nn = function () {
    return charArray(0);
  };
  protoOf(CharArraySerializer_0).jq = function (decoder, index, builder, checkIndex) {
    builder.mq(decoder.zi(this.en_1, index));
  };
  protoOf(CharArraySerializer_0).bm = function (decoder, index, builder, checkIndex) {
    return this.jq(decoder, index, builder instanceof CharArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(CharArraySerializer_0).on = function (decoder, index, builder, checkIndex) {
    return this.jq(decoder, index, builder instanceof CharArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(CharArraySerializer_0).nq = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.ek(this.en_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(CharArraySerializer_0).pn = function (encoder, content, size) {
    return this.nq(encoder, (!(content == null) ? isCharArray(content) : false) ? content : THROW_CCE(), size);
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
  protoOf(DoubleArraySerializer_0).qq = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(DoubleArraySerializer_0).im = function (_this__u8e3s4) {
    return this.qq((!(_this__u8e3s4 == null) ? isDoubleArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(DoubleArraySerializer_0).rq = function (_this__u8e3s4) {
    return new DoubleArrayBuilder(_this__u8e3s4);
  };
  protoOf(DoubleArraySerializer_0).ql = function (_this__u8e3s4) {
    return this.rq((!(_this__u8e3s4 == null) ? isDoubleArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(DoubleArraySerializer_0).nn = function () {
    return new Float64Array(0);
  };
  protoOf(DoubleArraySerializer_0).sq = function (decoder, index, builder, checkIndex) {
    builder.vq(decoder.yi(this.en_1, index));
  };
  protoOf(DoubleArraySerializer_0).bm = function (decoder, index, builder, checkIndex) {
    return this.sq(decoder, index, builder instanceof DoubleArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(DoubleArraySerializer_0).on = function (decoder, index, builder, checkIndex) {
    return this.sq(decoder, index, builder instanceof DoubleArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(DoubleArraySerializer_0).wq = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.dk(this.en_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(DoubleArraySerializer_0).pn = function (encoder, content, size) {
    return this.wq(encoder, (!(content == null) ? isDoubleArray(content) : false) ? content : THROW_CCE(), size);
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
  protoOf(FloatArraySerializer_0).zq = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(FloatArraySerializer_0).im = function (_this__u8e3s4) {
    return this.zq((!(_this__u8e3s4 == null) ? isFloatArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(FloatArraySerializer_0).ar = function (_this__u8e3s4) {
    return new FloatArrayBuilder(_this__u8e3s4);
  };
  protoOf(FloatArraySerializer_0).ql = function (_this__u8e3s4) {
    return this.ar((!(_this__u8e3s4 == null) ? isFloatArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(FloatArraySerializer_0).nn = function () {
    return new Float32Array(0);
  };
  protoOf(FloatArraySerializer_0).br = function (decoder, index, builder, checkIndex) {
    builder.er(decoder.xi(this.en_1, index));
  };
  protoOf(FloatArraySerializer_0).bm = function (decoder, index, builder, checkIndex) {
    return this.br(decoder, index, builder instanceof FloatArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(FloatArraySerializer_0).on = function (decoder, index, builder, checkIndex) {
    return this.br(decoder, index, builder instanceof FloatArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(FloatArraySerializer_0).fr = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.ck(this.en_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(FloatArraySerializer_0).pn = function (encoder, content, size) {
    return this.fr(encoder, (!(content == null) ? isFloatArray(content) : false) ? content : THROW_CCE(), size);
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
  protoOf(LongArraySerializer_0).ir = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(LongArraySerializer_0).im = function (_this__u8e3s4) {
    return this.ir((!(_this__u8e3s4 == null) ? isLongArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(LongArraySerializer_0).jr = function (_this__u8e3s4) {
    return new LongArrayBuilder(_this__u8e3s4);
  };
  protoOf(LongArraySerializer_0).ql = function (_this__u8e3s4) {
    return this.jr((!(_this__u8e3s4 == null) ? isLongArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(LongArraySerializer_0).nn = function () {
    return longArray(0);
  };
  protoOf(LongArraySerializer_0).kr = function (decoder, index, builder, checkIndex) {
    builder.nr(decoder.wi(this.en_1, index));
  };
  protoOf(LongArraySerializer_0).bm = function (decoder, index, builder, checkIndex) {
    return this.kr(decoder, index, builder instanceof LongArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(LongArraySerializer_0).on = function (decoder, index, builder, checkIndex) {
    return this.kr(decoder, index, builder instanceof LongArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(LongArraySerializer_0).or = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.bk(this.en_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(LongArraySerializer_0).pn = function (encoder, content, size) {
    return this.or(encoder, (!(content == null) ? isLongArray(content) : false) ? content : THROW_CCE(), size);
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
  protoOf(ULongArraySerializer_0).rr = function (_this__u8e3s4) {
    return _ULongArray___get_size__impl__ju6dtr(_this__u8e3s4);
  };
  protoOf(ULongArraySerializer_0).im = function (_this__u8e3s4) {
    return this.rr(_this__u8e3s4 instanceof ULongArray ? _this__u8e3s4.df_1 : THROW_CCE());
  };
  protoOf(ULongArraySerializer_0).sr = function (_this__u8e3s4) {
    return new ULongArrayBuilder(_this__u8e3s4);
  };
  protoOf(ULongArraySerializer_0).ql = function (_this__u8e3s4) {
    return this.sr(_this__u8e3s4 instanceof ULongArray ? _this__u8e3s4.df_1 : THROW_CCE());
  };
  protoOf(ULongArraySerializer_0).tr = function () {
    return _ULongArray___init__impl__twm1l3(0);
  };
  protoOf(ULongArraySerializer_0).nn = function () {
    return new ULongArray(this.tr());
  };
  protoOf(ULongArraySerializer_0).ur = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toULong' call
    var this_0 = decoder.bj(this.en_1, index).hi();
    var tmp$ret$0 = _ULong___init__impl__c78o9k(this_0);
    builder.xr(tmp$ret$0);
  };
  protoOf(ULongArraySerializer_0).bm = function (decoder, index, builder, checkIndex) {
    return this.ur(decoder, index, builder instanceof ULongArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(ULongArraySerializer_0).on = function (decoder, index, builder, checkIndex) {
    return this.ur(decoder, index, builder instanceof ULongArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(ULongArraySerializer_0).yr = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = encoder.gk(this.en_1, i);
        // Inline function 'kotlin.ULong.toLong' call
        var this_0 = ULongArray__get_impl_pr71q9(content, i);
        var tmp$ret$0 = _ULong___get_data__impl__fggpzb(this_0);
        tmp.qj(tmp$ret$0);
      }
       while (inductionVariable < size);
  };
  protoOf(ULongArraySerializer_0).pn = function (encoder, content, size) {
    return this.yr(encoder, content instanceof ULongArray ? content.df_1 : THROW_CCE(), size);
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
  protoOf(IntArraySerializer_0).bs = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(IntArraySerializer_0).im = function (_this__u8e3s4) {
    return this.bs((!(_this__u8e3s4 == null) ? isIntArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(IntArraySerializer_0).cs = function (_this__u8e3s4) {
    return new IntArrayBuilder(_this__u8e3s4);
  };
  protoOf(IntArraySerializer_0).ql = function (_this__u8e3s4) {
    return this.cs((!(_this__u8e3s4 == null) ? isIntArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(IntArraySerializer_0).nn = function () {
    return new Int32Array(0);
  };
  protoOf(IntArraySerializer_0).ds = function (decoder, index, builder, checkIndex) {
    builder.gs(decoder.vi(this.en_1, index));
  };
  protoOf(IntArraySerializer_0).bm = function (decoder, index, builder, checkIndex) {
    return this.ds(decoder, index, builder instanceof IntArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(IntArraySerializer_0).on = function (decoder, index, builder, checkIndex) {
    return this.ds(decoder, index, builder instanceof IntArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(IntArraySerializer_0).hs = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.ak(this.en_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(IntArraySerializer_0).pn = function (encoder, content, size) {
    return this.hs(encoder, (!(content == null) ? isIntArray(content) : false) ? content : THROW_CCE(), size);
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
  protoOf(UIntArraySerializer_0).ks = function (_this__u8e3s4) {
    return _UIntArray___get_size__impl__r6l8ci(_this__u8e3s4);
  };
  protoOf(UIntArraySerializer_0).im = function (_this__u8e3s4) {
    return this.ks(_this__u8e3s4 instanceof UIntArray ? _this__u8e3s4.se_1 : THROW_CCE());
  };
  protoOf(UIntArraySerializer_0).ls = function (_this__u8e3s4) {
    return new UIntArrayBuilder(_this__u8e3s4);
  };
  protoOf(UIntArraySerializer_0).ql = function (_this__u8e3s4) {
    return this.ls(_this__u8e3s4 instanceof UIntArray ? _this__u8e3s4.se_1 : THROW_CCE());
  };
  protoOf(UIntArraySerializer_0).ms = function () {
    return _UIntArray___init__impl__ghjpc6(0);
  };
  protoOf(UIntArraySerializer_0).nn = function () {
    return new UIntArray(this.ms());
  };
  protoOf(UIntArraySerializer_0).ns = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toUInt' call
    var this_0 = decoder.bj(this.en_1, index).gi();
    var tmp$ret$0 = _UInt___init__impl__l7qpdl(this_0);
    builder.qs(tmp$ret$0);
  };
  protoOf(UIntArraySerializer_0).bm = function (decoder, index, builder, checkIndex) {
    return this.ns(decoder, index, builder instanceof UIntArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(UIntArraySerializer_0).on = function (decoder, index, builder, checkIndex) {
    return this.ns(decoder, index, builder instanceof UIntArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(UIntArraySerializer_0).rs = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = encoder.gk(this.en_1, i);
        // Inline function 'kotlin.UInt.toInt' call
        var this_0 = UIntArray__get_impl_gp5kza(content, i);
        var tmp$ret$0 = _UInt___get_data__impl__f0vqqw(this_0);
        tmp.pj(tmp$ret$0);
      }
       while (inductionVariable < size);
  };
  protoOf(UIntArraySerializer_0).pn = function (encoder, content, size) {
    return this.rs(encoder, content instanceof UIntArray ? content.se_1 : THROW_CCE(), size);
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
  protoOf(ShortArraySerializer_0).us = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(ShortArraySerializer_0).im = function (_this__u8e3s4) {
    return this.us((!(_this__u8e3s4 == null) ? isShortArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ShortArraySerializer_0).vs = function (_this__u8e3s4) {
    return new ShortArrayBuilder(_this__u8e3s4);
  };
  protoOf(ShortArraySerializer_0).ql = function (_this__u8e3s4) {
    return this.vs((!(_this__u8e3s4 == null) ? isShortArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ShortArraySerializer_0).nn = function () {
    return new Int16Array(0);
  };
  protoOf(ShortArraySerializer_0).ws = function (decoder, index, builder, checkIndex) {
    builder.zs(decoder.ui(this.en_1, index));
  };
  protoOf(ShortArraySerializer_0).bm = function (decoder, index, builder, checkIndex) {
    return this.ws(decoder, index, builder instanceof ShortArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(ShortArraySerializer_0).on = function (decoder, index, builder, checkIndex) {
    return this.ws(decoder, index, builder instanceof ShortArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(ShortArraySerializer_0).at = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.zj(this.en_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(ShortArraySerializer_0).pn = function (encoder, content, size) {
    return this.at(encoder, (!(content == null) ? isShortArray(content) : false) ? content : THROW_CCE(), size);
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
  protoOf(UShortArraySerializer_0).dt = function (_this__u8e3s4) {
    return _UShortArray___get_size__impl__jqto1b(_this__u8e3s4);
  };
  protoOf(UShortArraySerializer_0).im = function (_this__u8e3s4) {
    return this.dt(_this__u8e3s4 instanceof UShortArray ? _this__u8e3s4.of_1 : THROW_CCE());
  };
  protoOf(UShortArraySerializer_0).et = function (_this__u8e3s4) {
    return new UShortArrayBuilder(_this__u8e3s4);
  };
  protoOf(UShortArraySerializer_0).ql = function (_this__u8e3s4) {
    return this.et(_this__u8e3s4 instanceof UShortArray ? _this__u8e3s4.of_1 : THROW_CCE());
  };
  protoOf(UShortArraySerializer_0).ft = function () {
    return _UShortArray___init__impl__9b26ef(0);
  };
  protoOf(UShortArraySerializer_0).nn = function () {
    return new UShortArray(this.ft());
  };
  protoOf(UShortArraySerializer_0).gt = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toUShort' call
    var this_0 = decoder.bj(this.en_1, index).fi();
    var tmp$ret$0 = _UShort___init__impl__jigrne(this_0);
    builder.jt(tmp$ret$0);
  };
  protoOf(UShortArraySerializer_0).bm = function (decoder, index, builder, checkIndex) {
    return this.gt(decoder, index, builder instanceof UShortArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(UShortArraySerializer_0).on = function (decoder, index, builder, checkIndex) {
    return this.gt(decoder, index, builder instanceof UShortArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(UShortArraySerializer_0).kt = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = encoder.gk(this.en_1, i);
        // Inline function 'kotlin.UShort.toShort' call
        var this_0 = UShortArray__get_impl_fnbhmx(content, i);
        var tmp$ret$0 = _UShort___get_data__impl__g0245(this_0);
        tmp.oj(tmp$ret$0);
      }
       while (inductionVariable < size);
  };
  protoOf(UShortArraySerializer_0).pn = function (encoder, content, size) {
    return this.kt(encoder, content instanceof UShortArray ? content.of_1 : THROW_CCE(), size);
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
  protoOf(ByteArraySerializer_0).nt = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(ByteArraySerializer_0).im = function (_this__u8e3s4) {
    return this.nt((!(_this__u8e3s4 == null) ? isByteArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ByteArraySerializer_0).ot = function (_this__u8e3s4) {
    return new ByteArrayBuilder(_this__u8e3s4);
  };
  protoOf(ByteArraySerializer_0).ql = function (_this__u8e3s4) {
    return this.ot((!(_this__u8e3s4 == null) ? isByteArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ByteArraySerializer_0).nn = function () {
    return new Int8Array(0);
  };
  protoOf(ByteArraySerializer_0).pt = function (decoder, index, builder, checkIndex) {
    builder.st(decoder.ti(this.en_1, index));
  };
  protoOf(ByteArraySerializer_0).bm = function (decoder, index, builder, checkIndex) {
    return this.pt(decoder, index, builder instanceof ByteArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(ByteArraySerializer_0).on = function (decoder, index, builder, checkIndex) {
    return this.pt(decoder, index, builder instanceof ByteArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(ByteArraySerializer_0).tt = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.yj(this.en_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(ByteArraySerializer_0).pn = function (encoder, content, size) {
    return this.tt(encoder, (!(content == null) ? isByteArray(content) : false) ? content : THROW_CCE(), size);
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
  protoOf(UByteArraySerializer_0).wt = function (_this__u8e3s4) {
    return _UByteArray___get_size__impl__h6pkdv(_this__u8e3s4);
  };
  protoOf(UByteArraySerializer_0).im = function (_this__u8e3s4) {
    return this.wt(_this__u8e3s4 instanceof UByteArray ? _this__u8e3s4.he_1 : THROW_CCE());
  };
  protoOf(UByteArraySerializer_0).xt = function (_this__u8e3s4) {
    return new UByteArrayBuilder(_this__u8e3s4);
  };
  protoOf(UByteArraySerializer_0).ql = function (_this__u8e3s4) {
    return this.xt(_this__u8e3s4 instanceof UByteArray ? _this__u8e3s4.he_1 : THROW_CCE());
  };
  protoOf(UByteArraySerializer_0).yt = function () {
    return _UByteArray___init__impl__ip4y9n(0);
  };
  protoOf(UByteArraySerializer_0).nn = function () {
    return new UByteArray(this.yt());
  };
  protoOf(UByteArraySerializer_0).zt = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toUByte' call
    var this_0 = decoder.bj(this.en_1, index).ei();
    var tmp$ret$0 = _UByte___init__impl__g9hnc4(this_0);
    builder.cu(tmp$ret$0);
  };
  protoOf(UByteArraySerializer_0).bm = function (decoder, index, builder, checkIndex) {
    return this.zt(decoder, index, builder instanceof UByteArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(UByteArraySerializer_0).on = function (decoder, index, builder, checkIndex) {
    return this.zt(decoder, index, builder instanceof UByteArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(UByteArraySerializer_0).du = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = encoder.gk(this.en_1, i);
        // Inline function 'kotlin.UByte.toByte' call
        var this_0 = UByteArray__get_impl_t5f3hv(content, i);
        var tmp$ret$0 = _UByte___get_data__impl__jof9qr(this_0);
        tmp.nj(tmp$ret$0);
      }
       while (inductionVariable < size);
  };
  protoOf(UByteArraySerializer_0).pn = function (encoder, content, size) {
    return this.du(encoder, content instanceof UByteArray ? content.he_1 : THROW_CCE(), size);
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
  protoOf(BooleanArraySerializer_0).gu = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(BooleanArraySerializer_0).im = function (_this__u8e3s4) {
    return this.gu((!(_this__u8e3s4 == null) ? isBooleanArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(BooleanArraySerializer_0).hu = function (_this__u8e3s4) {
    return new BooleanArrayBuilder(_this__u8e3s4);
  };
  protoOf(BooleanArraySerializer_0).ql = function (_this__u8e3s4) {
    return this.hu((!(_this__u8e3s4 == null) ? isBooleanArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(BooleanArraySerializer_0).nn = function () {
    return booleanArray(0);
  };
  protoOf(BooleanArraySerializer_0).iu = function (decoder, index, builder, checkIndex) {
    builder.lu(decoder.si(this.en_1, index));
  };
  protoOf(BooleanArraySerializer_0).bm = function (decoder, index, builder, checkIndex) {
    return this.iu(decoder, index, builder instanceof BooleanArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(BooleanArraySerializer_0).on = function (decoder, index, builder, checkIndex) {
    return this.iu(decoder, index, builder instanceof BooleanArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(BooleanArraySerializer_0).mu = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.xj(this.en_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(BooleanArraySerializer_0).pn = function (encoder, content, size) {
    return this.mu(encoder, (!(content == null) ? isBooleanArray(content) : false) ? content : THROW_CCE(), size);
  };
  var BooleanArraySerializer_instance;
  function BooleanArraySerializer_getInstance() {
    if (BooleanArraySerializer_instance == null)
      new BooleanArraySerializer_0();
    return BooleanArraySerializer_instance;
  }
  function CharArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.kq_1 = bufferWithData;
    this.lq_1 = bufferWithData.length;
    this.kn(10);
  }
  protoOf(CharArrayBuilder).gn = function () {
    return this.lq_1;
  };
  protoOf(CharArrayBuilder).kn = function (requiredCapacity) {
    if (this.kq_1.length < requiredCapacity)
      this.kq_1 = copyOf(this.kq_1, coerceAtLeast(requiredCapacity, imul(this.kq_1.length, 2)));
  };
  protoOf(CharArrayBuilder).mq = function (c) {
    this.rn();
    var tmp = this.kq_1;
    var tmp1 = this.lq_1;
    this.lq_1 = tmp1 + 1 | 0;
    tmp[tmp1] = c;
  };
  protoOf(CharArrayBuilder).in = function () {
    return copyOf(this.kq_1, this.lq_1);
  };
  function DoubleArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.tq_1 = bufferWithData;
    this.uq_1 = bufferWithData.length;
    this.kn(10);
  }
  protoOf(DoubleArrayBuilder).gn = function () {
    return this.uq_1;
  };
  protoOf(DoubleArrayBuilder).kn = function (requiredCapacity) {
    if (this.tq_1.length < requiredCapacity)
      this.tq_1 = copyOf_0(this.tq_1, coerceAtLeast(requiredCapacity, imul(this.tq_1.length, 2)));
  };
  protoOf(DoubleArrayBuilder).vq = function (c) {
    this.rn();
    var tmp = this.tq_1;
    var tmp1 = this.uq_1;
    this.uq_1 = tmp1 + 1 | 0;
    tmp[tmp1] = c;
  };
  protoOf(DoubleArrayBuilder).in = function () {
    return copyOf_0(this.tq_1, this.uq_1);
  };
  function FloatArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.cr_1 = bufferWithData;
    this.dr_1 = bufferWithData.length;
    this.kn(10);
  }
  protoOf(FloatArrayBuilder).gn = function () {
    return this.dr_1;
  };
  protoOf(FloatArrayBuilder).kn = function (requiredCapacity) {
    if (this.cr_1.length < requiredCapacity)
      this.cr_1 = copyOf_1(this.cr_1, coerceAtLeast(requiredCapacity, imul(this.cr_1.length, 2)));
  };
  protoOf(FloatArrayBuilder).er = function (c) {
    this.rn();
    var tmp = this.cr_1;
    var tmp1 = this.dr_1;
    this.dr_1 = tmp1 + 1 | 0;
    tmp[tmp1] = c;
  };
  protoOf(FloatArrayBuilder).in = function () {
    return copyOf_1(this.cr_1, this.dr_1);
  };
  function LongArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.lr_1 = bufferWithData;
    this.mr_1 = bufferWithData.length;
    this.kn(10);
  }
  protoOf(LongArrayBuilder).gn = function () {
    return this.mr_1;
  };
  protoOf(LongArrayBuilder).kn = function (requiredCapacity) {
    if (this.lr_1.length < requiredCapacity)
      this.lr_1 = copyOf_2(this.lr_1, coerceAtLeast(requiredCapacity, imul(this.lr_1.length, 2)));
  };
  protoOf(LongArrayBuilder).nr = function (c) {
    this.rn();
    var tmp = this.lr_1;
    var tmp1 = this.mr_1;
    this.mr_1 = tmp1 + 1 | 0;
    tmp[tmp1] = c;
  };
  protoOf(LongArrayBuilder).in = function () {
    return copyOf_2(this.lr_1, this.mr_1);
  };
  function ULongArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.vr_1 = bufferWithData;
    this.wr_1 = _ULongArray___get_size__impl__ju6dtr(bufferWithData);
    this.kn(10);
  }
  protoOf(ULongArrayBuilder).gn = function () {
    return this.wr_1;
  };
  protoOf(ULongArrayBuilder).kn = function (requiredCapacity) {
    if (_ULongArray___get_size__impl__ju6dtr(this.vr_1) < requiredCapacity) {
      var tmp = this;
      // Inline function 'kotlin.collections.copyOf' call
      var this_0 = this.vr_1;
      var newSize = coerceAtLeast(requiredCapacity, imul(_ULongArray___get_size__impl__ju6dtr(this.vr_1), 2));
      tmp.vr_1 = _ULongArray___init__impl__twm1l3_0(copyOf_2(_ULongArray___get_storage__impl__28e64j(this_0), newSize));
    }
  };
  protoOf(ULongArrayBuilder).xr = function (c) {
    this.rn();
    var tmp = this.vr_1;
    var tmp1 = this.wr_1;
    this.wr_1 = tmp1 + 1 | 0;
    ULongArray__set_impl_z19mvh(tmp, tmp1, c);
  };
  protoOf(ULongArrayBuilder).nu = function () {
    // Inline function 'kotlin.collections.copyOf' call
    var this_0 = this.vr_1;
    var newSize = this.wr_1;
    return _ULongArray___init__impl__twm1l3_0(copyOf_2(_ULongArray___get_storage__impl__28e64j(this_0), newSize));
  };
  protoOf(ULongArrayBuilder).in = function () {
    return new ULongArray(this.nu());
  };
  function IntArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.es_1 = bufferWithData;
    this.fs_1 = bufferWithData.length;
    this.kn(10);
  }
  protoOf(IntArrayBuilder).gn = function () {
    return this.fs_1;
  };
  protoOf(IntArrayBuilder).kn = function (requiredCapacity) {
    if (this.es_1.length < requiredCapacity)
      this.es_1 = copyOf_3(this.es_1, coerceAtLeast(requiredCapacity, imul(this.es_1.length, 2)));
  };
  protoOf(IntArrayBuilder).gs = function (c) {
    this.rn();
    var tmp = this.es_1;
    var tmp1 = this.fs_1;
    this.fs_1 = tmp1 + 1 | 0;
    tmp[tmp1] = c;
  };
  protoOf(IntArrayBuilder).in = function () {
    return copyOf_3(this.es_1, this.fs_1);
  };
  function UIntArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.os_1 = bufferWithData;
    this.ps_1 = _UIntArray___get_size__impl__r6l8ci(bufferWithData);
    this.kn(10);
  }
  protoOf(UIntArrayBuilder).gn = function () {
    return this.ps_1;
  };
  protoOf(UIntArrayBuilder).kn = function (requiredCapacity) {
    if (_UIntArray___get_size__impl__r6l8ci(this.os_1) < requiredCapacity) {
      var tmp = this;
      // Inline function 'kotlin.collections.copyOf' call
      var this_0 = this.os_1;
      var newSize = coerceAtLeast(requiredCapacity, imul(_UIntArray___get_size__impl__r6l8ci(this.os_1), 2));
      tmp.os_1 = _UIntArray___init__impl__ghjpc6_0(copyOf_3(_UIntArray___get_storage__impl__92a0v0(this_0), newSize));
    }
  };
  protoOf(UIntArrayBuilder).qs = function (c) {
    this.rn();
    var tmp = this.os_1;
    var tmp1 = this.ps_1;
    this.ps_1 = tmp1 + 1 | 0;
    UIntArray__set_impl_7f2zu2(tmp, tmp1, c);
  };
  protoOf(UIntArrayBuilder).ou = function () {
    // Inline function 'kotlin.collections.copyOf' call
    var this_0 = this.os_1;
    var newSize = this.ps_1;
    return _UIntArray___init__impl__ghjpc6_0(copyOf_3(_UIntArray___get_storage__impl__92a0v0(this_0), newSize));
  };
  protoOf(UIntArrayBuilder).in = function () {
    return new UIntArray(this.ou());
  };
  function ShortArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.xs_1 = bufferWithData;
    this.ys_1 = bufferWithData.length;
    this.kn(10);
  }
  protoOf(ShortArrayBuilder).gn = function () {
    return this.ys_1;
  };
  protoOf(ShortArrayBuilder).kn = function (requiredCapacity) {
    if (this.xs_1.length < requiredCapacity)
      this.xs_1 = copyOf_4(this.xs_1, coerceAtLeast(requiredCapacity, imul(this.xs_1.length, 2)));
  };
  protoOf(ShortArrayBuilder).zs = function (c) {
    this.rn();
    var tmp = this.xs_1;
    var tmp1 = this.ys_1;
    this.ys_1 = tmp1 + 1 | 0;
    tmp[tmp1] = c;
  };
  protoOf(ShortArrayBuilder).in = function () {
    return copyOf_4(this.xs_1, this.ys_1);
  };
  function UShortArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.ht_1 = bufferWithData;
    this.it_1 = _UShortArray___get_size__impl__jqto1b(bufferWithData);
    this.kn(10);
  }
  protoOf(UShortArrayBuilder).gn = function () {
    return this.it_1;
  };
  protoOf(UShortArrayBuilder).kn = function (requiredCapacity) {
    if (_UShortArray___get_size__impl__jqto1b(this.ht_1) < requiredCapacity) {
      var tmp = this;
      // Inline function 'kotlin.collections.copyOf' call
      var this_0 = this.ht_1;
      var newSize = coerceAtLeast(requiredCapacity, imul(_UShortArray___get_size__impl__jqto1b(this.ht_1), 2));
      tmp.ht_1 = _UShortArray___init__impl__9b26ef_0(copyOf_4(_UShortArray___get_storage__impl__t2jpv5(this_0), newSize));
    }
  };
  protoOf(UShortArrayBuilder).jt = function (c) {
    this.rn();
    var tmp = this.ht_1;
    var tmp1 = this.it_1;
    this.it_1 = tmp1 + 1 | 0;
    UShortArray__set_impl_6d8whp(tmp, tmp1, c);
  };
  protoOf(UShortArrayBuilder).pu = function () {
    // Inline function 'kotlin.collections.copyOf' call
    var this_0 = this.ht_1;
    var newSize = this.it_1;
    return _UShortArray___init__impl__9b26ef_0(copyOf_4(_UShortArray___get_storage__impl__t2jpv5(this_0), newSize));
  };
  protoOf(UShortArrayBuilder).in = function () {
    return new UShortArray(this.pu());
  };
  function ByteArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.qt_1 = bufferWithData;
    this.rt_1 = bufferWithData.length;
    this.kn(10);
  }
  protoOf(ByteArrayBuilder).gn = function () {
    return this.rt_1;
  };
  protoOf(ByteArrayBuilder).kn = function (requiredCapacity) {
    if (this.qt_1.length < requiredCapacity)
      this.qt_1 = copyOf_5(this.qt_1, coerceAtLeast(requiredCapacity, imul(this.qt_1.length, 2)));
  };
  protoOf(ByteArrayBuilder).st = function (c) {
    this.rn();
    var tmp = this.qt_1;
    var tmp1 = this.rt_1;
    this.rt_1 = tmp1 + 1 | 0;
    tmp[tmp1] = c;
  };
  protoOf(ByteArrayBuilder).in = function () {
    return copyOf_5(this.qt_1, this.rt_1);
  };
  function UByteArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.au_1 = bufferWithData;
    this.bu_1 = _UByteArray___get_size__impl__h6pkdv(bufferWithData);
    this.kn(10);
  }
  protoOf(UByteArrayBuilder).gn = function () {
    return this.bu_1;
  };
  protoOf(UByteArrayBuilder).kn = function (requiredCapacity) {
    if (_UByteArray___get_size__impl__h6pkdv(this.au_1) < requiredCapacity) {
      var tmp = this;
      // Inline function 'kotlin.collections.copyOf' call
      var this_0 = this.au_1;
      var newSize = coerceAtLeast(requiredCapacity, imul(_UByteArray___get_size__impl__h6pkdv(this.au_1), 2));
      tmp.au_1 = _UByteArray___init__impl__ip4y9n_0(copyOf_5(_UByteArray___get_storage__impl__d4kctt(this_0), newSize));
    }
  };
  protoOf(UByteArrayBuilder).cu = function (c) {
    this.rn();
    var tmp = this.au_1;
    var tmp1 = this.bu_1;
    this.bu_1 = tmp1 + 1 | 0;
    UByteArray__set_impl_jvcicn(tmp, tmp1, c);
  };
  protoOf(UByteArrayBuilder).qu = function () {
    // Inline function 'kotlin.collections.copyOf' call
    var this_0 = this.au_1;
    var newSize = this.bu_1;
    return _UByteArray___init__impl__ip4y9n_0(copyOf_5(_UByteArray___get_storage__impl__d4kctt(this_0), newSize));
  };
  protoOf(UByteArrayBuilder).in = function () {
    return new UByteArray(this.qu());
  };
  function BooleanArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.ju_1 = bufferWithData;
    this.ku_1 = bufferWithData.length;
    this.kn(10);
  }
  protoOf(BooleanArrayBuilder).gn = function () {
    return this.ku_1;
  };
  protoOf(BooleanArrayBuilder).kn = function (requiredCapacity) {
    if (this.ju_1.length < requiredCapacity)
      this.ju_1 = copyOf_6(this.ju_1, coerceAtLeast(requiredCapacity, imul(this.ju_1.length, 2)));
  };
  protoOf(BooleanArrayBuilder).lu = function (c) {
    this.rn();
    var tmp = this.ju_1;
    var tmp1 = this.ku_1;
    this.ku_1 = tmp1 + 1 | 0;
    tmp[tmp1] = c;
  };
  protoOf(BooleanArrayBuilder).in = function () {
    return copyOf_6(this.ju_1, this.ku_1);
  };
  function get_BUILTIN_SERIALIZERS() {
    _init_properties_Primitives_kt__k0eto4();
    return BUILTIN_SERIALIZERS;
  }
  var BUILTIN_SERIALIZERS;
  function StringSerializer() {
    StringSerializer_instance = this;
    this.ru_1 = new PrimitiveSerialDescriptor_0('kotlin.String', STRING_getInstance());
  }
  protoOf(StringSerializer).qf = function () {
    return this.ru_1;
  };
  protoOf(StringSerializer).su = function (encoder, value) {
    return encoder.uj(value);
  };
  protoOf(StringSerializer).rf = function (encoder, value) {
    return this.su(encoder, (!(value == null) ? typeof value === 'string' : false) ? value : THROW_CCE());
  };
  protoOf(StringSerializer).sf = function (decoder) {
    return decoder.li();
  };
  var StringSerializer_instance;
  function StringSerializer_getInstance() {
    if (StringSerializer_instance == null)
      new StringSerializer();
    return StringSerializer_instance;
  }
  function CharSerializer() {
    CharSerializer_instance = this;
    this.tu_1 = new PrimitiveSerialDescriptor_0('kotlin.Char', CHAR_getInstance());
  }
  protoOf(CharSerializer).qf = function () {
    return this.tu_1;
  };
  protoOf(CharSerializer).uu = function (encoder, value) {
    return encoder.tj(value);
  };
  protoOf(CharSerializer).rf = function (encoder, value) {
    return this.uu(encoder, value instanceof Char ? value.a1_1 : THROW_CCE());
  };
  protoOf(CharSerializer).vu = function (decoder) {
    return decoder.ki();
  };
  protoOf(CharSerializer).sf = function (decoder) {
    return new Char(this.vu(decoder));
  };
  var CharSerializer_instance;
  function CharSerializer_getInstance() {
    if (CharSerializer_instance == null)
      new CharSerializer();
    return CharSerializer_instance;
  }
  function DoubleSerializer() {
    DoubleSerializer_instance = this;
    this.wu_1 = new PrimitiveSerialDescriptor_0('kotlin.Double', DOUBLE_getInstance());
  }
  protoOf(DoubleSerializer).qf = function () {
    return this.wu_1;
  };
  protoOf(DoubleSerializer).xu = function (encoder, value) {
    return encoder.sj(value);
  };
  protoOf(DoubleSerializer).rf = function (encoder, value) {
    return this.xu(encoder, (!(value == null) ? typeof value === 'number' : false) ? value : THROW_CCE());
  };
  protoOf(DoubleSerializer).sf = function (decoder) {
    return decoder.ji();
  };
  var DoubleSerializer_instance;
  function DoubleSerializer_getInstance() {
    if (DoubleSerializer_instance == null)
      new DoubleSerializer();
    return DoubleSerializer_instance;
  }
  function FloatSerializer() {
    FloatSerializer_instance = this;
    this.yu_1 = new PrimitiveSerialDescriptor_0('kotlin.Float', FLOAT_getInstance());
  }
  protoOf(FloatSerializer).qf = function () {
    return this.yu_1;
  };
  protoOf(FloatSerializer).zu = function (encoder, value) {
    return encoder.rj(value);
  };
  protoOf(FloatSerializer).rf = function (encoder, value) {
    return this.zu(encoder, (!(value == null) ? typeof value === 'number' : false) ? value : THROW_CCE());
  };
  protoOf(FloatSerializer).sf = function (decoder) {
    return decoder.ii();
  };
  var FloatSerializer_instance;
  function FloatSerializer_getInstance() {
    if (FloatSerializer_instance == null)
      new FloatSerializer();
    return FloatSerializer_instance;
  }
  function LongSerializer() {
    LongSerializer_instance = this;
    this.av_1 = new PrimitiveSerialDescriptor_0('kotlin.Long', LONG_getInstance());
  }
  protoOf(LongSerializer).qf = function () {
    return this.av_1;
  };
  protoOf(LongSerializer).bv = function (encoder, value) {
    return encoder.qj(value);
  };
  protoOf(LongSerializer).rf = function (encoder, value) {
    return this.bv(encoder, value instanceof Long ? value : THROW_CCE());
  };
  protoOf(LongSerializer).sf = function (decoder) {
    return decoder.hi();
  };
  var LongSerializer_instance;
  function LongSerializer_getInstance() {
    if (LongSerializer_instance == null)
      new LongSerializer();
    return LongSerializer_instance;
  }
  function IntSerializer() {
    IntSerializer_instance = this;
    this.cv_1 = new PrimitiveSerialDescriptor_0('kotlin.Int', INT_getInstance());
  }
  protoOf(IntSerializer).qf = function () {
    return this.cv_1;
  };
  protoOf(IntSerializer).dv = function (encoder, value) {
    return encoder.pj(value);
  };
  protoOf(IntSerializer).rf = function (encoder, value) {
    return this.dv(encoder, (!(value == null) ? typeof value === 'number' : false) ? value : THROW_CCE());
  };
  protoOf(IntSerializer).sf = function (decoder) {
    return decoder.gi();
  };
  var IntSerializer_instance;
  function IntSerializer_getInstance() {
    if (IntSerializer_instance == null)
      new IntSerializer();
    return IntSerializer_instance;
  }
  function ShortSerializer() {
    ShortSerializer_instance = this;
    this.ev_1 = new PrimitiveSerialDescriptor_0('kotlin.Short', SHORT_getInstance());
  }
  protoOf(ShortSerializer).qf = function () {
    return this.ev_1;
  };
  protoOf(ShortSerializer).fv = function (encoder, value) {
    return encoder.oj(value);
  };
  protoOf(ShortSerializer).rf = function (encoder, value) {
    return this.fv(encoder, (!(value == null) ? typeof value === 'number' : false) ? value : THROW_CCE());
  };
  protoOf(ShortSerializer).sf = function (decoder) {
    return decoder.fi();
  };
  var ShortSerializer_instance;
  function ShortSerializer_getInstance() {
    if (ShortSerializer_instance == null)
      new ShortSerializer();
    return ShortSerializer_instance;
  }
  function ByteSerializer() {
    ByteSerializer_instance = this;
    this.gv_1 = new PrimitiveSerialDescriptor_0('kotlin.Byte', BYTE_getInstance());
  }
  protoOf(ByteSerializer).qf = function () {
    return this.gv_1;
  };
  protoOf(ByteSerializer).hv = function (encoder, value) {
    return encoder.nj(value);
  };
  protoOf(ByteSerializer).rf = function (encoder, value) {
    return this.hv(encoder, (!(value == null) ? typeof value === 'number' : false) ? value : THROW_CCE());
  };
  protoOf(ByteSerializer).sf = function (decoder) {
    return decoder.ei();
  };
  var ByteSerializer_instance;
  function ByteSerializer_getInstance() {
    if (ByteSerializer_instance == null)
      new ByteSerializer();
    return ByteSerializer_instance;
  }
  function BooleanSerializer() {
    BooleanSerializer_instance = this;
    this.iv_1 = new PrimitiveSerialDescriptor_0('kotlin.Boolean', BOOLEAN_getInstance());
  }
  protoOf(BooleanSerializer).qf = function () {
    return this.iv_1;
  };
  protoOf(BooleanSerializer).jv = function (encoder, value) {
    return encoder.mj(value);
  };
  protoOf(BooleanSerializer).rf = function (encoder, value) {
    return this.jv(encoder, (!(value == null) ? typeof value === 'boolean' : false) ? value : THROW_CCE());
  };
  protoOf(BooleanSerializer).sf = function (decoder) {
    return decoder.di();
  };
  var BooleanSerializer_instance;
  function BooleanSerializer_getInstance() {
    if (BooleanSerializer_instance == null)
      new BooleanSerializer();
    return BooleanSerializer_instance;
  }
  function UnitSerializer() {
    UnitSerializer_instance = this;
    this.kv_1 = new ObjectSerializer('kotlin.Unit', Unit_instance);
  }
  protoOf(UnitSerializer).qf = function () {
    return this.kv_1.qf();
  };
  protoOf(UnitSerializer).lv = function (decoder) {
    this.kv_1.sf(decoder);
  };
  protoOf(UnitSerializer).sf = function (decoder) {
    this.lv(decoder);
    return Unit_instance;
  };
  protoOf(UnitSerializer).mv = function (encoder, value) {
    this.kv_1.pg(encoder, Unit_instance);
  };
  protoOf(UnitSerializer).rf = function (encoder, value) {
    return this.mv(encoder, value instanceof Unit ? value : THROW_CCE());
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
    this.nv_1 = serialName;
    this.ov_1 = kind;
  }
  protoOf(PrimitiveSerialDescriptor_0).ng = function () {
    return this.nv_1;
  };
  protoOf(PrimitiveSerialDescriptor_0).xg = function () {
    return this.ov_1;
  };
  protoOf(PrimitiveSerialDescriptor_0).zg = function () {
    return 0;
  };
  protoOf(PrimitiveSerialDescriptor_0).bh = function (index) {
    error_0(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).ch = function (name) {
    error_0(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).fh = function (index) {
    error_0(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).eh = function (index) {
    error_0(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).dh = function (index) {
    error_0(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).toString = function () {
    return 'PrimitiveDescriptor(' + this.nv_1 + ')';
  };
  protoOf(PrimitiveSerialDescriptor_0).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof PrimitiveSerialDescriptor_0))
      return false;
    if (this.nv_1 === other.nv_1 && equals(this.ov_1, other.ov_1))
      return true;
    return false;
  };
  protoOf(PrimitiveSerialDescriptor_0).hashCode = function () {
    return getStringHashCode(this.nv_1) + imul(31, this.ov_1.hashCode()) | 0;
  };
  function PrimitiveDescriptorSafe(serialName, kind) {
    _init_properties_Primitives_kt__k0eto4();
    checkName(serialName);
    return new PrimitiveSerialDescriptor_0(serialName, kind);
  }
  function checkName(serialName) {
    _init_properties_Primitives_kt__k0eto4();
    var keys = get_BUILTIN_SERIALIZERS().z1();
    var tmp0_iterator = keys.i();
    while (tmp0_iterator.j()) {
      var primitive = tmp0_iterator.k();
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
  protoOf(NamedValueDecoder).rv = function (_this__u8e3s4, index) {
    return this.tv(this.sv(_this__u8e3s4, index));
  };
  protoOf(NamedValueDecoder).tv = function (nestedName) {
    var tmp0_elvis_lhs = this.wv();
    return this.xv(tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs, nestedName);
  };
  protoOf(NamedValueDecoder).sv = function (descriptor, index) {
    return descriptor.bh(index);
  };
  protoOf(NamedValueDecoder).xv = function (parentName, childName) {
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
    $this.lw(tag);
    var r = block();
    if (!$this.vv_1) {
      $this.mw();
    }
    $this.vv_1 = false;
    return r;
  }
  function TaggedDecoder$decodeSerializableElement$lambda(this$0, $deserializer, $previousValue) {
    return function () {
      return this$0.oi($deserializer, $previousValue);
    };
  }
  function TaggedDecoder$decodeNullableSerializableElement$lambda(this$0, $deserializer, $previousValue) {
    return function () {
      // Inline function 'kotlinx.serialization.encoding.decodeIfNullable' call
      var this_0 = this$0;
      var isNullabilitySupported = $deserializer.qf().rg();
      var tmp;
      if (isNullabilitySupported || this_0.bi()) {
        // Inline function 'kotlinx.serialization.internal.TaggedDecoder.decodeNullableSerializableElement.<anonymous>.<anonymous>' call
        tmp = this$0.oi($deserializer, $previousValue);
      } else {
        tmp = this_0.ci();
      }
      return tmp;
    };
  }
  function TaggedDecoder() {
    var tmp = this;
    // Inline function 'kotlin.collections.arrayListOf' call
    tmp.uv_1 = ArrayList_init_$Create$();
    this.vv_1 = false;
  }
  protoOf(TaggedDecoder).fj = function () {
    return EmptySerializersModule_0();
  };
  protoOf(TaggedDecoder).yv = function (tag) {
    throw SerializationException_init_$Create$_0(toString(getKClassFromExpression(this)) + " can't retrieve untyped values");
  };
  protoOf(TaggedDecoder).zv = function (tag) {
    return true;
  };
  protoOf(TaggedDecoder).aw = function (tag) {
    var tmp = this.yv(tag);
    return typeof tmp === 'boolean' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).bw = function (tag) {
    var tmp = this.yv(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).cw = function (tag) {
    var tmp = this.yv(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).dw = function (tag) {
    var tmp = this.yv(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).ew = function (tag) {
    var tmp = this.yv(tag);
    return tmp instanceof Long ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).fw = function (tag) {
    var tmp = this.yv(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).gw = function (tag) {
    var tmp = this.yv(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).hw = function (tag) {
    var tmp = this.yv(tag);
    return tmp instanceof Char ? tmp.a1_1 : THROW_CCE();
  };
  protoOf(TaggedDecoder).iw = function (tag) {
    var tmp = this.yv(tag);
    return typeof tmp === 'string' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).jw = function (tag, enumDescriptor) {
    var tmp = this.yv(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).kw = function (tag, inlineDescriptor) {
    // Inline function 'kotlin.apply' call
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'kotlinx.serialization.internal.TaggedDecoder.decodeTaggedInline.<anonymous>' call
    this.lw(tag);
    return this;
  };
  protoOf(TaggedDecoder).oi = function (deserializer, previousValue) {
    return this.pi(deserializer);
  };
  protoOf(TaggedDecoder).ni = function (descriptor) {
    return this.kw(this.mw(), descriptor);
  };
  protoOf(TaggedDecoder).bi = function () {
    var tmp0_elvis_lhs = this.wv();
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var currentTag = tmp;
    return this.zv(currentTag);
  };
  protoOf(TaggedDecoder).ci = function () {
    return null;
  };
  protoOf(TaggedDecoder).di = function () {
    return this.aw(this.mw());
  };
  protoOf(TaggedDecoder).ei = function () {
    return this.bw(this.mw());
  };
  protoOf(TaggedDecoder).fi = function () {
    return this.cw(this.mw());
  };
  protoOf(TaggedDecoder).gi = function () {
    return this.dw(this.mw());
  };
  protoOf(TaggedDecoder).hi = function () {
    return this.ew(this.mw());
  };
  protoOf(TaggedDecoder).ii = function () {
    return this.fw(this.mw());
  };
  protoOf(TaggedDecoder).ji = function () {
    return this.gw(this.mw());
  };
  protoOf(TaggedDecoder).ki = function () {
    return this.hw(this.mw());
  };
  protoOf(TaggedDecoder).li = function () {
    return this.iw(this.mw());
  };
  protoOf(TaggedDecoder).mi = function (enumDescriptor) {
    return this.jw(this.mw(), enumDescriptor);
  };
  protoOf(TaggedDecoder).qi = function (descriptor) {
    return this;
  };
  protoOf(TaggedDecoder).ri = function (descriptor) {
  };
  protoOf(TaggedDecoder).si = function (descriptor, index) {
    return this.aw(this.rv(descriptor, index));
  };
  protoOf(TaggedDecoder).ti = function (descriptor, index) {
    return this.bw(this.rv(descriptor, index));
  };
  protoOf(TaggedDecoder).ui = function (descriptor, index) {
    return this.cw(this.rv(descriptor, index));
  };
  protoOf(TaggedDecoder).vi = function (descriptor, index) {
    return this.dw(this.rv(descriptor, index));
  };
  protoOf(TaggedDecoder).wi = function (descriptor, index) {
    return this.ew(this.rv(descriptor, index));
  };
  protoOf(TaggedDecoder).xi = function (descriptor, index) {
    return this.fw(this.rv(descriptor, index));
  };
  protoOf(TaggedDecoder).yi = function (descriptor, index) {
    return this.gw(this.rv(descriptor, index));
  };
  protoOf(TaggedDecoder).zi = function (descriptor, index) {
    return this.hw(this.rv(descriptor, index));
  };
  protoOf(TaggedDecoder).aj = function (descriptor, index) {
    return this.iw(this.rv(descriptor, index));
  };
  protoOf(TaggedDecoder).bj = function (descriptor, index) {
    return this.kw(this.rv(descriptor, index), descriptor.eh(index));
  };
  protoOf(TaggedDecoder).cj = function (descriptor, index, deserializer, previousValue) {
    var tmp = this.rv(descriptor, index);
    return tagBlock(this, tmp, TaggedDecoder$decodeSerializableElement$lambda(this, deserializer, previousValue));
  };
  protoOf(TaggedDecoder).ej = function (descriptor, index, deserializer, previousValue) {
    var tmp = this.rv(descriptor, index);
    return tagBlock(this, tmp, TaggedDecoder$decodeNullableSerializableElement$lambda(this, deserializer, previousValue));
  };
  protoOf(TaggedDecoder).wv = function () {
    return lastOrNull(this.uv_1);
  };
  protoOf(TaggedDecoder).lw = function (name) {
    this.uv_1.d(name);
  };
  protoOf(TaggedDecoder).mw = function () {
    var r = this.uv_1.t4(get_lastIndex_0(this.uv_1));
    this.vv_1 = true;
    return r;
  };
  function ULongSerializer() {
    ULongSerializer_instance = this;
    this.nw_1 = InlinePrimitiveDescriptor('kotlin.ULong', serializer_3(Companion_getInstance_1()));
  }
  protoOf(ULongSerializer).qf = function () {
    return this.nw_1;
  };
  protoOf(ULongSerializer).ow = function (encoder, value) {
    var tmp = encoder.wj(this.nw_1);
    // Inline function 'kotlin.ULong.toLong' call
    var tmp$ret$0 = _ULong___get_data__impl__fggpzb(value);
    tmp.qj(tmp$ret$0);
  };
  protoOf(ULongSerializer).rf = function (encoder, value) {
    return this.ow(encoder, value instanceof ULong ? value.ye_1 : THROW_CCE());
  };
  protoOf(ULongSerializer).pw = function (decoder) {
    // Inline function 'kotlin.toULong' call
    var this_0 = decoder.ni(this.nw_1).hi();
    return _ULong___init__impl__c78o9k(this_0);
  };
  protoOf(ULongSerializer).sf = function (decoder) {
    return new ULong(this.pw(decoder));
  };
  var ULongSerializer_instance;
  function ULongSerializer_getInstance() {
    if (ULongSerializer_instance == null)
      new ULongSerializer();
    return ULongSerializer_instance;
  }
  function UIntSerializer() {
    UIntSerializer_instance = this;
    this.qw_1 = InlinePrimitiveDescriptor('kotlin.UInt', serializer_5(IntCompanionObject_instance));
  }
  protoOf(UIntSerializer).qf = function () {
    return this.qw_1;
  };
  protoOf(UIntSerializer).rw = function (encoder, value) {
    var tmp = encoder.wj(this.qw_1);
    // Inline function 'kotlin.UInt.toInt' call
    var tmp$ret$0 = _UInt___get_data__impl__f0vqqw(value);
    tmp.pj(tmp$ret$0);
  };
  protoOf(UIntSerializer).rf = function (encoder, value) {
    return this.rw(encoder, value instanceof UInt ? value.ne_1 : THROW_CCE());
  };
  protoOf(UIntSerializer).sw = function (decoder) {
    // Inline function 'kotlin.toUInt' call
    var this_0 = decoder.ni(this.qw_1).gi();
    return _UInt___init__impl__l7qpdl(this_0);
  };
  protoOf(UIntSerializer).sf = function (decoder) {
    return new UInt(this.sw(decoder));
  };
  var UIntSerializer_instance;
  function UIntSerializer_getInstance() {
    if (UIntSerializer_instance == null)
      new UIntSerializer();
    return UIntSerializer_instance;
  }
  function UShortSerializer() {
    UShortSerializer_instance = this;
    this.tw_1 = InlinePrimitiveDescriptor('kotlin.UShort', serializer_7(ShortCompanionObject_instance));
  }
  protoOf(UShortSerializer).qf = function () {
    return this.tw_1;
  };
  protoOf(UShortSerializer).uw = function (encoder, value) {
    var tmp = encoder.wj(this.tw_1);
    // Inline function 'kotlin.UShort.toShort' call
    var tmp$ret$0 = _UShort___get_data__impl__g0245(value);
    tmp.oj(tmp$ret$0);
  };
  protoOf(UShortSerializer).rf = function (encoder, value) {
    return this.uw(encoder, value instanceof UShort ? value.jf_1 : THROW_CCE());
  };
  protoOf(UShortSerializer).vw = function (decoder) {
    // Inline function 'kotlin.toUShort' call
    var this_0 = decoder.ni(this.tw_1).fi();
    return _UShort___init__impl__jigrne(this_0);
  };
  protoOf(UShortSerializer).sf = function (decoder) {
    return new UShort(this.vw(decoder));
  };
  var UShortSerializer_instance;
  function UShortSerializer_getInstance() {
    if (UShortSerializer_instance == null)
      new UShortSerializer();
    return UShortSerializer_instance;
  }
  function UByteSerializer() {
    UByteSerializer_instance = this;
    this.ww_1 = InlinePrimitiveDescriptor('kotlin.UByte', serializer_9(ByteCompanionObject_instance));
  }
  protoOf(UByteSerializer).qf = function () {
    return this.ww_1;
  };
  protoOf(UByteSerializer).xw = function (encoder, value) {
    var tmp = encoder.wj(this.ww_1);
    // Inline function 'kotlin.UByte.toByte' call
    var tmp$ret$0 = _UByte___get_data__impl__jof9qr(value);
    tmp.nj(tmp$ret$0);
  };
  protoOf(UByteSerializer).rf = function (encoder, value) {
    return this.xw(encoder, value instanceof UByte ? value.ce_1 : THROW_CCE());
  };
  protoOf(UByteSerializer).yw = function (decoder) {
    // Inline function 'kotlin.toUByte' call
    var this_0 = decoder.ni(this.ww_1).ei();
    return _UByte___init__impl__g9hnc4(this_0);
  };
  protoOf(UByteSerializer).sf = function (decoder) {
    return new UByte(this.yw(decoder));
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
  protoOf(SerializersModule).sg = function (kClass, typeArgumentsSerializers, $super) {
    typeArgumentsSerializers = typeArgumentsSerializers === VOID ? emptyList() : typeArgumentsSerializers;
    return $super === VOID ? this.zw(kClass, typeArgumentsSerializers) : $super.zw.call(this, kClass, typeArgumentsSerializers);
  };
  function SerialModuleImpl(class2ContextualFactory, polyBase2Serializers, polyBase2DefaultSerializerProvider, polyBase2NamedSerializers, polyBase2DefaultDeserializerProvider) {
    SerializersModule.call(this);
    this.bx_1 = class2ContextualFactory;
    this.cx_1 = polyBase2Serializers;
    this.dx_1 = polyBase2DefaultSerializerProvider;
    this.ex_1 = polyBase2NamedSerializers;
    this.fx_1 = polyBase2DefaultDeserializerProvider;
  }
  protoOf(SerialModuleImpl).pk = function (baseClass, value) {
    if (!baseClass.b9(value))
      return null;
    var tmp0_safe_receiver = this.cx_1.y1(baseClass);
    var tmp = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.y1(getKClassFromExpression(value));
    var registered = (!(tmp == null) ? isInterface(tmp, SerializationStrategy) : false) ? tmp : null;
    if (!(registered == null))
      return registered;
    var tmp_0 = this.dx_1.y1(baseClass);
    var tmp1_safe_receiver = (!(tmp_0 == null) ? typeof tmp_0 === 'function' : false) ? tmp_0 : null;
    return tmp1_safe_receiver == null ? null : tmp1_safe_receiver(value);
  };
  protoOf(SerialModuleImpl).ok = function (baseClass, serializedClassName) {
    var tmp0_safe_receiver = this.ex_1.y1(baseClass);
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
    var tmp_1 = this.fx_1.y1(baseClass);
    var tmp1_safe_receiver = (!(tmp_1 == null) ? typeof tmp_1 === 'function' : false) ? tmp_1 : null;
    return tmp1_safe_receiver == null ? null : tmp1_safe_receiver(serializedClassName);
  };
  protoOf(SerialModuleImpl).zw = function (kClass, typeArgumentsSerializers) {
    var tmp0_safe_receiver = this.bx_1.y1(kClass);
    var tmp = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.gx(typeArgumentsSerializers);
    return (tmp == null ? true : isInterface(tmp, KSerializer)) ? tmp : null;
  };
  protoOf(SerialModuleImpl).ax = function (collector) {
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var tmp0_iterator = this.bx_1.b2().i();
    while (tmp0_iterator.j()) {
      var element = tmp0_iterator.k();
      // Inline function 'kotlinx.serialization.modules.SerialModuleImpl.dumpTo.<anonymous>' call
      // Inline function 'kotlin.collections.component1' call
      var kclass = element.u1();
      // Inline function 'kotlin.collections.component2' call
      var serial = element.v1();
      if (serial instanceof Argless) {
        var tmp = isInterface(kclass, KClass) ? kclass : THROW_CCE();
        var tmp_0 = serial.jx_1;
        collector.kx(tmp, isInterface(tmp_0, KSerializer) ? tmp_0 : THROW_CCE());
      } else {
        if (serial instanceof WithTypeArguments) {
          collector.ix(kclass, serial.hx_1);
        }
      }
    }
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var tmp0_iterator_0 = this.cx_1.b2().i();
    while (tmp0_iterator_0.j()) {
      var element_0 = tmp0_iterator_0.k();
      // Inline function 'kotlinx.serialization.modules.SerialModuleImpl.dumpTo.<anonymous>' call
      // Inline function 'kotlin.collections.component1' call
      var baseClass = element_0.u1();
      // Inline function 'kotlin.collections.component2' call
      var classMap = element_0.v1();
      // Inline function 'kotlin.collections.forEach' call
      // Inline function 'kotlin.collections.iterator' call
      var tmp0_iterator_1 = classMap.b2().i();
      while (tmp0_iterator_1.j()) {
        var element_1 = tmp0_iterator_1.k();
        // Inline function 'kotlinx.serialization.modules.SerialModuleImpl.dumpTo.<anonymous>.<anonymous>' call
        // Inline function 'kotlin.collections.component1' call
        var actualClass = element_1.u1();
        // Inline function 'kotlin.collections.component2' call
        var serializer = element_1.v1();
        var tmp_1 = isInterface(baseClass, KClass) ? baseClass : THROW_CCE();
        var tmp_2 = isInterface(actualClass, KClass) ? actualClass : THROW_CCE();
        // Inline function 'kotlinx.serialization.internal.cast' call
        var tmp$ret$9 = isInterface(serializer, KSerializer) ? serializer : THROW_CCE();
        collector.lx(tmp_1, tmp_2, tmp$ret$9);
      }
    }
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var tmp0_iterator_2 = this.dx_1.b2().i();
    while (tmp0_iterator_2.j()) {
      var element_2 = tmp0_iterator_2.k();
      // Inline function 'kotlinx.serialization.modules.SerialModuleImpl.dumpTo.<anonymous>' call
      // Inline function 'kotlin.collections.component1' call
      var baseClass_0 = element_2.u1();
      // Inline function 'kotlin.collections.component2' call
      var provider = element_2.v1();
      var tmp_3 = isInterface(baseClass_0, KClass) ? baseClass_0 : THROW_CCE();
      collector.mx(tmp_3, typeof provider === 'function' ? provider : THROW_CCE());
    }
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var tmp0_iterator_3 = this.fx_1.b2().i();
    while (tmp0_iterator_3.j()) {
      var element_3 = tmp0_iterator_3.k();
      // Inline function 'kotlinx.serialization.modules.SerialModuleImpl.dumpTo.<anonymous>' call
      // Inline function 'kotlin.collections.component1' call
      var baseClass_1 = element_3.u1();
      // Inline function 'kotlin.collections.component2' call
      var provider_0 = element_3.v1();
      var tmp_4 = isInterface(baseClass_1, KClass) ? baseClass_1 : THROW_CCE();
      collector.nx(tmp_4, typeof provider_0 === 'function' ? provider_0 : THROW_CCE());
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
  protoOf(SerialDescriptorImpl).rg = get_isNullable;
  protoOf(SerialDescriptorImpl).yg = get_isInline;
  protoOf(AbstractDecoder).dj = decodeSerializableElement$default;
  protoOf(AbstractDecoder).pi = decodeSerializableValue;
  protoOf(AbstractDecoder).gj = decodeSequentially;
  protoOf(AbstractDecoder).ij = decodeCollectionSize;
  protoOf(AbstractEncoder).lk = encodeNotNullMark;
  protoOf(AbstractEncoder).mk = beginCollection;
  protoOf(AbstractEncoder).ik = encodeSerializableValue;
  protoOf(AbstractEncoder).kk = encodeNullableSerializableValue;
  protoOf(AbstractEncoder).nk = shouldEncodeElementDefault;
  protoOf(ListLikeDescriptor).rg = get_isNullable;
  protoOf(ListLikeDescriptor).yg = get_isInline;
  protoOf(ListLikeDescriptor).ah = get_annotations;
  protoOf(MapLikeDescriptor).rg = get_isNullable;
  protoOf(MapLikeDescriptor).yg = get_isInline;
  protoOf(MapLikeDescriptor).ah = get_annotations;
  protoOf(PluginGeneratedSerialDescriptor).rg = get_isNullable;
  protoOf(PluginGeneratedSerialDescriptor).yg = get_isInline;
  protoOf(InlinePrimitiveDescriptor$1).vp = typeParametersSerializers;
  protoOf(NothingSerialDescriptor).rg = get_isNullable;
  protoOf(NothingSerialDescriptor).yg = get_isInline;
  protoOf(NothingSerialDescriptor).ah = get_annotations;
  protoOf(PrimitiveSerialDescriptor_0).rg = get_isNullable;
  protoOf(PrimitiveSerialDescriptor_0).yg = get_isInline;
  protoOf(PrimitiveSerialDescriptor_0).ah = get_annotations;
  protoOf(TaggedDecoder).dj = decodeSerializableElement$default;
  protoOf(TaggedDecoder).pi = decodeSerializableValue;
  protoOf(TaggedDecoder).gj = decodeSequentially;
  protoOf(TaggedDecoder).ij = decodeCollectionSize;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = SealedClassSerializer_init_$Create$;
  _.$_$.b = SerializationException_init_$Init$_0;
  _.$_$.c = SerializationException_init_$Create$_0;
  _.$_$.d = UnknownFieldException_init_$Create$;
  _.$_$.e = SEALED_getInstance;
  _.$_$.f = STRING_getInstance;
  _.$_$.g = CONTEXTUAL_getInstance;
  _.$_$.h = ENUM_getInstance;
  _.$_$.i = CLASS_getInstance;
  _.$_$.j = LIST_getInstance;
  _.$_$.k = MAP_getInstance;
  _.$_$.l = OBJECT_getInstance;
  _.$_$.m = BooleanSerializer_getInstance;
  _.$_$.n = DoubleSerializer_getInstance;
  _.$_$.o = IntSerializer_getInstance;
  _.$_$.p = LongSerializer_getInstance;
  _.$_$.q = StringSerializer_getInstance;
  _.$_$.r = ListSerializer;
  _.$_$.s = MapSerializer;
  _.$_$.t = get_nullable;
  _.$_$.u = serializer;
  _.$_$.v = serializer_8;
  _.$_$.w = serializer_6;
  _.$_$.x = serializer_10;
  _.$_$.y = serializer_4;
  _.$_$.z = PolymorphicKind;
  _.$_$.a1 = PrimitiveKind;
  _.$_$.b1 = PrimitiveSerialDescriptor;
  _.$_$.c1 = get_annotations;
  _.$_$.d1 = get_isInline;
  _.$_$.e1 = get_isNullable;
  _.$_$.f1 = SerialDescriptor;
  _.$_$.g1 = ENUM;
  _.$_$.h1 = buildSerialDescriptor;
  _.$_$.i1 = getContextualDescriptor;
  _.$_$.j1 = AbstractDecoder;
  _.$_$.k1 = AbstractEncoder;
  _.$_$.l1 = CompositeDecoder;
  _.$_$.m1 = CompositeEncoder;
  _.$_$.n1 = Decoder;
  _.$_$.o1 = Encoder;
  _.$_$.p1 = AbstractPolymorphicSerializer;
  _.$_$.q1 = ArrayListSerializer;
  _.$_$.r1 = ElementMarker;
  _.$_$.s1 = typeParametersSerializers;
  _.$_$.t1 = GeneratedSerializer;
  _.$_$.u1 = InlinePrimitiveDescriptor;
  _.$_$.v1 = LinkedHashMapSerializer;
  _.$_$.w1 = NamedValueDecoder;
  _.$_$.x1 = PluginGeneratedSerialDescriptor;
  _.$_$.y1 = ReferenceArraySerializer;
  _.$_$.z1 = createSimpleEnumSerializer;
  _.$_$.a2 = jsonCachedSerialNames;
  _.$_$.b2 = throwMissingFieldException;
  _.$_$.c2 = EmptySerializersModule_0;
  _.$_$.d2 = contextual;
  _.$_$.e2 = SerializersModuleCollector;
  _.$_$.f2 = DeserializationStrategy;
  _.$_$.g2 = KSerializer;
  _.$_$.h2 = MissingFieldException;
  _.$_$.i2 = SealedClassSerializer;
  _.$_$.j2 = SerializationException;
  _.$_$.k2 = SerializationStrategy;
  _.$_$.l2 = findPolymorphicSerializer_0;
  _.$_$.m2 = findPolymorphicSerializer;
  //endregion
  return _;
}));

//# sourceMappingURL=kotlinx-serialization-kotlinx-serialization-core.js.map
