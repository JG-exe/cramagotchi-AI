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
  var protoOf = kotlin_kotlin.$_$.z3;
  var initMetadataForInterface = kotlin_kotlin.$_$.n3;
  var VOID = kotlin_kotlin.$_$.c;
  var getKClassFromExpression = kotlin_kotlin.$_$.a;
  var initMetadataForClass = kotlin_kotlin.$_$.k3;
  var IllegalArgumentException_init_$Init$ = kotlin_kotlin.$_$.o;
  var objectCreate = kotlin_kotlin.$_$.y3;
  var captureStack = kotlin_kotlin.$_$.v2;
  var IllegalArgumentException_init_$Init$_0 = kotlin_kotlin.$_$.p;
  var IllegalArgumentException_init_$Init$_1 = kotlin_kotlin.$_$.r;
  var IllegalArgumentException = kotlin_kotlin.$_$.f5;
  var toString = kotlin_kotlin.$_$.b4;
  var THROW_CCE = kotlin_kotlin.$_$.h5;
  var isInterface = kotlin_kotlin.$_$.s3;
  var emptyList = kotlin_kotlin.$_$.o1;
  var isBlank = kotlin_kotlin.$_$.p4;
  var IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.q;
  var equals = kotlin_kotlin.$_$.d3;
  var toList = kotlin_kotlin.$_$.m2;
  var ArrayList_init_$Create$ = kotlin_kotlin.$_$.f;
  var HashSet_init_$Create$ = kotlin_kotlin.$_$.k;
  var toHashSet = kotlin_kotlin.$_$.k2;
  var copyToArray = kotlin_kotlin.$_$.n1;
  var toBooleanArray = kotlin_kotlin.$_$.j2;
  var withIndex = kotlin_kotlin.$_$.p2;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.h1;
  var ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.e;
  var to = kotlin_kotlin.$_$.t5;
  var Unit_instance = kotlin_kotlin.$_$.a1;
  var toMap = kotlin_kotlin.$_$.n2;
  var lazy = kotlin_kotlin.$_$.p5;
  var contentEquals = kotlin_kotlin.$_$.i1;
  var until = kotlin_kotlin.$_$.i4;
  var joinToString = kotlin_kotlin.$_$.v1;
  var KProperty1 = kotlin_kotlin.$_$.k4;
  var getPropertyCallableRef = kotlin_kotlin.$_$.h3;
  var initMetadataForObject = kotlin_kotlin.$_$.p3;
  var ensureNotNull = kotlin_kotlin.$_$.l5;
  var getStringHashCode = kotlin_kotlin.$_$.i3;
  var toIntOrNull = kotlin_kotlin.$_$.y4;
  var hashCode = kotlin_kotlin.$_$.j3;
  var ArrayList = kotlin_kotlin.$_$.b1;
  var ArrayList_init_$Create$_1 = kotlin_kotlin.$_$.g;
  var KtList = kotlin_kotlin.$_$.e1;
  var isArray = kotlin_kotlin.$_$.q3;
  var arrayIterator = kotlin_kotlin.$_$.t2;
  var asList = kotlin_kotlin.$_$.g1;
  var Collection = kotlin_kotlin.$_$.c1;
  var longArray = kotlin_kotlin.$_$.t3;
  var initMetadataForCompanion = kotlin_kotlin.$_$.l3;
  var get_lastIndex = kotlin_kotlin.$_$.w1;
  var Long = kotlin_kotlin.$_$.g5;
  var countTrailingZeroBits = kotlin_kotlin.$_$.k5;
  var indexOf = kotlin_kotlin.$_$.s1;
  var contentToString = kotlin_kotlin.$_$.k1;
  var Enum = kotlin_kotlin.$_$.d5;
  var fillArrayVal = kotlin_kotlin.$_$.e3;
  var IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.s;
  var HashSet_init_$Create$_0 = kotlin_kotlin.$_$.j;
  var HashMap_init_$Create$ = kotlin_kotlin.$_$.i;
  var booleanArray = kotlin_kotlin.$_$.u2;
  var emptyMap = kotlin_kotlin.$_$.p1;
  var LazyThreadSafetyMode_PUBLICATION_getInstance = kotlin_kotlin.$_$.d;
  var lazy_0 = kotlin_kotlin.$_$.o5;
  var contentHashCode = kotlin_kotlin.$_$.j1;
  var charSequenceLength = kotlin_kotlin.$_$.z2;
  var lastOrNull = kotlin_kotlin.$_$.y1;
  var get_lastIndex_0 = kotlin_kotlin.$_$.x1;
  var KtMap = kotlin_kotlin.$_$.f1;
  var KClass = kotlin_kotlin.$_$.j4;
  var get_indices = kotlin_kotlin.$_$.u1;
  var IndexOutOfBoundsException_init_$Create$ = kotlin_kotlin.$_$.t;
  var get_indices_0 = kotlin_kotlin.$_$.t1;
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
    return deserializer.yb(this);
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
    return $super === VOID ? this.ke(descriptor, index, deserializer, previousValue) : $super.ke.call(this, descriptor, index, deserializer, previousValue);
  }
  initMetadataForInterface(CompositeDecoder, 'CompositeDecoder');
  initMetadataForClass(AbstractDecoder, 'AbstractDecoder', VOID, VOID, [Decoder, CompositeDecoder]);
  function encodeNotNullMark() {
  }
  function beginCollection(descriptor, collectionSize) {
    return this.ee(descriptor);
  }
  function encodeSerializableValue(serializer, value) {
    serializer.xb(this, value);
  }
  function encodeNullableSerializableValue(serializer, value) {
    var isNullabilitySupported = serializer.wb().dc();
    if (isNullabilitySupported) {
      return this.ef(isInterface(serializer, SerializationStrategy) ? serializer : THROW_CCE(), value);
    }
    if (value == null) {
      this.te();
    } else {
      this.hf();
      this.ef(serializer, value);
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
  initMetadataForClass(ArrayClassDesc, 'ArrayClassDesc', VOID, ListLikeDescriptor);
  initMetadataForClass(AbstractCollectionSerializer, 'AbstractCollectionSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(CollectionLikeSerializer, 'CollectionLikeSerializer', VOID, AbstractCollectionSerializer);
  initMetadataForClass(CollectionSerializer, 'CollectionSerializer', VOID, CollectionLikeSerializer);
  initMetadataForClass(ArrayListSerializer, 'ArrayListSerializer', VOID, CollectionSerializer);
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
    return this.sk(kClass, SerializersModuleCollector$contextual$lambda(serializer));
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
    var tmp0_elvis_lhs = _this__u8e3s4.zb(encoder, value);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throwSubtypeNotRegistered(getKClassFromExpression(value), _this__u8e3s4.ac());
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function findPolymorphicSerializer_0(_this__u8e3s4, decoder, klassName) {
    var tmp0_elvis_lhs = _this__u8e3s4.bc(decoder, klassName);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throwSubtypeNotRegistered_0(klassName, _this__u8e3s4.ac());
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
    this.cc_1 = missingFields;
  }
  function get_nullable(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4.wb().dc()) {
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
      var tmp0_safe_receiver_0 = _this__u8e3s4.ec(tmp0_safe_receiver);
      tmp = tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0.wb();
    }
    return tmp;
  }
  function get_capturedKClass(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4 instanceof ContextDescriptor) {
      tmp = _this__u8e3s4.ic_1;
    } else {
      if (_this__u8e3s4 instanceof SerialDescriptorForNullable) {
        tmp = get_capturedKClass(_this__u8e3s4.fc_1);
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
    this.uc_1 = $this_elementDescriptors;
    this.tc_1 = $this_elementDescriptors.mc();
  }
  protoOf(elementDescriptors$1).f = function () {
    return this.tc_1 > 0;
  };
  protoOf(elementDescriptors$1).g = function () {
    var tmp = this.uc_1.mc();
    var tmp1 = this.tc_1;
    this.tc_1 = tmp1 - 1 | 0;
    return this.uc_1.rc(tmp - tmp1 | 0);
  };
  function _no_name_provided__qut3iv($this_elementDescriptors) {
    this.vc_1 = $this_elementDescriptors;
  }
  protoOf(_no_name_provided__qut3iv).e = function () {
    // Inline function 'kotlinx.serialization.descriptors.<get-elementDescriptors>.<anonymous>' call
    return new elementDescriptors$1(this.vc_1);
  };
  function elementNames$1($this_elementNames) {
    this.xc_1 = $this_elementNames;
    this.wc_1 = $this_elementNames.mc();
  }
  protoOf(elementNames$1).f = function () {
    return this.wc_1 > 0;
  };
  protoOf(elementNames$1).g = function () {
    var tmp = this.xc_1.mc();
    var tmp1 = this.wc_1;
    this.wc_1 = tmp1 - 1 | 0;
    return this.xc_1.oc(tmp - tmp1 | 0);
  };
  function _no_name_provided__qut3iv_0($this_elementNames) {
    this.yc_1 = $this_elementNames;
  }
  protoOf(_no_name_provided__qut3iv_0).e = function () {
    // Inline function 'kotlinx.serialization.descriptors.<get-elementNames>.<anonymous>' call
    return new elementNames$1(this.yc_1);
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
    return new SerialDescriptorImpl(serialName, kind, sdBuilder.cd_1.h(), toList(typeParameters), sdBuilder);
  }
  function ClassSerialDescriptorBuilder(serialName) {
    this.zc_1 = serialName;
    this.ad_1 = false;
    this.bd_1 = emptyList();
    this.cd_1 = ArrayList_init_$Create$();
    this.dd_1 = HashSet_init_$Create$();
    this.ed_1 = ArrayList_init_$Create$();
    this.fd_1 = ArrayList_init_$Create$();
    this.gd_1 = ArrayList_init_$Create$();
  }
  function _get__hashCode__tgwhef($this) {
    // Inline function 'kotlin.getValue' call
    var this_0 = $this.sd_1;
    _hashCode$factory();
    return this_0.f1();
  }
  function SerialDescriptorImpl$_hashCode$delegate$lambda(this$0) {
    return function () {
      return hashCodeImpl(this$0, this$0.rd_1);
    };
  }
  function SerialDescriptorImpl$toString$lambda(this$0) {
    return function (it) {
      return this$0.oc(it) + ': ' + this$0.rc(it).jc();
    };
  }
  function SerialDescriptorImpl(serialName, kind, elementsCount, typeParameters, builder) {
    this.hd_1 = serialName;
    this.id_1 = kind;
    this.jd_1 = elementsCount;
    this.kd_1 = builder.bd_1;
    this.ld_1 = toHashSet(builder.cd_1);
    var tmp = this;
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_0 = builder.cd_1;
    tmp.md_1 = copyToArray(this_0);
    this.nd_1 = compactArray(builder.ed_1);
    var tmp_0 = this;
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_1 = builder.fd_1;
    tmp_0.od_1 = copyToArray(this_1);
    this.pd_1 = toBooleanArray(builder.gd_1);
    var tmp_1 = this;
    // Inline function 'kotlin.collections.map' call
    var this_2 = withIndex(this.md_1);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
    var tmp0_iterator = this_2.e();
    while (tmp0_iterator.f()) {
      var item = tmp0_iterator.g();
      // Inline function 'kotlinx.serialization.descriptors.SerialDescriptorImpl.name2Index.<anonymous>' call
      var tmp$ret$2 = to(item.s9_1, item.r9_1);
      destination.m(tmp$ret$2);
    }
    tmp_1.qd_1 = toMap(destination);
    this.rd_1 = compactArray(typeParameters);
    var tmp_2 = this;
    tmp_2.sd_1 = lazy(SerialDescriptorImpl$_hashCode$delegate$lambda(this));
  }
  protoOf(SerialDescriptorImpl).jc = function () {
    return this.hd_1;
  };
  protoOf(SerialDescriptorImpl).kc = function () {
    return this.id_1;
  };
  protoOf(SerialDescriptorImpl).mc = function () {
    return this.jd_1;
  };
  protoOf(SerialDescriptorImpl).nc = function () {
    return this.kd_1;
  };
  protoOf(SerialDescriptorImpl).td = function () {
    return this.ld_1;
  };
  protoOf(SerialDescriptorImpl).oc = function (index) {
    return getChecked(this.md_1, index);
  };
  protoOf(SerialDescriptorImpl).pc = function (name) {
    var tmp0_elvis_lhs = this.qd_1.h1(name);
    return tmp0_elvis_lhs == null ? -3 : tmp0_elvis_lhs;
  };
  protoOf(SerialDescriptorImpl).qc = function (index) {
    return getChecked(this.od_1, index);
  };
  protoOf(SerialDescriptorImpl).rc = function (index) {
    return getChecked(this.nd_1, index);
  };
  protoOf(SerialDescriptorImpl).sc = function (index) {
    return getChecked_0(this.pd_1, index);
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
      if (!(this.jc() === other.jc())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      // Inline function 'kotlinx.serialization.descriptors.SerialDescriptorImpl.equals.<anonymous>' call
      if (!contentEquals(this.rd_1, other.rd_1)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.mc() === other.mc())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      var inductionVariable = 0;
      var last = this.mc();
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(this.rc(index).jc() === other.rc(index).jc())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
          if (!equals(this.rc(index).kc(), other.rc(index).kc())) {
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
    var tmp = until(0, this.jd_1);
    var tmp_0 = this.hd_1 + '(';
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
    return ensureNotNull(getKClassFromExpression(this).l7());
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
  protoOf(AbstractDecoder).ud = function () {
    throw SerializationException_init_$Create$_0(toString(getKClassFromExpression(this)) + " can't retrieve untyped values");
  };
  protoOf(AbstractDecoder).vd = function () {
    return true;
  };
  protoOf(AbstractDecoder).wd = function () {
    return null;
  };
  protoOf(AbstractDecoder).xd = function () {
    var tmp = this.ud();
    return typeof tmp === 'boolean' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).yd = function () {
    var tmp = this.ud();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).zd = function () {
    var tmp = this.ud();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).ae = function () {
    var tmp = this.ud();
    return typeof tmp === 'string' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).be = function (enumDescriptor) {
    var tmp = this.ud();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).ce = function (deserializer, previousValue) {
    return this.de(deserializer);
  };
  protoOf(AbstractDecoder).ee = function (descriptor) {
    return this;
  };
  protoOf(AbstractDecoder).fe = function (descriptor) {
  };
  protoOf(AbstractDecoder).ge = function (descriptor, index) {
    return this.xd();
  };
  protoOf(AbstractDecoder).he = function (descriptor, index) {
    return this.yd();
  };
  protoOf(AbstractDecoder).ie = function (descriptor, index) {
    return this.zd();
  };
  protoOf(AbstractDecoder).je = function (descriptor, index) {
    return this.ae();
  };
  protoOf(AbstractDecoder).ke = function (descriptor, index, deserializer, previousValue) {
    return this.ce(deserializer, previousValue);
  };
  protoOf(AbstractDecoder).me = function (descriptor, index, deserializer, previousValue) {
    // Inline function 'kotlinx.serialization.encoding.decodeIfNullable' call
    var isNullabilitySupported = deserializer.wb().dc();
    var tmp;
    if (isNullabilitySupported || this.vd()) {
      // Inline function 'kotlinx.serialization.encoding.AbstractDecoder.decodeNullableSerializableElement.<anonymous>' call
      tmp = this.ce(deserializer, previousValue);
    } else {
      tmp = this.wd();
    }
    return tmp;
  };
  function AbstractEncoder() {
  }
  protoOf(AbstractEncoder).ee = function (descriptor) {
    return this;
  };
  protoOf(AbstractEncoder).fe = function (descriptor) {
  };
  protoOf(AbstractEncoder).re = function (descriptor, index) {
    return true;
  };
  protoOf(AbstractEncoder).se = function (value) {
    throw SerializationException_init_$Create$_0('Non-serializable ' + toString(getKClassFromExpression(value)) + ' is not supported by ' + toString(getKClassFromExpression(this)) + ' encoder');
  };
  protoOf(AbstractEncoder).te = function () {
    throw SerializationException_init_$Create$_0("'null' is not supported by default");
  };
  protoOf(AbstractEncoder).ue = function (value) {
    return this.se(value);
  };
  protoOf(AbstractEncoder).ve = function (value) {
    return this.se(value);
  };
  protoOf(AbstractEncoder).we = function (value) {
    return this.se(value);
  };
  protoOf(AbstractEncoder).xe = function (value) {
    return this.se(value);
  };
  protoOf(AbstractEncoder).ye = function (enumDescriptor, index) {
    return this.se(index);
  };
  protoOf(AbstractEncoder).ze = function (descriptor, index, value) {
    if (this.re(descriptor, index)) {
      this.ue(value);
    }
  };
  protoOf(AbstractEncoder).af = function (descriptor, index, value) {
    if (this.re(descriptor, index)) {
      this.ve(value);
    }
  };
  protoOf(AbstractEncoder).bf = function (descriptor, index, value) {
    if (this.re(descriptor, index)) {
      this.we(value);
    }
  };
  protoOf(AbstractEncoder).cf = function (descriptor, index, value) {
    if (this.re(descriptor, index)) {
      this.xe(value);
    }
  };
  protoOf(AbstractEncoder).df = function (descriptor, index, serializer, value) {
    if (this.re(descriptor, index)) {
      this.ef(serializer, value);
    }
  };
  protoOf(AbstractEncoder).ff = function (descriptor, index, serializer, value) {
    if (this.re(descriptor, index)) {
      this.gf(serializer, value);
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
  protoOf(AbstractPolymorphicSerializer).bc = function (decoder, klassName) {
    return decoder.ne().kf(this.ac(), klassName);
  };
  protoOf(AbstractPolymorphicSerializer).zb = function (encoder, value) {
    return encoder.ne().lf(this.ac(), value);
  };
  function throwSubtypeNotRegistered(subClass, baseClass) {
    var tmp0_elvis_lhs = subClass.l7();
    throwSubtypeNotRegistered_0(tmp0_elvis_lhs == null ? toString(subClass) : tmp0_elvis_lhs, baseClass);
  }
  function throwSubtypeNotRegistered_0(subClassName, baseClass) {
    var scope = "in the polymorphic scope of '" + baseClass.l7() + "'";
    throw SerializationException_init_$Create$_0(subClassName == null ? 'Class discriminator was missing and no default serializers were registered ' + scope + '.' : "Serializer for subclass '" + subClassName + "' is not found " + scope + '.\n' + ("Check if class with serial name '" + subClassName + "' exists and serializer is registered in a corresponding SerializersModule.\n") + ("To be registered automatically, class '" + subClassName + "' has to be '@Serializable', and the base class '" + baseClass.l7() + "' has to be sealed and '@Serializable'."));
  }
  function CachedNames() {
  }
  function ArrayListClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(ArrayListClassDesc).jc = function () {
    return 'kotlin.collections.ArrayList';
  };
  function ArrayClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(ArrayClassDesc).jc = function () {
    return 'kotlin.Array';
  };
  function ListLikeDescriptor(elementDescriptor) {
    this.of_1 = elementDescriptor;
    this.pf_1 = 1;
  }
  protoOf(ListLikeDescriptor).kc = function () {
    return LIST_getInstance();
  };
  protoOf(ListLikeDescriptor).mc = function () {
    return this.pf_1;
  };
  protoOf(ListLikeDescriptor).oc = function (index) {
    return index.toString();
  };
  protoOf(ListLikeDescriptor).pc = function (name) {
    var tmp0_elvis_lhs = toIntOrNull(name);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalArgumentException_init_$Create$(name + ' is not a valid list index');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(ListLikeDescriptor).sc = function (index) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(index >= 0)) {
      // Inline function 'kotlinx.serialization.internal.ListLikeDescriptor.isElementOptional.<anonymous>' call
      var message = 'Illegal index ' + index + ', ' + this.jc() + ' expects only non-negative indices';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return false;
  };
  protoOf(ListLikeDescriptor).qc = function (index) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(index >= 0)) {
      // Inline function 'kotlinx.serialization.internal.ListLikeDescriptor.getElementAnnotations.<anonymous>' call
      var message = 'Illegal index ' + index + ', ' + this.jc() + ' expects only non-negative indices';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return emptyList();
  };
  protoOf(ListLikeDescriptor).rc = function (index) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(index >= 0)) {
      // Inline function 'kotlinx.serialization.internal.ListLikeDescriptor.getElementDescriptor.<anonymous>' call
      var message = 'Illegal index ' + index + ', ' + this.jc() + ' expects only non-negative indices';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return this.of_1;
  };
  protoOf(ListLikeDescriptor).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ListLikeDescriptor))
      return false;
    if (equals(this.of_1, other.of_1) && this.jc() === other.jc())
      return true;
    return false;
  };
  protoOf(ListLikeDescriptor).hashCode = function () {
    return imul(hashCode(this.of_1), 31) + getStringHashCode(this.jc()) | 0;
  };
  protoOf(ListLikeDescriptor).toString = function () {
    return this.jc() + '(' + toString(this.of_1) + ')';
  };
  function ArrayListSerializer(element) {
    CollectionSerializer.call(this, element);
    this.tf_1 = new ArrayListClassDesc(element.wb());
  }
  protoOf(ArrayListSerializer).wb = function () {
    return this.tf_1;
  };
  protoOf(ArrayListSerializer).uf = function () {
    // Inline function 'kotlin.collections.arrayListOf' call
    return ArrayList_init_$Create$();
  };
  protoOf(ArrayListSerializer).vf = function (_this__u8e3s4) {
    return _this__u8e3s4.h();
  };
  protoOf(ArrayListSerializer).wf = function (_this__u8e3s4) {
    return this.vf(_this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ArrayListSerializer).xf = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(ArrayListSerializer).yf = function (_this__u8e3s4) {
    return this.xf(_this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ArrayListSerializer).zf = function (_this__u8e3s4) {
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : null;
    return tmp0_elvis_lhs == null ? ArrayList_init_$Create$_1(_this__u8e3s4) : tmp0_elvis_lhs;
  };
  protoOf(ArrayListSerializer).ag = function (_this__u8e3s4) {
    return this.zf((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, KtList) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ArrayListSerializer).bg = function (_this__u8e3s4, size) {
    return _this__u8e3s4.c4(size);
  };
  protoOf(ArrayListSerializer).cg = function (_this__u8e3s4, size) {
    return this.bg(_this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE(), size);
  };
  protoOf(ArrayListSerializer).dg = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.j3(index, element);
  };
  protoOf(ArrayListSerializer).eg = function (_this__u8e3s4, index, element) {
    var tmp = _this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE();
    return this.dg(tmp, index, (element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  function ReferenceArraySerializer(kClass, eSerializer) {
    CollectionLikeSerializer.call(this, eSerializer);
    this.pg_1 = kClass;
    this.qg_1 = new ArrayClassDesc(eSerializer.wb());
  }
  protoOf(ReferenceArraySerializer).wb = function () {
    return this.qg_1;
  };
  protoOf(ReferenceArraySerializer).rg = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(ReferenceArraySerializer).sg = function (_this__u8e3s4) {
    return this.rg((!(_this__u8e3s4 == null) ? isArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).tg = function (_this__u8e3s4) {
    return arrayIterator(_this__u8e3s4);
  };
  protoOf(ReferenceArraySerializer).ug = function (_this__u8e3s4) {
    return this.tg((!(_this__u8e3s4 == null) ? isArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).uf = function () {
    // Inline function 'kotlin.collections.arrayListOf' call
    return ArrayList_init_$Create$();
  };
  protoOf(ReferenceArraySerializer).vg = function (_this__u8e3s4) {
    return _this__u8e3s4.h();
  };
  protoOf(ReferenceArraySerializer).wf = function (_this__u8e3s4) {
    return this.vg(_this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).wg = function (_this__u8e3s4) {
    return toNativeArrayImpl(_this__u8e3s4, this.pg_1);
  };
  protoOf(ReferenceArraySerializer).yf = function (_this__u8e3s4) {
    return this.wg(_this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).xg = function (_this__u8e3s4) {
    return ArrayList_init_$Create$_1(asList(_this__u8e3s4));
  };
  protoOf(ReferenceArraySerializer).ag = function (_this__u8e3s4) {
    return this.xg((!(_this__u8e3s4 == null) ? isArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).yg = function (_this__u8e3s4, size) {
    return _this__u8e3s4.c4(size);
  };
  protoOf(ReferenceArraySerializer).cg = function (_this__u8e3s4, size) {
    return this.yg(_this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE(), size);
  };
  protoOf(ReferenceArraySerializer).zg = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.j3(index, element);
  };
  protoOf(ReferenceArraySerializer).eg = function (_this__u8e3s4, index, element) {
    var tmp = _this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE();
    return this.zg(tmp, index, (element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  function CollectionSerializer(element) {
    CollectionLikeSerializer.call(this, element);
  }
  protoOf(CollectionSerializer).gg = function (_this__u8e3s4) {
    return _this__u8e3s4.h();
  };
  protoOf(CollectionSerializer).sg = function (_this__u8e3s4) {
    return this.gg((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, Collection) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(CollectionSerializer).hg = function (_this__u8e3s4) {
    return _this__u8e3s4.e();
  };
  protoOf(CollectionSerializer).ug = function (_this__u8e3s4) {
    return this.hg((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, Collection) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  function CollectionLikeSerializer(elementSerializer) {
    AbstractCollectionSerializer.call(this);
    this.ig_1 = elementSerializer;
  }
  protoOf(CollectionLikeSerializer).jg = function (encoder, value) {
    var size = this.sg(value);
    // Inline function 'kotlinx.serialization.encoding.encodeCollection' call
    var descriptor = this.wb();
    var composite = encoder.if(descriptor, size);
    // Inline function 'kotlinx.serialization.internal.CollectionLikeSerializer.serialize.<anonymous>' call
    var iterator = this.ug(value);
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        composite.df(this.wb(), index, this.ig_1, iterator.g());
      }
       while (inductionVariable < size);
    composite.fe(descriptor);
  };
  protoOf(CollectionLikeSerializer).xb = function (encoder, value) {
    return this.jg(encoder, (value == null ? true : !(value == null)) ? value : THROW_CCE());
  };
  protoOf(CollectionLikeSerializer).kg = function (decoder, builder, startIndex, size) {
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
        this.lg(decoder, startIndex + index | 0, builder, false);
      }
       while (inductionVariable < size);
  };
  protoOf(CollectionLikeSerializer).lg = function (decoder, index, builder, checkIndex) {
    this.eg(builder, index, decoder.le(this.wb(), index, this.ig_1));
  };
  function readSize($this, decoder, builder) {
    var size = decoder.qe($this.wb());
    $this.cg(builder, size);
    return size;
  }
  function AbstractCollectionSerializer() {
  }
  protoOf(AbstractCollectionSerializer).ng = function (decoder, previous) {
    var tmp1_elvis_lhs = previous == null ? null : this.ag(previous);
    var builder = tmp1_elvis_lhs == null ? this.uf() : tmp1_elvis_lhs;
    var startIndex = this.wf(builder);
    var compositeDecoder = decoder.ee(this.wb());
    if (compositeDecoder.oe()) {
      this.kg(compositeDecoder, builder, startIndex, readSize(this, compositeDecoder, builder));
    } else {
      $l$loop: while (true) {
        var index = compositeDecoder.pe(this.wb());
        if (index === -1)
          break $l$loop;
        this.mg(compositeDecoder, startIndex + index | 0, builder);
      }
    }
    compositeDecoder.fe(this.wb());
    return this.yf(builder);
  };
  protoOf(AbstractCollectionSerializer).yb = function (decoder) {
    return this.ng(decoder, null);
  };
  protoOf(AbstractCollectionSerializer).mg = function (decoder, index, builder, checkIndex, $super) {
    checkIndex = checkIndex === VOID ? true : checkIndex;
    var tmp;
    if ($super === VOID) {
      this.lg(decoder, index, builder, checkIndex);
      tmp = Unit_instance;
    } else {
      tmp = $super.lg.call(this, decoder, index, builder, checkIndex);
    }
    return tmp;
  };
  function Companion() {
    Companion_instance = this;
    this.ah_1 = longArray(0);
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
      highMarks[get_lastIndex(highMarks)] = (new Long(-1, -1)).a2(elementsCount);
    }
    return highMarks;
  }
  function markHigh($this, index) {
    var slot = (index >>> 6 | 0) - 1 | 0;
    var offsetInSlot = index & 63;
    $this.eh_1[slot] = $this.eh_1[slot].b2((new Long(1, 0)).a2(offsetInSlot));
  }
  function nextUnmarkedHighIndex($this) {
    var inductionVariable = 0;
    var last = $this.eh_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var slot = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var slotOffset = imul(slot + 1 | 0, 64);
        var slotMarks = $this.eh_1[slot];
        while (!slotMarks.equals(new Long(-1, -1))) {
          var indexInSlot = countTrailingZeroBits(slotMarks.z1());
          slotMarks = slotMarks.b2((new Long(1, 0)).a2(indexInSlot));
          var index = slotOffset + indexInSlot | 0;
          if ($this.ch_1($this.bh_1, index)) {
            $this.eh_1[slot] = slotMarks;
            return index;
          }
        }
        $this.eh_1[slot] = slotMarks;
      }
       while (inductionVariable <= last);
    return -1;
  }
  function ElementMarker(descriptor, readIfAbsent) {
    Companion_getInstance();
    this.bh_1 = descriptor;
    this.ch_1 = readIfAbsent;
    var elementsCount = this.bh_1.mc();
    if (elementsCount <= 64) {
      var tmp = this;
      var tmp_0;
      if (elementsCount === 64) {
        tmp_0 = new Long(0, 0);
      } else {
        tmp_0 = (new Long(-1, -1)).a2(elementsCount);
      }
      tmp.dh_1 = tmp_0;
      this.eh_1 = Companion_getInstance().ah_1;
    } else {
      this.dh_1 = new Long(0, 0);
      this.eh_1 = prepareHighMarksArray(this, elementsCount);
    }
  }
  protoOf(ElementMarker).fh = function (index) {
    if (index < 64) {
      this.dh_1 = this.dh_1.b2((new Long(1, 0)).a2(index));
    } else {
      markHigh(this, index);
    }
  };
  protoOf(ElementMarker).gh = function () {
    var elementsCount = this.bh_1.mc();
    while (!this.dh_1.equals(new Long(-1, -1))) {
      var index = countTrailingZeroBits(this.dh_1.z1());
      this.dh_1 = this.dh_1.b2((new Long(1, 0)).a2(index));
      if (this.ch_1(this.bh_1, index)) {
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
    var d = new EnumDescriptor(serialName, $this.hh_1.length);
    // Inline function 'kotlin.collections.forEach' call
    var indexedObject = $this.hh_1;
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var element = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlinx.serialization.internal.EnumSerializer.createUnmarkedDescriptor.<anonymous>' call
      d.wh(element.k1_1);
    }
    return d;
  }
  function EnumSerializer$descriptor$delegate$lambda(this$0, $serialName) {
    return function () {
      var tmp0_elvis_lhs = this$0.ih_1;
      return tmp0_elvis_lhs == null ? createUnmarkedDescriptor(this$0, $serialName) : tmp0_elvis_lhs;
    };
  }
  function EnumSerializer(serialName, values) {
    this.hh_1 = values;
    this.ih_1 = null;
    var tmp = this;
    tmp.jh_1 = lazy(EnumSerializer$descriptor$delegate$lambda(this, serialName));
  }
  protoOf(EnumSerializer).wb = function () {
    // Inline function 'kotlin.getValue' call
    var this_0 = this.jh_1;
    descriptor$factory();
    return this_0.f1();
  };
  protoOf(EnumSerializer).xh = function (encoder, value) {
    var index = indexOf(this.hh_1, value);
    if (index === -1) {
      throw SerializationException_init_$Create$_0(toString(value) + ' is not a valid enum ' + this.wb().jc() + ', ' + ('must be one of ' + contentToString(this.hh_1)));
    }
    encoder.ye(this.wb(), index);
  };
  protoOf(EnumSerializer).xb = function (encoder, value) {
    return this.xh(encoder, value instanceof Enum ? value : THROW_CCE());
  };
  protoOf(EnumSerializer).yb = function (decoder) {
    var index = decoder.be(this.wb());
    if (!(0 <= index ? index <= (this.hh_1.length - 1 | 0) : false)) {
      throw SerializationException_init_$Create$_0('' + index + ' is not among valid ' + this.wb().jc() + ' enum values, ' + ('values size is ' + this.hh_1.length));
    }
    return this.hh_1[index];
  };
  protoOf(EnumSerializer).toString = function () {
    return 'kotlinx.serialization.internal.EnumSerializer<' + this.wb().jc() + '>';
  };
  function _get_elementDescriptors__y23q9p($this) {
    // Inline function 'kotlin.getValue' call
    var this_0 = $this.li_1;
    elementDescriptors$factory();
    return this_0.f1();
  }
  function EnumDescriptor$elementDescriptors$delegate$lambda($elementsCount, $name, this$0) {
    return function () {
      var tmp = 0;
      var tmp_0 = $elementsCount;
      // Inline function 'kotlin.arrayOfNulls' call
      var tmp_1 = fillArrayVal(Array(tmp_0), null);
      while (tmp < tmp_0) {
        var tmp_2 = tmp;
        tmp_1[tmp_2] = buildSerialDescriptor($name + '.' + this$0.oc(tmp_2), OBJECT_getInstance(), []);
        tmp = tmp + 1 | 0;
      }
      return tmp_1;
    };
  }
  function EnumDescriptor(name, elementsCount) {
    PluginGeneratedSerialDescriptor.call(this, name, VOID, elementsCount);
    this.ki_1 = ENUM_getInstance();
    var tmp = this;
    tmp.li_1 = lazy(EnumDescriptor$elementDescriptors$delegate$lambda(elementsCount, name, this));
  }
  protoOf(EnumDescriptor).kc = function () {
    return this.ki_1;
  };
  protoOf(EnumDescriptor).rc = function (index) {
    return getChecked(_get_elementDescriptors__y23q9p(this), index);
  };
  protoOf(EnumDescriptor).equals = function (other) {
    if (this === other)
      return true;
    if (other == null)
      return false;
    if (!(!(other == null) ? isInterface(other, SerialDescriptor) : false))
      return false;
    if (!(other.kc() === ENUM_getInstance()))
      return false;
    if (!(this.jc() === other.jc()))
      return false;
    if (!equals(cachedSerialNames(this), cachedSerialNames(other)))
      return false;
    return true;
  };
  protoOf(EnumDescriptor).toString = function () {
    return joinToString(get_elementNames(this), ', ', this.jc() + '(', ')');
  };
  protoOf(EnumDescriptor).hashCode = function () {
    var result = getStringHashCode(this.jc());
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
      return receiver.wb();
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
    this.aj_1 = true;
  }
  protoOf(InlineClassDescriptor).lc = function () {
    return this.aj_1;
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
      if (!(this.jc() === other.jc())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      // Inline function 'kotlinx.serialization.internal.InlineClassDescriptor.equals.<anonymous>' call
      if (!(other.aj_1 && contentEquals(this.mi(), other.mi()))) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.mc() === other.mc())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      var inductionVariable = 0;
      var last = this.mc();
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(this.rc(index).jc() === other.rc(index).jc())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
          if (!equals(this.rc(index).kc(), other.rc(index).kc())) {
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
    this.bj_1 = $primitiveSerializer;
  }
  protoOf(InlinePrimitiveDescriptor$1).cj = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [this.bj_1];
  };
  protoOf(InlinePrimitiveDescriptor$1).wb = function () {
    var message = 'unsupported';
    throw IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(InlinePrimitiveDescriptor$1).xb = function (encoder, value) {
    // Inline function 'kotlin.error' call
    var message = 'unsupported';
    throw IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(InlinePrimitiveDescriptor$1).yb = function (decoder) {
    // Inline function 'kotlin.error' call
    var message = 'unsupported';
    throw IllegalStateException_init_$Create$(toString(message));
  };
  function jsonCachedSerialNames(_this__u8e3s4) {
    return cachedSerialNames(_this__u8e3s4);
  }
  function NullableSerializer(serializer) {
    this.ej_1 = serializer;
    this.fj_1 = new SerialDescriptorForNullable(this.ej_1.wb());
  }
  protoOf(NullableSerializer).wb = function () {
    return this.fj_1;
  };
  protoOf(NullableSerializer).gj = function (encoder, value) {
    if (!(value == null)) {
      encoder.hf();
      encoder.ef(this.ej_1, value);
    } else {
      encoder.te();
    }
  };
  protoOf(NullableSerializer).xb = function (encoder, value) {
    return this.gj(encoder, (value == null ? true : !(value == null)) ? value : THROW_CCE());
  };
  protoOf(NullableSerializer).yb = function (decoder) {
    return decoder.vd() ? decoder.de(this.ej_1) : decoder.wd();
  };
  protoOf(NullableSerializer).equals = function (other) {
    if (this === other)
      return true;
    if (other == null || !getKClassFromExpression(this).equals(getKClassFromExpression(other)))
      return false;
    if (!(other instanceof NullableSerializer))
      THROW_CCE();
    if (!equals(this.ej_1, other.ej_1))
      return false;
    return true;
  };
  protoOf(NullableSerializer).hashCode = function () {
    return hashCode(this.ej_1);
  };
  function SerialDescriptorForNullable(original) {
    this.fc_1 = original;
    this.gc_1 = this.fc_1.jc() + '?';
    this.hc_1 = cachedSerialNames(this.fc_1);
  }
  protoOf(SerialDescriptorForNullable).nc = function () {
    return this.fc_1.nc();
  };
  protoOf(SerialDescriptorForNullable).mc = function () {
    return this.fc_1.mc();
  };
  protoOf(SerialDescriptorForNullable).lc = function () {
    return this.fc_1.lc();
  };
  protoOf(SerialDescriptorForNullable).kc = function () {
    return this.fc_1.kc();
  };
  protoOf(SerialDescriptorForNullable).qc = function (index) {
    return this.fc_1.qc(index);
  };
  protoOf(SerialDescriptorForNullable).rc = function (index) {
    return this.fc_1.rc(index);
  };
  protoOf(SerialDescriptorForNullable).pc = function (name) {
    return this.fc_1.pc(name);
  };
  protoOf(SerialDescriptorForNullable).oc = function (index) {
    return this.fc_1.oc(index);
  };
  protoOf(SerialDescriptorForNullable).sc = function (index) {
    return this.fc_1.sc(index);
  };
  protoOf(SerialDescriptorForNullable).jc = function () {
    return this.gc_1;
  };
  protoOf(SerialDescriptorForNullable).td = function () {
    return this.hc_1;
  };
  protoOf(SerialDescriptorForNullable).dc = function () {
    return true;
  };
  protoOf(SerialDescriptorForNullable).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof SerialDescriptorForNullable))
      return false;
    if (!equals(this.fc_1, other.fc_1))
      return false;
    return true;
  };
  protoOf(SerialDescriptorForNullable).toString = function () {
    return toString(this.fc_1) + '?';
  };
  protoOf(SerialDescriptorForNullable).hashCode = function () {
    return imul(hashCode(this.fc_1), 31);
  };
  function get_EMPTY_DESCRIPTOR_ARRAY() {
    _init_properties_Platform_common_kt__3qzecs();
    return EMPTY_DESCRIPTOR_ARRAY;
  }
  var EMPTY_DESCRIPTOR_ARRAY;
  function cachedSerialNames(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    if (isInterface(_this__u8e3s4, CachedNames))
      return _this__u8e3s4.td();
    var result = HashSet_init_$Create$_0(_this__u8e3s4.mc());
    var inductionVariable = 0;
    var last = _this__u8e3s4.mc();
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.plusAssign' call
        var element = _this__u8e3s4.oc(i);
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
          var element = descriptor.oc(i);
          missingFields.m(element);
        }
        missingFieldsBits = missingFieldsBits >>> 1 | 0;
      }
       while (inductionVariable < 32);
    throw MissingFieldException_init_$Create$(missingFields, descriptor.jc());
  }
  function _get_childSerializers__7vnyfa($this) {
    // Inline function 'kotlin.getValue' call
    var this_0 = $this.th_1;
    childSerializers$factory();
    return this_0.f1();
  }
  function _get__hashCode__tgwhef_0($this) {
    // Inline function 'kotlin.getValue' call
    var this_0 = $this.vh_1;
    _hashCode$factory_0();
    return this_0.f1();
  }
  function buildIndices($this) {
    var indices = HashMap_init_$Create$();
    var inductionVariable = 0;
    var last = $this.oh_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.set' call
        var key = $this.oh_1[i];
        indices.v3(key, i);
      }
       while (inductionVariable <= last);
    return indices;
  }
  function PluginGeneratedSerialDescriptor$childSerializers$delegate$lambda(this$0) {
    return function () {
      var tmp0_safe_receiver = this$0.lh_1;
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.cj();
      return tmp1_elvis_lhs == null ? get_EMPTY_SERIALIZER_ARRAY() : tmp1_elvis_lhs;
    };
  }
  function PluginGeneratedSerialDescriptor$typeParameterDescriptors$delegate$lambda(this$0) {
    return function () {
      var tmp0_safe_receiver = this$0.lh_1;
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.dj();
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
          var tmp$ret$0 = item.wb();
          destination.m(tmp$ret$0);
        }
        tmp = destination;
      }
      return compactArray(tmp);
    };
  }
  function PluginGeneratedSerialDescriptor$_hashCode$delegate$lambda(this$0) {
    return function () {
      return hashCodeImpl(this$0, this$0.mi());
    };
  }
  function PluginGeneratedSerialDescriptor$toString$lambda(this$0) {
    return function (i) {
      return this$0.oc(i) + ': ' + this$0.rc(i).jc();
    };
  }
  function PluginGeneratedSerialDescriptor(serialName, generatedSerializer, elementsCount) {
    generatedSerializer = generatedSerializer === VOID ? null : generatedSerializer;
    this.kh_1 = serialName;
    this.lh_1 = generatedSerializer;
    this.mh_1 = elementsCount;
    this.nh_1 = -1;
    var tmp = this;
    var tmp_0 = 0;
    var tmp_1 = this.mh_1;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_2 = fillArrayVal(Array(tmp_1), null);
    while (tmp_0 < tmp_1) {
      tmp_2[tmp_0] = '[UNINITIALIZED]';
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.oh_1 = tmp_2;
    var tmp_3 = this;
    // Inline function 'kotlin.arrayOfNulls' call
    var size = this.mh_1;
    tmp_3.ph_1 = fillArrayVal(Array(size), null);
    this.qh_1 = null;
    this.rh_1 = booleanArray(this.mh_1);
    this.sh_1 = emptyMap();
    var tmp_4 = this;
    var tmp_5 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    tmp_4.th_1 = lazy_0(tmp_5, PluginGeneratedSerialDescriptor$childSerializers$delegate$lambda(this));
    var tmp_6 = this;
    var tmp_7 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    tmp_6.uh_1 = lazy_0(tmp_7, PluginGeneratedSerialDescriptor$typeParameterDescriptors$delegate$lambda(this));
    var tmp_8 = this;
    var tmp_9 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    tmp_8.vh_1 = lazy_0(tmp_9, PluginGeneratedSerialDescriptor$_hashCode$delegate$lambda(this));
  }
  protoOf(PluginGeneratedSerialDescriptor).jc = function () {
    return this.kh_1;
  };
  protoOf(PluginGeneratedSerialDescriptor).mc = function () {
    return this.mh_1;
  };
  protoOf(PluginGeneratedSerialDescriptor).kc = function () {
    return CLASS_getInstance();
  };
  protoOf(PluginGeneratedSerialDescriptor).nc = function () {
    var tmp0_elvis_lhs = this.qh_1;
    return tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
  };
  protoOf(PluginGeneratedSerialDescriptor).td = function () {
    return this.sh_1.i1();
  };
  protoOf(PluginGeneratedSerialDescriptor).mi = function () {
    // Inline function 'kotlin.getValue' call
    var this_0 = this.uh_1;
    typeParameterDescriptors$factory();
    return this_0.f1();
  };
  protoOf(PluginGeneratedSerialDescriptor).ni = function (name, isOptional) {
    this.nh_1 = this.nh_1 + 1 | 0;
    this.oh_1[this.nh_1] = name;
    this.rh_1[this.nh_1] = isOptional;
    this.ph_1[this.nh_1] = null;
    if (this.nh_1 === (this.mh_1 - 1 | 0)) {
      this.sh_1 = buildIndices(this);
    }
  };
  protoOf(PluginGeneratedSerialDescriptor).wh = function (name, isOptional, $super) {
    isOptional = isOptional === VOID ? false : isOptional;
    var tmp;
    if ($super === VOID) {
      this.ni(name, isOptional);
      tmp = Unit_instance;
    } else {
      tmp = $super.ni.call(this, name, isOptional);
    }
    return tmp;
  };
  protoOf(PluginGeneratedSerialDescriptor).rc = function (index) {
    return getChecked(_get_childSerializers__7vnyfa(this), index).wb();
  };
  protoOf(PluginGeneratedSerialDescriptor).sc = function (index) {
    return getChecked_0(this.rh_1, index);
  };
  protoOf(PluginGeneratedSerialDescriptor).qc = function (index) {
    var tmp0_elvis_lhs = getChecked(this.ph_1, index);
    return tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
  };
  protoOf(PluginGeneratedSerialDescriptor).oc = function (index) {
    return getChecked(this.oh_1, index);
  };
  protoOf(PluginGeneratedSerialDescriptor).pc = function (name) {
    var tmp0_elvis_lhs = this.sh_1.h1(name);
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
      if (!(this.jc() === other.jc())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      // Inline function 'kotlinx.serialization.internal.PluginGeneratedSerialDescriptor.equals.<anonymous>' call
      if (!contentEquals(this.mi(), other.mi())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.mc() === other.mc())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      var inductionVariable = 0;
      var last = this.mc();
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(this.rc(index).jc() === other.rc(index).jc())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
          if (!equals(this.rc(index).kc(), other.rc(index).kc())) {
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
    var tmp = until(0, this.mh_1);
    var tmp_0 = this.jc() + '(';
    return joinToString(tmp, ', ', tmp_0, ')', VOID, VOID, PluginGeneratedSerialDescriptor$toString$lambda(this));
  };
  function hashCodeImpl(_this__u8e3s4, typeParams) {
    var result = getStringHashCode(_this__u8e3s4.jc());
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
      var tmp0_safe_receiver = element.jc();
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
      var tmp0_safe_receiver_0 = element_0.kc();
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
      return receiver.mi();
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
    this.hj_1 = new PrimitiveSerialDescriptor('kotlin.String', STRING_getInstance());
  }
  protoOf(StringSerializer).wb = function () {
    return this.hj_1;
  };
  protoOf(StringSerializer).ij = function (encoder, value) {
    return encoder.xe(value);
  };
  protoOf(StringSerializer).xb = function (encoder, value) {
    return this.ij(encoder, (!(value == null) ? typeof value === 'string' : false) ? value : THROW_CCE());
  };
  protoOf(StringSerializer).yb = function (decoder) {
    return decoder.ae();
  };
  var StringSerializer_instance;
  function StringSerializer_getInstance() {
    if (StringSerializer_instance == null)
      new StringSerializer();
    return StringSerializer_instance;
  }
  function DoubleSerializer() {
    DoubleSerializer_instance = this;
    this.jj_1 = new PrimitiveSerialDescriptor('kotlin.Double', DOUBLE_getInstance());
  }
  protoOf(DoubleSerializer).wb = function () {
    return this.jj_1;
  };
  protoOf(DoubleSerializer).kj = function (encoder, value) {
    return encoder.we(value);
  };
  protoOf(DoubleSerializer).xb = function (encoder, value) {
    return this.kj(encoder, (!(value == null) ? typeof value === 'number' : false) ? value : THROW_CCE());
  };
  protoOf(DoubleSerializer).yb = function (decoder) {
    return decoder.zd();
  };
  var DoubleSerializer_instance;
  function DoubleSerializer_getInstance() {
    if (DoubleSerializer_instance == null)
      new DoubleSerializer();
    return DoubleSerializer_instance;
  }
  function IntSerializer() {
    IntSerializer_instance = this;
    this.lj_1 = new PrimitiveSerialDescriptor('kotlin.Int', INT_getInstance());
  }
  protoOf(IntSerializer).wb = function () {
    return this.lj_1;
  };
  protoOf(IntSerializer).mj = function (encoder, value) {
    return encoder.ve(value);
  };
  protoOf(IntSerializer).xb = function (encoder, value) {
    return this.mj(encoder, (!(value == null) ? typeof value === 'number' : false) ? value : THROW_CCE());
  };
  protoOf(IntSerializer).yb = function (decoder) {
    return decoder.yd();
  };
  var IntSerializer_instance;
  function IntSerializer_getInstance() {
    if (IntSerializer_instance == null)
      new IntSerializer();
    return IntSerializer_instance;
  }
  function BooleanSerializer() {
    BooleanSerializer_instance = this;
    this.nj_1 = new PrimitiveSerialDescriptor('kotlin.Boolean', BOOLEAN_getInstance());
  }
  protoOf(BooleanSerializer).wb = function () {
    return this.nj_1;
  };
  protoOf(BooleanSerializer).oj = function (encoder, value) {
    return encoder.ue(value);
  };
  protoOf(BooleanSerializer).xb = function (encoder, value) {
    return this.oj(encoder, (!(value == null) ? typeof value === 'boolean' : false) ? value : THROW_CCE());
  };
  protoOf(BooleanSerializer).yb = function (decoder) {
    return decoder.xd();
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
    this.pj_1 = serialName;
    this.qj_1 = kind;
  }
  protoOf(PrimitiveSerialDescriptor).jc = function () {
    return this.pj_1;
  };
  protoOf(PrimitiveSerialDescriptor).kc = function () {
    return this.qj_1;
  };
  protoOf(PrimitiveSerialDescriptor).mc = function () {
    return 0;
  };
  protoOf(PrimitiveSerialDescriptor).oc = function (index) {
    error(this);
  };
  protoOf(PrimitiveSerialDescriptor).pc = function (name) {
    error(this);
  };
  protoOf(PrimitiveSerialDescriptor).sc = function (index) {
    error(this);
  };
  protoOf(PrimitiveSerialDescriptor).rc = function (index) {
    error(this);
  };
  protoOf(PrimitiveSerialDescriptor).qc = function (index) {
    error(this);
  };
  protoOf(PrimitiveSerialDescriptor).toString = function () {
    return 'PrimitiveDescriptor(' + this.pj_1 + ')';
  };
  protoOf(PrimitiveSerialDescriptor).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof PrimitiveSerialDescriptor))
      return false;
    if (this.pj_1 === other.pj_1 && equals(this.qj_1, other.qj_1))
      return true;
    return false;
  };
  protoOf(PrimitiveSerialDescriptor).hashCode = function () {
    return getStringHashCode(this.pj_1) + imul(31, this.qj_1.hashCode()) | 0;
  };
  function NamedValueDecoder() {
    TaggedDecoder.call(this);
  }
  protoOf(NamedValueDecoder).tj = function (_this__u8e3s4, index) {
    return this.vj(this.uj(_this__u8e3s4, index));
  };
  protoOf(NamedValueDecoder).vj = function (nestedName) {
    var tmp0_elvis_lhs = this.yj();
    return this.zj(tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs, nestedName);
  };
  protoOf(NamedValueDecoder).uj = function (descriptor, index) {
    return descriptor.oc(index);
  };
  protoOf(NamedValueDecoder).zj = function (parentName, childName) {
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
    $this.hk(tag);
    var r = block();
    if (!$this.xj_1) {
      $this.ik();
    }
    $this.xj_1 = false;
    return r;
  }
  function TaggedDecoder$decodeSerializableElement$lambda(this$0, $deserializer, $previousValue) {
    return function () {
      return this$0.ce($deserializer, $previousValue);
    };
  }
  function TaggedDecoder$decodeNullableSerializableElement$lambda(this$0, $deserializer, $previousValue) {
    return function () {
      // Inline function 'kotlinx.serialization.encoding.decodeIfNullable' call
      var this_0 = this$0;
      var isNullabilitySupported = $deserializer.wb().dc();
      var tmp;
      if (isNullabilitySupported || this_0.vd()) {
        // Inline function 'kotlinx.serialization.internal.TaggedDecoder.decodeNullableSerializableElement.<anonymous>.<anonymous>' call
        tmp = this$0.ce($deserializer, $previousValue);
      } else {
        tmp = this_0.wd();
      }
      return tmp;
    };
  }
  function TaggedDecoder() {
    var tmp = this;
    // Inline function 'kotlin.collections.arrayListOf' call
    tmp.wj_1 = ArrayList_init_$Create$();
    this.xj_1 = false;
  }
  protoOf(TaggedDecoder).ne = function () {
    return EmptySerializersModule_0();
  };
  protoOf(TaggedDecoder).ak = function (tag) {
    throw SerializationException_init_$Create$_0(toString(getKClassFromExpression(this)) + " can't retrieve untyped values");
  };
  protoOf(TaggedDecoder).bk = function (tag) {
    return true;
  };
  protoOf(TaggedDecoder).ck = function (tag) {
    var tmp = this.ak(tag);
    return typeof tmp === 'boolean' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).dk = function (tag) {
    var tmp = this.ak(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).ek = function (tag) {
    var tmp = this.ak(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).fk = function (tag) {
    var tmp = this.ak(tag);
    return typeof tmp === 'string' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).gk = function (tag, enumDescriptor) {
    var tmp = this.ak(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).ce = function (deserializer, previousValue) {
    return this.de(deserializer);
  };
  protoOf(TaggedDecoder).vd = function () {
    var tmp0_elvis_lhs = this.yj();
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var currentTag = tmp;
    return this.bk(currentTag);
  };
  protoOf(TaggedDecoder).wd = function () {
    return null;
  };
  protoOf(TaggedDecoder).xd = function () {
    return this.ck(this.ik());
  };
  protoOf(TaggedDecoder).yd = function () {
    return this.dk(this.ik());
  };
  protoOf(TaggedDecoder).zd = function () {
    return this.ek(this.ik());
  };
  protoOf(TaggedDecoder).ae = function () {
    return this.fk(this.ik());
  };
  protoOf(TaggedDecoder).be = function (enumDescriptor) {
    return this.gk(this.ik(), enumDescriptor);
  };
  protoOf(TaggedDecoder).ee = function (descriptor) {
    return this;
  };
  protoOf(TaggedDecoder).fe = function (descriptor) {
  };
  protoOf(TaggedDecoder).ge = function (descriptor, index) {
    return this.ck(this.tj(descriptor, index));
  };
  protoOf(TaggedDecoder).he = function (descriptor, index) {
    return this.dk(this.tj(descriptor, index));
  };
  protoOf(TaggedDecoder).ie = function (descriptor, index) {
    return this.ek(this.tj(descriptor, index));
  };
  protoOf(TaggedDecoder).je = function (descriptor, index) {
    return this.fk(this.tj(descriptor, index));
  };
  protoOf(TaggedDecoder).ke = function (descriptor, index, deserializer, previousValue) {
    var tmp = this.tj(descriptor, index);
    return tagBlock(this, tmp, TaggedDecoder$decodeSerializableElement$lambda(this, deserializer, previousValue));
  };
  protoOf(TaggedDecoder).me = function (descriptor, index, deserializer, previousValue) {
    var tmp = this.tj(descriptor, index);
    return tagBlock(this, tmp, TaggedDecoder$decodeNullableSerializableElement$lambda(this, deserializer, previousValue));
  };
  protoOf(TaggedDecoder).yj = function () {
    return lastOrNull(this.wj_1);
  };
  protoOf(TaggedDecoder).hk = function (name) {
    this.wj_1.m(name);
  };
  protoOf(TaggedDecoder).ik = function () {
    var r = this.wj_1.m3(get_lastIndex_0(this.wj_1));
    this.xj_1 = true;
    return r;
  };
  function get_EmptySerializersModuleLegacyJs() {
    _init_properties_SerializersModule_kt__u78ha3();
    return EmptySerializersModule;
  }
  var EmptySerializersModule;
  function SerializersModule() {
  }
  protoOf(SerializersModule).ec = function (kClass, typeArgumentsSerializers, $super) {
    typeArgumentsSerializers = typeArgumentsSerializers === VOID ? emptyList() : typeArgumentsSerializers;
    return $super === VOID ? this.jk(kClass, typeArgumentsSerializers) : $super.jk.call(this, kClass, typeArgumentsSerializers);
  };
  function SerialModuleImpl(class2ContextualFactory, polyBase2Serializers, polyBase2DefaultSerializerProvider, polyBase2NamedSerializers, polyBase2DefaultDeserializerProvider) {
    SerializersModule.call(this);
    this.lk_1 = class2ContextualFactory;
    this.mk_1 = polyBase2Serializers;
    this.nk_1 = polyBase2DefaultSerializerProvider;
    this.ok_1 = polyBase2NamedSerializers;
    this.pk_1 = polyBase2DefaultDeserializerProvider;
  }
  protoOf(SerialModuleImpl).lf = function (baseClass, value) {
    if (!baseClass.m7(value))
      return null;
    var tmp0_safe_receiver = this.mk_1.h1(baseClass);
    var tmp = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.h1(getKClassFromExpression(value));
    var registered = (!(tmp == null) ? isInterface(tmp, SerializationStrategy) : false) ? tmp : null;
    if (!(registered == null))
      return registered;
    var tmp_0 = this.nk_1.h1(baseClass);
    var tmp1_safe_receiver = (!(tmp_0 == null) ? typeof tmp_0 === 'function' : false) ? tmp_0 : null;
    return tmp1_safe_receiver == null ? null : tmp1_safe_receiver(value);
  };
  protoOf(SerialModuleImpl).kf = function (baseClass, serializedClassName) {
    var tmp0_safe_receiver = this.ok_1.h1(baseClass);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.collections.get' call
      tmp = (isInterface(tmp0_safe_receiver, KtMap) ? tmp0_safe_receiver : THROW_CCE()).h1(serializedClassName);
    }
    var tmp_0 = tmp;
    var registered = (!(tmp_0 == null) ? isInterface(tmp_0, KSerializer) : false) ? tmp_0 : null;
    if (!(registered == null))
      return registered;
    var tmp_1 = this.pk_1.h1(baseClass);
    var tmp1_safe_receiver = (!(tmp_1 == null) ? typeof tmp_1 === 'function' : false) ? tmp_1 : null;
    return tmp1_safe_receiver == null ? null : tmp1_safe_receiver(serializedClassName);
  };
  protoOf(SerialModuleImpl).jk = function (kClass, typeArgumentsSerializers) {
    var tmp0_safe_receiver = this.lk_1.h1(kClass);
    var tmp = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.qk(typeArgumentsSerializers);
    return (tmp == null ? true : isInterface(tmp, KSerializer)) ? tmp : null;
  };
  protoOf(SerialModuleImpl).kk = function (collector) {
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var tmp0_iterator = this.lk_1.j1().e();
    while (tmp0_iterator.f()) {
      var element = tmp0_iterator.g();
      // Inline function 'kotlinx.serialization.modules.SerialModuleImpl.dumpTo.<anonymous>' call
      // Inline function 'kotlin.collections.component1' call
      var kclass = element.e1();
      // Inline function 'kotlin.collections.component2' call
      var serial = element.f1();
      if (serial instanceof Argless) {
        var tmp = isInterface(kclass, KClass) ? kclass : THROW_CCE();
        var tmp_0 = serial.tk_1;
        collector.uk(tmp, isInterface(tmp_0, KSerializer) ? tmp_0 : THROW_CCE());
      } else {
        if (serial instanceof WithTypeArguments) {
          collector.sk(kclass, serial.rk_1);
        }
      }
    }
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var tmp0_iterator_0 = this.mk_1.j1().e();
    while (tmp0_iterator_0.f()) {
      var element_0 = tmp0_iterator_0.g();
      // Inline function 'kotlinx.serialization.modules.SerialModuleImpl.dumpTo.<anonymous>' call
      // Inline function 'kotlin.collections.component1' call
      var baseClass = element_0.e1();
      // Inline function 'kotlin.collections.component2' call
      var classMap = element_0.f1();
      // Inline function 'kotlin.collections.forEach' call
      // Inline function 'kotlin.collections.iterator' call
      var tmp0_iterator_1 = classMap.j1().e();
      while (tmp0_iterator_1.f()) {
        var element_1 = tmp0_iterator_1.g();
        // Inline function 'kotlinx.serialization.modules.SerialModuleImpl.dumpTo.<anonymous>.<anonymous>' call
        // Inline function 'kotlin.collections.component1' call
        var actualClass = element_1.e1();
        // Inline function 'kotlin.collections.component2' call
        var serializer = element_1.f1();
        var tmp_1 = isInterface(baseClass, KClass) ? baseClass : THROW_CCE();
        var tmp_2 = isInterface(actualClass, KClass) ? actualClass : THROW_CCE();
        // Inline function 'kotlinx.serialization.internal.cast' call
        var tmp$ret$9 = isInterface(serializer, KSerializer) ? serializer : THROW_CCE();
        collector.vk(tmp_1, tmp_2, tmp$ret$9);
      }
    }
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var tmp0_iterator_2 = this.nk_1.j1().e();
    while (tmp0_iterator_2.f()) {
      var element_2 = tmp0_iterator_2.g();
      // Inline function 'kotlinx.serialization.modules.SerialModuleImpl.dumpTo.<anonymous>' call
      // Inline function 'kotlin.collections.component1' call
      var baseClass_0 = element_2.e1();
      // Inline function 'kotlin.collections.component2' call
      var provider = element_2.f1();
      var tmp_3 = isInterface(baseClass_0, KClass) ? baseClass_0 : THROW_CCE();
      collector.wk(tmp_3, typeof provider === 'function' ? provider : THROW_CCE());
    }
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var tmp0_iterator_3 = this.pk_1.j1().e();
    while (tmp0_iterator_3.f()) {
      var element_3 = tmp0_iterator_3.g();
      // Inline function 'kotlinx.serialization.modules.SerialModuleImpl.dumpTo.<anonymous>' call
      // Inline function 'kotlin.collections.component1' call
      var baseClass_1 = element_3.e1();
      // Inline function 'kotlin.collections.component2' call
      var provider_0 = element_3.f1();
      var tmp_4 = isInterface(baseClass_1, KClass) ? baseClass_1 : THROW_CCE();
      collector.xk(tmp_4, typeof provider_0 === 'function' ? provider_0 : THROW_CCE());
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
  protoOf(SerialDescriptorImpl).dc = get_isNullable;
  protoOf(SerialDescriptorImpl).lc = get_isInline;
  protoOf(AbstractDecoder).le = decodeSerializableElement$default;
  protoOf(AbstractDecoder).de = decodeSerializableValue;
  protoOf(AbstractDecoder).oe = decodeSequentially;
  protoOf(AbstractDecoder).qe = decodeCollectionSize;
  protoOf(AbstractEncoder).hf = encodeNotNullMark;
  protoOf(AbstractEncoder).if = beginCollection;
  protoOf(AbstractEncoder).ef = encodeSerializableValue;
  protoOf(AbstractEncoder).gf = encodeNullableSerializableValue;
  protoOf(AbstractEncoder).jf = shouldEncodeElementDefault;
  protoOf(ListLikeDescriptor).dc = get_isNullable;
  protoOf(ListLikeDescriptor).lc = get_isInline;
  protoOf(ListLikeDescriptor).nc = get_annotations;
  protoOf(PluginGeneratedSerialDescriptor).dc = get_isNullable;
  protoOf(PluginGeneratedSerialDescriptor).lc = get_isInline;
  protoOf(InlinePrimitiveDescriptor$1).dj = typeParametersSerializers;
  protoOf(PrimitiveSerialDescriptor).dc = get_isNullable;
  protoOf(PrimitiveSerialDescriptor).lc = get_isInline;
  protoOf(PrimitiveSerialDescriptor).nc = get_annotations;
  protoOf(TaggedDecoder).le = decodeSerializableElement$default;
  protoOf(TaggedDecoder).de = decodeSerializableValue;
  protoOf(TaggedDecoder).oe = decodeSequentially;
  protoOf(TaggedDecoder).qe = decodeCollectionSize;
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
  _.$_$.h1 = NamedValueDecoder;
  _.$_$.i1 = PluginGeneratedSerialDescriptor;
  _.$_$.j1 = ReferenceArraySerializer;
  _.$_$.k1 = createSimpleEnumSerializer;
  _.$_$.l1 = jsonCachedSerialNames;
  _.$_$.m1 = throwMissingFieldException;
  _.$_$.n1 = EmptySerializersModule_0;
  _.$_$.o1 = contextual;
  _.$_$.p1 = SerializersModuleCollector;
  _.$_$.q1 = DeserializationStrategy;
  _.$_$.r1 = KSerializer;
  _.$_$.s1 = MissingFieldException;
  _.$_$.t1 = SealedClassSerializer;
  _.$_$.u1 = SerializationException;
  _.$_$.v1 = SerializationStrategy;
  _.$_$.w1 = findPolymorphicSerializer_0;
  _.$_$.x1 = findPolymorphicSerializer;
  //endregion
  return _;
}));

//# sourceMappingURL=kotlinx-serialization-kotlinx-serialization-core.js.map
