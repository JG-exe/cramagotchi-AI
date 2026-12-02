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
  var protoOf = kotlin_kotlin.$_$.d4;
  var initMetadataForInterface = kotlin_kotlin.$_$.r3;
  var VOID = kotlin_kotlin.$_$.c;
  var getKClassFromExpression = kotlin_kotlin.$_$.a;
  var initMetadataForClass = kotlin_kotlin.$_$.o3;
  var IllegalArgumentException_init_$Init$ = kotlin_kotlin.$_$.p;
  var objectCreate = kotlin_kotlin.$_$.c4;
  var captureStack = kotlin_kotlin.$_$.z2;
  var IllegalArgumentException_init_$Init$_0 = kotlin_kotlin.$_$.q;
  var IllegalArgumentException_init_$Init$_1 = kotlin_kotlin.$_$.s;
  var IllegalArgumentException = kotlin_kotlin.$_$.k5;
  var toString = kotlin_kotlin.$_$.f4;
  var THROW_CCE = kotlin_kotlin.$_$.n5;
  var isInterface = kotlin_kotlin.$_$.w3;
  var emptyList = kotlin_kotlin.$_$.s1;
  var isBlank = kotlin_kotlin.$_$.u4;
  var IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.r;
  var equals = kotlin_kotlin.$_$.h3;
  var toList = kotlin_kotlin.$_$.q2;
  var ArrayList_init_$Create$ = kotlin_kotlin.$_$.f;
  var HashSet_init_$Create$ = kotlin_kotlin.$_$.k;
  var toHashSet = kotlin_kotlin.$_$.o2;
  var copyToArray = kotlin_kotlin.$_$.r1;
  var toBooleanArray = kotlin_kotlin.$_$.n2;
  var withIndex = kotlin_kotlin.$_$.t2;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.l1;
  var ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.e;
  var to = kotlin_kotlin.$_$.z5;
  var Unit_instance = kotlin_kotlin.$_$.b1;
  var toMap = kotlin_kotlin.$_$.r2;
  var lazy = kotlin_kotlin.$_$.v5;
  var contentEquals = kotlin_kotlin.$_$.m1;
  var until = kotlin_kotlin.$_$.n4;
  var joinToString = kotlin_kotlin.$_$.z1;
  var KProperty1 = kotlin_kotlin.$_$.p4;
  var getPropertyCallableRef = kotlin_kotlin.$_$.l3;
  var initMetadataForObject = kotlin_kotlin.$_$.t3;
  var ensureNotNull = kotlin_kotlin.$_$.r5;
  var getStringHashCode = kotlin_kotlin.$_$.m3;
  var toIntOrNull = kotlin_kotlin.$_$.d5;
  var hashCode = kotlin_kotlin.$_$.n3;
  var IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.t;
  var ArrayList = kotlin_kotlin.$_$.c1;
  var ArrayList_init_$Create$_1 = kotlin_kotlin.$_$.g;
  var KtList = kotlin_kotlin.$_$.g1;
  var KtMap = kotlin_kotlin.$_$.i1;
  var LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.l;
  var LinkedHashMap = kotlin_kotlin.$_$.e1;
  var LinkedHashMap_init_$Create$_0 = kotlin_kotlin.$_$.m;
  var isArray = kotlin_kotlin.$_$.u3;
  var arrayIterator = kotlin_kotlin.$_$.x2;
  var asList = kotlin_kotlin.$_$.k1;
  var Collection = kotlin_kotlin.$_$.d1;
  var step = kotlin_kotlin.$_$.m4;
  var KtMutableMap = kotlin_kotlin.$_$.j1;
  var getValue = kotlin_kotlin.$_$.v1;
  var longArray = kotlin_kotlin.$_$.x3;
  var initMetadataForCompanion = kotlin_kotlin.$_$.p3;
  var get_lastIndex = kotlin_kotlin.$_$.a2;
  var Long = kotlin_kotlin.$_$.l5;
  var countTrailingZeroBits = kotlin_kotlin.$_$.q5;
  var indexOf = kotlin_kotlin.$_$.w1;
  var contentToString = kotlin_kotlin.$_$.o1;
  var Enum = kotlin_kotlin.$_$.i5;
  var fillArrayVal = kotlin_kotlin.$_$.i3;
  var HashSet_init_$Create$_0 = kotlin_kotlin.$_$.j;
  var HashMap_init_$Create$ = kotlin_kotlin.$_$.i;
  var booleanArray = kotlin_kotlin.$_$.y2;
  var emptyMap = kotlin_kotlin.$_$.t1;
  var LazyThreadSafetyMode_PUBLICATION_getInstance = kotlin_kotlin.$_$.d;
  var lazy_0 = kotlin_kotlin.$_$.u5;
  var contentHashCode = kotlin_kotlin.$_$.n1;
  var charSequenceLength = kotlin_kotlin.$_$.d3;
  var lastOrNull = kotlin_kotlin.$_$.c2;
  var get_lastIndex_0 = kotlin_kotlin.$_$.b2;
  var KClass = kotlin_kotlin.$_$.o4;
  var get_indices = kotlin_kotlin.$_$.y1;
  var IndexOutOfBoundsException_init_$Create$ = kotlin_kotlin.$_$.u;
  var get_indices_0 = kotlin_kotlin.$_$.x1;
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
  initMetadataForObject(INT, 'INT', VOID, PrimitiveKind);
  initMetadataForObject(DOUBLE, 'DOUBLE', VOID, PrimitiveKind);
  initMetadataForObject(STRING, 'STRING', VOID, PrimitiveKind);
  initMetadataForClass(StructureKind, 'StructureKind', VOID, SerialKind);
  initMetadataForObject(CLASS, 'CLASS', VOID, StructureKind);
  initMetadataForObject(LIST, 'LIST', VOID, StructureKind);
  initMetadataForObject(MAP, 'MAP', VOID, StructureKind);
  initMetadataForObject(OBJECT, 'OBJECT', VOID, StructureKind);
  initMetadataForClass(PolymorphicKind, 'PolymorphicKind', VOID, SerialKind);
  function decodeSerializableValue(deserializer) {
    return deserializer.sc(this);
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
    return $super === VOID ? this.ef(descriptor, index, deserializer, previousValue) : $super.ef.call(this, descriptor, index, deserializer, previousValue);
  }
  initMetadataForInterface(CompositeDecoder, 'CompositeDecoder');
  initMetadataForClass(AbstractDecoder, 'AbstractDecoder', VOID, VOID, [Decoder, CompositeDecoder]);
  function encodeNotNullMark() {
  }
  function beginCollection(descriptor, collectionSize) {
    return this.ye(descriptor);
  }
  function encodeSerializableValue(serializer, value) {
    serializer.rc(this, value);
  }
  function encodeNullableSerializableValue(serializer, value) {
    var isNullabilitySupported = serializer.qc().xc();
    if (isNullabilitySupported) {
      return this.yf(isInterface(serializer, SerializationStrategy) ? serializer : THROW_CCE(), value);
    }
    if (value == null) {
      this.nf();
    } else {
      this.bg();
      this.yf(serializer, value);
    }
  }
  initMetadataForInterface(Encoder, 'Encoder');
  function shouldEncodeElementDefault(descriptor, index) {
    return true;
  }
  initMetadataForInterface(CompositeEncoder, 'CompositeEncoder');
  initMetadataForClass(AbstractEncoder, 'AbstractEncoder', VOID, VOID, [Encoder, CompositeEncoder]);
  initMetadataForClass(ListLikeDescriptor, 'ListLikeDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(ArrayListClassDesc, 'ArrayListClassDesc', VOID, ListLikeDescriptor);
  initMetadataForClass(MapLikeDescriptor, 'MapLikeDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(LinkedHashMapClassDesc, 'LinkedHashMapClassDesc', VOID, MapLikeDescriptor);
  initMetadataForClass(ArrayClassDesc, 'ArrayClassDesc', VOID, ListLikeDescriptor);
  initMetadataForClass(AbstractCollectionSerializer, 'AbstractCollectionSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(CollectionLikeSerializer, 'CollectionLikeSerializer', VOID, AbstractCollectionSerializer);
  initMetadataForClass(CollectionSerializer, 'CollectionSerializer', VOID, CollectionLikeSerializer);
  initMetadataForClass(ArrayListSerializer, 'ArrayListSerializer', VOID, CollectionSerializer);
  initMetadataForClass(MapLikeSerializer, 'MapLikeSerializer', VOID, AbstractCollectionSerializer);
  initMetadataForClass(LinkedHashMapSerializer, 'LinkedHashMapSerializer', VOID, MapLikeSerializer);
  initMetadataForClass(ReferenceArraySerializer, 'ReferenceArraySerializer', VOID, CollectionLikeSerializer);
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
  initMetadataForClass(NullableSerializer, 'NullableSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(SerialDescriptorForNullable, 'SerialDescriptorForNullable', VOID, VOID, [SerialDescriptor, CachedNames]);
  initMetadataForObject(StringSerializer, 'StringSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(DoubleSerializer, 'DoubleSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(IntSerializer, 'IntSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(BooleanSerializer, 'BooleanSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(PrimitiveSerialDescriptor, 'PrimitiveSerialDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(TaggedDecoder, 'TaggedDecoder', VOID, VOID, [Decoder, CompositeDecoder]);
  initMetadataForClass(NamedValueDecoder, 'NamedValueDecoder', VOID, TaggedDecoder);
  initMetadataForClass(SerializersModule, 'SerializersModule');
  initMetadataForClass(SerialModuleImpl, 'SerialModuleImpl', VOID, SerializersModule);
  initMetadataForClass(ContextualProvider, 'ContextualProvider');
  initMetadataForClass(Argless, 'Argless', VOID, ContextualProvider);
  initMetadataForClass(WithTypeArguments, 'WithTypeArguments', VOID, ContextualProvider);
  function contextual(kClass, serializer) {
    return this.dm(kClass, SerializersModuleCollector$contextual$lambda(serializer));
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
    var tmp0_elvis_lhs = _this__u8e3s4.tc(encoder, value);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throwSubtypeNotRegistered(getKClassFromExpression(value), _this__u8e3s4.uc());
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function findPolymorphicSerializer_0(_this__u8e3s4, decoder, klassName) {
    var tmp0_elvis_lhs = _this__u8e3s4.vc(decoder, klassName);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throwSubtypeNotRegistered_0(klassName, _this__u8e3s4.uc());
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
    MissingFieldException.call($this, missingFields, missingFields.h() === 1 ? "Field '" + missingFields.n(0) + "' is required for type with serial name '" + serialName + "', but it was missing" : 'Fields ' + toString(missingFields) + " are required for type with serial name '" + serialName + "', but they were missing", null);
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
    this.wc_1 = missingFields;
  }
  function get_nullable(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4.qc().xc()) {
      tmp = isInterface(_this__u8e3s4, KSerializer) ? _this__u8e3s4 : THROW_CCE();
    } else {
      tmp = new NullableSerializer(_this__u8e3s4);
    }
    return tmp;
  }
  function serializer(_this__u8e3s4) {
    return StringSerializer_getInstance();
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
      var tmp0_safe_receiver_0 = _this__u8e3s4.yc(tmp0_safe_receiver);
      tmp = tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0.qc();
    }
    return tmp;
  }
  function get_capturedKClass(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4 instanceof ContextDescriptor) {
      tmp = _this__u8e3s4.cd_1;
    } else {
      if (_this__u8e3s4 instanceof SerialDescriptorForNullable) {
        tmp = get_capturedKClass(_this__u8e3s4.zc_1);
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
    this.od_1 = $this_elementDescriptors;
    this.nd_1 = $this_elementDescriptors.gd();
  }
  protoOf(elementDescriptors$1).f = function () {
    return this.nd_1 > 0;
  };
  protoOf(elementDescriptors$1).g = function () {
    var tmp = this.od_1.gd();
    var tmp1 = this.nd_1;
    this.nd_1 = tmp1 - 1 | 0;
    return this.od_1.ld(tmp - tmp1 | 0);
  };
  function _no_name_provided__qut3iv($this_elementDescriptors) {
    this.pd_1 = $this_elementDescriptors;
  }
  protoOf(_no_name_provided__qut3iv).e = function () {
    // Inline function 'kotlinx.serialization.descriptors.<get-elementDescriptors>.<anonymous>' call
    return new elementDescriptors$1(this.pd_1);
  };
  function elementNames$1($this_elementNames) {
    this.rd_1 = $this_elementNames;
    this.qd_1 = $this_elementNames.gd();
  }
  protoOf(elementNames$1).f = function () {
    return this.qd_1 > 0;
  };
  protoOf(elementNames$1).g = function () {
    var tmp = this.rd_1.gd();
    var tmp1 = this.qd_1;
    this.qd_1 = tmp1 - 1 | 0;
    return this.rd_1.id(tmp - tmp1 | 0);
  };
  function _no_name_provided__qut3iv_0($this_elementNames) {
    this.sd_1 = $this_elementNames;
  }
  protoOf(_no_name_provided__qut3iv_0).e = function () {
    // Inline function 'kotlinx.serialization.descriptors.<get-elementNames>.<anonymous>' call
    return new elementNames$1(this.sd_1);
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
    return new SerialDescriptorImpl(serialName, kind, sdBuilder.wd_1.h(), toList(typeParameters), sdBuilder);
  }
  function ClassSerialDescriptorBuilder(serialName) {
    this.td_1 = serialName;
    this.ud_1 = false;
    this.vd_1 = emptyList();
    this.wd_1 = ArrayList_init_$Create$();
    this.xd_1 = HashSet_init_$Create$();
    this.yd_1 = ArrayList_init_$Create$();
    this.zd_1 = ArrayList_init_$Create$();
    this.ae_1 = ArrayList_init_$Create$();
  }
  function _get__hashCode__tgwhef($this) {
    // Inline function 'kotlin.getValue' call
    var this_0 = $this.me_1;
    _hashCode$factory();
    return this_0.i1();
  }
  function SerialDescriptorImpl$_hashCode$delegate$lambda(this$0) {
    return function () {
      return hashCodeImpl(this$0, this$0.le_1);
    };
  }
  function SerialDescriptorImpl$toString$lambda(this$0) {
    return function (it) {
      return this$0.id(it) + ': ' + this$0.ld(it).dd();
    };
  }
  function SerialDescriptorImpl(serialName, kind, elementsCount, typeParameters, builder) {
    this.be_1 = serialName;
    this.ce_1 = kind;
    this.de_1 = elementsCount;
    this.ee_1 = builder.vd_1;
    this.fe_1 = toHashSet(builder.wd_1);
    var tmp = this;
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_0 = builder.wd_1;
    tmp.ge_1 = copyToArray(this_0);
    this.he_1 = compactArray(builder.yd_1);
    var tmp_0 = this;
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_1 = builder.zd_1;
    tmp_0.ie_1 = copyToArray(this_1);
    this.je_1 = toBooleanArray(builder.ae_1);
    var tmp_1 = this;
    // Inline function 'kotlin.collections.map' call
    var this_2 = withIndex(this.ge_1);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
    var tmp0_iterator = this_2.e();
    while (tmp0_iterator.f()) {
      var item = tmp0_iterator.g();
      // Inline function 'kotlinx.serialization.descriptors.SerialDescriptorImpl.name2Index.<anonymous>' call
      var tmp$ret$2 = to(item.oa_1, item.na_1);
      destination.m(tmp$ret$2);
    }
    tmp_1.ke_1 = toMap(destination);
    this.le_1 = compactArray(typeParameters);
    var tmp_2 = this;
    tmp_2.me_1 = lazy(SerialDescriptorImpl$_hashCode$delegate$lambda(this));
  }
  protoOf(SerialDescriptorImpl).dd = function () {
    return this.be_1;
  };
  protoOf(SerialDescriptorImpl).ed = function () {
    return this.ce_1;
  };
  protoOf(SerialDescriptorImpl).gd = function () {
    return this.de_1;
  };
  protoOf(SerialDescriptorImpl).hd = function () {
    return this.ee_1;
  };
  protoOf(SerialDescriptorImpl).ne = function () {
    return this.fe_1;
  };
  protoOf(SerialDescriptorImpl).id = function (index) {
    return getChecked(this.ge_1, index);
  };
  protoOf(SerialDescriptorImpl).jd = function (name) {
    var tmp0_elvis_lhs = this.ke_1.l1(name);
    return tmp0_elvis_lhs == null ? -3 : tmp0_elvis_lhs;
  };
  protoOf(SerialDescriptorImpl).kd = function (index) {
    return getChecked(this.ie_1, index);
  };
  protoOf(SerialDescriptorImpl).ld = function (index) {
    return getChecked(this.he_1, index);
  };
  protoOf(SerialDescriptorImpl).md = function (index) {
    return getChecked_0(this.je_1, index);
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
      if (!(this.dd() === other.dd())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      // Inline function 'kotlinx.serialization.descriptors.SerialDescriptorImpl.equals.<anonymous>' call
      if (!contentEquals(this.le_1, other.le_1)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.gd() === other.gd())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      var inductionVariable = 0;
      var last = this.gd();
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(this.ld(index).dd() === other.ld(index).dd())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
          if (!equals(this.ld(index).ed(), other.ld(index).ed())) {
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
    var tmp = until(0, this.de_1);
    var tmp_0 = this.be_1 + '(';
    return joinToString(tmp, ', ', tmp_0, ')', VOID, VOID, SerialDescriptorImpl$toString$lambda(this));
  };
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
    return ensureNotNull(getKClassFromExpression(this).f8());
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
  function PolymorphicKind() {
  }
  function AbstractDecoder() {
  }
  protoOf(AbstractDecoder).oe = function () {
    throw SerializationException_init_$Create$_0(toString(getKClassFromExpression(this)) + " can't retrieve untyped values");
  };
  protoOf(AbstractDecoder).pe = function () {
    return true;
  };
  protoOf(AbstractDecoder).qe = function () {
    return null;
  };
  protoOf(AbstractDecoder).re = function () {
    var tmp = this.oe();
    return typeof tmp === 'boolean' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).se = function () {
    var tmp = this.oe();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).te = function () {
    var tmp = this.oe();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).ue = function () {
    var tmp = this.oe();
    return typeof tmp === 'string' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).ve = function (enumDescriptor) {
    var tmp = this.oe();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).we = function (deserializer, previousValue) {
    return this.xe(deserializer);
  };
  protoOf(AbstractDecoder).ye = function (descriptor) {
    return this;
  };
  protoOf(AbstractDecoder).ze = function (descriptor) {
  };
  protoOf(AbstractDecoder).af = function (descriptor, index) {
    return this.re();
  };
  protoOf(AbstractDecoder).bf = function (descriptor, index) {
    return this.se();
  };
  protoOf(AbstractDecoder).cf = function (descriptor, index) {
    return this.te();
  };
  protoOf(AbstractDecoder).df = function (descriptor, index) {
    return this.ue();
  };
  protoOf(AbstractDecoder).ef = function (descriptor, index, deserializer, previousValue) {
    return this.we(deserializer, previousValue);
  };
  protoOf(AbstractDecoder).gf = function (descriptor, index, deserializer, previousValue) {
    // Inline function 'kotlinx.serialization.encoding.decodeIfNullable' call
    var isNullabilitySupported = deserializer.qc().xc();
    var tmp;
    if (isNullabilitySupported || this.pe()) {
      // Inline function 'kotlinx.serialization.encoding.AbstractDecoder.decodeNullableSerializableElement.<anonymous>' call
      tmp = this.we(deserializer, previousValue);
    } else {
      tmp = this.qe();
    }
    return tmp;
  };
  function AbstractEncoder() {
  }
  protoOf(AbstractEncoder).ye = function (descriptor) {
    return this;
  };
  protoOf(AbstractEncoder).ze = function (descriptor) {
  };
  protoOf(AbstractEncoder).lf = function (descriptor, index) {
    return true;
  };
  protoOf(AbstractEncoder).mf = function (value) {
    throw SerializationException_init_$Create$_0('Non-serializable ' + toString(getKClassFromExpression(value)) + ' is not supported by ' + toString(getKClassFromExpression(this)) + ' encoder');
  };
  protoOf(AbstractEncoder).nf = function () {
    throw SerializationException_init_$Create$_0("'null' is not supported by default");
  };
  protoOf(AbstractEncoder).of = function (value) {
    return this.mf(value);
  };
  protoOf(AbstractEncoder).pf = function (value) {
    return this.mf(value);
  };
  protoOf(AbstractEncoder).qf = function (value) {
    return this.mf(value);
  };
  protoOf(AbstractEncoder).rf = function (value) {
    return this.mf(value);
  };
  protoOf(AbstractEncoder).sf = function (enumDescriptor, index) {
    return this.mf(index);
  };
  protoOf(AbstractEncoder).tf = function (descriptor, index, value) {
    if (this.lf(descriptor, index)) {
      this.of(value);
    }
  };
  protoOf(AbstractEncoder).uf = function (descriptor, index, value) {
    if (this.lf(descriptor, index)) {
      this.pf(value);
    }
  };
  protoOf(AbstractEncoder).vf = function (descriptor, index, value) {
    if (this.lf(descriptor, index)) {
      this.qf(value);
    }
  };
  protoOf(AbstractEncoder).wf = function (descriptor, index, value) {
    if (this.lf(descriptor, index)) {
      this.rf(value);
    }
  };
  protoOf(AbstractEncoder).xf = function (descriptor, index, serializer, value) {
    if (this.lf(descriptor, index)) {
      this.yf(serializer, value);
    }
  };
  protoOf(AbstractEncoder).zf = function (descriptor, index, serializer, value) {
    if (this.lf(descriptor, index)) {
      this.ag(serializer, value);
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
  protoOf(AbstractPolymorphicSerializer).vc = function (decoder, klassName) {
    return decoder.hf().eg(this.uc(), klassName);
  };
  protoOf(AbstractPolymorphicSerializer).tc = function (encoder, value) {
    return encoder.hf().fg(this.uc(), value);
  };
  function throwSubtypeNotRegistered(subClass, baseClass) {
    var tmp0_elvis_lhs = subClass.f8();
    throwSubtypeNotRegistered_0(tmp0_elvis_lhs == null ? toString(subClass) : tmp0_elvis_lhs, baseClass);
  }
  function throwSubtypeNotRegistered_0(subClassName, baseClass) {
    var scope = "in the polymorphic scope of '" + baseClass.f8() + "'";
    throw SerializationException_init_$Create$_0(subClassName == null ? 'Class discriminator was missing and no default serializers were registered ' + scope + '.' : "Serializer for subclass '" + subClassName + "' is not found " + scope + '.\n' + ("Check if class with serial name '" + subClassName + "' exists and serializer is registered in a corresponding SerializersModule.\n") + ("To be registered automatically, class '" + subClassName + "' has to be '@Serializable', and the base class '" + baseClass.f8() + "' has to be sealed and '@Serializable'."));
  }
  function CachedNames() {
  }
  function ArrayListClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(ArrayListClassDesc).dd = function () {
    return 'kotlin.collections.ArrayList';
  };
  function LinkedHashMapClassDesc(keyDesc, valueDesc) {
    MapLikeDescriptor.call(this, 'kotlin.collections.LinkedHashMap', keyDesc, valueDesc);
  }
  function ArrayClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(ArrayClassDesc).dd = function () {
    return 'kotlin.Array';
  };
  function ListLikeDescriptor(elementDescriptor) {
    this.ig_1 = elementDescriptor;
    this.jg_1 = 1;
  }
  protoOf(ListLikeDescriptor).ed = function () {
    return LIST_getInstance();
  };
  protoOf(ListLikeDescriptor).gd = function () {
    return this.jg_1;
  };
  protoOf(ListLikeDescriptor).id = function (index) {
    return index.toString();
  };
  protoOf(ListLikeDescriptor).jd = function (name) {
    var tmp0_elvis_lhs = toIntOrNull(name);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalArgumentException_init_$Create$(name + ' is not a valid list index');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(ListLikeDescriptor).md = function (index) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(index >= 0)) {
      // Inline function 'kotlinx.serialization.internal.ListLikeDescriptor.isElementOptional.<anonymous>' call
      var message = 'Illegal index ' + index + ', ' + this.dd() + ' expects only non-negative indices';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return false;
  };
  protoOf(ListLikeDescriptor).kd = function (index) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(index >= 0)) {
      // Inline function 'kotlinx.serialization.internal.ListLikeDescriptor.getElementAnnotations.<anonymous>' call
      var message = 'Illegal index ' + index + ', ' + this.dd() + ' expects only non-negative indices';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return emptyList();
  };
  protoOf(ListLikeDescriptor).ld = function (index) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(index >= 0)) {
      // Inline function 'kotlinx.serialization.internal.ListLikeDescriptor.getElementDescriptor.<anonymous>' call
      var message = 'Illegal index ' + index + ', ' + this.dd() + ' expects only non-negative indices';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return this.ig_1;
  };
  protoOf(ListLikeDescriptor).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ListLikeDescriptor))
      return false;
    if (equals(this.ig_1, other.ig_1) && this.dd() === other.dd())
      return true;
    return false;
  };
  protoOf(ListLikeDescriptor).hashCode = function () {
    return imul(hashCode(this.ig_1), 31) + getStringHashCode(this.dd()) | 0;
  };
  protoOf(ListLikeDescriptor).toString = function () {
    return this.dd() + '(' + toString(this.ig_1) + ')';
  };
  function MapLikeDescriptor(serialName, keyDescriptor, valueDescriptor) {
    this.kg_1 = serialName;
    this.lg_1 = keyDescriptor;
    this.mg_1 = valueDescriptor;
    this.ng_1 = 2;
  }
  protoOf(MapLikeDescriptor).dd = function () {
    return this.kg_1;
  };
  protoOf(MapLikeDescriptor).ed = function () {
    return MAP_getInstance();
  };
  protoOf(MapLikeDescriptor).gd = function () {
    return this.ng_1;
  };
  protoOf(MapLikeDescriptor).id = function (index) {
    return index.toString();
  };
  protoOf(MapLikeDescriptor).jd = function (name) {
    var tmp0_elvis_lhs = toIntOrNull(name);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalArgumentException_init_$Create$(name + ' is not a valid map index');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(MapLikeDescriptor).md = function (index) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(index >= 0)) {
      // Inline function 'kotlinx.serialization.internal.MapLikeDescriptor.isElementOptional.<anonymous>' call
      var message = 'Illegal index ' + index + ', ' + this.dd() + ' expects only non-negative indices';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return false;
  };
  protoOf(MapLikeDescriptor).kd = function (index) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(index >= 0)) {
      // Inline function 'kotlinx.serialization.internal.MapLikeDescriptor.getElementAnnotations.<anonymous>' call
      var message = 'Illegal index ' + index + ', ' + this.dd() + ' expects only non-negative indices';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return emptyList();
  };
  protoOf(MapLikeDescriptor).ld = function (index) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(index >= 0)) {
      // Inline function 'kotlinx.serialization.internal.MapLikeDescriptor.getElementDescriptor.<anonymous>' call
      var message = 'Illegal index ' + index + ', ' + this.dd() + ' expects only non-negative indices';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    var tmp;
    switch (index % 2 | 0) {
      case 0:
        tmp = this.lg_1;
        break;
      case 1:
        tmp = this.mg_1;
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
    if (!(this.dd() === other.dd()))
      return false;
    if (!equals(this.lg_1, other.lg_1))
      return false;
    if (!equals(this.mg_1, other.mg_1))
      return false;
    return true;
  };
  protoOf(MapLikeDescriptor).hashCode = function () {
    var result = getStringHashCode(this.dd());
    result = imul(31, result) + hashCode(this.lg_1) | 0;
    result = imul(31, result) + hashCode(this.mg_1) | 0;
    return result;
  };
  protoOf(MapLikeDescriptor).toString = function () {
    return this.dd() + '(' + toString(this.lg_1) + ', ' + toString(this.mg_1) + ')';
  };
  function ArrayListSerializer(element) {
    CollectionSerializer.call(this, element);
    this.rg_1 = new ArrayListClassDesc(element.qc());
  }
  protoOf(ArrayListSerializer).qc = function () {
    return this.rg_1;
  };
  protoOf(ArrayListSerializer).sg = function () {
    // Inline function 'kotlin.collections.arrayListOf' call
    return ArrayList_init_$Create$();
  };
  protoOf(ArrayListSerializer).tg = function (_this__u8e3s4) {
    return _this__u8e3s4.h();
  };
  protoOf(ArrayListSerializer).ug = function (_this__u8e3s4) {
    return this.tg(_this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ArrayListSerializer).vg = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(ArrayListSerializer).wg = function (_this__u8e3s4) {
    return this.vg(_this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ArrayListSerializer).xg = function (_this__u8e3s4) {
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : null;
    return tmp0_elvis_lhs == null ? ArrayList_init_$Create$_1(_this__u8e3s4) : tmp0_elvis_lhs;
  };
  protoOf(ArrayListSerializer).yg = function (_this__u8e3s4) {
    return this.xg((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, KtList) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ArrayListSerializer).zg = function (_this__u8e3s4, size) {
    return _this__u8e3s4.o4(size);
  };
  protoOf(ArrayListSerializer).ah = function (_this__u8e3s4, size) {
    return this.zg(_this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE(), size);
  };
  protoOf(ArrayListSerializer).bh = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.v3(index, element);
  };
  protoOf(ArrayListSerializer).ch = function (_this__u8e3s4, index, element) {
    var tmp = _this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE();
    return this.bh(tmp, index, (element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  function LinkedHashMapSerializer(kSerializer, vSerializer) {
    MapLikeSerializer.call(this, kSerializer, vSerializer);
    this.oh_1 = new LinkedHashMapClassDesc(kSerializer.qc(), vSerializer.qc());
  }
  protoOf(LinkedHashMapSerializer).qc = function () {
    return this.oh_1;
  };
  protoOf(LinkedHashMapSerializer).ph = function (_this__u8e3s4) {
    return _this__u8e3s4.h();
  };
  protoOf(LinkedHashMapSerializer).qh = function (_this__u8e3s4) {
    return this.ph((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, KtMap) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).rh = function (_this__u8e3s4) {
    // Inline function 'kotlin.collections.iterator' call
    return _this__u8e3s4.o1().e();
  };
  protoOf(LinkedHashMapSerializer).sh = function (_this__u8e3s4) {
    return this.rh((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, KtMap) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).sg = function () {
    return LinkedHashMap_init_$Create$();
  };
  protoOf(LinkedHashMapSerializer).th = function (_this__u8e3s4) {
    return imul(_this__u8e3s4.h(), 2);
  };
  protoOf(LinkedHashMapSerializer).ug = function (_this__u8e3s4) {
    return this.th(_this__u8e3s4 instanceof LinkedHashMap ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).uh = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(LinkedHashMapSerializer).wg = function (_this__u8e3s4) {
    return this.uh(_this__u8e3s4 instanceof LinkedHashMap ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).vh = function (_this__u8e3s4) {
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof LinkedHashMap ? _this__u8e3s4 : null;
    return tmp0_elvis_lhs == null ? LinkedHashMap_init_$Create$_0(_this__u8e3s4) : tmp0_elvis_lhs;
  };
  protoOf(LinkedHashMapSerializer).yg = function (_this__u8e3s4) {
    return this.vh((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, KtMap) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).wh = function (_this__u8e3s4, size) {
  };
  protoOf(LinkedHashMapSerializer).ah = function (_this__u8e3s4, size) {
    return this.wh(_this__u8e3s4 instanceof LinkedHashMap ? _this__u8e3s4 : THROW_CCE(), size);
  };
  function ReferenceArraySerializer(kClass, eSerializer) {
    CollectionLikeSerializer.call(this, eSerializer);
    this.ci_1 = kClass;
    this.di_1 = new ArrayClassDesc(eSerializer.qc());
  }
  protoOf(ReferenceArraySerializer).qc = function () {
    return this.di_1;
  };
  protoOf(ReferenceArraySerializer).ei = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(ReferenceArraySerializer).qh = function (_this__u8e3s4) {
    return this.ei((!(_this__u8e3s4 == null) ? isArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).fi = function (_this__u8e3s4) {
    return arrayIterator(_this__u8e3s4);
  };
  protoOf(ReferenceArraySerializer).sh = function (_this__u8e3s4) {
    return this.fi((!(_this__u8e3s4 == null) ? isArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).sg = function () {
    // Inline function 'kotlin.collections.arrayListOf' call
    return ArrayList_init_$Create$();
  };
  protoOf(ReferenceArraySerializer).gi = function (_this__u8e3s4) {
    return _this__u8e3s4.h();
  };
  protoOf(ReferenceArraySerializer).ug = function (_this__u8e3s4) {
    return this.gi(_this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).hi = function (_this__u8e3s4) {
    return toNativeArrayImpl(_this__u8e3s4, this.ci_1);
  };
  protoOf(ReferenceArraySerializer).wg = function (_this__u8e3s4) {
    return this.hi(_this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).ii = function (_this__u8e3s4) {
    return ArrayList_init_$Create$_1(asList(_this__u8e3s4));
  };
  protoOf(ReferenceArraySerializer).yg = function (_this__u8e3s4) {
    return this.ii((!(_this__u8e3s4 == null) ? isArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).ji = function (_this__u8e3s4, size) {
    return _this__u8e3s4.o4(size);
  };
  protoOf(ReferenceArraySerializer).ah = function (_this__u8e3s4, size) {
    return this.ji(_this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE(), size);
  };
  protoOf(ReferenceArraySerializer).ki = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.v3(index, element);
  };
  protoOf(ReferenceArraySerializer).ch = function (_this__u8e3s4, index, element) {
    var tmp = _this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE();
    return this.ki(tmp, index, (element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  function CollectionSerializer(element) {
    CollectionLikeSerializer.call(this, element);
  }
  protoOf(CollectionSerializer).eh = function (_this__u8e3s4) {
    return _this__u8e3s4.h();
  };
  protoOf(CollectionSerializer).qh = function (_this__u8e3s4) {
    return this.eh((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, Collection) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(CollectionSerializer).fh = function (_this__u8e3s4) {
    return _this__u8e3s4.e();
  };
  protoOf(CollectionSerializer).sh = function (_this__u8e3s4) {
    return this.fh((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, Collection) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  function MapLikeSerializer(keySerializer, valueSerializer) {
    AbstractCollectionSerializer.call(this);
    this.xh_1 = keySerializer;
    this.yh_1 = valueSerializer;
  }
  protoOf(MapLikeSerializer).zh = function (decoder, builder, startIndex, size) {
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
        this.ai(decoder, startIndex + index | 0, builder, false);
      }
       while (!(index === last));
  };
  protoOf(MapLikeSerializer).ih = function (decoder, builder, startIndex, size) {
    return this.zh(decoder, (!(builder == null) ? isInterface(builder, KtMutableMap) : false) ? builder : THROW_CCE(), startIndex, size);
  };
  protoOf(MapLikeSerializer).ai = function (decoder, index, builder, checkIndex) {
    var key = decoder.ff(this.qc(), index, this.xh_1);
    var tmp;
    if (checkIndex) {
      // Inline function 'kotlin.also' call
      var this_0 = decoder.jf(this.qc());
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
    if (builder.j1(key)) {
      var tmp_2 = this.yh_1.qc().ed();
      tmp_1 = !(tmp_2 instanceof PrimitiveKind);
    } else {
      tmp_1 = false;
    }
    if (tmp_1) {
      tmp_0 = decoder.ef(this.qc(), vIndex, this.yh_1, getValue(builder, key));
    } else {
      tmp_0 = decoder.ff(this.qc(), vIndex, this.yh_1);
    }
    var value = tmp_0;
    // Inline function 'kotlin.collections.set' call
    builder.p1(key, value);
  };
  protoOf(MapLikeSerializer).jh = function (decoder, index, builder, checkIndex) {
    return this.ai(decoder, index, (!(builder == null) ? isInterface(builder, KtMutableMap) : false) ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(MapLikeSerializer).hh = function (encoder, value) {
    var size = this.qh(value);
    // Inline function 'kotlinx.serialization.encoding.encodeCollection' call
    var descriptor = this.qc();
    var composite = encoder.cg(descriptor, size);
    // Inline function 'kotlinx.serialization.internal.MapLikeSerializer.serialize.<anonymous>' call
    var iterator = this.sh(value);
    var index = 0;
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var tmp0_iterator = iterator;
    while (tmp0_iterator.f()) {
      var element = tmp0_iterator.g();
      // Inline function 'kotlinx.serialization.internal.MapLikeSerializer.serialize.<anonymous>.<anonymous>' call
      // Inline function 'kotlin.collections.component1' call
      var k = element.h1();
      // Inline function 'kotlin.collections.component2' call
      var v = element.i1();
      var tmp = this.qc();
      var tmp0 = index;
      index = tmp0 + 1 | 0;
      composite.xf(tmp, tmp0, this.xh_1, k);
      var tmp_0 = this.qc();
      var tmp1 = index;
      index = tmp1 + 1 | 0;
      composite.xf(tmp_0, tmp1, this.yh_1, v);
    }
    composite.ze(descriptor);
  };
  protoOf(MapLikeSerializer).rc = function (encoder, value) {
    return this.hh(encoder, (value == null ? true : !(value == null)) ? value : THROW_CCE());
  };
  function CollectionLikeSerializer(elementSerializer) {
    AbstractCollectionSerializer.call(this);
    this.gh_1 = elementSerializer;
  }
  protoOf(CollectionLikeSerializer).hh = function (encoder, value) {
    var size = this.qh(value);
    // Inline function 'kotlinx.serialization.encoding.encodeCollection' call
    var descriptor = this.qc();
    var composite = encoder.cg(descriptor, size);
    // Inline function 'kotlinx.serialization.internal.CollectionLikeSerializer.serialize.<anonymous>' call
    var iterator = this.sh(value);
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        composite.xf(this.qc(), index, this.gh_1, iterator.g());
      }
       while (inductionVariable < size);
    composite.ze(descriptor);
  };
  protoOf(CollectionLikeSerializer).rc = function (encoder, value) {
    return this.hh(encoder, (value == null ? true : !(value == null)) ? value : THROW_CCE());
  };
  protoOf(CollectionLikeSerializer).ih = function (decoder, builder, startIndex, size) {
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
        this.jh(decoder, startIndex + index | 0, builder, false);
      }
       while (inductionVariable < size);
  };
  protoOf(CollectionLikeSerializer).jh = function (decoder, index, builder, checkIndex) {
    this.ch(builder, index, decoder.ff(this.qc(), index, this.gh_1));
  };
  function readSize($this, decoder, builder) {
    var size = decoder.kf($this.qc());
    $this.ah(builder, size);
    return size;
  }
  function AbstractCollectionSerializer() {
  }
  protoOf(AbstractCollectionSerializer).lh = function (decoder, previous) {
    var tmp1_elvis_lhs = previous == null ? null : this.yg(previous);
    var builder = tmp1_elvis_lhs == null ? this.sg() : tmp1_elvis_lhs;
    var startIndex = this.ug(builder);
    var compositeDecoder = decoder.ye(this.qc());
    if (compositeDecoder.if()) {
      this.ih(compositeDecoder, builder, startIndex, readSize(this, compositeDecoder, builder));
    } else {
      $l$loop: while (true) {
        var index = compositeDecoder.jf(this.qc());
        if (index === -1)
          break $l$loop;
        this.kh(compositeDecoder, startIndex + index | 0, builder);
      }
    }
    compositeDecoder.ze(this.qc());
    return this.wg(builder);
  };
  protoOf(AbstractCollectionSerializer).sc = function (decoder) {
    return this.lh(decoder, null);
  };
  protoOf(AbstractCollectionSerializer).kh = function (decoder, index, builder, checkIndex, $super) {
    checkIndex = checkIndex === VOID ? true : checkIndex;
    var tmp;
    if ($super === VOID) {
      this.jh(decoder, index, builder, checkIndex);
      tmp = Unit_instance;
    } else {
      tmp = $super.jh.call(this, decoder, index, builder, checkIndex);
    }
    return tmp;
  };
  function Companion() {
    Companion_instance = this;
    this.li_1 = longArray(0);
  }
  var Companion_instance;
  function Companion_getInstance() {
    if (Companion_instance == null)
      new Companion();
    return Companion_instance;
  }
  function prepareHighMarksArray($this, elementsCount) {
    var slotsCount = (elementsCount - 1 | 0) >>> 6 | 0;
    var elementsInLastSlot = elementsCount & 63;
    var highMarks = longArray(slotsCount);
    if (!(elementsInLastSlot === 0)) {
      highMarks[get_lastIndex(highMarks)] = (new Long(-1, -1)).g2(elementsCount);
    }
    return highMarks;
  }
  function markHigh($this, index) {
    var slot = (index >>> 6 | 0) - 1 | 0;
    var offsetInSlot = index & 63;
    $this.pi_1[slot] = $this.pi_1[slot].h2((new Long(1, 0)).g2(offsetInSlot));
  }
  function nextUnmarkedHighIndex($this) {
    var inductionVariable = 0;
    var last = $this.pi_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var slot = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var slotOffset = imul(slot + 1 | 0, 64);
        var slotMarks = $this.pi_1[slot];
        while (!slotMarks.equals(new Long(-1, -1))) {
          var indexInSlot = countTrailingZeroBits(slotMarks.f2());
          slotMarks = slotMarks.h2((new Long(1, 0)).g2(indexInSlot));
          var index = slotOffset + indexInSlot | 0;
          if ($this.ni_1($this.mi_1, index)) {
            $this.pi_1[slot] = slotMarks;
            return index;
          }
        }
        $this.pi_1[slot] = slotMarks;
      }
       while (inductionVariable <= last);
    return -1;
  }
  function ElementMarker(descriptor, readIfAbsent) {
    Companion_getInstance();
    this.mi_1 = descriptor;
    this.ni_1 = readIfAbsent;
    var elementsCount = this.mi_1.gd();
    if (elementsCount <= 64) {
      var tmp = this;
      var tmp_0;
      if (elementsCount === 64) {
        tmp_0 = new Long(0, 0);
      } else {
        tmp_0 = (new Long(-1, -1)).g2(elementsCount);
      }
      tmp.oi_1 = tmp_0;
      this.pi_1 = Companion_getInstance().li_1;
    } else {
      this.oi_1 = new Long(0, 0);
      this.pi_1 = prepareHighMarksArray(this, elementsCount);
    }
  }
  protoOf(ElementMarker).qi = function (index) {
    if (index < 64) {
      this.oi_1 = this.oi_1.h2((new Long(1, 0)).g2(index));
    } else {
      markHigh(this, index);
    }
  };
  protoOf(ElementMarker).ri = function () {
    var elementsCount = this.mi_1.gd();
    while (!this.oi_1.equals(new Long(-1, -1))) {
      var index = countTrailingZeroBits(this.oi_1.f2());
      this.oi_1 = this.oi_1.h2((new Long(1, 0)).g2(index));
      if (this.ni_1(this.mi_1, index)) {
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
    var d = new EnumDescriptor(serialName, $this.si_1.length);
    // Inline function 'kotlin.collections.forEach' call
    var indexedObject = $this.si_1;
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var element = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlinx.serialization.internal.EnumSerializer.createUnmarkedDescriptor.<anonymous>' call
      d.hj(element.q1_1);
    }
    return d;
  }
  function EnumSerializer$descriptor$delegate$lambda(this$0, $serialName) {
    return function () {
      var tmp0_elvis_lhs = this$0.ti_1;
      return tmp0_elvis_lhs == null ? createUnmarkedDescriptor(this$0, $serialName) : tmp0_elvis_lhs;
    };
  }
  function EnumSerializer(serialName, values) {
    this.si_1 = values;
    this.ti_1 = null;
    var tmp = this;
    tmp.ui_1 = lazy(EnumSerializer$descriptor$delegate$lambda(this, serialName));
  }
  protoOf(EnumSerializer).qc = function () {
    // Inline function 'kotlin.getValue' call
    var this_0 = this.ui_1;
    descriptor$factory();
    return this_0.i1();
  };
  protoOf(EnumSerializer).ij = function (encoder, value) {
    var index = indexOf(this.si_1, value);
    if (index === -1) {
      throw SerializationException_init_$Create$_0(toString(value) + ' is not a valid enum ' + this.qc().dd() + ', ' + ('must be one of ' + contentToString(this.si_1)));
    }
    encoder.sf(this.qc(), index);
  };
  protoOf(EnumSerializer).rc = function (encoder, value) {
    return this.ij(encoder, value instanceof Enum ? value : THROW_CCE());
  };
  protoOf(EnumSerializer).sc = function (decoder) {
    var index = decoder.ve(this.qc());
    if (!(0 <= index ? index <= (this.si_1.length - 1 | 0) : false)) {
      throw SerializationException_init_$Create$_0('' + index + ' is not among valid ' + this.qc().dd() + ' enum values, ' + ('values size is ' + this.si_1.length));
    }
    return this.si_1[index];
  };
  protoOf(EnumSerializer).toString = function () {
    return 'kotlinx.serialization.internal.EnumSerializer<' + this.qc().dd() + '>';
  };
  function _get_elementDescriptors__y23q9p($this) {
    // Inline function 'kotlin.getValue' call
    var this_0 = $this.wj_1;
    elementDescriptors$factory();
    return this_0.i1();
  }
  function EnumDescriptor$elementDescriptors$delegate$lambda($elementsCount, $name, this$0) {
    return function () {
      var tmp = 0;
      var tmp_0 = $elementsCount;
      // Inline function 'kotlin.arrayOfNulls' call
      var tmp_1 = fillArrayVal(Array(tmp_0), null);
      while (tmp < tmp_0) {
        var tmp_2 = tmp;
        tmp_1[tmp_2] = buildSerialDescriptor($name + '.' + this$0.id(tmp_2), OBJECT_getInstance(), []);
        tmp = tmp + 1 | 0;
      }
      return tmp_1;
    };
  }
  function EnumDescriptor(name, elementsCount) {
    PluginGeneratedSerialDescriptor.call(this, name, VOID, elementsCount);
    this.vj_1 = ENUM_getInstance();
    var tmp = this;
    tmp.wj_1 = lazy(EnumDescriptor$elementDescriptors$delegate$lambda(elementsCount, name, this));
  }
  protoOf(EnumDescriptor).ed = function () {
    return this.vj_1;
  };
  protoOf(EnumDescriptor).ld = function (index) {
    return getChecked(_get_elementDescriptors__y23q9p(this), index);
  };
  protoOf(EnumDescriptor).equals = function (other) {
    if (this === other)
      return true;
    if (other == null)
      return false;
    if (!(!(other == null) ? isInterface(other, SerialDescriptor) : false))
      return false;
    if (!(other.ed() === ENUM_getInstance()))
      return false;
    if (!(this.dd() === other.dd()))
      return false;
    if (!equals(cachedSerialNames(this), cachedSerialNames(other)))
      return false;
    return true;
  };
  protoOf(EnumDescriptor).toString = function () {
    return joinToString(get_elementNames(this), ', ', this.dd() + '(', ')');
  };
  protoOf(EnumDescriptor).hashCode = function () {
    var result = getStringHashCode(this.dd());
    // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
    // Inline function 'kotlin.collections.fold' call
    var accumulator = 1;
    var tmp0_iterator = get_elementNames(this).e();
    while (tmp0_iterator.f()) {
      var element = tmp0_iterator.g();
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
      return receiver.qc();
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
    this.lk_1 = true;
  }
  protoOf(InlineClassDescriptor).fd = function () {
    return this.lk_1;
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
      if (!(this.dd() === other.dd())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      // Inline function 'kotlinx.serialization.internal.InlineClassDescriptor.equals.<anonymous>' call
      if (!(other.lk_1 && contentEquals(this.xj(), other.xj()))) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.gd() === other.gd())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      var inductionVariable = 0;
      var last = this.gd();
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(this.ld(index).dd() === other.ld(index).dd())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
          if (!equals(this.ld(index).ed(), other.ld(index).ed())) {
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
    this.mk_1 = $primitiveSerializer;
  }
  protoOf(InlinePrimitiveDescriptor$1).nk = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [this.mk_1];
  };
  protoOf(InlinePrimitiveDescriptor$1).qc = function () {
    var message = 'unsupported';
    throw IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(InlinePrimitiveDescriptor$1).rc = function (encoder, value) {
    // Inline function 'kotlin.error' call
    var message = 'unsupported';
    throw IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(InlinePrimitiveDescriptor$1).sc = function (decoder) {
    // Inline function 'kotlin.error' call
    var message = 'unsupported';
    throw IllegalStateException_init_$Create$(toString(message));
  };
  function jsonCachedSerialNames(_this__u8e3s4) {
    return cachedSerialNames(_this__u8e3s4);
  }
  function NullableSerializer(serializer) {
    this.pk_1 = serializer;
    this.qk_1 = new SerialDescriptorForNullable(this.pk_1.qc());
  }
  protoOf(NullableSerializer).qc = function () {
    return this.qk_1;
  };
  protoOf(NullableSerializer).rk = function (encoder, value) {
    if (!(value == null)) {
      encoder.bg();
      encoder.yf(this.pk_1, value);
    } else {
      encoder.nf();
    }
  };
  protoOf(NullableSerializer).rc = function (encoder, value) {
    return this.rk(encoder, (value == null ? true : !(value == null)) ? value : THROW_CCE());
  };
  protoOf(NullableSerializer).sc = function (decoder) {
    return decoder.pe() ? decoder.xe(this.pk_1) : decoder.qe();
  };
  protoOf(NullableSerializer).equals = function (other) {
    if (this === other)
      return true;
    if (other == null || !getKClassFromExpression(this).equals(getKClassFromExpression(other)))
      return false;
    if (!(other instanceof NullableSerializer))
      THROW_CCE();
    if (!equals(this.pk_1, other.pk_1))
      return false;
    return true;
  };
  protoOf(NullableSerializer).hashCode = function () {
    return hashCode(this.pk_1);
  };
  function SerialDescriptorForNullable(original) {
    this.zc_1 = original;
    this.ad_1 = this.zc_1.dd() + '?';
    this.bd_1 = cachedSerialNames(this.zc_1);
  }
  protoOf(SerialDescriptorForNullable).hd = function () {
    return this.zc_1.hd();
  };
  protoOf(SerialDescriptorForNullable).gd = function () {
    return this.zc_1.gd();
  };
  protoOf(SerialDescriptorForNullable).fd = function () {
    return this.zc_1.fd();
  };
  protoOf(SerialDescriptorForNullable).ed = function () {
    return this.zc_1.ed();
  };
  protoOf(SerialDescriptorForNullable).kd = function (index) {
    return this.zc_1.kd(index);
  };
  protoOf(SerialDescriptorForNullable).ld = function (index) {
    return this.zc_1.ld(index);
  };
  protoOf(SerialDescriptorForNullable).jd = function (name) {
    return this.zc_1.jd(name);
  };
  protoOf(SerialDescriptorForNullable).id = function (index) {
    return this.zc_1.id(index);
  };
  protoOf(SerialDescriptorForNullable).md = function (index) {
    return this.zc_1.md(index);
  };
  protoOf(SerialDescriptorForNullable).dd = function () {
    return this.ad_1;
  };
  protoOf(SerialDescriptorForNullable).ne = function () {
    return this.bd_1;
  };
  protoOf(SerialDescriptorForNullable).xc = function () {
    return true;
  };
  protoOf(SerialDescriptorForNullable).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof SerialDescriptorForNullable))
      return false;
    if (!equals(this.zc_1, other.zc_1))
      return false;
    return true;
  };
  protoOf(SerialDescriptorForNullable).toString = function () {
    return toString(this.zc_1) + '?';
  };
  protoOf(SerialDescriptorForNullable).hashCode = function () {
    return imul(hashCode(this.zc_1), 31);
  };
  function get_EMPTY_DESCRIPTOR_ARRAY() {
    _init_properties_Platform_common_kt__3qzecs();
    return EMPTY_DESCRIPTOR_ARRAY;
  }
  var EMPTY_DESCRIPTOR_ARRAY;
  function cachedSerialNames(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    if (isInterface(_this__u8e3s4, CachedNames))
      return _this__u8e3s4.ne();
    var result = HashSet_init_$Create$_0(_this__u8e3s4.gd());
    var inductionVariable = 0;
    var last = _this__u8e3s4.gd();
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.plusAssign' call
        var element = _this__u8e3s4.id(i);
        result.m(element);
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
          var element = descriptor.id(i);
          missingFields.m(element);
        }
        missingFieldsBits = missingFieldsBits >>> 1 | 0;
      }
       while (inductionVariable < 32);
    throw MissingFieldException_init_$Create$(missingFields, descriptor.dd());
  }
  function _get_childSerializers__7vnyfa($this) {
    // Inline function 'kotlin.getValue' call
    var this_0 = $this.ej_1;
    childSerializers$factory();
    return this_0.i1();
  }
  function _get__hashCode__tgwhef_0($this) {
    // Inline function 'kotlin.getValue' call
    var this_0 = $this.gj_1;
    _hashCode$factory_0();
    return this_0.i1();
  }
  function buildIndices($this) {
    var indices = HashMap_init_$Create$();
    var inductionVariable = 0;
    var last = $this.zi_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.set' call
        var key = $this.zi_1[i];
        indices.p1(key, i);
      }
       while (inductionVariable <= last);
    return indices;
  }
  function PluginGeneratedSerialDescriptor$childSerializers$delegate$lambda(this$0) {
    return function () {
      var tmp0_safe_receiver = this$0.wi_1;
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.nk();
      return tmp1_elvis_lhs == null ? get_EMPTY_SERIALIZER_ARRAY() : tmp1_elvis_lhs;
    };
  }
  function PluginGeneratedSerialDescriptor$typeParameterDescriptors$delegate$lambda(this$0) {
    return function () {
      var tmp0_safe_receiver = this$0.wi_1;
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.ok();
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
          var tmp$ret$0 = item.qc();
          destination.m(tmp$ret$0);
        }
        tmp = destination;
      }
      return compactArray(tmp);
    };
  }
  function PluginGeneratedSerialDescriptor$_hashCode$delegate$lambda(this$0) {
    return function () {
      return hashCodeImpl(this$0, this$0.xj());
    };
  }
  function PluginGeneratedSerialDescriptor$toString$lambda(this$0) {
    return function (i) {
      return this$0.id(i) + ': ' + this$0.ld(i).dd();
    };
  }
  function PluginGeneratedSerialDescriptor(serialName, generatedSerializer, elementsCount) {
    generatedSerializer = generatedSerializer === VOID ? null : generatedSerializer;
    this.vi_1 = serialName;
    this.wi_1 = generatedSerializer;
    this.xi_1 = elementsCount;
    this.yi_1 = -1;
    var tmp = this;
    var tmp_0 = 0;
    var tmp_1 = this.xi_1;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_2 = fillArrayVal(Array(tmp_1), null);
    while (tmp_0 < tmp_1) {
      tmp_2[tmp_0] = '[UNINITIALIZED]';
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.zi_1 = tmp_2;
    var tmp_3 = this;
    // Inline function 'kotlin.arrayOfNulls' call
    var size = this.xi_1;
    tmp_3.aj_1 = fillArrayVal(Array(size), null);
    this.bj_1 = null;
    this.cj_1 = booleanArray(this.xi_1);
    this.dj_1 = emptyMap();
    var tmp_4 = this;
    var tmp_5 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    tmp_4.ej_1 = lazy_0(tmp_5, PluginGeneratedSerialDescriptor$childSerializers$delegate$lambda(this));
    var tmp_6 = this;
    var tmp_7 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    tmp_6.fj_1 = lazy_0(tmp_7, PluginGeneratedSerialDescriptor$typeParameterDescriptors$delegate$lambda(this));
    var tmp_8 = this;
    var tmp_9 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    tmp_8.gj_1 = lazy_0(tmp_9, PluginGeneratedSerialDescriptor$_hashCode$delegate$lambda(this));
  }
  protoOf(PluginGeneratedSerialDescriptor).dd = function () {
    return this.vi_1;
  };
  protoOf(PluginGeneratedSerialDescriptor).gd = function () {
    return this.xi_1;
  };
  protoOf(PluginGeneratedSerialDescriptor).ed = function () {
    return CLASS_getInstance();
  };
  protoOf(PluginGeneratedSerialDescriptor).hd = function () {
    var tmp0_elvis_lhs = this.bj_1;
    return tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
  };
  protoOf(PluginGeneratedSerialDescriptor).ne = function () {
    return this.dj_1.m1();
  };
  protoOf(PluginGeneratedSerialDescriptor).xj = function () {
    // Inline function 'kotlin.getValue' call
    var this_0 = this.fj_1;
    typeParameterDescriptors$factory();
    return this_0.i1();
  };
  protoOf(PluginGeneratedSerialDescriptor).yj = function (name, isOptional) {
    this.yi_1 = this.yi_1 + 1 | 0;
    this.zi_1[this.yi_1] = name;
    this.cj_1[this.yi_1] = isOptional;
    this.aj_1[this.yi_1] = null;
    if (this.yi_1 === (this.xi_1 - 1 | 0)) {
      this.dj_1 = buildIndices(this);
    }
  };
  protoOf(PluginGeneratedSerialDescriptor).hj = function (name, isOptional, $super) {
    isOptional = isOptional === VOID ? false : isOptional;
    var tmp;
    if ($super === VOID) {
      this.yj(name, isOptional);
      tmp = Unit_instance;
    } else {
      tmp = $super.yj.call(this, name, isOptional);
    }
    return tmp;
  };
  protoOf(PluginGeneratedSerialDescriptor).ld = function (index) {
    return getChecked(_get_childSerializers__7vnyfa(this), index).qc();
  };
  protoOf(PluginGeneratedSerialDescriptor).md = function (index) {
    return getChecked_0(this.cj_1, index);
  };
  protoOf(PluginGeneratedSerialDescriptor).kd = function (index) {
    var tmp0_elvis_lhs = getChecked(this.aj_1, index);
    return tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
  };
  protoOf(PluginGeneratedSerialDescriptor).id = function (index) {
    return getChecked(this.zi_1, index);
  };
  protoOf(PluginGeneratedSerialDescriptor).jd = function (name) {
    var tmp0_elvis_lhs = this.dj_1.l1(name);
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
      if (!(this.dd() === other.dd())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      // Inline function 'kotlinx.serialization.internal.PluginGeneratedSerialDescriptor.equals.<anonymous>' call
      if (!contentEquals(this.xj(), other.xj())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.gd() === other.gd())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      var inductionVariable = 0;
      var last = this.gd();
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(this.ld(index).dd() === other.ld(index).dd())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
          if (!equals(this.ld(index).ed(), other.ld(index).ed())) {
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
    var tmp = until(0, this.xi_1);
    var tmp_0 = this.dd() + '(';
    return joinToString(tmp, ', ', tmp_0, ')', VOID, VOID, PluginGeneratedSerialDescriptor$toString$lambda(this));
  };
  function hashCodeImpl(_this__u8e3s4, typeParams) {
    var result = getStringHashCode(_this__u8e3s4.dd());
    result = imul(31, result) + contentHashCode(typeParams) | 0;
    var elementDescriptors = get_elementDescriptors(_this__u8e3s4);
    // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
    // Inline function 'kotlin.collections.fold' call
    var accumulator = 1;
    var tmp0_iterator = elementDescriptors.e();
    while (tmp0_iterator.f()) {
      var element = tmp0_iterator.g();
      // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy.<anonymous>' call
      var hash = accumulator;
      var tmp = imul(31, hash);
      // Inline function 'kotlin.hashCode' call
      // Inline function 'kotlinx.serialization.internal.hashCodeImpl.<anonymous>' call
      var tmp0_safe_receiver = element.dd();
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
      accumulator = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    var namesHash = accumulator;
    // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
    // Inline function 'kotlin.collections.fold' call
    var accumulator_0 = 1;
    var tmp0_iterator_0 = elementDescriptors.e();
    while (tmp0_iterator_0.f()) {
      var element_0 = tmp0_iterator_0.g();
      // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy.<anonymous>' call
      var hash_0 = accumulator_0;
      var tmp_0 = imul(31, hash_0);
      // Inline function 'kotlin.hashCode' call
      // Inline function 'kotlinx.serialization.internal.hashCodeImpl.<anonymous>' call
      var tmp0_safe_receiver_0 = element_0.ed();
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
      return receiver.xj();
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
  function StringSerializer() {
    StringSerializer_instance = this;
    this.sk_1 = new PrimitiveSerialDescriptor('kotlin.String', STRING_getInstance());
  }
  protoOf(StringSerializer).qc = function () {
    return this.sk_1;
  };
  protoOf(StringSerializer).tk = function (encoder, value) {
    return encoder.rf(value);
  };
  protoOf(StringSerializer).rc = function (encoder, value) {
    return this.tk(encoder, (!(value == null) ? typeof value === 'string' : false) ? value : THROW_CCE());
  };
  protoOf(StringSerializer).sc = function (decoder) {
    return decoder.ue();
  };
  var StringSerializer_instance;
  function StringSerializer_getInstance() {
    if (StringSerializer_instance == null)
      new StringSerializer();
    return StringSerializer_instance;
  }
  function DoubleSerializer() {
    DoubleSerializer_instance = this;
    this.uk_1 = new PrimitiveSerialDescriptor('kotlin.Double', DOUBLE_getInstance());
  }
  protoOf(DoubleSerializer).qc = function () {
    return this.uk_1;
  };
  protoOf(DoubleSerializer).vk = function (encoder, value) {
    return encoder.qf(value);
  };
  protoOf(DoubleSerializer).rc = function (encoder, value) {
    return this.vk(encoder, (!(value == null) ? typeof value === 'number' : false) ? value : THROW_CCE());
  };
  protoOf(DoubleSerializer).sc = function (decoder) {
    return decoder.te();
  };
  var DoubleSerializer_instance;
  function DoubleSerializer_getInstance() {
    if (DoubleSerializer_instance == null)
      new DoubleSerializer();
    return DoubleSerializer_instance;
  }
  function IntSerializer() {
    IntSerializer_instance = this;
    this.wk_1 = new PrimitiveSerialDescriptor('kotlin.Int', INT_getInstance());
  }
  protoOf(IntSerializer).qc = function () {
    return this.wk_1;
  };
  protoOf(IntSerializer).xk = function (encoder, value) {
    return encoder.pf(value);
  };
  protoOf(IntSerializer).rc = function (encoder, value) {
    return this.xk(encoder, (!(value == null) ? typeof value === 'number' : false) ? value : THROW_CCE());
  };
  protoOf(IntSerializer).sc = function (decoder) {
    return decoder.se();
  };
  var IntSerializer_instance;
  function IntSerializer_getInstance() {
    if (IntSerializer_instance == null)
      new IntSerializer();
    return IntSerializer_instance;
  }
  function BooleanSerializer() {
    BooleanSerializer_instance = this;
    this.yk_1 = new PrimitiveSerialDescriptor('kotlin.Boolean', BOOLEAN_getInstance());
  }
  protoOf(BooleanSerializer).qc = function () {
    return this.yk_1;
  };
  protoOf(BooleanSerializer).zk = function (encoder, value) {
    return encoder.of(value);
  };
  protoOf(BooleanSerializer).rc = function (encoder, value) {
    return this.zk(encoder, (!(value == null) ? typeof value === 'boolean' : false) ? value : THROW_CCE());
  };
  protoOf(BooleanSerializer).sc = function (decoder) {
    return decoder.re();
  };
  var BooleanSerializer_instance;
  function BooleanSerializer_getInstance() {
    if (BooleanSerializer_instance == null)
      new BooleanSerializer();
    return BooleanSerializer_instance;
  }
  function error($this) {
    throw IllegalStateException_init_$Create$('Primitive descriptor does not have elements');
  }
  function PrimitiveSerialDescriptor(serialName, kind) {
    this.al_1 = serialName;
    this.bl_1 = kind;
  }
  protoOf(PrimitiveSerialDescriptor).dd = function () {
    return this.al_1;
  };
  protoOf(PrimitiveSerialDescriptor).ed = function () {
    return this.bl_1;
  };
  protoOf(PrimitiveSerialDescriptor).gd = function () {
    return 0;
  };
  protoOf(PrimitiveSerialDescriptor).id = function (index) {
    error(this);
  };
  protoOf(PrimitiveSerialDescriptor).jd = function (name) {
    error(this);
  };
  protoOf(PrimitiveSerialDescriptor).md = function (index) {
    error(this);
  };
  protoOf(PrimitiveSerialDescriptor).ld = function (index) {
    error(this);
  };
  protoOf(PrimitiveSerialDescriptor).kd = function (index) {
    error(this);
  };
  protoOf(PrimitiveSerialDescriptor).toString = function () {
    return 'PrimitiveDescriptor(' + this.al_1 + ')';
  };
  protoOf(PrimitiveSerialDescriptor).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof PrimitiveSerialDescriptor))
      return false;
    if (this.al_1 === other.al_1 && equals(this.bl_1, other.bl_1))
      return true;
    return false;
  };
  protoOf(PrimitiveSerialDescriptor).hashCode = function () {
    return getStringHashCode(this.al_1) + imul(31, this.bl_1.hashCode()) | 0;
  };
  function NamedValueDecoder() {
    TaggedDecoder.call(this);
  }
  protoOf(NamedValueDecoder).el = function (_this__u8e3s4, index) {
    return this.gl(this.fl(_this__u8e3s4, index));
  };
  protoOf(NamedValueDecoder).gl = function (nestedName) {
    var tmp0_elvis_lhs = this.jl();
    return this.kl(tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs, nestedName);
  };
  protoOf(NamedValueDecoder).fl = function (descriptor, index) {
    return descriptor.id(index);
  };
  protoOf(NamedValueDecoder).kl = function (parentName, childName) {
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
    $this.sl(tag);
    var r = block();
    if (!$this.il_1) {
      $this.tl();
    }
    $this.il_1 = false;
    return r;
  }
  function TaggedDecoder$decodeSerializableElement$lambda(this$0, $deserializer, $previousValue) {
    return function () {
      return this$0.we($deserializer, $previousValue);
    };
  }
  function TaggedDecoder$decodeNullableSerializableElement$lambda(this$0, $deserializer, $previousValue) {
    return function () {
      // Inline function 'kotlinx.serialization.encoding.decodeIfNullable' call
      var this_0 = this$0;
      var isNullabilitySupported = $deserializer.qc().xc();
      var tmp;
      if (isNullabilitySupported || this_0.pe()) {
        // Inline function 'kotlinx.serialization.internal.TaggedDecoder.decodeNullableSerializableElement.<anonymous>.<anonymous>' call
        tmp = this$0.we($deserializer, $previousValue);
      } else {
        tmp = this_0.qe();
      }
      return tmp;
    };
  }
  function TaggedDecoder() {
    var tmp = this;
    // Inline function 'kotlin.collections.arrayListOf' call
    tmp.hl_1 = ArrayList_init_$Create$();
    this.il_1 = false;
  }
  protoOf(TaggedDecoder).hf = function () {
    return EmptySerializersModule_0();
  };
  protoOf(TaggedDecoder).ll = function (tag) {
    throw SerializationException_init_$Create$_0(toString(getKClassFromExpression(this)) + " can't retrieve untyped values");
  };
  protoOf(TaggedDecoder).ml = function (tag) {
    return true;
  };
  protoOf(TaggedDecoder).nl = function (tag) {
    var tmp = this.ll(tag);
    return typeof tmp === 'boolean' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).ol = function (tag) {
    var tmp = this.ll(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).pl = function (tag) {
    var tmp = this.ll(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).ql = function (tag) {
    var tmp = this.ll(tag);
    return typeof tmp === 'string' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).rl = function (tag, enumDescriptor) {
    var tmp = this.ll(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).we = function (deserializer, previousValue) {
    return this.xe(deserializer);
  };
  protoOf(TaggedDecoder).pe = function () {
    var tmp0_elvis_lhs = this.jl();
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var currentTag = tmp;
    return this.ml(currentTag);
  };
  protoOf(TaggedDecoder).qe = function () {
    return null;
  };
  protoOf(TaggedDecoder).re = function () {
    return this.nl(this.tl());
  };
  protoOf(TaggedDecoder).se = function () {
    return this.ol(this.tl());
  };
  protoOf(TaggedDecoder).te = function () {
    return this.pl(this.tl());
  };
  protoOf(TaggedDecoder).ue = function () {
    return this.ql(this.tl());
  };
  protoOf(TaggedDecoder).ve = function (enumDescriptor) {
    return this.rl(this.tl(), enumDescriptor);
  };
  protoOf(TaggedDecoder).ye = function (descriptor) {
    return this;
  };
  protoOf(TaggedDecoder).ze = function (descriptor) {
  };
  protoOf(TaggedDecoder).af = function (descriptor, index) {
    return this.nl(this.el(descriptor, index));
  };
  protoOf(TaggedDecoder).bf = function (descriptor, index) {
    return this.ol(this.el(descriptor, index));
  };
  protoOf(TaggedDecoder).cf = function (descriptor, index) {
    return this.pl(this.el(descriptor, index));
  };
  protoOf(TaggedDecoder).df = function (descriptor, index) {
    return this.ql(this.el(descriptor, index));
  };
  protoOf(TaggedDecoder).ef = function (descriptor, index, deserializer, previousValue) {
    var tmp = this.el(descriptor, index);
    return tagBlock(this, tmp, TaggedDecoder$decodeSerializableElement$lambda(this, deserializer, previousValue));
  };
  protoOf(TaggedDecoder).gf = function (descriptor, index, deserializer, previousValue) {
    var tmp = this.el(descriptor, index);
    return tagBlock(this, tmp, TaggedDecoder$decodeNullableSerializableElement$lambda(this, deserializer, previousValue));
  };
  protoOf(TaggedDecoder).jl = function () {
    return lastOrNull(this.hl_1);
  };
  protoOf(TaggedDecoder).sl = function (name) {
    this.hl_1.m(name);
  };
  protoOf(TaggedDecoder).tl = function () {
    var r = this.hl_1.y3(get_lastIndex_0(this.hl_1));
    this.il_1 = true;
    return r;
  };
  function get_EmptySerializersModuleLegacyJs() {
    _init_properties_SerializersModule_kt__u78ha3();
    return EmptySerializersModule;
  }
  var EmptySerializersModule;
  function SerializersModule() {
  }
  protoOf(SerializersModule).yc = function (kClass, typeArgumentsSerializers, $super) {
    typeArgumentsSerializers = typeArgumentsSerializers === VOID ? emptyList() : typeArgumentsSerializers;
    return $super === VOID ? this.ul(kClass, typeArgumentsSerializers) : $super.ul.call(this, kClass, typeArgumentsSerializers);
  };
  function SerialModuleImpl(class2ContextualFactory, polyBase2Serializers, polyBase2DefaultSerializerProvider, polyBase2NamedSerializers, polyBase2DefaultDeserializerProvider) {
    SerializersModule.call(this);
    this.wl_1 = class2ContextualFactory;
    this.xl_1 = polyBase2Serializers;
    this.yl_1 = polyBase2DefaultSerializerProvider;
    this.zl_1 = polyBase2NamedSerializers;
    this.am_1 = polyBase2DefaultDeserializerProvider;
  }
  protoOf(SerialModuleImpl).fg = function (baseClass, value) {
    if (!baseClass.g8(value))
      return null;
    var tmp0_safe_receiver = this.xl_1.l1(baseClass);
    var tmp = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.l1(getKClassFromExpression(value));
    var registered = (!(tmp == null) ? isInterface(tmp, SerializationStrategy) : false) ? tmp : null;
    if (!(registered == null))
      return registered;
    var tmp_0 = this.yl_1.l1(baseClass);
    var tmp1_safe_receiver = (!(tmp_0 == null) ? typeof tmp_0 === 'function' : false) ? tmp_0 : null;
    return tmp1_safe_receiver == null ? null : tmp1_safe_receiver(value);
  };
  protoOf(SerialModuleImpl).eg = function (baseClass, serializedClassName) {
    var tmp0_safe_receiver = this.zl_1.l1(baseClass);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.collections.get' call
      tmp = (isInterface(tmp0_safe_receiver, KtMap) ? tmp0_safe_receiver : THROW_CCE()).l1(serializedClassName);
    }
    var tmp_0 = tmp;
    var registered = (!(tmp_0 == null) ? isInterface(tmp_0, KSerializer) : false) ? tmp_0 : null;
    if (!(registered == null))
      return registered;
    var tmp_1 = this.am_1.l1(baseClass);
    var tmp1_safe_receiver = (!(tmp_1 == null) ? typeof tmp_1 === 'function' : false) ? tmp_1 : null;
    return tmp1_safe_receiver == null ? null : tmp1_safe_receiver(serializedClassName);
  };
  protoOf(SerialModuleImpl).ul = function (kClass, typeArgumentsSerializers) {
    var tmp0_safe_receiver = this.wl_1.l1(kClass);
    var tmp = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.bm(typeArgumentsSerializers);
    return (tmp == null ? true : isInterface(tmp, KSerializer)) ? tmp : null;
  };
  protoOf(SerialModuleImpl).vl = function (collector) {
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var tmp0_iterator = this.wl_1.o1().e();
    while (tmp0_iterator.f()) {
      var element = tmp0_iterator.g();
      // Inline function 'kotlinx.serialization.modules.SerialModuleImpl.dumpTo.<anonymous>' call
      // Inline function 'kotlin.collections.component1' call
      var kclass = element.h1();
      // Inline function 'kotlin.collections.component2' call
      var serial = element.i1();
      if (serial instanceof Argless) {
        var tmp = isInterface(kclass, KClass) ? kclass : THROW_CCE();
        var tmp_0 = serial.em_1;
        collector.fm(tmp, isInterface(tmp_0, KSerializer) ? tmp_0 : THROW_CCE());
      } else {
        if (serial instanceof WithTypeArguments) {
          collector.dm(kclass, serial.cm_1);
        }
      }
    }
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var tmp0_iterator_0 = this.xl_1.o1().e();
    while (tmp0_iterator_0.f()) {
      var element_0 = tmp0_iterator_0.g();
      // Inline function 'kotlinx.serialization.modules.SerialModuleImpl.dumpTo.<anonymous>' call
      // Inline function 'kotlin.collections.component1' call
      var baseClass = element_0.h1();
      // Inline function 'kotlin.collections.component2' call
      var classMap = element_0.i1();
      // Inline function 'kotlin.collections.forEach' call
      // Inline function 'kotlin.collections.iterator' call
      var tmp0_iterator_1 = classMap.o1().e();
      while (tmp0_iterator_1.f()) {
        var element_1 = tmp0_iterator_1.g();
        // Inline function 'kotlinx.serialization.modules.SerialModuleImpl.dumpTo.<anonymous>.<anonymous>' call
        // Inline function 'kotlin.collections.component1' call
        var actualClass = element_1.h1();
        // Inline function 'kotlin.collections.component2' call
        var serializer = element_1.i1();
        var tmp_1 = isInterface(baseClass, KClass) ? baseClass : THROW_CCE();
        var tmp_2 = isInterface(actualClass, KClass) ? actualClass : THROW_CCE();
        // Inline function 'kotlinx.serialization.internal.cast' call
        var tmp$ret$9 = isInterface(serializer, KSerializer) ? serializer : THROW_CCE();
        collector.gm(tmp_1, tmp_2, tmp$ret$9);
      }
    }
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var tmp0_iterator_2 = this.yl_1.o1().e();
    while (tmp0_iterator_2.f()) {
      var element_2 = tmp0_iterator_2.g();
      // Inline function 'kotlinx.serialization.modules.SerialModuleImpl.dumpTo.<anonymous>' call
      // Inline function 'kotlin.collections.component1' call
      var baseClass_0 = element_2.h1();
      // Inline function 'kotlin.collections.component2' call
      var provider = element_2.i1();
      var tmp_3 = isInterface(baseClass_0, KClass) ? baseClass_0 : THROW_CCE();
      collector.hm(tmp_3, typeof provider === 'function' ? provider : THROW_CCE());
    }
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var tmp0_iterator_3 = this.am_1.o1().e();
    while (tmp0_iterator_3.f()) {
      var element_3 = tmp0_iterator_3.g();
      // Inline function 'kotlinx.serialization.modules.SerialModuleImpl.dumpTo.<anonymous>' call
      // Inline function 'kotlin.collections.component1' call
      var baseClass_1 = element_3.h1();
      // Inline function 'kotlin.collections.component2' call
      var provider_0 = element_3.i1();
      var tmp_4 = isInterface(baseClass_1, KClass) ? baseClass_1 : THROW_CCE();
      collector.im(tmp_4, typeof provider_0 === 'function' ? provider_0 : THROW_CCE());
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
  protoOf(SerialDescriptorImpl).xc = get_isNullable;
  protoOf(SerialDescriptorImpl).fd = get_isInline;
  protoOf(AbstractDecoder).ff = decodeSerializableElement$default;
  protoOf(AbstractDecoder).xe = decodeSerializableValue;
  protoOf(AbstractDecoder).if = decodeSequentially;
  protoOf(AbstractDecoder).kf = decodeCollectionSize;
  protoOf(AbstractEncoder).bg = encodeNotNullMark;
  protoOf(AbstractEncoder).cg = beginCollection;
  protoOf(AbstractEncoder).yf = encodeSerializableValue;
  protoOf(AbstractEncoder).ag = encodeNullableSerializableValue;
  protoOf(AbstractEncoder).dg = shouldEncodeElementDefault;
  protoOf(ListLikeDescriptor).xc = get_isNullable;
  protoOf(ListLikeDescriptor).fd = get_isInline;
  protoOf(ListLikeDescriptor).hd = get_annotations;
  protoOf(MapLikeDescriptor).xc = get_isNullable;
  protoOf(MapLikeDescriptor).fd = get_isInline;
  protoOf(MapLikeDescriptor).hd = get_annotations;
  protoOf(PluginGeneratedSerialDescriptor).xc = get_isNullable;
  protoOf(PluginGeneratedSerialDescriptor).fd = get_isInline;
  protoOf(InlinePrimitiveDescriptor$1).ok = typeParametersSerializers;
  protoOf(PrimitiveSerialDescriptor).xc = get_isNullable;
  protoOf(PrimitiveSerialDescriptor).fd = get_isInline;
  protoOf(PrimitiveSerialDescriptor).hd = get_annotations;
  protoOf(TaggedDecoder).ff = decodeSerializableElement$default;
  protoOf(TaggedDecoder).xe = decodeSerializableValue;
  protoOf(TaggedDecoder).if = decodeSequentially;
  protoOf(TaggedDecoder).kf = decodeCollectionSize;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = SerializationException_init_$Init$_0;
  _.$_$.b = SerializationException_init_$Create$_0;
  _.$_$.c = UnknownFieldException_init_$Create$;
  _.$_$.d = CONTEXTUAL_getInstance;
  _.$_$.e = ENUM_getInstance;
  _.$_$.f = CLASS_getInstance;
  _.$_$.g = LIST_getInstance;
  _.$_$.h = MAP_getInstance;
  _.$_$.i = OBJECT_getInstance;
  _.$_$.j = BooleanSerializer_getInstance;
  _.$_$.k = DoubleSerializer_getInstance;
  _.$_$.l = IntSerializer_getInstance;
  _.$_$.m = StringSerializer_getInstance;
  _.$_$.n = get_nullable;
  _.$_$.o = serializer;
  _.$_$.p = PolymorphicKind;
  _.$_$.q = PrimitiveKind;
  _.$_$.r = SerialDescriptor;
  _.$_$.s = ENUM;
  _.$_$.t = buildSerialDescriptor;
  _.$_$.u = getContextualDescriptor;
  _.$_$.v = AbstractDecoder;
  _.$_$.w = AbstractEncoder;
  _.$_$.x = CompositeDecoder;
  _.$_$.y = CompositeEncoder;
  _.$_$.z = Decoder;
  _.$_$.a1 = Encoder;
  _.$_$.b1 = AbstractPolymorphicSerializer;
  _.$_$.c1 = ArrayListSerializer;
  _.$_$.d1 = ElementMarker;
  _.$_$.e1 = typeParametersSerializers;
  _.$_$.f1 = GeneratedSerializer;
  _.$_$.g1 = InlinePrimitiveDescriptor;
  _.$_$.h1 = LinkedHashMapSerializer;
  _.$_$.i1 = NamedValueDecoder;
  _.$_$.j1 = PluginGeneratedSerialDescriptor;
  _.$_$.k1 = ReferenceArraySerializer;
  _.$_$.l1 = createSimpleEnumSerializer;
  _.$_$.m1 = jsonCachedSerialNames;
  _.$_$.n1 = throwMissingFieldException;
  _.$_$.o1 = EmptySerializersModule_0;
  _.$_$.p1 = contextual;
  _.$_$.q1 = SerializersModuleCollector;
  _.$_$.r1 = DeserializationStrategy;
  _.$_$.s1 = KSerializer;
  _.$_$.t1 = MissingFieldException;
  _.$_$.u1 = SealedClassSerializer;
  _.$_$.v1 = SerializationException;
  _.$_$.w1 = SerializationStrategy;
  _.$_$.x1 = findPolymorphicSerializer_0;
  _.$_$.y1 = findPolymorphicSerializer;
  //endregion
  return _;
}));

//# sourceMappingURL=kotlinx-serialization-kotlinx-serialization-core.js.map
