// discord_common/js/packages/protos/discord_protos/discord_experimentation/v1/rules.tsx
import _mod1198 from "../../../../../../../_runtime/metro/01198__.js";
import wrappers from "../../../google/protobuf/wrappers.tsx";
import _slicedToArray from "../../../../../../../_runtime/metro/00032__.js";

require = fn;
const Rule_Type = {
  UNSPECIFIED: 0,
  [0]: "UNSPECIFIED",
  EXCLUDE: 1,
  [1]: "EXCLUDE",
  OVERRIDE: 2,
  [2]: "OVERRIDE",
  REQUIRE: 3,
  [3]: "REQUIRE",
  ASSIGNMENT: 4,
  [4]: "ASSIGNMENT",
};
let obj2 = { REGULAR: 0, [0]: "REGULAR", HOLDOUT: 1, [1]: "HOLDOUT", ROLLOUT: 2, [2]: "ROLLOUT" };
let obj3 = {
  UNSPECIFIED: 0,
  [0]: "UNSPECIFIED",
  USER: 1,
  [1]: "USER",
  CLIENT: 2,
  [2]: "CLIENT",
  GUILD: 3,
  [3]: "GUILD",
  UTILITY: 4,
  [4]: "UTILITY",
};
const obj4 = { UNSPECIFIED: 0, [0]: "UNSPECIFIED", STICKY: 1, [1]: "STICKY", LAZY: 2, [2]: "LAZY" };
const MessageType = fn(1198).MessageType;
class Rule$Type extends MessageType {
  constructor() {
    obj = {
      no: 1,
      name: "type",
      kind: "enum",
      T() {
        items = ["discord_protos.discord_experimentation.v1.Rule.Type", obj];
        return items;
      },
    };
    items = [, , , , ,];
    items[0] = obj;
    items[1] = {
      no: 2,
      name: "filters",
      kind: "message",
      repeat: 1,
      T() {
        return filterType;
      },
    };
    items[2] = {
      no: 3,
      name: "override",
      kind: "message",
      T() {
        return ruleType;
      },
    };
    obj1 = { no: 5, name: "subtype", kind: "enum", T: null };
    class T {
      constructor() {
        items = ["discord_protos.discord_experimentation.v1.Rule.Subtype"];
        items[1] = closure_1_4;
        return items;
      }
    }
    obj1.T = T;
    items[3] = obj1;
    items[4] = { no: 6, name: "hash", kind: "scalar", T: 9 };
    items[5] = {
      no: 7,
      name: "title",
      kind: "message",
      T() {
        return require("wrappers").StringValue;
      },
    };
    tmp1 = new tmp("discord_protos.discord_experimentation.v1.Rule", items, T);
    return tmp1;
  }
}
const prototype = Rule$Type.prototype;
prototype["create"] = function create(partialSettings) {
  obj = { type: 0, filters: [], subtype: 0, hash: "" };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.type = pos.int32();
      } else if (2 === tmp5) {
        let filters = obj.filters;
        let arr = filters.push(filterType.internalBinaryRead(pos, pos.uint32(), readUnknownField));
      } else if (3 === tmp5) {
        obj.override = ruleType.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.override);
      } else if (5 === tmp5) {
        obj.subtype = pos.int32();
      } else if (6 === tmp5) {
        obj.hash = pos.string();
      } else if (7 === tmp5) {
        let StringValue = wrappers.StringValue;
        obj.title = StringValue.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.title);
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype["internalBinaryWrite"] = function internalBinaryWrite(type, tag, writeUnknownFields) {
  let length;
  if (0 !== type.type) {
    tag.tag(1, _mod1198.WireType.Varint).int32(type.type);
    const tagResult = tag.tag(1, _mod1198.WireType.Varint);
  }
  let num2 = 0;
  if (0 < type.filters.length) {
    do {
      let tagResult1 = tag.tag(2, _mod1198.WireType.LengthDelimited);
      let internalBinaryWriteResult = filterType.internalBinaryWrite(
        type.filters[num2],
        tagResult1.fork(),
        writeUnknownFields,
      );
      let joined = internalBinaryWriteResult.join();
      num2 = num2 + 1;
      length = type.filters.length;
    } while (num2 < length);
  }
  if (type.override) {
    const tagResult2 = tag.tag(3, _mod1198.WireType.LengthDelimited);
    const joined1 = ruleType
      .internalBinaryWrite(type.override, tag.tag(3, _mod1198.WireType.LengthDelimited).fork(), writeUnknownFields)
      .join();
    const internalBinaryWriteResult1 = ruleType.internalBinaryWrite(
      type.override,
      tag.tag(3, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (0 !== type.subtype) {
    tag.tag(5, _mod1198.WireType.Varint).int32(type.subtype);
    const tagResult3 = tag.tag(5, _mod1198.WireType.Varint);
  }
  if ("" !== type.hash) {
    tag.tag(6, _mod1198.WireType.LengthDelimited).string(type.hash);
    const tagResult4 = tag.tag(6, _mod1198.WireType.LengthDelimited);
  }
  if (type.title) {
    const StringValue = wrappers.StringValue;
    const tagResult5 = tag.tag(7, _mod1198.WireType.LengthDelimited);
    const joined2 = StringValue.internalBinaryWrite(
      type.title,
      tag.tag(7, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult2 = StringValue.internalBinaryWrite(
      type.title,
      tag.tag(7, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, type, tag);
  }
  return tag;
};
let items = [
  {
    no: 1,
    name: "type",
    kind: "enum",
    T() {
      items = ["discord_protos.discord_experimentation.v1.Rule.Type", obj];
      return items;
    },
  },
  {
    no: 2,
    name: "filters",
    kind: "message",
    repeat: 1,
    T() {
      return filterType;
    },
  },
  {
    no: 3,
    name: "override",
    kind: "message",
    T() {
      return ruleType;
    },
  },
  {
    no: 5,
    name: "subtype",
    kind: "enum",
    T() {
      items = ["discord_protos.discord_experimentation.v1.Rule.Subtype", obj2];
      return items;
    },
  },
  { no: 6, name: "hash", kind: "scalar", T: 9 },
  {
    no: 7,
    name: "title",
    kind: "message",
    T() {
      return require("wrappers").StringValue;
    },
  },
];
const defineProperty1 = new defineProperty(
  "discord_protos.discord_experimentation.v1.Rule",
  items,
  tmp6,
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
);
const MessageType2 = fn(1198).MessageType;
class Override$Type extends MessageType2 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "variation_id", kind: "scalar", T: 5 };
    tmp1 = new tmp("discord_protos.discord_experimentation.v1.Override", items, new.target);
    return tmp1;
  }
}
const prototype2 = Override$Type.prototype;
prototype2["create"] = function create(partialSettings) {
  obj = { variationId: 0 };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype2["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.variationId = pos.int32();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype2["internalBinaryWrite"] = function internalBinaryWrite(variationId, tag, writeUnknownFields) {
  if (0 !== variationId.variationId) {
    tag.tag(1, _mod1198.WireType.Varint).int32(variationId.variationId);
    const tagResult = tag.tag(1, _mod1198.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, variationId, tag);
  }
  return tag;
};
const items1 = [{ no: 1, name: "variation_id", kind: "scalar", T: 5 }];
const ruleType = new Rule$Type(
  "discord_protos.discord_experimentation.v1.Override",
  items1,
  tmp6,
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
);
const MessageType3 = fn(1198).MessageType;
class Filter$Type extends MessageType3 {
  constructor() {
    obj = {
      no: 2,
      name: "client_version",
      kind: "message",
      oneof: "filter",
      T() {
        return sDKVersionSpecifierType;
      },
    };
    items = [, , , , , , , , , , , , , , , , , , , , , , , , , , , , ,];
    items[0] = obj;
    items[1] = {
      no: 3,
      name: "client_os",
      kind: "message",
      oneof: "filter",
      T() {
        return clientLocation_LocationType4;
      },
    };
    items[2] = {
      no: 4,
      name: "staff",
      kind: "message",
      oneof: "filter",
      T() {
        return overrideType;
      },
    };
    items[3] = {
      no: 5,
      name: "user_in_guild",
      kind: "message",
      oneof: "filter",
      T() {
        return overrideType1;
      },
    };
    items[4] = {
      no: 6,
      name: "user_ids",
      kind: "message",
      oneof: "filter",
      T() {
        return overrideType2;
      },
    };
    items[5] = {
      no: 7,
      name: "client_locale",
      kind: "message",
      oneof: "filter",
      T() {
        return overrideType4;
      },
    };
    items[6] = {
      no: 8,
      name: "client_location",
      kind: "message",
      oneof: "filter",
      T() {
        return overrideType6;
      },
    };
    items[7] = {
      no: 9,
      name: "client_ip",
      kind: "message",
      oneof: "filter",
      T() {
        return clientLocation_LocationType2;
      },
    };
    items[8] = {
      no: 10,
      name: "user_locale",
      kind: "message",
      oneof: "filter",
      T() {
        return overrideType3;
      },
    };
    items[9] = {
      no: 11,
      name: "bot",
      kind: "message",
      oneof: "filter",
      T() {
        return clientRequiredChangesType;
      },
    };
    items[10] = {
      no: 12,
      name: "user_age_range",
      kind: "message",
      oneof: "filter",
      T() {
        return clientRequiredChangesType1;
      },
    };
    items[11] = {
      no: 13,
      name: "user_id_range",
      kind: "message",
      oneof: "filter",
      T() {
        return fixed64ValueType;
      },
    };
    items[12] = {
      no: 14,
      name: "user_has_flag",
      kind: "message",
      oneof: "filter",
      T() {
        return fixed64ValueType1;
      },
    };
    items[13] = {
      no: 15,
      name: "unit_id_in_range_by_hash",
      kind: "message",
      oneof: "filter",
      T() {
        return fixed64ValueType2;
      },
    };
    items[14] = {
      no: 16,
      name: "client_release_channel",
      kind: "message",
      oneof: "filter",
      T() {
        return fixed64ValueType3;
      },
    };
    items[15] = {
      no: 17,
      name: "always",
      kind: "message",
      oneof: "filter",
      T() {
        return fixed64ValueType5;
      },
    };
    items[16] = {
      no: 18,
      name: "client_system_locale",
      kind: "message",
      oneof: "filter",
      T() {
        return overrideType5;
      },
    };
    items[17] = {
      no: 19,
      name: "unit_id_in_experiment",
      kind: "message",
      oneof: "filter",
      T() {
        return fixed64ValueType6;
      },
    };
    items[18] = {
      no: 20,
      name: "user_premium_type",
      kind: "message",
      oneof: "filter",
      T() {
        return fixed64ValueType7;
      },
    };
    items[19] = {
      no: 21,
      name: "unit_id_matches_filter_snapshot",
      kind: "message",
      oneof: "filter",
      T() {
        return fixed64ValueType8;
      },
    };
    items[20] = {
      no: 22,
      name: "guild_ids",
      kind: "message",
      oneof: "filter",
      T() {
        return fixed64ValueType9;
      },
    };
    items[21] = {
      no: 23,
      name: "guild_id_range",
      kind: "message",
      oneof: "filter",
      T() {
        return guildMemberCountRangeType;
      },
    };
    items[22] = {
      no: 25,
      name: "guild_member_count_range",
      kind: "message",
      oneof: "filter",
      T() {
        return guildIdsType;
      },
    };
    items[23] = {
      no: 26,
      name: "guild_has_feature",
      kind: "message",
      oneof: "filter",
      T() {
        return guildIdRangeType;
      },
    };
    items[24] = {
      no: 27,
      name: "user_location",
      kind: "message",
      oneof: "filter",
      T() {
        return clientLocation_LocationType;
      },
    };
    items[25] = {
      no: 28,
      name: "user_ip",
      kind: "message",
      oneof: "filter",
      T() {
        return clientLocation_LocationType3;
      },
    };
    items[26] = {
      no: 29,
      name: "installation_ids",
      kind: "message",
      oneof: "filter",
      T() {
        return closure_1_51;
      },
    };
    obj1 = { no: 31, name: "user_store_country", kind: "message", oneof: "filter", T: null };
    class T {
      constructor() {
        return closure_1_18;
      }
    }
    obj1.T = T;
    items[27] = obj1;
    items[28] = {
      no: 32,
      name: "client_design_id",
      kind: "message",
      oneof: "filter",
      T() {
        return fixed64ValueType4;
      },
    };
    items[29] = { no: 30, name: "negate", kind: "scalar", T: 8 };
    tmp1 = new tmp("discord_protos.discord_experimentation.v1.Filter", items, T);
    return tmp1;
  }
}
const prototype3 = Filter$Type.prototype;
prototype3["create"] = function create(partialSettings) {
  obj = { filter: { oneofKind: "fileFinishedImporting" }, negate: false };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype3["internalBinaryRead"] = function internalBinaryRead(pos, arg1, arg2, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  if (pos.pos < pos.pos + arg1) {
    [r10019, r10020] = pos.tag();
    const tmp3 = _slicedToArray(pos.tag(), 2);
  }
  return obj;
};
prototype3["internalBinaryWrite"] = function internalBinaryWrite(negate, tag, writeUnknownFields) {
  if ("clientVersion" === negate.filter.oneofKind) {
    const tagResult = tag.tag(2, _mod1198.WireType.LengthDelimited);
    const joined = sDKVersionSpecifierType
      .internalBinaryWrite(
        negate.filter.clientVersion,
        tag.tag(2, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult = sDKVersionSpecifierType.internalBinaryWrite(
      negate.filter.clientVersion,
      tag.tag(2, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("clientOs" === negate.filter.oneofKind) {
    const tagResult1 = tag.tag(3, _mod1198.WireType.LengthDelimited);
    const joined1 = clientLocation_LocationType4
      .internalBinaryWrite(
        negate.filter.clientOs,
        tag.tag(3, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult1 = clientLocation_LocationType4.internalBinaryWrite(
      negate.filter.clientOs,
      tag.tag(3, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("staff" === negate.filter.oneofKind) {
    const tagResult2 = tag.tag(4, _mod1198.WireType.LengthDelimited);
    const joined2 = overrideType
      .internalBinaryWrite(
        negate.filter.staff,
        tag.tag(4, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult2 = overrideType.internalBinaryWrite(
      negate.filter.staff,
      tag.tag(4, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("userInGuild" === negate.filter.oneofKind) {
    const tagResult3 = tag.tag(5, _mod1198.WireType.LengthDelimited);
    const joined3 = overrideType1
      .internalBinaryWrite(
        negate.filter.userInGuild,
        tag.tag(5, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult3 = overrideType1.internalBinaryWrite(
      negate.filter.userInGuild,
      tag.tag(5, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("userIds" === negate.filter.oneofKind) {
    const tagResult4 = tag.tag(6, _mod1198.WireType.LengthDelimited);
    const joined4 = overrideType2
      .internalBinaryWrite(
        negate.filter.userIds,
        tag.tag(6, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult4 = overrideType2.internalBinaryWrite(
      negate.filter.userIds,
      tag.tag(6, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("clientLocale" === negate.filter.oneofKind) {
    const tagResult5 = tag.tag(7, _mod1198.WireType.LengthDelimited);
    const joined5 = overrideType4
      .internalBinaryWrite(
        negate.filter.clientLocale,
        tag.tag(7, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult5 = overrideType4.internalBinaryWrite(
      negate.filter.clientLocale,
      tag.tag(7, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("clientLocation" === negate.filter.oneofKind) {
    const tagResult6 = tag.tag(8, _mod1198.WireType.LengthDelimited);
    const joined6 = overrideType6
      .internalBinaryWrite(
        negate.filter.clientLocation,
        tag.tag(8, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult6 = overrideType6.internalBinaryWrite(
      negate.filter.clientLocation,
      tag.tag(8, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("clientIp" === negate.filter.oneofKind) {
    const tagResult7 = tag.tag(9, _mod1198.WireType.LengthDelimited);
    const joined7 = clientLocation_LocationType2
      .internalBinaryWrite(
        negate.filter.clientIp,
        tag.tag(9, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult7 = clientLocation_LocationType2.internalBinaryWrite(
      negate.filter.clientIp,
      tag.tag(9, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("userLocale" === negate.filter.oneofKind) {
    const tagResult8 = tag.tag(10, _mod1198.WireType.LengthDelimited);
    const joined8 = overrideType3
      .internalBinaryWrite(
        negate.filter.userLocale,
        tag.tag(10, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult8 = overrideType3.internalBinaryWrite(
      negate.filter.userLocale,
      tag.tag(10, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("bot" === negate.filter.oneofKind) {
    const tagResult9 = tag.tag(11, _mod1198.WireType.LengthDelimited);
    const joined9 = clientRequiredChangesType
      .internalBinaryWrite(negate.filter.bot, tag.tag(11, _mod1198.WireType.LengthDelimited).fork(), writeUnknownFields)
      .join();
    const internalBinaryWriteResult9 = clientRequiredChangesType.internalBinaryWrite(
      negate.filter.bot,
      tag.tag(11, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("userAgeRange" === negate.filter.oneofKind) {
    const tagResult10 = tag.tag(12, _mod1198.WireType.LengthDelimited);
    const joined10 = clientRequiredChangesType1
      .internalBinaryWrite(
        negate.filter.userAgeRange,
        tag.tag(12, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult10 = clientRequiredChangesType1.internalBinaryWrite(
      negate.filter.userAgeRange,
      tag.tag(12, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("userIdRange" === negate.filter.oneofKind) {
    const tagResult11 = tag.tag(13, _mod1198.WireType.LengthDelimited);
    const joined11 = fixed64ValueType
      .internalBinaryWrite(
        negate.filter.userIdRange,
        tag.tag(13, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult11 = fixed64ValueType.internalBinaryWrite(
      negate.filter.userIdRange,
      tag.tag(13, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("userHasFlag" === negate.filter.oneofKind) {
    const tagResult12 = tag.tag(14, _mod1198.WireType.LengthDelimited);
    const joined12 = fixed64ValueType1
      .internalBinaryWrite(
        negate.filter.userHasFlag,
        tag.tag(14, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult12 = fixed64ValueType1.internalBinaryWrite(
      negate.filter.userHasFlag,
      tag.tag(14, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("unitIdInRangeByHash" === negate.filter.oneofKind) {
    const tagResult13 = tag.tag(15, _mod1198.WireType.LengthDelimited);
    const joined13 = fixed64ValueType2
      .internalBinaryWrite(
        negate.filter.unitIdInRangeByHash,
        tag.tag(15, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult13 = fixed64ValueType2.internalBinaryWrite(
      negate.filter.unitIdInRangeByHash,
      tag.tag(15, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("clientReleaseChannel" === negate.filter.oneofKind) {
    const tagResult14 = tag.tag(16, _mod1198.WireType.LengthDelimited);
    const joined14 = fixed64ValueType3
      .internalBinaryWrite(
        negate.filter.clientReleaseChannel,
        tag.tag(16, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult14 = fixed64ValueType3.internalBinaryWrite(
      negate.filter.clientReleaseChannel,
      tag.tag(16, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("always" === negate.filter.oneofKind) {
    const tagResult15 = tag.tag(17, _mod1198.WireType.LengthDelimited);
    const joined15 = fixed64ValueType5
      .internalBinaryWrite(
        negate.filter.always,
        tag.tag(17, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult15 = fixed64ValueType5.internalBinaryWrite(
      negate.filter.always,
      tag.tag(17, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("clientSystemLocale" === negate.filter.oneofKind) {
    const tagResult16 = tag.tag(18, _mod1198.WireType.LengthDelimited);
    const joined16 = overrideType5
      .internalBinaryWrite(
        negate.filter.clientSystemLocale,
        tag.tag(18, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult16 = overrideType5.internalBinaryWrite(
      negate.filter.clientSystemLocale,
      tag.tag(18, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("unitIdInExperiment" === negate.filter.oneofKind) {
    const tagResult17 = tag.tag(19, _mod1198.WireType.LengthDelimited);
    const joined17 = fixed64ValueType6
      .internalBinaryWrite(
        negate.filter.unitIdInExperiment,
        tag.tag(19, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult17 = fixed64ValueType6.internalBinaryWrite(
      negate.filter.unitIdInExperiment,
      tag.tag(19, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("userPremiumType" === negate.filter.oneofKind) {
    const tagResult18 = tag.tag(20, _mod1198.WireType.LengthDelimited);
    const joined18 = fixed64ValueType7
      .internalBinaryWrite(
        negate.filter.userPremiumType,
        tag.tag(20, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult18 = fixed64ValueType7.internalBinaryWrite(
      negate.filter.userPremiumType,
      tag.tag(20, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("unitIdMatchesFilterSnapshot" === negate.filter.oneofKind) {
    const tagResult19 = tag.tag(21, _mod1198.WireType.LengthDelimited);
    const joined19 = fixed64ValueType8
      .internalBinaryWrite(
        negate.filter.unitIdMatchesFilterSnapshot,
        tag.tag(21, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult19 = fixed64ValueType8.internalBinaryWrite(
      negate.filter.unitIdMatchesFilterSnapshot,
      tag.tag(21, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("guildIds" === negate.filter.oneofKind) {
    const tagResult20 = tag.tag(22, _mod1198.WireType.LengthDelimited);
    const joined20 = fixed64ValueType9
      .internalBinaryWrite(
        negate.filter.guildIds,
        tag.tag(22, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult20 = fixed64ValueType9.internalBinaryWrite(
      negate.filter.guildIds,
      tag.tag(22, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("guildIdRange" === negate.filter.oneofKind) {
    const tagResult21 = tag.tag(23, _mod1198.WireType.LengthDelimited);
    const joined21 = guildMemberCountRangeType
      .internalBinaryWrite(
        negate.filter.guildIdRange,
        tag.tag(23, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult21 = guildMemberCountRangeType.internalBinaryWrite(
      negate.filter.guildIdRange,
      tag.tag(23, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("guildMemberCountRange" === negate.filter.oneofKind) {
    const tagResult22 = tag.tag(25, _mod1198.WireType.LengthDelimited);
    const joined22 = guildIdsType
      .internalBinaryWrite(
        negate.filter.guildMemberCountRange,
        tag.tag(25, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult22 = guildIdsType.internalBinaryWrite(
      negate.filter.guildMemberCountRange,
      tag.tag(25, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("guildHasFeature" === negate.filter.oneofKind) {
    const tagResult23 = tag.tag(26, _mod1198.WireType.LengthDelimited);
    const joined23 = guildIdRangeType
      .internalBinaryWrite(
        negate.filter.guildHasFeature,
        tag.tag(26, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult23 = guildIdRangeType.internalBinaryWrite(
      negate.filter.guildHasFeature,
      tag.tag(26, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("userLocation" === negate.filter.oneofKind) {
    const tagResult24 = tag.tag(27, _mod1198.WireType.LengthDelimited);
    const joined24 = clientLocation_LocationType
      .internalBinaryWrite(
        negate.filter.userLocation,
        tag.tag(27, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult24 = clientLocation_LocationType.internalBinaryWrite(
      negate.filter.userLocation,
      tag.tag(27, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("userIp" === negate.filter.oneofKind) {
    const tagResult25 = tag.tag(28, _mod1198.WireType.LengthDelimited);
    const joined25 = clientLocation_LocationType3
      .internalBinaryWrite(
        negate.filter.userIp,
        tag.tag(28, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult25 = clientLocation_LocationType3.internalBinaryWrite(
      negate.filter.userIp,
      tag.tag(28, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("installationIds" === negate.filter.oneofKind) {
    const tagResult26 = tag.tag(29, _mod1198.WireType.LengthDelimited);
    const joined26 = closure_51
      .internalBinaryWrite(
        negate.filter.installationIds,
        tag.tag(29, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult26 = closure_51.internalBinaryWrite(
      negate.filter.installationIds,
      tag.tag(29, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("userStoreCountry" === negate.filter.oneofKind) {
    const tagResult27 = tag.tag(31, _mod1198.WireType.LengthDelimited);
    const joined27 = clientLocation_LocationType1
      .internalBinaryWrite(
        negate.filter.userStoreCountry,
        tag.tag(31, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult27 = clientLocation_LocationType1.internalBinaryWrite(
      negate.filter.userStoreCountry,
      tag.tag(31, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("clientDesignId" === negate.filter.oneofKind) {
    const tagResult28 = tag.tag(32, _mod1198.WireType.LengthDelimited);
    const joined28 = fixed64ValueType4
      .internalBinaryWrite(
        negate.filter.clientDesignId,
        tag.tag(32, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult28 = fixed64ValueType4.internalBinaryWrite(
      negate.filter.clientDesignId,
      tag.tag(32, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (false !== negate.negate) {
    tag.tag(30, _mod1198.WireType.Varint).bool(negate.negate);
    const tagResult29 = tag.tag(30, _mod1198.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, negate, tag);
  }
  return tag;
};
const filterType = new Filter$Type();
const MessageType4 = fn(1198).MessageType;
class StaffUsers$Type extends MessageType4 {
  constructor() {
    items = [,];
    items[0] = { no: 1, name: "work_accounts", kind: "scalar", T: 8 };
    items[1] = { no: 2, name: "personal_accounts", kind: "scalar", T: 8 };
    tmp1 = new tmp(
      "discord_protos.discord_experimentation.v1.StaffUsers",
      items,
      { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_USER" },
      new.target,
    );
    return tmp1;
  }
}
const prototype4 = StaffUsers$Type.prototype;
prototype4["create"] = function create(partialSettings) {
  obj = { workAccounts: false, personalAccounts: false };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype4["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.workAccounts = pos.bool();
      } else if (2 === tmp5) {
        obj.personalAccounts = pos.bool();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype4["internalBinaryWrite"] = function internalBinaryWrite(workAccounts, tag, writeUnknownFields) {
  if (false !== workAccounts.workAccounts) {
    tag.tag(1, _mod1198.WireType.Varint).bool(workAccounts.workAccounts);
    const tagResult = tag.tag(1, _mod1198.WireType.Varint);
  }
  if (false !== workAccounts.personalAccounts) {
    tag.tag(2, _mod1198.WireType.Varint).bool(workAccounts.personalAccounts);
    const tagResult1 = tag.tag(2, _mod1198.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, workAccounts, tag);
  }
  return tag;
};
const items2 = [
  { no: 1, name: "work_accounts", kind: "scalar", T: 8 },
  { no: 2, name: "personal_accounts", kind: "scalar", T: 8 },
];
const overrideType = new Override$Type(
  "discord_protos.discord_experimentation.v1.StaffUsers",
  items2,
  { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_USER" },
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
  undefined,
);
const MessageType5 = fn(1198).MessageType;
class UserInGuild$Type extends MessageType5 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "guild_ids", kind: "scalar", repeat: 1, T: 6 };
    tmp1 = new tmp(
      "discord_protos.discord_experimentation.v1.UserInGuild",
      items,
      { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_USER" },
      new.target,
    );
    return tmp1;
  }
}
const prototype5 = UserInGuild$Type.prototype;
prototype5["create"] = function create(partialSettings) {
  obj = { guildIds: [] };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype5["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        if (tmp6 === _mod1198.WireType.LengthDelimited) {
          let sum1 = pos.int32() + pos.pos;
          if (pos.pos < sum1) {
            do {
              let guildIds = obj.guildIds;
              let str5 = pos.fixed64();
              let arr = guildIds.push(str5.toString());
              pos = pos.pos;
            } while (pos < sum1);
          }
        } else {
          let guildIds1 = obj.guildIds;
          let str4 = pos.fixed64();
          let arr2 = guildIds1.push(str4.toString());
        }
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype5["internalBinaryWrite"] = function internalBinaryWrite(guildIds, tag, writeUnknownFields) {
  let length;
  if (guildIds.guildIds.length) {
    tag.tag(1, _mod1198.WireType.LengthDelimited).fork();
    let num2 = 0;
    if (0 < guildIds.guildIds.length) {
      do {
        let fixed64Result = tag.fixed64(guildIds.guildIds[num2]);
        num2 = num2 + 1;
        length = guildIds.guildIds.length;
      } while (num2 < length);
    }
    const joined = tag.join();
    const tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, guildIds, tag);
  }
  return tag;
};
const items3 = [{ no: 1, name: "guild_ids", kind: "scalar", repeat: 1, T: 6 }];
const overrideType1 = new Override$Type(
  "discord_protos.discord_experimentation.v1.UserInGuild",
  items3,
  { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_USER" },
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
  undefined,
);
const MessageType6 = fn(1198).MessageType;
class UserIds$Type extends MessageType6 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "user_ids", kind: "scalar", repeat: 1, T: 6 };
    tmp1 = new tmp(
      "discord_protos.discord_experimentation.v1.UserIds",
      items,
      { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_USER" },
      new.target,
    );
    return tmp1;
  }
}
const prototype6 = UserIds$Type.prototype;
prototype6["create"] = function create(partialSettings) {
  obj = { userIds: [] };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype6["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        if (tmp6 === _mod1198.WireType.LengthDelimited) {
          let sum1 = pos.int32() + pos.pos;
          if (pos.pos < sum1) {
            do {
              let userIds = obj.userIds;
              let str5 = pos.fixed64();
              let arr = userIds.push(str5.toString());
              pos = pos.pos;
            } while (pos < sum1);
          }
        } else {
          let userIds1 = obj.userIds;
          let str4 = pos.fixed64();
          let arr2 = userIds1.push(str4.toString());
        }
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype6["internalBinaryWrite"] = function internalBinaryWrite(userIds, tag, writeUnknownFields) {
  let length;
  if (userIds.userIds.length) {
    tag.tag(1, _mod1198.WireType.LengthDelimited).fork();
    let num2 = 0;
    if (0 < userIds.userIds.length) {
      do {
        let fixed64Result = tag.fixed64(userIds.userIds[num2]);
        num2 = num2 + 1;
        length = userIds.userIds.length;
      } while (num2 < length);
    }
    const joined = tag.join();
    const tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, userIds, tag);
  }
  return tag;
};
const items4 = [{ no: 1, name: "user_ids", kind: "scalar", repeat: 1, T: 6 }];
const overrideType2 = new Override$Type(
  "discord_protos.discord_experimentation.v1.UserIds",
  items4,
  { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_USER" },
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
  undefined,
);
const MessageType7 = fn(1198).MessageType;
class UserLocale$Type extends MessageType7 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "locales", kind: "scalar", repeat: 2, T: 9 };
    tmp1 = new tmp(
      "discord_protos.discord_experimentation.v1.UserLocale",
      items,
      { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_USER" },
      new.target,
    );
    return tmp1;
  }
}
const prototype7 = UserLocale$Type.prototype;
prototype7["create"] = function create(partialSettings) {
  obj = { locales: [] };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype7["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let locales = obj.locales;
        let arr = locales.push(pos.string());
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype7["internalBinaryWrite"] = function internalBinaryWrite(locales, tag, writeUnknownFields) {
  let length;
  let num = 0;
  if (0 < locales.locales.length) {
    do {
      let tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
      let stringResult = tagResult.string(locales.locales[num]);
      num = num + 1;
      length = locales.locales.length;
    } while (num < length);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, locales, tag);
  }
  return tag;
};
const items5 = [{ no: 1, name: "locales", kind: "scalar", repeat: 2, T: 9 }];
const overrideType3 = new Override$Type(
  "discord_protos.discord_experimentation.v1.UserLocale",
  items5,
  { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_USER" },
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
  undefined,
);
const MessageType8 = fn(1198).MessageType;
class ClientLocale$Type extends MessageType8 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "locales", kind: "scalar", repeat: 2, T: 9 };
    tmp1 = new tmp(
      "discord_protos.discord_experimentation.v1.ClientLocale",
      items,
      { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_CLIENT" },
      new.target,
    );
    return tmp1;
  }
}
const prototype8 = ClientLocale$Type.prototype;
prototype8["create"] = function create(partialSettings) {
  obj = { locales: [] };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype8["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let locales = obj.locales;
        let arr = locales.push(pos.string());
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype8["internalBinaryWrite"] = function internalBinaryWrite(locales, tag, writeUnknownFields) {
  let length;
  let num = 0;
  if (0 < locales.locales.length) {
    do {
      let tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
      let stringResult = tagResult.string(locales.locales[num]);
      num = num + 1;
      length = locales.locales.length;
    } while (num < length);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, locales, tag);
  }
  return tag;
};
const items6 = [{ no: 1, name: "locales", kind: "scalar", repeat: 2, T: 9 }];
const overrideType4 = new Override$Type(
  "discord_protos.discord_experimentation.v1.ClientLocale",
  items6,
  { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_CLIENT" },
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
  undefined,
);
const MessageType9 = fn(1198).MessageType;
class ClientSystemLocale$Type extends MessageType9 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "locales", kind: "scalar", repeat: 2, T: 9 };
    tmp1 = new tmp(
      "discord_protos.discord_experimentation.v1.ClientSystemLocale",
      items,
      { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_CLIENT" },
      new.target,
    );
    return tmp1;
  }
}
const prototype9 = ClientSystemLocale$Type.prototype;
prototype9["create"] = function create(partialSettings) {
  obj = { locales: [] };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype9["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let locales = obj.locales;
        let arr = locales.push(pos.string());
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype9["internalBinaryWrite"] = function internalBinaryWrite(locales, tag, writeUnknownFields) {
  let length;
  let num = 0;
  if (0 < locales.locales.length) {
    do {
      let tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
      let stringResult = tagResult.string(locales.locales[num]);
      num = num + 1;
      length = locales.locales.length;
    } while (num < length);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, locales, tag);
  }
  return tag;
};
const items7 = [{ no: 1, name: "locales", kind: "scalar", repeat: 2, T: 9 }];
const overrideType5 = new Override$Type(
  "discord_protos.discord_experimentation.v1.ClientSystemLocale",
  items7,
  { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_CLIENT" },
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
  undefined,
);
const MessageType10 = fn(1198).MessageType;
class ClientLocation$Type extends MessageType10 {
  constructor() {
    obj = {
      no: 1,
      name: "locations",
      kind: "message",
      repeat: 1,
      T() {
        return items83;
      },
    };
    items = [];
    items[0] = obj;
    tmp1 = new tmp(
      "discord_protos.discord_experimentation.v1.ClientLocation",
      items,
      { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_CLIENT" },
      new.target,
    );
    return tmp1;
  }
}
const prototype10 = ClientLocation$Type.prototype;
prototype10["create"] = function create(partialSettings) {
  obj = { locations: [] };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype10["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let locations = obj.locations;
        let arr = locations.push(items83.internalBinaryRead(pos, pos.uint32(), readUnknownField));
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype10["internalBinaryWrite"] = function internalBinaryWrite(locations, tag, writeUnknownFields) {
  let length;
  let num = 0;
  if (0 < locations.locations.length) {
    do {
      let tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
      let internalBinaryWriteResult = items83.internalBinaryWrite(
        locations.locations[num],
        tagResult.fork(),
        writeUnknownFields,
      );
      let joined = internalBinaryWriteResult.join();
      num = num + 1;
      length = locations.locations.length;
    } while (num < length);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, locations, tag);
  }
  return tag;
};
const items8 = [
  {
    no: 1,
    name: "locations",
    kind: "message",
    repeat: 1,
    T() {
      return items83;
    },
  },
];
const obj7 = { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_CLIENT" };
const overrideType6 = new Override$Type(
  "discord_protos.discord_experimentation.v1.ClientLocation",
  items8,
  obj7,
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
  undefined,
);
const MessageType11 = fn(1198).MessageType;
class ClientLocation_Place$Type extends MessageType11 {
  constructor() {
    items = [, ,];
    items[0] = { no: 1, name: "city", kind: "scalar", T: 9 };
    items[1] = { no: 2, name: "subdivision", kind: "scalar", T: 9 };
    items[2] = { no: 3, name: "country", kind: "scalar", T: 9 };
    tmp1 = new tmp("discord_protos.discord_experimentation.v1.ClientLocation.Place", items, new.target);
    return tmp1;
  }
}
const prototype11 = ClientLocation_Place$Type.prototype;
prototype11["create"] = function create(partialSettings) {
  obj = { city: "", subdivision: "", country: "" };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype11["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.city = pos.string();
      } else if (2 === tmp5) {
        obj.subdivision = pos.string();
      } else if (3 === tmp5) {
        obj.country = pos.string();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype11["internalBinaryWrite"] = function internalBinaryWrite(city, tag, writeUnknownFields) {
  if ("" !== city.city) {
    tag.tag(1, _mod1198.WireType.LengthDelimited).string(city.city);
    const tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
  }
  if ("" !== city.subdivision) {
    tag.tag(2, _mod1198.WireType.LengthDelimited).string(city.subdivision);
    const tagResult1 = tag.tag(2, _mod1198.WireType.LengthDelimited);
  }
  if ("" !== city.country) {
    tag.tag(3, _mod1198.WireType.LengthDelimited).string(city.country);
    const tagResult2 = tag.tag(3, _mod1198.WireType.LengthDelimited);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, city, tag);
  }
  return tag;
};
const items9 = [
  { no: 1, name: "city", kind: "scalar", T: 9 },
  { no: 2, name: "subdivision", kind: "scalar", T: 9 },
  { no: 3, name: "country", kind: "scalar", T: 9 },
];
const items81 = new items8(
  "discord_protos.discord_experimentation.v1.ClientLocation.Place",
  items9,
  obj7,
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
);
const MessageType12 = fn(1198).MessageType;
class ClientLocation_ISORegion$Type extends MessageType12 {
  constructor() {
    items = [,];
    items[0] = { no: 1, name: "iso_country", kind: "scalar", T: 9 };
    items[1] = { no: 2, name: "iso_subdivision", kind: "scalar", T: 9 };
    tmp1 = new tmp("discord_protos.discord_experimentation.v1.ClientLocation.ISORegion", items, new.target);
    return tmp1;
  }
}
const prototype12 = ClientLocation_ISORegion$Type.prototype;
prototype12["create"] = function create(partialSettings) {
  obj = { isoCountry: "", isoSubdivision: "" };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype12["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.isoCountry = pos.string();
      } else if (2 === tmp5) {
        obj.isoSubdivision = pos.string();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype12["internalBinaryWrite"] = function internalBinaryWrite(isoCountry, tag, writeUnknownFields) {
  if ("" !== isoCountry.isoCountry) {
    tag.tag(1, _mod1198.WireType.LengthDelimited).string(isoCountry.isoCountry);
    const tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
  }
  if ("" !== isoCountry.isoSubdivision) {
    tag.tag(2, _mod1198.WireType.LengthDelimited).string(isoCountry.isoSubdivision);
    const tagResult1 = tag.tag(2, _mod1198.WireType.LengthDelimited);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, isoCountry, tag);
  }
  return tag;
};
const items10 = [
  { no: 1, name: "iso_country", kind: "scalar", T: 9 },
  { no: 2, name: "iso_subdivision", kind: "scalar", T: 9 },
];
const items82 = new items8(
  "discord_protos.discord_experimentation.v1.ClientLocation.ISORegion",
  items10,
  obj7,
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
);
const MessageType13 = fn(1198).MessageType;
class ClientLocation_Location$Type extends MessageType13 {
  constructor() {
    obj = {
      no: 1,
      name: "iso_region",
      kind: "message",
      oneof: "location",
      T() {
        return items82;
      },
    };
    items = [, ,];
    items[0] = obj;
    items[1] = { no: 2, name: "is_eu", kind: "scalar", oneof: "location", T: 8 };
    items[2] = {
      no: 3,
      name: "place",
      kind: "message",
      oneof: "location",
      T() {
        return items81;
      },
    };
    tmp1 = new tmp("discord_protos.discord_experimentation.v1.ClientLocation.Location", items, new.target);
    return tmp1;
  }
}
const prototype13 = ClientLocation_Location$Type.prototype;
prototype13["create"] = function create(partialSettings) {
  obj = { location: { oneofKind: "fileFinishedImporting" } };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype13["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj2 = arg3;
  if (arg3 == null) {
    obj2 = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let obj3 = { oneofKind: "isoRegion", isoRegion: null };
        obj3.isoRegion = items82.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj2.location.isoRegion);
        obj2.location = obj3;
      } else if (2 === tmp5) {
        let obj6 = { oneofKind: "isEu", isEu: pos.bool() };
        obj2.location = obj6;
      } else if (3 === tmp5) {
        let location = { oneofKind: "place", place: null };
        location.place = items81.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj2.location.place);
        obj2.location = location;
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj2, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj2;
};
prototype13["internalBinaryWrite"] = function internalBinaryWrite(location, tag, writeUnknownFields) {
  if ("isoRegion" === location.location.oneofKind) {
    const tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
    const joined = items82
      .internalBinaryWrite(
        location.location.isoRegion,
        tag.tag(1, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult = items82.internalBinaryWrite(
      location.location.isoRegion,
      tag.tag(1, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("isEu" === location.location.oneofKind) {
    tag.tag(2, _mod1198.WireType.Varint).bool(location.location.isEu);
    const tagResult1 = tag.tag(2, _mod1198.WireType.Varint);
  }
  if ("place" === location.location.oneofKind) {
    const tagResult2 = tag.tag(3, _mod1198.WireType.LengthDelimited);
    const joined1 = items81
      .internalBinaryWrite(
        location.location.place,
        tag.tag(3, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult1 = items81.internalBinaryWrite(
      location.location.place,
      tag.tag(3, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, location, tag);
  }
  return tag;
};
const items11 = [
  {
    no: 1,
    name: "iso_region",
    kind: "message",
    oneof: "location",
    T() {
      return items82;
    },
  },
  { no: 2, name: "is_eu", kind: "scalar", oneof: "location", T: 8 },
  {
    no: 3,
    name: "place",
    kind: "message",
    oneof: "location",
    T() {
      return items81;
    },
  },
];
const items83 = new items8(
  "discord_protos.discord_experimentation.v1.ClientLocation.Location",
  items11,
  obj7,
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
);
const MessageType14 = fn(1198).MessageType;
class UserLocation$Type extends MessageType14 {
  constructor() {
    obj = {
      no: 1,
      name: "locations",
      kind: "message",
      repeat: 1,
      T() {
        return items83;
      },
    };
    items = [,];
    items[0] = obj;
    items[1] = { no: 2, name: "prefer_client_ip", kind: "scalar", T: 8 };
    tmp1 = new tmp(
      "discord_protos.discord_experimentation.v1.UserLocation",
      items,
      { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_USER" },
      new.target,
    );
    return tmp1;
  }
}
const prototype14 = UserLocation$Type.prototype;
prototype14["create"] = function create(partialSettings) {
  obj = { locations: [], preferClientIp: false };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype14["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let locations = obj.locations;
        let arr = locations.push(items83.internalBinaryRead(pos, pos.uint32(), readUnknownField));
      } else if (2 === tmp5) {
        obj.preferClientIp = pos.bool();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype14["internalBinaryWrite"] = function internalBinaryWrite(locations, tag, writeUnknownFields) {
  let length;
  let num = 0;
  if (0 < locations.locations.length) {
    do {
      let tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
      let internalBinaryWriteResult = items83.internalBinaryWrite(
        locations.locations[num],
        tagResult.fork(),
        writeUnknownFields,
      );
      let joined = internalBinaryWriteResult.join();
      num = num + 1;
      length = locations.locations.length;
    } while (num < length);
  }
  if (false !== locations.preferClientIp) {
    tag.tag(2, _mod1198.WireType.Varint).bool(locations.preferClientIp);
    const tagResult1 = tag.tag(2, _mod1198.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, locations, tag);
  }
  return tag;
};
const items12 = [
  {
    no: 1,
    name: "locations",
    kind: "message",
    repeat: 1,
    T() {
      return items83;
    },
  },
  { no: 2, name: "prefer_client_ip", kind: "scalar", T: 8 },
];
const clientLocation_LocationType = new ClientLocation_Location$Type(
  "discord_protos.discord_experimentation.v1.UserLocation",
  items12,
  { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_USER" },
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
  undefined,
);
const MessageType15 = fn(1198).MessageType;
class UserStoreCountry$Type extends MessageType15 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "iso_countries", kind: "scalar", repeat: 2, T: 9 };
    tmp1 = new tmp(
      "discord_protos.discord_experimentation.v1.UserStoreCountry",
      items,
      { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_USER" },
      new.target,
    );
    return tmp1;
  }
}
const prototype15 = UserStoreCountry$Type.prototype;
prototype15["create"] = function create(partialSettings) {
  obj = { isoCountries: [] };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype15["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let isoCountries = obj.isoCountries;
        let arr = isoCountries.push(pos.string());
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype15["internalBinaryWrite"] = function internalBinaryWrite(isoCountries, tag, writeUnknownFields) {
  let length;
  let num = 0;
  if (0 < isoCountries.isoCountries.length) {
    do {
      let tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
      let stringResult = tagResult.string(isoCountries.isoCountries[num]);
      num = num + 1;
      length = isoCountries.isoCountries.length;
    } while (num < length);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, isoCountries, tag);
  }
  return tag;
};
const items13 = [{ no: 1, name: "iso_countries", kind: "scalar", repeat: 2, T: 9 }];
const clientLocation_LocationType1 = new ClientLocation_Location$Type(
  "discord_protos.discord_experimentation.v1.UserStoreCountry",
  items13,
  { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_USER" },
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
  undefined,
);
const MessageType16 = fn(1198).MessageType;
class ClientIP$Type extends MessageType16 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "blocks", kind: "scalar", repeat: 2, T: 9 };
    tmp1 = new tmp(
      "discord_protos.discord_experimentation.v1.ClientIP",
      items,
      { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_CLIENT" },
      new.target,
    );
    return tmp1;
  }
}
const prototype16 = ClientIP$Type.prototype;
prototype16["create"] = function create(partialSettings) {
  obj = { blocks: [] };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype16["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let blocks = obj.blocks;
        let arr = blocks.push(pos.string());
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype16["internalBinaryWrite"] = function internalBinaryWrite(blocks, tag, writeUnknownFields) {
  let length;
  let num = 0;
  if (0 < blocks.blocks.length) {
    do {
      let tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
      let stringResult = tagResult.string(blocks.blocks[num]);
      num = num + 1;
      length = blocks.blocks.length;
    } while (num < length);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, blocks, tag);
  }
  return tag;
};
const items14 = [{ no: 1, name: "blocks", kind: "scalar", repeat: 2, T: 9 }];
const clientLocation_LocationType2 = new ClientLocation_Location$Type(
  "discord_protos.discord_experimentation.v1.ClientIP",
  items14,
  { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_CLIENT" },
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
  undefined,
);
const MessageType17 = fn(1198).MessageType;
class UserIP$Type extends MessageType17 {
  constructor() {
    items = [,];
    items[0] = { no: 1, name: "blocks", kind: "scalar", repeat: 2, T: 9 };
    items[1] = { no: 2, name: "prefer_client_ip", kind: "scalar", T: 8 };
    tmp1 = new tmp(
      "discord_protos.discord_experimentation.v1.UserIP",
      items,
      { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_USER" },
      new.target,
    );
    return tmp1;
  }
}
const prototype17 = UserIP$Type.prototype;
prototype17["create"] = function create(partialSettings) {
  obj = { blocks: [], preferClientIp: false };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype17["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let blocks = obj.blocks;
        let arr = blocks.push(pos.string());
      } else if (2 === tmp5) {
        obj.preferClientIp = pos.bool();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype17["internalBinaryWrite"] = function internalBinaryWrite(blocks, tag, writeUnknownFields) {
  let length;
  let num = 0;
  if (0 < blocks.blocks.length) {
    do {
      let tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
      let stringResult = tagResult.string(blocks.blocks[num]);
      num = num + 1;
      length = blocks.blocks.length;
    } while (num < length);
  }
  if (false !== blocks.preferClientIp) {
    tag.tag(2, _mod1198.WireType.Varint).bool(blocks.preferClientIp);
    const tagResult1 = tag.tag(2, _mod1198.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, blocks, tag);
  }
  return tag;
};
const items15 = [
  { no: 1, name: "blocks", kind: "scalar", repeat: 2, T: 9 },
  { no: 2, name: "prefer_client_ip", kind: "scalar", T: 8 },
];
const clientLocation_LocationType3 = new ClientLocation_Location$Type(
  "discord_protos.discord_experimentation.v1.UserIP",
  items15,
  { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_USER" },
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
  undefined,
);
const MessageType18 = fn(1198).MessageType;
class ClientOperatingSystem$Type extends MessageType18 {
  constructor() {
    obj = {
      no: 1,
      name: "ios_version",
      kind: "message",
      T() {
        return items161;
      },
    };
    items = [, , , , , ,];
    items[0] = obj;
    items[1] = {
      no: 2,
      name: "android_version",
      kind: "message",
      T() {
        return items161;
      },
    };
    items[2] = {
      no: 3,
      name: "macos_version",
      kind: "message",
      T() {
        return items161;
      },
    };
    items[3] = {
      no: 4,
      name: "windows_version",
      kind: "message",
      T() {
        return items161;
      },
    };
    items[4] = {
      no: 5,
      name: "playstation_version",
      kind: "message",
      T() {
        return items161;
      },
    };
    items[5] = {
      no: 6,
      name: "xbox_version",
      kind: "message",
      T() {
        return items161;
      },
    };
    items[6] = {
      no: 7,
      name: "linux_version",
      kind: "message",
      T() {
        return items161;
      },
    };
    tmp1 = new tmp(
      "discord_protos.discord_experimentation.v1.ClientOperatingSystem",
      items,
      { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_CLIENT" },
      new.target,
    );
    return tmp1;
  }
}
const prototype18 = ClientOperatingSystem$Type.prototype;
prototype18["create"] = function create(partialSettings) {
  obj = {};
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype18["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.iosVersion = items161.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.iosVersion);
      } else if (2 === tmp5) {
        obj.androidVersion = items161.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.androidVersion);
      } else if (3 === tmp5) {
        obj.macosVersion = items161.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.macosVersion);
      } else if (4 === tmp5) {
        obj.windowsVersion = items161.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.windowsVersion);
      } else if (5 === tmp5) {
        obj.playstationVersion = items161.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.playstationVersion,
        );
      } else if (6 === tmp5) {
        obj.xboxVersion = items161.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.xboxVersion);
      } else if (7 === tmp5) {
        obj.linuxVersion = items161.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.linuxVersion);
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype18["internalBinaryWrite"] = function internalBinaryWrite(iosVersion, tag, writeUnknownFields) {
  if (iosVersion.iosVersion) {
    const tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
    const joined = items161
      .internalBinaryWrite(
        iosVersion.iosVersion,
        tag.tag(1, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult = items161.internalBinaryWrite(
      iosVersion.iosVersion,
      tag.tag(1, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (iosVersion.androidVersion) {
    const tagResult1 = tag.tag(2, _mod1198.WireType.LengthDelimited);
    const joined1 = items161
      .internalBinaryWrite(
        iosVersion.androidVersion,
        tag.tag(2, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult1 = items161.internalBinaryWrite(
      iosVersion.androidVersion,
      tag.tag(2, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (iosVersion.macosVersion) {
    const tagResult2 = tag.tag(3, _mod1198.WireType.LengthDelimited);
    const joined2 = items161
      .internalBinaryWrite(
        iosVersion.macosVersion,
        tag.tag(3, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult2 = items161.internalBinaryWrite(
      iosVersion.macosVersion,
      tag.tag(3, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (iosVersion.windowsVersion) {
    const tagResult3 = tag.tag(4, _mod1198.WireType.LengthDelimited);
    const joined3 = items161
      .internalBinaryWrite(
        iosVersion.windowsVersion,
        tag.tag(4, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult3 = items161.internalBinaryWrite(
      iosVersion.windowsVersion,
      tag.tag(4, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (iosVersion.playstationVersion) {
    const tagResult4 = tag.tag(5, _mod1198.WireType.LengthDelimited);
    const joined4 = items161
      .internalBinaryWrite(
        iosVersion.playstationVersion,
        tag.tag(5, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult4 = items161.internalBinaryWrite(
      iosVersion.playstationVersion,
      tag.tag(5, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (iosVersion.xboxVersion) {
    const tagResult5 = tag.tag(6, _mod1198.WireType.LengthDelimited);
    const joined5 = items161
      .internalBinaryWrite(
        iosVersion.xboxVersion,
        tag.tag(6, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult5 = items161.internalBinaryWrite(
      iosVersion.xboxVersion,
      tag.tag(6, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (iosVersion.linuxVersion) {
    const tagResult6 = tag.tag(7, _mod1198.WireType.LengthDelimited);
    const joined6 = items161
      .internalBinaryWrite(
        iosVersion.linuxVersion,
        tag.tag(7, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult6 = items161.internalBinaryWrite(
      iosVersion.linuxVersion,
      tag.tag(7, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, iosVersion, tag);
  }
  return tag;
};
const items16 = [
  {
    no: 1,
    name: "ios_version",
    kind: "message",
    T() {
      return items161;
    },
  },
  {
    no: 2,
    name: "android_version",
    kind: "message",
    T() {
      return items161;
    },
  },
  {
    no: 3,
    name: "macos_version",
    kind: "message",
    T() {
      return items161;
    },
  },
  {
    no: 4,
    name: "windows_version",
    kind: "message",
    T() {
      return items161;
    },
  },
  {
    no: 5,
    name: "playstation_version",
    kind: "message",
    T() {
      return items161;
    },
  },
  {
    no: 6,
    name: "xbox_version",
    kind: "message",
    T() {
      return items161;
    },
  },
  {
    no: 7,
    name: "linux_version",
    kind: "message",
    T() {
      return items161;
    },
  },
];
const obj11 = { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_CLIENT" };
const clientLocation_LocationType4 = new ClientLocation_Location$Type(
  "discord_protos.discord_experimentation.v1.ClientOperatingSystem",
  items16,
  obj11,
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
  undefined,
);
const MessageType19 = fn(1198).MessageType;
class SDKVersion$Type extends MessageType19 {
  constructor() {
    obj = {
      no: 1,
      name: "ranges",
      kind: "message",
      repeat: 1,
      T() {
        return items165;
      },
    };
    items = [, , ,];
    items[0] = obj;
    items[1] = { no: 2, name: "work_around_pyoto_bug", kind: "scalar", T: 8 };
    items[2] = {
      no: 3,
      name: "os_version",
      kind: "message",
      T() {
        return items162;
      },
    };
    items[3] = { no: 4, name: "allow_sdk_fallback", kind: "scalar", T: 8 };
    tmp1 = new tmp("discord_protos.discord_experimentation.v1.SDKVersion", items, new.target);
    return tmp1;
  }
}
const prototype19 = SDKVersion$Type.prototype;
prototype19["create"] = function create(partialSettings) {
  obj = { ranges: [], workAroundPyotoBug: false, allowSdkFallback: false };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype19["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let ranges = obj.ranges;
        let arr = ranges.push(items165.internalBinaryRead(pos, pos.uint32(), readUnknownField));
      } else if (2 === tmp5) {
        obj.workAroundPyotoBug = pos.bool();
      } else if (3 === tmp5) {
        obj.osVersion = items162.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.osVersion);
      } else if (4 === tmp5) {
        obj.allowSdkFallback = pos.bool();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype19["internalBinaryWrite"] = function internalBinaryWrite(ranges, tag, writeUnknownFields) {
  let length;
  let num = 0;
  if (0 < ranges.ranges.length) {
    do {
      let tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
      let internalBinaryWriteResult = items165.internalBinaryWrite(
        ranges.ranges[num],
        tagResult.fork(),
        writeUnknownFields,
      );
      let joined = internalBinaryWriteResult.join();
      num = num + 1;
      length = ranges.ranges.length;
    } while (num < length);
  }
  if (false !== ranges.workAroundPyotoBug) {
    tag.tag(2, _mod1198.WireType.Varint).bool(ranges.workAroundPyotoBug);
    const tagResult1 = tag.tag(2, _mod1198.WireType.Varint);
  }
  if (ranges.osVersion) {
    const tagResult2 = tag.tag(3, _mod1198.WireType.LengthDelimited);
    const joined1 = items162
      .internalBinaryWrite(ranges.osVersion, tag.tag(3, _mod1198.WireType.LengthDelimited).fork(), writeUnknownFields)
      .join();
    const internalBinaryWriteResult1 = items162.internalBinaryWrite(
      ranges.osVersion,
      tag.tag(3, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (false !== ranges.allowSdkFallback) {
    tag.tag(4, _mod1198.WireType.Varint).bool(ranges.allowSdkFallback);
    const tagResult3 = tag.tag(4, _mod1198.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, ranges, tag);
  }
  return tag;
};
const items17 = [
  {
    no: 1,
    name: "ranges",
    kind: "message",
    repeat: 1,
    T() {
      return items165;
    },
  },
  { no: 2, name: "work_around_pyoto_bug", kind: "scalar", T: 8 },
  {
    no: 3,
    name: "os_version",
    kind: "message",
    T() {
      return items162;
    },
  },
  { no: 4, name: "allow_sdk_fallback", kind: "scalar", T: 8 },
];
const items161 = new items16(
  "discord_protos.discord_experimentation.v1.SDKVersion",
  items17,
  obj11,
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
);
const MessageType20 = fn(1198).MessageType;
class OSVersion$Type extends MessageType20 {
  constructor() {
    obj = {
      no: 1,
      name: "ranges",
      kind: "message",
      repeat: 1,
      T() {
        return items163;
      },
    };
    items = [];
    items[0] = obj;
    tmp1 = new tmp("discord_protos.discord_experimentation.v1.OSVersion", items, new.target);
    return tmp1;
  }
}
const prototype20 = OSVersion$Type.prototype;
prototype20["create"] = function create(partialSettings) {
  obj = { ranges: [] };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype20["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let ranges = obj.ranges;
        let arr = ranges.push(items163.internalBinaryRead(pos, pos.uint32(), readUnknownField));
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype20["internalBinaryWrite"] = function internalBinaryWrite(ranges, tag, writeUnknownFields) {
  let length;
  let num = 0;
  if (0 < ranges.ranges.length) {
    do {
      let tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
      let internalBinaryWriteResult = items163.internalBinaryWrite(
        ranges.ranges[num],
        tagResult.fork(),
        writeUnknownFields,
      );
      let joined = internalBinaryWriteResult.join();
      num = num + 1;
      length = ranges.ranges.length;
    } while (num < length);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, ranges, tag);
  }
  return tag;
};
const items18 = [
  {
    no: 1,
    name: "ranges",
    kind: "message",
    repeat: 1,
    T() {
      return items163;
    },
  },
];
const items162 = new items16(
  "discord_protos.discord_experimentation.v1.OSVersion",
  items18,
  obj11,
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
);
const MessageType21 = fn(1198).MessageType;
class OSVersionRange$Type extends MessageType21 {
  constructor() {
    obj = {
      no: 1,
      name: "lower_bound",
      kind: "message",
      T() {
        return items164;
      },
    };
    items = [,];
    items[0] = obj;
    items[1] = {
      no: 2,
      name: "upper_bound",
      kind: "message",
      T() {
        return items164;
      },
    };
    tmp1 = new tmp("discord_protos.discord_experimentation.v1.OSVersionRange", items, new.target);
    return tmp1;
  }
}
const prototype21 = OSVersionRange$Type.prototype;
prototype21["create"] = function create(partialSettings) {
  obj = {};
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype21["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.lowerBound = items164.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.lowerBound);
      } else if (2 === tmp5) {
        obj.upperBound = items164.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.upperBound);
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype21["internalBinaryWrite"] = function internalBinaryWrite(lowerBound, tag, writeUnknownFields) {
  if (lowerBound.lowerBound) {
    const tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
    const joined = items164
      .internalBinaryWrite(
        lowerBound.lowerBound,
        tag.tag(1, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult = items164.internalBinaryWrite(
      lowerBound.lowerBound,
      tag.tag(1, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (lowerBound.upperBound) {
    const tagResult1 = tag.tag(2, _mod1198.WireType.LengthDelimited);
    const joined1 = items164
      .internalBinaryWrite(
        lowerBound.upperBound,
        tag.tag(2, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult1 = items164.internalBinaryWrite(
      lowerBound.upperBound,
      tag.tag(2, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, lowerBound, tag);
  }
  return tag;
};
const items19 = [
  {
    no: 1,
    name: "lower_bound",
    kind: "message",
    T() {
      return items164;
    },
  },
  {
    no: 2,
    name: "upper_bound",
    kind: "message",
    T() {
      return items164;
    },
  },
];
const items163 = new items16(
  "discord_protos.discord_experimentation.v1.OSVersionRange",
  items19,
  obj11,
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
);
const MessageType22 = fn(1198).MessageType;
class OSVersionRangeBound$Type extends MessageType22 {
  constructor() {
    items = [,];
    items[0] = { no: 1, name: "version", kind: "scalar", T: 9 };
    items[1] = { no: 2, name: "inclusive", kind: "scalar", T: 8 };
    tmp1 = new tmp("discord_protos.discord_experimentation.v1.OSVersionRangeBound", items, new.target);
    return tmp1;
  }
}
const prototype22 = OSVersionRangeBound$Type.prototype;
prototype22["create"] = function create(partialSettings) {
  obj = { version: "", inclusive: false };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype22["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.version = pos.string();
      } else if (2 === tmp5) {
        obj.inclusive = pos.bool();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype22["internalBinaryWrite"] = function internalBinaryWrite(version, tag, writeUnknownFields) {
  if ("" !== version.version) {
    tag.tag(1, _mod1198.WireType.LengthDelimited).string(version.version);
    const tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
  }
  if (false !== version.inclusive) {
    tag.tag(2, _mod1198.WireType.Varint).bool(version.inclusive);
    const tagResult1 = tag.tag(2, _mod1198.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, version, tag);
  }
  return tag;
};
const items20 = [
  { no: 1, name: "version", kind: "scalar", T: 9 },
  { no: 2, name: "inclusive", kind: "scalar", T: 8 },
];
const items164 = new items16(
  "discord_protos.discord_experimentation.v1.OSVersionRangeBound",
  items20,
  obj11,
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
);
const MessageType23 = fn(1198).MessageType;
class SDKVersionRange$Type extends MessageType23 {
  constructor() {
    obj = {
      no: 1,
      name: "lower_bound",
      kind: "message",
      T() {
        return items166;
      },
    };
    items = [,];
    items[0] = obj;
    items[1] = {
      no: 2,
      name: "upper_bound",
      kind: "message",
      T() {
        return items166;
      },
    };
    tmp1 = new tmp("discord_protos.discord_experimentation.v1.SDKVersionRange", items, new.target);
    return tmp1;
  }
}
const prototype23 = SDKVersionRange$Type.prototype;
prototype23["create"] = function create(partialSettings) {
  obj = {};
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype23["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.lowerBound = items166.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.lowerBound);
      } else if (2 === tmp5) {
        obj.upperBound = items166.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.upperBound);
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype23["internalBinaryWrite"] = function internalBinaryWrite(lowerBound, tag, writeUnknownFields) {
  if (lowerBound.lowerBound) {
    const tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
    const joined = items166
      .internalBinaryWrite(
        lowerBound.lowerBound,
        tag.tag(1, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult = items166.internalBinaryWrite(
      lowerBound.lowerBound,
      tag.tag(1, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (lowerBound.upperBound) {
    const tagResult1 = tag.tag(2, _mod1198.WireType.LengthDelimited);
    const joined1 = items166
      .internalBinaryWrite(
        lowerBound.upperBound,
        tag.tag(2, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult1 = items166.internalBinaryWrite(
      lowerBound.upperBound,
      tag.tag(2, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, lowerBound, tag);
  }
  return tag;
};
const items21 = [
  {
    no: 1,
    name: "lower_bound",
    kind: "message",
    T() {
      return items166;
    },
  },
  {
    no: 2,
    name: "upper_bound",
    kind: "message",
    T() {
      return items166;
    },
  },
];
const items165 = new items16(
  "discord_protos.discord_experimentation.v1.SDKVersionRange",
  items21,
  obj11,
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
);
const MessageType24 = fn(1198).MessageType;
class SDKVersionRangeBound$Type extends MessageType24 {
  constructor() {
    obj = {
      no: 1,
      name: "version",
      kind: "message",
      T() {
        return items167;
      },
    };
    items = [,];
    items[0] = obj;
    items[1] = { no: 2, name: "inclusive", kind: "scalar", T: 8 };
    tmp1 = new tmp("discord_protos.discord_experimentation.v1.SDKVersionRangeBound", items, new.target);
    return tmp1;
  }
}
const prototype24 = SDKVersionRangeBound$Type.prototype;
prototype24["create"] = function create(partialSettings) {
  obj = { inclusive: false };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype24["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.version = items167.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.version);
      } else if (2 === tmp5) {
        obj.inclusive = pos.bool();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype24["internalBinaryWrite"] = function internalBinaryWrite(version, tag, writeUnknownFields) {
  if (version.version) {
    const tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
    const joined = items167
      .internalBinaryWrite(version.version, tag.tag(1, _mod1198.WireType.LengthDelimited).fork(), writeUnknownFields)
      .join();
    const internalBinaryWriteResult = items167.internalBinaryWrite(
      version.version,
      tag.tag(1, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (false !== version.inclusive) {
    tag.tag(2, _mod1198.WireType.Varint).bool(version.inclusive);
    const tagResult1 = tag.tag(2, _mod1198.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, version, tag);
  }
  return tag;
};
const items22 = [
  {
    no: 1,
    name: "version",
    kind: "message",
    T() {
      return items167;
    },
  },
  { no: 2, name: "inclusive", kind: "scalar", T: 8 },
];
const items166 = new items16(
  "discord_protos.discord_experimentation.v1.SDKVersionRangeBound",
  items22,
  obj11,
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
);
const MessageType25 = fn(1198).MessageType;
class SDKVersionSpecifier$Type extends MessageType25 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "version", kind: "scalar", T: 5 };
    tmp1 = new tmp("discord_protos.discord_experimentation.v1.SDKVersionSpecifier", items, new.target);
    return tmp1;
  }
}
const prototype25 = SDKVersionSpecifier$Type.prototype;
prototype25["create"] = function create(partialSettings) {
  obj = { version: 0 };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype25["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.version = pos.int32();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype25["internalBinaryWrite"] = function internalBinaryWrite(version, tag, writeUnknownFields) {
  if (0 !== version.version) {
    tag.tag(1, _mod1198.WireType.Varint).int32(version.version);
    const tagResult = tag.tag(1, _mod1198.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, version, tag);
  }
  return tag;
};
const items23 = [{ no: 1, name: "version", kind: "scalar", T: 5 }];
const items167 = new items16(
  "discord_protos.discord_experimentation.v1.SDKVersionSpecifier",
  items23,
  obj11,
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
);
const MessageType26 = fn(1198).MessageType;
class ClientPlatform$Type extends MessageType26 {
  constructor() {
    obj = {
      no: 1,
      name: "ios_version",
      kind: "message",
      T() {
        return items241;
      },
    };
    items = [, , , , ,];
    items[0] = obj;
    items[1] = {
      no: 2,
      name: "android_version",
      kind: "message",
      T() {
        return items241;
      },
    };
    items[2] = {
      no: 3,
      name: "web_version",
      kind: "message",
      T() {
        return items241;
      },
    };
    items[3] = {
      no: 4,
      name: "native_version",
      kind: "message",
      T() {
        return items241;
      },
    };
    items[4] = { no: 6, name: "allow_non_native_web", kind: "scalar", T: 8 };
    items[5] = {
      no: 5,
      name: "client_required_changes",
      kind: "message",
      T() {
        return items245;
      },
    };
    tmp1 = new tmp(
      "discord_protos.discord_experimentation.v1.ClientPlatform",
      items,
      { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_CLIENT" },
      new.target,
    );
    return tmp1;
  }
}
const prototype26 = ClientPlatform$Type.prototype;
prototype26["create"] = function create(partialSettings) {
  obj = { allowNonNativeWeb: false };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype26["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.iosVersion = items241.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.iosVersion);
      } else if (2 === tmp5) {
        obj.androidVersion = items241.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.androidVersion);
      } else if (3 === tmp5) {
        obj.webVersion = items241.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.webVersion);
      } else if (4 === tmp5) {
        obj.nativeVersion = items241.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.nativeVersion);
      } else if (6 === tmp5) {
        obj.allowNonNativeWeb = pos.bool();
      } else if (5 === tmp5) {
        obj.clientRequiredChanges = items245.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.clientRequiredChanges,
        );
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype26["internalBinaryWrite"] = function internalBinaryWrite(iosVersion, tag, writeUnknownFields) {
  if (iosVersion.iosVersion) {
    const tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
    const joined = items241
      .internalBinaryWrite(
        iosVersion.iosVersion,
        tag.tag(1, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult = items241.internalBinaryWrite(
      iosVersion.iosVersion,
      tag.tag(1, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (iosVersion.androidVersion) {
    const tagResult1 = tag.tag(2, _mod1198.WireType.LengthDelimited);
    const joined1 = items241
      .internalBinaryWrite(
        iosVersion.androidVersion,
        tag.tag(2, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult1 = items241.internalBinaryWrite(
      iosVersion.androidVersion,
      tag.tag(2, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (iosVersion.webVersion) {
    const tagResult2 = tag.tag(3, _mod1198.WireType.LengthDelimited);
    const joined2 = items241
      .internalBinaryWrite(
        iosVersion.webVersion,
        tag.tag(3, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult2 = items241.internalBinaryWrite(
      iosVersion.webVersion,
      tag.tag(3, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (iosVersion.nativeVersion) {
    const tagResult3 = tag.tag(4, _mod1198.WireType.LengthDelimited);
    const joined3 = items241
      .internalBinaryWrite(
        iosVersion.nativeVersion,
        tag.tag(4, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult3 = items241.internalBinaryWrite(
      iosVersion.nativeVersion,
      tag.tag(4, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (false !== iosVersion.allowNonNativeWeb) {
    tag.tag(6, _mod1198.WireType.Varint).bool(iosVersion.allowNonNativeWeb);
    const tagResult4 = tag.tag(6, _mod1198.WireType.Varint);
  }
  if (iosVersion.clientRequiredChanges) {
    const tagResult5 = tag.tag(5, _mod1198.WireType.LengthDelimited);
    const joined4 = items245
      .internalBinaryWrite(
        iosVersion.clientRequiredChanges,
        tag.tag(5, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult4 = items245.internalBinaryWrite(
      iosVersion.clientRequiredChanges,
      tag.tag(5, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, iosVersion, tag);
  }
  return tag;
};
const items24 = [
  {
    no: 1,
    name: "ios_version",
    kind: "message",
    T() {
      return items241;
    },
  },
  {
    no: 2,
    name: "android_version",
    kind: "message",
    T() {
      return items241;
    },
  },
  {
    no: 3,
    name: "web_version",
    kind: "message",
    T() {
      return items241;
    },
  },
  {
    no: 4,
    name: "native_version",
    kind: "message",
    T() {
      return items241;
    },
  },
  { no: 6, name: "allow_non_native_web", kind: "scalar", T: 8 },
  {
    no: 5,
    name: "client_required_changes",
    kind: "message",
    T() {
      return items245;
    },
  },
];
const obj18 = { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_CLIENT" };
const sDKVersionSpecifierType = new SDKVersionSpecifier$Type(
  "discord_protos.discord_experimentation.v1.ClientPlatform",
  items24,
  obj18,
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
  undefined,
);
const MessageType27 = fn(1198).MessageType;
class PlatformVersion$Type extends MessageType27 {
  constructor() {
    obj = {
      no: 1,
      name: "ranges",
      kind: "message",
      repeat: 1,
      T() {
        return items242;
      },
    };
    items = [,];
    items[0] = obj;
    items[1] = { no: 2, name: "work_around_pyoto_bug", kind: "scalar", T: 8 };
    tmp1 = new tmp("discord_protos.discord_experimentation.v1.PlatformVersion", items, new.target);
    return tmp1;
  }
}
const prototype27 = PlatformVersion$Type.prototype;
prototype27["create"] = function create(partialSettings) {
  obj = { ranges: [], workAroundPyotoBug: false };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype27["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let ranges = obj.ranges;
        let arr = ranges.push(items242.internalBinaryRead(pos, pos.uint32(), readUnknownField));
      } else if (2 === tmp5) {
        obj.workAroundPyotoBug = pos.bool();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype27["internalBinaryWrite"] = function internalBinaryWrite(ranges, tag, writeUnknownFields) {
  let length;
  let num = 0;
  if (0 < ranges.ranges.length) {
    do {
      let tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
      let internalBinaryWriteResult = items242.internalBinaryWrite(
        ranges.ranges[num],
        tagResult.fork(),
        writeUnknownFields,
      );
      let joined = internalBinaryWriteResult.join();
      num = num + 1;
      length = ranges.ranges.length;
    } while (num < length);
  }
  if (false !== ranges.workAroundPyotoBug) {
    tag.tag(2, _mod1198.WireType.Varint).bool(ranges.workAroundPyotoBug);
    const tagResult1 = tag.tag(2, _mod1198.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, ranges, tag);
  }
  return tag;
};
const items25 = [
  {
    no: 1,
    name: "ranges",
    kind: "message",
    repeat: 1,
    T() {
      return items242;
    },
  },
  { no: 2, name: "work_around_pyoto_bug", kind: "scalar", T: 8 },
];
const items241 = new items24(
  "discord_protos.discord_experimentation.v1.PlatformVersion",
  items25,
  obj18,
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
);
const MessageType28 = fn(1198).MessageType;
class PlatformVersionRange$Type extends MessageType28 {
  constructor() {
    obj = {
      no: 1,
      name: "lower_bound",
      kind: "message",
      T() {
        return items243;
      },
    };
    items = [,];
    items[0] = obj;
    items[1] = {
      no: 2,
      name: "upper_bound",
      kind: "message",
      T() {
        return items243;
      },
    };
    tmp1 = new tmp("discord_protos.discord_experimentation.v1.PlatformVersionRange", items, new.target);
    return tmp1;
  }
}
const prototype28 = PlatformVersionRange$Type.prototype;
prototype28["create"] = function create(partialSettings) {
  obj = {};
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype28["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.lowerBound = items243.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.lowerBound);
      } else if (2 === tmp5) {
        obj.upperBound = items243.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.upperBound);
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype28["internalBinaryWrite"] = function internalBinaryWrite(lowerBound, tag, writeUnknownFields) {
  if (lowerBound.lowerBound) {
    const tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
    const joined = items243
      .internalBinaryWrite(
        lowerBound.lowerBound,
        tag.tag(1, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult = items243.internalBinaryWrite(
      lowerBound.lowerBound,
      tag.tag(1, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (lowerBound.upperBound) {
    const tagResult1 = tag.tag(2, _mod1198.WireType.LengthDelimited);
    const joined1 = items243
      .internalBinaryWrite(
        lowerBound.upperBound,
        tag.tag(2, _mod1198.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult1 = items243.internalBinaryWrite(
      lowerBound.upperBound,
      tag.tag(2, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, lowerBound, tag);
  }
  return tag;
};
const items26 = [
  {
    no: 1,
    name: "lower_bound",
    kind: "message",
    T() {
      return items243;
    },
  },
  {
    no: 2,
    name: "upper_bound",
    kind: "message",
    T() {
      return items243;
    },
  },
];
const items242 = new items24(
  "discord_protos.discord_experimentation.v1.PlatformVersionRange",
  items26,
  obj18,
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
);
const MessageType29 = fn(1198).MessageType;
class PlatformVersionRangeBound$Type extends MessageType29 {
  constructor() {
    obj = {
      no: 1,
      name: "version",
      kind: "message",
      T() {
        return items244;
      },
    };
    items = [,];
    items[0] = obj;
    items[1] = { no: 2, name: "inclusive", kind: "scalar", T: 8 };
    tmp1 = new tmp("discord_protos.discord_experimentation.v1.PlatformVersionRangeBound", items, new.target);
    return tmp1;
  }
}
const prototype29 = PlatformVersionRangeBound$Type.prototype;
prototype29["create"] = function create(partialSettings) {
  obj = { inclusive: false };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype29["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.version = items244.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.version);
      } else if (2 === tmp5) {
        obj.inclusive = pos.bool();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype29["internalBinaryWrite"] = function internalBinaryWrite(version, tag, writeUnknownFields) {
  if (version.version) {
    const tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
    const joined = items244
      .internalBinaryWrite(version.version, tag.tag(1, _mod1198.WireType.LengthDelimited).fork(), writeUnknownFields)
      .join();
    const internalBinaryWriteResult = items244.internalBinaryWrite(
      version.version,
      tag.tag(1, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (false !== version.inclusive) {
    tag.tag(2, _mod1198.WireType.Varint).bool(version.inclusive);
    const tagResult1 = tag.tag(2, _mod1198.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, version, tag);
  }
  return tag;
};
const items27 = [
  {
    no: 1,
    name: "version",
    kind: "message",
    T() {
      return items244;
    },
  },
  { no: 2, name: "inclusive", kind: "scalar", T: 8 },
];
const items243 = new items24(
  "discord_protos.discord_experimentation.v1.PlatformVersionRangeBound",
  items27,
  obj18,
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
);
const MessageType30 = fn(1198).MessageType;
class PlatformVersionSpecifier$Type extends MessageType30 {
  constructor() {
    items = [, ,];
    items[0] = { no: 1, name: "major", kind: "scalar", T: 13 };
    obj = { no: 2, name: "minor", kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_0(closure_1_1[2]).UInt32Value;
      }
    }
    obj.T = T;
    items[1] = obj;
    items[2] = {
      no: 3,
      name: "build",
      kind: "message",
      T() {
        return require("wrappers").UInt64Value;
      },
    };
    tmp1 = new tmp("discord_protos.discord_experimentation.v1.PlatformVersionSpecifier", items, T);
    return tmp1;
  }
}
const prototype30 = PlatformVersionSpecifier$Type.prototype;
prototype30["create"] = function create(partialSettings) {
  obj = { major: 0 };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype30["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.major = pos.uint32();
      } else if (2 === tmp5) {
        let UInt32Value = wrappers.UInt32Value;
        obj.minor = UInt32Value.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.minor);
      } else if (3 === tmp5) {
        let UInt64Value = wrappers.UInt64Value;
        obj.build = UInt64Value.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.build);
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype30["internalBinaryWrite"] = function internalBinaryWrite(major, tag, writeUnknownFields) {
  if (0 !== major.major) {
    tag.tag(1, _mod1198.WireType.Varint).uint32(major.major);
    const tagResult = tag.tag(1, _mod1198.WireType.Varint);
  }
  if (major.minor) {
    const UInt32Value = wrappers.UInt32Value;
    const tagResult1 = tag.tag(2, _mod1198.WireType.LengthDelimited);
    const joined = UInt32Value.internalBinaryWrite(
      major.minor,
      tag.tag(2, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = UInt32Value.internalBinaryWrite(
      major.minor,
      tag.tag(2, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (major.build) {
    const UInt64Value = wrappers.UInt64Value;
    const tagResult2 = tag.tag(3, _mod1198.WireType.LengthDelimited);
    const joined1 = UInt64Value.internalBinaryWrite(
      major.build,
      tag.tag(3, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = UInt64Value.internalBinaryWrite(
      major.build,
      tag.tag(3, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, major, tag);
  }
  return tag;
};
const items28 = [
  { no: 1, name: "major", kind: "scalar", T: 13 },
  {
    no: 2,
    name: "minor",
    kind: "message",
    T() {
      return require("wrappers").UInt32Value;
    },
  },
  {
    no: 3,
    name: "build",
    kind: "message",
    T() {
      return require("wrappers").UInt64Value;
    },
  },
];
const items244 = new items24(
  "discord_protos.discord_experimentation.v1.PlatformVersionSpecifier",
  items28,
  obj18,
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
);
const MessageType31 = fn(1198).MessageType;
class ClientRequiredChanges$Type extends MessageType31 {
  constructor() {
    items = [,];
    items[0] = { no: 1, name: "commit_hashes", kind: "scalar", repeat: 2, T: 9 };
    items[1] = { no: 2, name: "pr_numbers", kind: "scalar", repeat: 1, T: 5 };
    tmp1 = new tmp("discord_protos.discord_experimentation.v1.ClientRequiredChanges", items, new.target);
    return tmp1;
  }
}
const prototype31 = ClientRequiredChanges$Type.prototype;
prototype31["create"] = function create(partialSettings) {
  obj = { commitHashes: [], prNumbers: [] };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype31["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let commitHashes = obj.commitHashes;
        let arr = commitHashes.push(pos.string());
      } else if (2 === tmp5) {
        if (tmp6 === _mod1198.WireType.LengthDelimited) {
          let sum1 = pos.int32() + pos.pos;
          if (pos.pos < sum1) {
            do {
              let prNumbers = obj.prNumbers;
              let arr2 = prNumbers.push(pos.int32());
              pos = pos.pos;
            } while (pos < sum1);
          }
        } else {
          let prNumbers1 = obj.prNumbers;
          let arr3 = prNumbers1.push(pos.int32());
        }
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype31["internalBinaryWrite"] = function internalBinaryWrite(commitHashes, tag, writeUnknownFields) {
  let length;
  let length2;
  let num = 0;
  if (0 < commitHashes.commitHashes.length) {
    do {
      let tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
      let stringResult = tagResult.string(commitHashes.commitHashes[num]);
      num = num + 1;
      length = commitHashes.commitHashes.length;
    } while (num < length);
  }
  if (commitHashes.prNumbers.length) {
    tag.tag(2, _mod1198.WireType.LengthDelimited).fork();
    let num3 = 0;
    if (0 < commitHashes.prNumbers.length) {
      do {
        let int32Result = tag.int32(commitHashes.prNumbers[num3]);
        num3 = num3 + 1;
        length2 = commitHashes.prNumbers.length;
      } while (num3 < length2);
    }
    const joined = tag.join();
    const tagResult1 = tag.tag(2, _mod1198.WireType.LengthDelimited);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, commitHashes, tag);
  }
  return tag;
};
const items29 = [
  { no: 1, name: "commit_hashes", kind: "scalar", repeat: 2, T: 9 },
  { no: 2, name: "pr_numbers", kind: "scalar", repeat: 1, T: 5 },
];
const items245 = new items24(
  "discord_protos.discord_experimentation.v1.ClientRequiredChanges",
  items29,
  obj18,
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
);
const MessageType32 = fn(1198).MessageType;
class UserIsBot$Type extends MessageType32 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "is_bot", kind: "scalar", T: 8 };
    tmp1 = new tmp(
      "discord_protos.discord_experimentation.v1.UserIsBot",
      items,
      { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_USER" },
      new.target,
    );
    return tmp1;
  }
}
const prototype32 = UserIsBot$Type.prototype;
prototype32["create"] = function create(partialSettings) {
  obj = { isBot: false };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype32["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.isBot = pos.bool();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype32["internalBinaryWrite"] = function internalBinaryWrite(isBot, tag, writeUnknownFields) {
  if (false !== isBot.isBot) {
    tag.tag(1, _mod1198.WireType.Varint).bool(isBot.isBot);
    const tagResult = tag.tag(1, _mod1198.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, isBot, tag);
  }
  return tag;
};
const items30 = [{ no: 1, name: "is_bot", kind: "scalar", T: 8 }];
const clientRequiredChangesType = new ClientRequiredChanges$Type(
  "discord_protos.discord_experimentation.v1.UserIsBot",
  items30,
  { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_USER" },
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
  undefined,
);
const MessageType33 = fn(1198).MessageType;
class UserAgeRange$Type extends MessageType33 {
  constructor() {
    obj = {
      no: 1,
      name: "min_age_years",
      kind: "message",
      T() {
        return require("wrappers").UInt32Value;
      },
    };
    items = [,];
    items[0] = obj;
    items[1] = {
      no: 2,
      name: "max_age_years",
      kind: "message",
      T() {
        return require("wrappers").UInt32Value;
      },
    };
    tmp1 = new tmp(
      "discord_protos.discord_experimentation.v1.UserAgeRange",
      items,
      { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_USER" },
      new.target,
    );
    return tmp1;
  }
}
const prototype33 = UserAgeRange$Type.prototype;
prototype33["create"] = function create(partialSettings) {
  obj = {};
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype33["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let UInt32Value2 = wrappers.UInt32Value;
        obj.minAgeYears = UInt32Value2.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.minAgeYears);
      } else if (2 === tmp5) {
        let UInt32Value = wrappers.UInt32Value;
        obj.maxAgeYears = UInt32Value.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.maxAgeYears);
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype33["internalBinaryWrite"] = function internalBinaryWrite(minAgeYears, tag, writeUnknownFields) {
  if (minAgeYears.minAgeYears) {
    const UInt32Value = wrappers.UInt32Value;
    const tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
    const joined = UInt32Value.internalBinaryWrite(
      minAgeYears.minAgeYears,
      tag.tag(1, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = UInt32Value.internalBinaryWrite(
      minAgeYears.minAgeYears,
      tag.tag(1, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (minAgeYears.maxAgeYears) {
    const UInt32Value2 = wrappers.UInt32Value;
    const tagResult1 = tag.tag(2, _mod1198.WireType.LengthDelimited);
    const joined1 = UInt32Value2.internalBinaryWrite(
      minAgeYears.maxAgeYears,
      tag.tag(2, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = UInt32Value2.internalBinaryWrite(
      minAgeYears.maxAgeYears,
      tag.tag(2, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, minAgeYears, tag);
  }
  return tag;
};
const items31 = [
  {
    no: 1,
    name: "min_age_years",
    kind: "message",
    T() {
      return require("wrappers").UInt32Value;
    },
  },
  {
    no: 2,
    name: "max_age_years",
    kind: "message",
    T() {
      return require("wrappers").UInt32Value;
    },
  },
];
const obj23 = { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_USER" };
const clientRequiredChangesType1 = new ClientRequiredChanges$Type(
  "discord_protos.discord_experimentation.v1.UserAgeRange",
  items31,
  obj23,
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
  undefined,
);
const MessageType34 = fn(1198).MessageType;
class Fixed64Value$Type extends MessageType34 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "value", kind: "scalar", T: 6 };
    tmp1 = new tmp("discord_protos.discord_experimentation.v1.Fixed64Value", items, new.target);
    return tmp1;
  }
}
const prototype34 = Fixed64Value$Type.prototype;
prototype34["create"] = function create(partialSettings) {
  obj = { value: "0" };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype34["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let str4 = pos.fixed64();
        obj.value = str4.toString();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype34["internalBinaryWrite"] = function internalBinaryWrite(value, tag, writeUnknownFields) {
  if ("0" !== value.value) {
    tag.tag(1, _mod1198.WireType.Bit64).fixed64(value.value);
    const tagResult = tag.tag(1, _mod1198.WireType.Bit64);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, value, tag);
  }
  return tag;
};
const items32 = [{ no: 1, name: "value", kind: "scalar", T: 6 }];
const items311 = new items31(
  "discord_protos.discord_experimentation.v1.Fixed64Value",
  items32,
  obj23,
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
);
const MessageType35 = fn(1198).MessageType;
class UserIDRange$Type extends MessageType35 {
  constructor() {
    obj = {
      no: 1,
      name: "min_id",
      kind: "message",
      T() {
        return items311;
      },
    };
    items = [,];
    items[0] = obj;
    items[1] = {
      no: 2,
      name: "max_id",
      kind: "message",
      T() {
        return items311;
      },
    };
    tmp1 = new tmp(
      "discord_protos.discord_experimentation.v1.UserIDRange",
      items,
      { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_USER" },
      new.target,
    );
    return tmp1;
  }
}
const prototype35 = UserIDRange$Type.prototype;
prototype35["create"] = function create(partialSettings) {
  obj = {};
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype35["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.minId = items311.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.minId);
      } else if (2 === tmp5) {
        obj.maxId = items311.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.maxId);
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype35["internalBinaryWrite"] = function internalBinaryWrite(minId, tag, writeUnknownFields) {
  if (minId.minId) {
    const tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
    const joined = items311
      .internalBinaryWrite(minId.minId, tag.tag(1, _mod1198.WireType.LengthDelimited).fork(), writeUnknownFields)
      .join();
    const internalBinaryWriteResult = items311.internalBinaryWrite(
      minId.minId,
      tag.tag(1, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (minId.maxId) {
    const tagResult1 = tag.tag(2, _mod1198.WireType.LengthDelimited);
    const joined1 = items311
      .internalBinaryWrite(minId.maxId, tag.tag(2, _mod1198.WireType.LengthDelimited).fork(), writeUnknownFields)
      .join();
    const internalBinaryWriteResult1 = items311.internalBinaryWrite(
      minId.maxId,
      tag.tag(2, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, minId, tag);
  }
  return tag;
};
const items33 = [
  {
    no: 1,
    name: "min_id",
    kind: "message",
    T() {
      return items311;
    },
  },
  {
    no: 2,
    name: "max_id",
    kind: "message",
    T() {
      return items311;
    },
  },
];
const fixed64ValueType = new Fixed64Value$Type(
  "discord_protos.discord_experimentation.v1.UserIDRange",
  items33,
  { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_USER" },
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
  undefined,
);
const MessageType36 = fn(1198).MessageType;
class UserHasFlag$Type extends MessageType36 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "mask", kind: "scalar", T: 6 };
    tmp1 = new tmp(
      "discord_protos.discord_experimentation.v1.UserHasFlag",
      items,
      { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_USER" },
      new.target,
    );
    return tmp1;
  }
}
const prototype36 = UserHasFlag$Type.prototype;
prototype36["create"] = function create(partialSettings) {
  obj = { mask: "0" };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype36["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let str4 = pos.fixed64();
        obj.mask = str4.toString();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype36["internalBinaryWrite"] = function internalBinaryWrite(mask, tag, writeUnknownFields) {
  if ("0" !== mask.mask) {
    tag.tag(1, _mod1198.WireType.Bit64).fixed64(mask.mask);
    const tagResult = tag.tag(1, _mod1198.WireType.Bit64);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, mask, tag);
  }
  return tag;
};
const items34 = [{ no: 1, name: "mask", kind: "scalar", T: 6 }];
const fixed64ValueType1 = new Fixed64Value$Type(
  "discord_protos.discord_experimentation.v1.UserHasFlag",
  items34,
  { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_USER" },
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
  undefined,
);
const MessageType37 = fn(1198).MessageType;
class UnitIdInRangeByHash$Type extends MessageType37 {
  constructor() {
    items = [, ,];
    items[0] = { no: 1, name: "hash_key", kind: "scalar", T: 9 };
    items[1] = { no: 2, name: "stop_ring_position", kind: "scalar", T: 13 };
    items[2] = { no: 3, name: "start_ring_position", kind: "scalar", T: 13 };
    tmp1 = new tmp(
      "discord_protos.discord_experimentation.v1.UnitIdInRangeByHash",
      items,
      { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_UTILITY" },
      new.target,
    );
    return tmp1;
  }
}
const prototype37 = UnitIdInRangeByHash$Type.prototype;
prototype37["create"] = function create(partialSettings) {
  obj = { hashKey: "", stopRingPosition: 0, startRingPosition: 0 };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype37["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.hashKey = pos.string();
      } else if (2 === tmp5) {
        obj.stopRingPosition = pos.uint32();
      } else if (3 === tmp5) {
        obj.startRingPosition = pos.uint32();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype37["internalBinaryWrite"] = function internalBinaryWrite(hashKey, tag, writeUnknownFields) {
  if ("" !== hashKey.hashKey) {
    tag.tag(1, _mod1198.WireType.LengthDelimited).string(hashKey.hashKey);
    const tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
  }
  if (0 !== hashKey.stopRingPosition) {
    tag.tag(2, _mod1198.WireType.Varint).uint32(hashKey.stopRingPosition);
    const tagResult1 = tag.tag(2, _mod1198.WireType.Varint);
  }
  if (0 !== hashKey.startRingPosition) {
    tag.tag(3, _mod1198.WireType.Varint).uint32(hashKey.startRingPosition);
    const tagResult2 = tag.tag(3, _mod1198.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, hashKey, tag);
  }
  return tag;
};
const items35 = [
  { no: 1, name: "hash_key", kind: "scalar", T: 9 },
  { no: 2, name: "stop_ring_position", kind: "scalar", T: 13 },
  { no: 3, name: "start_ring_position", kind: "scalar", T: 13 },
];
const fixed64ValueType2 = new Fixed64Value$Type(
  "discord_protos.discord_experimentation.v1.UnitIdInRangeByHash",
  items35,
  { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_UTILITY" },
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
  undefined,
);
const MessageType38 = fn(1198).MessageType;
class ClientReleaseChannel$Type extends MessageType38 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "release_channels", kind: "scalar", repeat: 2, T: 9 };
    tmp1 = new tmp(
      "discord_protos.discord_experimentation.v1.ClientReleaseChannel",
      items,
      { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_CLIENT" },
      new.target,
    );
    return tmp1;
  }
}
const prototype38 = ClientReleaseChannel$Type.prototype;
prototype38["create"] = function create(partialSettings) {
  obj = { releaseChannels: [] };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype38["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let releaseChannels = obj.releaseChannels;
        let arr = releaseChannels.push(pos.string());
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype38["internalBinaryWrite"] = function internalBinaryWrite(releaseChannels, tag, writeUnknownFields) {
  let length;
  let num = 0;
  if (0 < releaseChannels.releaseChannels.length) {
    do {
      let tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
      let stringResult = tagResult.string(releaseChannels.releaseChannels[num]);
      num = num + 1;
      length = releaseChannels.releaseChannels.length;
    } while (num < length);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, releaseChannels, tag);
  }
  return tag;
};
const items36 = [{ no: 1, name: "release_channels", kind: "scalar", repeat: 2, T: 9 }];
const fixed64ValueType3 = new Fixed64Value$Type(
  "discord_protos.discord_experimentation.v1.ClientReleaseChannel",
  items36,
  { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_CLIENT" },
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
  undefined,
);
const MessageType39 = fn(1198).MessageType;
class ClientDesignId$Type extends MessageType39 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "design_ids", kind: "scalar", repeat: 1, T: 5 };
    tmp1 = new tmp(
      "discord_protos.discord_experimentation.v1.ClientDesignId",
      items,
      { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_CLIENT" },
      new.target,
    );
    return tmp1;
  }
}
const prototype39 = ClientDesignId$Type.prototype;
prototype39["create"] = function create(partialSettings) {
  obj = { designIds: [] };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype39["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        if (tmp6 === _mod1198.WireType.LengthDelimited) {
          let sum1 = pos.int32() + pos.pos;
          if (pos.pos < sum1) {
            do {
              let designIds = obj.designIds;
              let arr = designIds.push(pos.int32());
              pos = pos.pos;
            } while (pos < sum1);
          }
        } else {
          let designIds1 = obj.designIds;
          let arr2 = designIds1.push(pos.int32());
        }
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype39["internalBinaryWrite"] = function internalBinaryWrite(designIds, tag, writeUnknownFields) {
  let length;
  if (designIds.designIds.length) {
    tag.tag(1, _mod1198.WireType.LengthDelimited).fork();
    let num2 = 0;
    if (0 < designIds.designIds.length) {
      do {
        let int32Result = tag.int32(designIds.designIds[num2]);
        num2 = num2 + 1;
        length = designIds.designIds.length;
      } while (num2 < length);
    }
    const joined = tag.join();
    const tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, designIds, tag);
  }
  return tag;
};
const items37 = [{ no: 1, name: "design_ids", kind: "scalar", repeat: 1, T: 5 }];
const fixed64ValueType4 = new Fixed64Value$Type(
  "discord_protos.discord_experimentation.v1.ClientDesignId",
  items37,
  { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_CLIENT" },
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
  undefined,
);
const MessageType40 = fn(1198).MessageType;
class Always$Type extends MessageType40 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "value", kind: "scalar", T: 8 };
    tmp1 = new tmp(
      "discord_protos.discord_experimentation.v1.Always",
      items,
      { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_UTILITY" },
      new.target,
    );
    return tmp1;
  }
}
const prototype40 = Always$Type.prototype;
prototype40["create"] = function create(partialSettings) {
  obj = { value: false };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype40["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.value = pos.bool();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype40["internalBinaryWrite"] = function internalBinaryWrite(value, tag, writeUnknownFields) {
  if (false !== value.value) {
    tag.tag(1, _mod1198.WireType.Varint).bool(value.value);
    const tagResult = tag.tag(1, _mod1198.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, value, tag);
  }
  return tag;
};
const items38 = [{ no: 1, name: "value", kind: "scalar", T: 8 }];
const fixed64ValueType5 = new Fixed64Value$Type(
  "discord_protos.discord_experimentation.v1.Always",
  items38,
  { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_UTILITY" },
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
  undefined,
);
const MessageType41 = fn(1198).MessageType;
class UnitIdInExperiment$Type extends MessageType41 {
  constructor() {
    items = [,];
    items[0] = { no: 1, name: "experiment_id", kind: "scalar", T: 6 };
    items[1] = { no: 2, name: "variation_ids", kind: "scalar", repeat: 1, T: 5 };
    tmp1 = new tmp(
      "discord_protos.discord_experimentation.v1.UnitIdInExperiment",
      items,
      {
        "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_UTILITY",
        "discord_protos.discord_experimentation.v1.filter_evaluation_mode": "FILTER_EVALUATION_MODE_LAZY",
      },
      new.target,
    );
    return tmp1;
  }
}
const prototype41 = UnitIdInExperiment$Type.prototype;
prototype41["create"] = function create(partialSettings) {
  obj = { experimentId: "0", variationIds: [] };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype41["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let str4 = pos.fixed64();
        obj.experimentId = str4.toString();
      } else if (2 === tmp5) {
        if (tmp6 === _mod1198.WireType.LengthDelimited) {
          let sum1 = pos.int32() + pos.pos;
          if (pos.pos < sum1) {
            do {
              let variationIds = obj.variationIds;
              let arr = variationIds.push(pos.int32());
              pos = pos.pos;
            } while (pos < sum1);
          }
        } else {
          let variationIds1 = obj.variationIds;
          let arr2 = variationIds1.push(pos.int32());
        }
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype41["internalBinaryWrite"] = function internalBinaryWrite(experimentId, tag, writeUnknownFields) {
  let length;
  if ("0" !== experimentId.experimentId) {
    tag.tag(1, _mod1198.WireType.Bit64).fixed64(experimentId.experimentId);
    const tagResult = tag.tag(1, _mod1198.WireType.Bit64);
  }
  if (experimentId.variationIds.length) {
    tag.tag(2, _mod1198.WireType.LengthDelimited).fork();
    let num3 = 0;
    if (0 < experimentId.variationIds.length) {
      do {
        let int32Result = tag.int32(experimentId.variationIds[num3]);
        num3 = num3 + 1;
        length = experimentId.variationIds.length;
      } while (num3 < length);
    }
    const joined = tag.join();
    const tagResult1 = tag.tag(2, _mod1198.WireType.LengthDelimited);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, experimentId, tag);
  }
  return tag;
};
const items39 = [
  { no: 1, name: "experiment_id", kind: "scalar", T: 6 },
  { no: 2, name: "variation_ids", kind: "scalar", repeat: 1, T: 5 },
];
const fixed64ValueType6 = new Fixed64Value$Type(
  "discord_protos.discord_experimentation.v1.UnitIdInExperiment",
  items39,
  {
    "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_UTILITY",
    "discord_protos.discord_experimentation.v1.filter_evaluation_mode": "FILTER_EVALUATION_MODE_LAZY",
  },
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
  undefined,
);
const MessageType42 = fn(1198).MessageType;
class UserPremiumType$Type extends MessageType42 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "premium_types", kind: "scalar", repeat: 1, T: 5 };
    tmp1 = new tmp(
      "discord_protos.discord_experimentation.v1.UserPremiumType",
      items,
      { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_USER" },
      new.target,
    );
    return tmp1;
  }
}
const prototype42 = UserPremiumType$Type.prototype;
prototype42["create"] = function create(partialSettings) {
  obj = { premiumTypes: [] };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype42["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        if (tmp6 === _mod1198.WireType.LengthDelimited) {
          let sum1 = pos.int32() + pos.pos;
          if (pos.pos < sum1) {
            do {
              let premiumTypes = obj.premiumTypes;
              let arr = premiumTypes.push(pos.int32());
              pos = pos.pos;
            } while (pos < sum1);
          }
        } else {
          let premiumTypes1 = obj.premiumTypes;
          let arr2 = premiumTypes1.push(pos.int32());
        }
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype42["internalBinaryWrite"] = function internalBinaryWrite(premiumTypes, tag, writeUnknownFields) {
  let length;
  if (premiumTypes.premiumTypes.length) {
    tag.tag(1, _mod1198.WireType.LengthDelimited).fork();
    let num2 = 0;
    if (0 < premiumTypes.premiumTypes.length) {
      do {
        let int32Result = tag.int32(premiumTypes.premiumTypes[num2]);
        num2 = num2 + 1;
        length = premiumTypes.premiumTypes.length;
      } while (num2 < length);
    }
    const joined = tag.join();
    const tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, premiumTypes, tag);
  }
  return tag;
};
const items40 = [{ no: 1, name: "premium_types", kind: "scalar", repeat: 1, T: 5 }];
const fixed64ValueType7 = new Fixed64Value$Type(
  "discord_protos.discord_experimentation.v1.UserPremiumType",
  items40,
  { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_USER" },
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
  undefined,
);
const MessageType43 = fn(1198).MessageType;
class UnitIdMatchesFilterSnapshot$Type extends MessageType43 {
  constructor() {
    items = [,];
    items[0] = { no: 1, name: "filter_snapshot_name", kind: "scalar", T: 9 };
    items[1] = { no: 2, name: "target_filter_values", kind: "scalar", repeat: 1, T: 6 };
    tmp1 = new tmp(
      "discord_protos.discord_experimentation.v1.UnitIdMatchesFilterSnapshot",
      items,
      { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_UTILITY" },
      new.target,
    );
    return tmp1;
  }
}
const prototype43 = UnitIdMatchesFilterSnapshot$Type.prototype;
prototype43["create"] = function create(partialSettings) {
  obj = { filterSnapshotName: "", targetFilterValues: [] };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype43["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.filterSnapshotName = pos.string();
      } else if (2 === tmp5) {
        if (tmp6 === _mod1198.WireType.LengthDelimited) {
          let sum1 = pos.int32() + pos.pos;
          if (pos.pos < sum1) {
            do {
              let targetFilterValues = obj.targetFilterValues;
              let str5 = pos.fixed64();
              let arr = targetFilterValues.push(str5.toString());
              pos = pos.pos;
            } while (pos < sum1);
          }
        } else {
          let targetFilterValues1 = obj.targetFilterValues;
          let str4 = pos.fixed64();
          let arr2 = targetFilterValues1.push(str4.toString());
        }
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype43["internalBinaryWrite"] = function internalBinaryWrite(filterSnapshotName, tag, writeUnknownFields) {
  let length;
  if ("" !== filterSnapshotName.filterSnapshotName) {
    tag.tag(1, _mod1198.WireType.LengthDelimited).string(filterSnapshotName.filterSnapshotName);
    const tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
  }
  if (filterSnapshotName.targetFilterValues.length) {
    tag.tag(2, _mod1198.WireType.LengthDelimited).fork();
    let num3 = 0;
    if (0 < filterSnapshotName.targetFilterValues.length) {
      do {
        let fixed64Result = tag.fixed64(filterSnapshotName.targetFilterValues[num3]);
        num3 = num3 + 1;
        length = filterSnapshotName.targetFilterValues.length;
      } while (num3 < length);
    }
    const joined = tag.join();
    const tagResult1 = tag.tag(2, _mod1198.WireType.LengthDelimited);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, filterSnapshotName, tag);
  }
  return tag;
};
const items41 = [
  { no: 1, name: "filter_snapshot_name", kind: "scalar", T: 9 },
  { no: 2, name: "target_filter_values", kind: "scalar", repeat: 1, T: 6 },
];
const fixed64ValueType8 = new Fixed64Value$Type(
  "discord_protos.discord_experimentation.v1.UnitIdMatchesFilterSnapshot",
  items41,
  { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_UTILITY" },
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp2,
  undefined,
);
const MessageType44 = fn(1198).MessageType;
class GuildIds$Type extends MessageType44 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "guild_ids", kind: "scalar", repeat: 1, T: 6 };
    tmp1 = new tmp(
      "discord_protos.discord_experimentation.v1.GuildIds",
      items,
      {
        "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_GUILD",
        "discord_protos.discord_experimentation.v1.filter_evaluation_mode": "FILTER_EVALUATION_MODE_LAZY",
      },
      new.target,
    );
    return tmp1;
  }
}
const prototype44 = GuildIds$Type.prototype;
prototype44["create"] = function create(partialSettings) {
  obj = { guildIds: [] };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype44["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        if (tmp6 === _mod1198.WireType.LengthDelimited) {
          let sum1 = pos.int32() + pos.pos;
          if (pos.pos < sum1) {
            do {
              let guildIds = obj.guildIds;
              let str5 = pos.fixed64();
              let arr = guildIds.push(str5.toString());
              pos = pos.pos;
            } while (pos < sum1);
          }
        } else {
          let guildIds1 = obj.guildIds;
          let str4 = pos.fixed64();
          let arr2 = guildIds1.push(str4.toString());
        }
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype44["internalBinaryWrite"] = function internalBinaryWrite(guildIds, tag, writeUnknownFields) {
  let length;
  if (guildIds.guildIds.length) {
    tag.tag(1, _mod1198.WireType.LengthDelimited).fork();
    let num2 = 0;
    if (0 < guildIds.guildIds.length) {
      do {
        let fixed64Result = tag.fixed64(guildIds.guildIds[num2]);
        num2 = num2 + 1;
        length = guildIds.guildIds.length;
      } while (num2 < length);
    }
    const joined = tag.join();
    const tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, guildIds, tag);
  }
  return tag;
};
const items42 = [{ no: 1, name: "guild_ids", kind: "scalar", repeat: 1, T: 6 }];
const fixed64ValueType9 = new Fixed64Value$Type(
  "discord_protos.discord_experimentation.v1.GuildIds",
  items42,
  {
    "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_GUILD",
    "discord_protos.discord_experimentation.v1.filter_evaluation_mode": "FILTER_EVALUATION_MODE_LAZY",
  },
  tmp5,
  tmp4,
  tmp3,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  GuildIds$Type,
  undefined,
  tmp,
  fn,
  dependencyMap,
  Rule_Type,
  obj2,
  obj3,
  obj4,
  new.target,
  defineProperty1,
  ruleType,
  filterType,
  overrideType,
  overrideType1,
  overrideType2,
  overrideType3,
  overrideType4,
  overrideType5,
  overrideType6,
  items81,
  items82,
  items83,
  clientLocation_LocationType,
  clientLocation_LocationType1,
  clientLocation_LocationType2,
  clientLocation_LocationType3,
  clientLocation_LocationType4,
  items161,
  items162,
  items163,
  items164,
  items165,
  items166,
  items167,
  sDKVersionSpecifierType,
  items241,
  items242,
  items243,
  items244,
  items245,
  clientRequiredChangesType,
  clientRequiredChangesType1,
  items311,
  fixed64ValueType,
  fixed64ValueType1,
  fixed64ValueType2,
  fixed64ValueType3,
  fixed64ValueType4,
  fixed64ValueType5,
  fixed64ValueType6,
  fixed64ValueType7,
  fixed64ValueType8,
  Fixed64Value$Type,
);
const MessageType45 = fn(1198).MessageType;
class GuildMemberCountRange$Type extends MessageType45 {
  constructor() {
    obj = {
      no: 1,
      name: "min_count",
      kind: "message",
      T() {
        return require("wrappers").UInt32Value;
      },
    };
    items = [,];
    items[0] = obj;
    items[1] = {
      no: 2,
      name: "max_count",
      kind: "message",
      T() {
        return require("wrappers").UInt32Value;
      },
    };
    tmp1 = new tmp(
      "discord_protos.discord_experimentation.v1.GuildMemberCountRange",
      items,
      {
        "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_GUILD",
        "discord_protos.discord_experimentation.v1.filter_evaluation_mode": "FILTER_EVALUATION_MODE_STICKY",
      },
      new.target,
    );
    return tmp1;
  }
}
const prototype45 = GuildMemberCountRange$Type.prototype;
prototype45["create"] = function create(partialSettings) {
  obj = {};
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype45["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let UInt32Value2 = wrappers.UInt32Value;
        obj.minCount = UInt32Value2.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.minCount);
      } else if (2 === tmp5) {
        let UInt32Value = wrappers.UInt32Value;
        obj.maxCount = UInt32Value.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.maxCount);
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype45["internalBinaryWrite"] = function internalBinaryWrite(minCount, tag, writeUnknownFields) {
  if (minCount.minCount) {
    const UInt32Value = wrappers.UInt32Value;
    const tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
    const joined = UInt32Value.internalBinaryWrite(
      minCount.minCount,
      tag.tag(1, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = UInt32Value.internalBinaryWrite(
      minCount.minCount,
      tag.tag(1, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (minCount.maxCount) {
    const UInt32Value2 = wrappers.UInt32Value;
    const tagResult1 = tag.tag(2, _mod1198.WireType.LengthDelimited);
    const joined1 = UInt32Value2.internalBinaryWrite(
      minCount.maxCount,
      tag.tag(2, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = UInt32Value2.internalBinaryWrite(
      minCount.maxCount,
      tag.tag(2, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, minCount, tag);
  }
  return tag;
};
const items43 = [
  {
    no: 1,
    name: "min_count",
    kind: "message",
    T() {
      return require("wrappers").UInt32Value;
    },
  },
  {
    no: 2,
    name: "max_count",
    kind: "message",
    T() {
      return require("wrappers").UInt32Value;
    },
  },
];
const guildIdsType = new GuildIds$Type(
  "discord_protos.discord_experimentation.v1.GuildMemberCountRange",
  items43,
  {
    "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_GUILD",
    "discord_protos.discord_experimentation.v1.filter_evaluation_mode": "FILTER_EVALUATION_MODE_STICKY",
  },
  tmp5,
  tmp4,
  GuildMemberCountRange$Type,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  GuildIds$Type,
  undefined,
  tmp,
  fn,
  dependencyMap,
  Rule_Type,
  obj2,
  obj3,
  obj4,
  new.target,
  defineProperty1,
  ruleType,
  filterType,
  overrideType,
  overrideType1,
  overrideType2,
  overrideType3,
  overrideType4,
  overrideType5,
  overrideType6,
  items81,
  items82,
  items83,
  clientLocation_LocationType,
  clientLocation_LocationType1,
  clientLocation_LocationType2,
  clientLocation_LocationType3,
  clientLocation_LocationType4,
  items161,
  items162,
  items163,
  items164,
  items165,
  items166,
  items167,
  sDKVersionSpecifierType,
  items241,
  items242,
  items243,
  items244,
  items245,
  clientRequiredChangesType,
  clientRequiredChangesType1,
  items311,
  fixed64ValueType,
  fixed64ValueType1,
  fixed64ValueType2,
  fixed64ValueType3,
  fixed64ValueType4,
  fixed64ValueType5,
  fixed64ValueType6,
  fixed64ValueType7,
  fixed64ValueType8,
  fixed64ValueType9,
  items43,
  items32,
  new.target,
  exports,
);
const MessageType46 = fn(1198).MessageType;
class GuildIdRange$Type extends MessageType46 {
  constructor() {
    obj = {
      no: 1,
      name: "min_id",
      kind: "message",
      T() {
        return items311;
      },
    };
    items = [,];
    items[0] = obj;
    items[1] = {
      no: 2,
      name: "max_id",
      kind: "message",
      T() {
        return items311;
      },
    };
    tmp1 = new tmp(
      "discord_protos.discord_experimentation.v1.GuildIdRange",
      items,
      {
        "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_GUILD",
        "discord_protos.discord_experimentation.v1.filter_evaluation_mode": "FILTER_EVALUATION_MODE_LAZY",
      },
      new.target,
    );
    return tmp1;
  }
}
const prototype46 = GuildIdRange$Type.prototype;
prototype46["create"] = function create(partialSettings) {
  obj = {};
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype46["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.minId = items311.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.minId);
      } else if (2 === tmp5) {
        obj.maxId = items311.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.maxId);
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype46["internalBinaryWrite"] = function internalBinaryWrite(minId, tag, writeUnknownFields) {
  if (minId.minId) {
    const tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
    const joined = items311
      .internalBinaryWrite(minId.minId, tag.tag(1, _mod1198.WireType.LengthDelimited).fork(), writeUnknownFields)
      .join();
    const internalBinaryWriteResult = items311.internalBinaryWrite(
      minId.minId,
      tag.tag(1, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (minId.maxId) {
    const tagResult1 = tag.tag(2, _mod1198.WireType.LengthDelimited);
    const joined1 = items311
      .internalBinaryWrite(minId.maxId, tag.tag(2, _mod1198.WireType.LengthDelimited).fork(), writeUnknownFields)
      .join();
    const internalBinaryWriteResult1 = items311.internalBinaryWrite(
      minId.maxId,
      tag.tag(2, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, minId, tag);
  }
  return tag;
};
const items44 = [
  {
    no: 1,
    name: "min_id",
    kind: "message",
    T() {
      return items311;
    },
  },
];
const obj27 = {
  no: 2,
  name: "max_id",
  kind: "message",
  T() {
    return items311;
  },
};
items44[1] = obj27;
const guildMemberCountRangeType = new GuildMemberCountRange$Type(
  "discord_protos.discord_experimentation.v1.GuildIdRange",
  items44,
  {
    "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_GUILD",
    "discord_protos.discord_experimentation.v1.filter_evaluation_mode": "FILTER_EVALUATION_MODE_LAZY",
  },
  tmp5,
  GuildIdRange$Type,
  GuildMemberCountRange$Type,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  items44,
  undefined,
  tmp,
  fn,
  dependencyMap,
  Rule_Type,
  obj2,
  obj3,
  obj4,
  new.target,
  defineProperty1,
  ruleType,
  filterType,
  overrideType,
  overrideType1,
  overrideType2,
  overrideType3,
  overrideType4,
  overrideType5,
  overrideType6,
  items81,
  items82,
  items83,
  clientLocation_LocationType,
  clientLocation_LocationType1,
  clientLocation_LocationType2,
  clientLocation_LocationType3,
  clientLocation_LocationType4,
  items161,
  items162,
  items163,
  items164,
  items165,
  items166,
  items167,
  sDKVersionSpecifierType,
  items241,
  items242,
  items243,
  items244,
  items245,
  clientRequiredChangesType,
  clientRequiredChangesType1,
  items311,
  fixed64ValueType,
  fixed64ValueType1,
  fixed64ValueType2,
  fixed64ValueType3,
  fixed64ValueType4,
  fixed64ValueType5,
  fixed64ValueType6,
  fixed64ValueType7,
  fixed64ValueType8,
  fixed64ValueType9,
  guildIdsType,
  items32,
  new.target,
  exports,
  obj27,
);
const MessageType47 = fn(1198).MessageType;
class GuildHasFeature$Type extends MessageType47 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "features", kind: "scalar", repeat: 2, T: 9 };
    tmp1 = new tmp(
      "discord_protos.discord_experimentation.v1.GuildHasFeature",
      items,
      {
        "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_GUILD",
        "discord_protos.discord_experimentation.v1.filter_evaluation_mode": "FILTER_EVALUATION_MODE_STICKY",
      },
      new.target,
    );
    return tmp1;
  }
}
const prototype47 = GuildHasFeature$Type.prototype;
prototype47["create"] = function create(partialSettings) {
  obj = { features: [] };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype47["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let features = obj.features;
        let arr = features.push(pos.string());
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype47["internalBinaryWrite"] = function internalBinaryWrite(features, tag, writeUnknownFields) {
  let length;
  let num = 0;
  if (0 < features.features.length) {
    do {
      let tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
      let stringResult = tagResult.string(features.features[num]);
      num = num + 1;
      length = features.features.length;
    } while (num < length);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, features, tag);
  }
  return tag;
};
const items45 = [];
const obj28 = { no: 1, name: "features", kind: "scalar", repeat: 2, T: 9 };
items45[0] = obj28;
const guildIdRangeType = new GuildIdRange$Type(
  "discord_protos.discord_experimentation.v1.GuildHasFeature",
  items45,
  {
    "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_GUILD",
    "discord_protos.discord_experimentation.v1.filter_evaluation_mode": "FILTER_EVALUATION_MODE_STICKY",
  },
  GuildHasFeature$Type,
  GuildIdRange$Type,
  items45,
  "create",
  "internalBinaryRead",
  "internalBinaryWrite",
  items44,
  undefined,
  tmp,
  fn,
  dependencyMap,
  Rule_Type,
  obj2,
  obj3,
  obj4,
  new.target,
  defineProperty1,
  ruleType,
  filterType,
  overrideType,
  overrideType1,
  overrideType2,
  overrideType3,
  overrideType4,
  overrideType5,
  overrideType6,
  items81,
  items82,
  items83,
  clientLocation_LocationType,
  clientLocation_LocationType1,
  clientLocation_LocationType2,
  clientLocation_LocationType3,
  clientLocation_LocationType4,
  items161,
  items162,
  items163,
  items164,
  items165,
  items166,
  items167,
  sDKVersionSpecifierType,
  items241,
  items242,
  items243,
  items244,
  items245,
  clientRequiredChangesType,
  clientRequiredChangesType1,
  items311,
  fixed64ValueType,
  fixed64ValueType1,
  fixed64ValueType2,
  fixed64ValueType3,
  fixed64ValueType4,
  fixed64ValueType5,
  fixed64ValueType6,
  fixed64ValueType7,
  fixed64ValueType8,
  fixed64ValueType9,
  guildIdsType,
  guildMemberCountRangeType,
  new.target,
  exports,
  obj28,
  undefined,
);
const MessageType48 = fn(1198).MessageType;
class InstallationIds$Type extends MessageType48 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "installation_ids", kind: "scalar", repeat: 1, T: 6 };
    tmp1 = new tmp(
      "discord_protos.discord_experimentation.v1.InstallationIds",
      items,
      { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_CLIENT" },
      new.target,
    );
    return tmp1;
  }
}
const prototype48 = InstallationIds$Type.prototype;
prototype48["create"] = function create(partialSettings) {
  obj = { installationIds: [] };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1198.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1198.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1198;
  }
  return obj;
};
prototype48["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        if (tmp6 === _mod1198.WireType.LengthDelimited) {
          let sum1 = pos.int32() + pos.pos;
          if (pos.pos < sum1) {
            do {
              let installationIds = obj.installationIds;
              let str5 = pos.fixed64();
              let arr = installationIds.push(str5.toString());
              pos = pos.pos;
            } while (pos < sum1);
          }
        } else {
          let installationIds1 = obj.installationIds;
          let str4 = pos.fixed64();
          let arr2 = installationIds1.push(str4.toString());
        }
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1198.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype48["internalBinaryWrite"] = function internalBinaryWrite(installationIds, tag, writeUnknownFields) {
  let length;
  if (installationIds.installationIds.length) {
    tag.tag(1, _mod1198.WireType.LengthDelimited).fork();
    let num2 = 0;
    if (0 < installationIds.installationIds.length) {
      do {
        let fixed64Result = tag.fixed64(installationIds.installationIds[num2]);
        num2 = num2 + 1;
        length = installationIds.installationIds.length;
      } while (num2 < length);
    }
    const joined = tag.join();
    const tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, installationIds, tag);
  }
  return tag;
};
const items46 = [{ no: 1, name: "installation_ids", kind: "scalar", repeat: 1, T: 6 }];
const tmp55 = new "create"(
  "discord_protos.discord_experimentation.v1.InstallationIds",
  items46,
  { "discord_protos.discord_experimentation.v1.filter_category": "FILTER_CATEGORY_CLIENT" },
  GuildHasFeature$Type,
  GuildIdRange$Type,
  InstallationIds$Type,
  "create",
  items46,
  "internalBinaryWrite",
  new.target,
  undefined,
  tmp,
  fn,
  dependencyMap,
  Rule_Type,
  obj2,
  obj3,
  obj4,
  new.target,
  defineProperty1,
  ruleType,
  filterType,
  overrideType,
  overrideType1,
  overrideType2,
  overrideType3,
  overrideType4,
  overrideType5,
  overrideType6,
  items81,
  items82,
  items83,
  clientLocation_LocationType,
  clientLocation_LocationType1,
  clientLocation_LocationType2,
  clientLocation_LocationType3,
  clientLocation_LocationType4,
  items161,
  items162,
  items163,
  items164,
  items165,
  items166,
  items167,
  sDKVersionSpecifierType,
  items241,
  items242,
  items243,
  items244,
  items245,
  clientRequiredChangesType,
  clientRequiredChangesType1,
  items311,
  fixed64ValueType,
  fixed64ValueType1,
  fixed64ValueType2,
  fixed64ValueType3,
  fixed64ValueType4,
  fixed64ValueType5,
  fixed64ValueType6,
  fixed64ValueType7,
  fixed64ValueType8,
  fixed64ValueType9,
  guildIdsType,
  guildMemberCountRangeType,
  guildIdRangeType,
  exports,
);
let closure_51 = tmp55;
const size = fn(2);
let result = size.fileFinishedImporting(
  "../discord_common/js/packages/protos/discord_protos/discord_experimentation/v1/rules.tsx",
);

export { Rule_Type };
export const Rule_Subtype = obj2;
export const FilterCategory = obj3;
export const FilterEvaluationMode = obj4;
export const Rule = defineProperty1;
export const Override = ruleType;
export const Filter = filterType;
export const StaffUsers = overrideType;
export const UserInGuild = overrideType1;
export const UserIds = overrideType2;
export const UserLocale = overrideType3;
export const ClientLocale = overrideType4;
export const ClientSystemLocale = overrideType5;
export const ClientLocation = overrideType6;
export const ClientLocation_Place = items81;
export const ClientLocation_ISORegion = items82;
export const ClientLocation_Location = items83;
export const UserLocation = clientLocation_LocationType;
export const UserStoreCountry = clientLocation_LocationType1;
export const ClientIP = clientLocation_LocationType2;
export const UserIP = clientLocation_LocationType3;
export const ClientOperatingSystem = clientLocation_LocationType4;
export const SDKVersion = items161;
export const OSVersion = items162;
export const OSVersionRange = items163;
export const OSVersionRangeBound = items164;
export const SDKVersionRange = items165;
export const SDKVersionRangeBound = items166;
export const SDKVersionSpecifier = items167;
export const ClientPlatform = sDKVersionSpecifierType;
export const PlatformVersion = items241;
export const PlatformVersionRange = items242;
export const PlatformVersionRangeBound = items243;
export const PlatformVersionSpecifier = items244;
export const ClientRequiredChanges = items245;
export const UserIsBot = clientRequiredChangesType;
export const UserAgeRange = clientRequiredChangesType1;
export const Fixed64Value = items311;
export const UserIDRange = fixed64ValueType;
export const UserHasFlag = fixed64ValueType1;
export const UnitIdInRangeByHash = fixed64ValueType2;
export const ClientReleaseChannel = fixed64ValueType3;
export const ClientDesignId = fixed64ValueType4;
export const Always = fixed64ValueType5;
export const UnitIdInExperiment = fixed64ValueType6;
export const UserPremiumType = fixed64ValueType7;
export const UnitIdMatchesFilterSnapshot = fixed64ValueType8;
export const GuildIds = fixed64ValueType9;
export const GuildMemberCountRange = guildIdsType;
export const GuildIdRange = guildMemberCountRangeType;
export const GuildHasFeature = guildIdRangeType;
export const InstallationIds = tmp55;
