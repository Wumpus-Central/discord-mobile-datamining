// discord_common/js/packages/protos/discord_protos/premium_marketing/v1/cta_button.tsx
import _mod1198 from "../../../../../../../_runtime/metro/01198__.js";
import wrappers from "../../../google/protobuf/wrappers.tsx";
import localized_string from "../../common/v1/localized_string.tsx";
import _slicedToArray from "../../../../../../../_runtime/metro/00032__.js";

require = fn;
const ButtonAction = {
  UNSPECIFIED: 0,
  [0]: "UNSPECIFIED",
  OPEN_MARKETING_PAGE: 1,
  [1]: "OPEN_MARKETING_PAGE",
  OPEN_TIER_2_PAYMENT_MODAL: 2,
  [2]: "OPEN_TIER_2_PAYMENT_MODAL",
  OPEN_TIER_1_PAYMENT_MODAL: 3,
  [3]: "OPEN_TIER_1_PAYMENT_MODAL",
  OPEN_TIER_2_PAYMENT_MODAL_CUSTOM_CONFIRMATION_FOOTER: 4,
  [4]: "OPEN_TIER_2_PAYMENT_MODAL_CUSTOM_CONFIRMATION_FOOTER",
  OPEN_PLAN_SELECTION_MODAL: 5,
  [5]: "OPEN_PLAN_SELECTION_MODAL",
  OPEN_PREMIUM_GROUP_PAYMENT_MODAL: 6,
  [6]: "OPEN_PREMIUM_GROUP_PAYMENT_MODAL",
  OPEN_SOCIAL_LAYER_STOREFRONT: 7,
  [7]: "OPEN_SOCIAL_LAYER_STOREFRONT",
  OPEN_GUILD_BOOST_CHECKOUT: 8,
  [8]: "OPEN_GUILD_BOOST_CHECKOUT",
  OPEN_SHOP: 9,
  [9]: "OPEN_SHOP",
  OPEN_GIFT_MODAL: 10,
  [10]: "OPEN_GIFT_MODAL",
  OPEN_BADGE_DIRECTORY: 11,
  [11]: "OPEN_BADGE_DIRECTORY",
  OPEN_EDIT_PROFILE: 12,
  [12]: "OPEN_EDIT_PROFILE",
  OPEN_SETTINGS_PHOENIX: 13,
  [13]: "OPEN_SETTINGS_PHOENIX",
};
const obj2 = { UNSPECIFIED: 0, [0]: "UNSPECIFIED", PLAN_SELECTION: 1, [1]: "PLAN_SELECTION", TIER_2: 2, [2]: "TIER_2" };
const MessageType = fn(1198).MessageType;
class CTAButton$Type extends MessageType {
  constructor() {
    items = [, , , , , ,];
    items[0] = { no: 1, name: "copy", kind: "scalar", T: 9 };
    items[1] = {
      no: 2,
      name: "button_action",
      kind: "enum",
      T() {
        items = ["discord_protos.premium_marketing.v1.ButtonAction", ButtonAction, "BUTTON_ACTION_"];
        return items;
      },
    };
    items[2] = { no: 3, name: "deeplink_section", kind: "scalar", T: 9 };
    items[3] = {
      no: 4,
      name: "copy_localized",
      kind: "message",
      T() {
        return require("localized_string").LocalizedString;
      },
    };
    items[4] = {
      no: 5,
      name: "navigable_storefront_application_id",
      kind: "message",
      T() {
        return require("wrappers").UInt64Value;
      },
    };
    obj = { no: 6, name: "shop_collection_id", kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_0(closure_1_1[3]).UInt64Value;
      }
    }
    obj.T = T;
    items[5] = obj;
    items[6] = {
      no: 7,
      name: "gift_modal_destination",
      kind: "enum",
      T() {
        items = ["discord_protos.premium_marketing.v1.GiftModalDestination", obj2, "GIFT_MODAL_DESTINATION_"];
        return items;
      },
    };
    tmp1 = new tmp("discord_protos.premium_marketing.v1.CTAButton", items, T);
    return tmp1;
  }
}
const prototype = CTAButton$Type.prototype;
prototype["create"] = function create(partialSettings) {
  const obj = { copy: "", buttonAction: 0, deeplinkSection: "", giftModalDestination: 0 };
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
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.copy = pos.string();
      } else if (2 === tmp5) {
        obj.buttonAction = pos.int32();
      } else if (3 === tmp5) {
        obj.deeplinkSection = pos.string();
      } else if (4 === tmp5) {
        let LocalizedString = localized_string.LocalizedString;
        obj.copyLocalized = LocalizedString.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.copyLocalized);
      } else if (5 === tmp5) {
        let UInt64Value2 = wrappers.UInt64Value;
        obj.navigableStorefrontApplicationId = UInt64Value2.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.navigableStorefrontApplicationId,
        );
      } else if (6 === tmp5) {
        let UInt64Value = wrappers.UInt64Value;
        obj.shopCollectionId = UInt64Value.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.shopCollectionId,
        );
      } else if (7 === tmp5) {
        obj.giftModalDestination = pos.int32();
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
prototype["internalBinaryWrite"] = function internalBinaryWrite(copy, tag, writeUnknownFields) {
  if ("" !== copy.copy) {
    tag.tag(1, _mod1198.WireType.LengthDelimited).string(copy.copy);
    const tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
  }
  if (0 !== copy.buttonAction) {
    tag.tag(2, _mod1198.WireType.Varint).int32(copy.buttonAction);
    const tagResult1 = tag.tag(2, _mod1198.WireType.Varint);
  }
  if ("" !== copy.deeplinkSection) {
    tag.tag(3, _mod1198.WireType.LengthDelimited).string(copy.deeplinkSection);
    const tagResult2 = tag.tag(3, _mod1198.WireType.LengthDelimited);
  }
  if (copy.copyLocalized) {
    const LocalizedString = localized_string.LocalizedString;
    const tagResult3 = tag.tag(4, _mod1198.WireType.LengthDelimited);
    const joined = LocalizedString.internalBinaryWrite(
      copy.copyLocalized,
      tag.tag(4, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = LocalizedString.internalBinaryWrite(
      copy.copyLocalized,
      tag.tag(4, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (copy.navigableStorefrontApplicationId) {
    const UInt64Value = wrappers.UInt64Value;
    const tagResult4 = tag.tag(5, _mod1198.WireType.LengthDelimited);
    const joined1 = UInt64Value.internalBinaryWrite(
      copy.navigableStorefrontApplicationId,
      tag.tag(5, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = UInt64Value.internalBinaryWrite(
      copy.navigableStorefrontApplicationId,
      tag.tag(5, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (copy.shopCollectionId) {
    const UInt64Value2 = wrappers.UInt64Value;
    const tagResult5 = tag.tag(6, _mod1198.WireType.LengthDelimited);
    const joined2 = UInt64Value2.internalBinaryWrite(
      copy.shopCollectionId,
      tag.tag(6, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult2 = UInt64Value2.internalBinaryWrite(
      copy.shopCollectionId,
      tag.tag(6, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (0 !== copy.giftModalDestination) {
    tag.tag(7, _mod1198.WireType.Varint).int32(copy.giftModalDestination);
    const tagResult6 = tag.tag(7, _mod1198.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, copy, tag);
  }
  return tag;
};
let items = [
  { no: 1, name: "copy", kind: "scalar", T: 9 },
  {
    no: 2,
    name: "button_action",
    kind: "enum",
    T() {
      items = ["discord_protos.premium_marketing.v1.ButtonAction", ButtonAction, "BUTTON_ACTION_"];
      return items;
    },
  },
  { no: 3, name: "deeplink_section", kind: "scalar", T: 9 },
  {
    no: 4,
    name: "copy_localized",
    kind: "message",
    T() {
      return require("localized_string").LocalizedString;
    },
  },
  {
    no: 5,
    name: "navigable_storefront_application_id",
    kind: "message",
    T() {
      return require("wrappers").UInt64Value;
    },
  },
  ,
];
const obj3 = { no: 6, name: "shop_collection_id", kind: "message", T: null };
class T {
  constructor() {
    return closure_1_0(closure_1_1[3]).UInt64Value;
  }
}
obj3.T = T;
items[5] = obj3;
items[6] = {
  no: 7,
  name: "gift_modal_destination",
  kind: "enum",
  T() {
    items = ["discord_protos.premium_marketing.v1.GiftModalDestination", obj2, "GIFT_MODAL_DESTINATION_"];
    return items;
  },
};
const prototype1 = new prototype(
  "discord_protos.premium_marketing.v1.CTAButton",
  items,
  tmp,
  T,
  CTAButton$Type,
  prototype,
  items,
  fn,
  dependencyMap,
  ButtonAction,
  obj2,
  new.target,
  exports,
);
const size = fn(2);
let result = size.fileFinishedImporting(
  "../discord_common/js/packages/protos/discord_protos/premium_marketing/v1/cta_button.tsx",
);

export { ButtonAction };
export const GiftModalDestination = obj2;
export const CTAButton = prototype1;
