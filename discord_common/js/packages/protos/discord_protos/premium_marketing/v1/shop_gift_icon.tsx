// discord_common/js/packages/protos/discord_protos/premium_marketing/v1/shop_gift_icon.tsx
import _mod1199 from "../../../../../../../_runtime/metro/01199__.js";
import localized_string from "../../common/v1/localized_string.tsx";
import gradient from "gradient.tsx";
import _slicedToArray from "../../../../../../../_runtime/metro/00032__.js";

require = fn;
const MessageType = fn(1199).MessageType;
class ShopGiftIcon$Type extends MessageType {
  constructor() {
    items = [, , ,];
    items[0] = { no: 1, name: "trinket_animation", kind: "scalar", T: 9 };
    obj = { no: 2, name: "gradient", kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_0(closure_1_1[2]).Gradient;
      }
    }
    obj.T = T;
    items[1] = obj;
    items[2] = { no: 3, name: "tooltip_text", kind: "scalar", T: 9 };
    items[3] = {
      no: 4,
      name: "tooltip_text_localized",
      kind: "message",
      T() {
        return require("localized_string").LocalizedString;
      },
    };
    tmp1 = new tmp("discord_protos.premium_marketing.v1.ShopGiftIcon", items, T);
    return tmp1;
  }
}
const prototype = ShopGiftIcon$Type.prototype;
prototype["create"] = function create(partialSettings) {
  const obj = { trinketAnimation: "", tooltipText: "" };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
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
        obj.trinketAnimation = pos.string();
      } else if (2 === tmp5) {
        let Gradient = gradient.Gradient;
        obj.gradient = Gradient.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.gradient);
      } else if (3 === tmp5) {
        obj.tooltipText = pos.string();
      } else if (4 === tmp5) {
        let LocalizedString = localized_string.LocalizedString;
        obj.tooltipTextLocalized = LocalizedString.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.tooltipTextLocalized,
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
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype["internalBinaryWrite"] = function internalBinaryWrite(trinketAnimation, tag, writeUnknownFields) {
  if ("" !== trinketAnimation.trinketAnimation) {
    tag.tag(1, _mod1199.WireType.LengthDelimited).string(trinketAnimation.trinketAnimation);
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
  }
  if (trinketAnimation.gradient) {
    const Gradient = gradient.Gradient;
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    const joined = Gradient.internalBinaryWrite(
      trinketAnimation.gradient,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = Gradient.internalBinaryWrite(
      trinketAnimation.gradient,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("" !== trinketAnimation.tooltipText) {
    tag.tag(3, _mod1199.WireType.LengthDelimited).string(trinketAnimation.tooltipText);
    const tagResult2 = tag.tag(3, _mod1199.WireType.LengthDelimited);
  }
  if (trinketAnimation.tooltipTextLocalized) {
    const LocalizedString = localized_string.LocalizedString;
    const tagResult3 = tag.tag(4, _mod1199.WireType.LengthDelimited);
    const joined1 = LocalizedString.internalBinaryWrite(
      trinketAnimation.tooltipTextLocalized,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = LocalizedString.internalBinaryWrite(
      trinketAnimation.tooltipTextLocalized,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, trinketAnimation, tag);
  }
  return tag;
};
let items = [{ no: 1, name: "trinket_animation", kind: "scalar", T: 9 }, , ,];
let obj = { no: 2, name: "gradient", kind: "message", T: null };
class T {
  constructor() {
    return closure_1_0(closure_1_1[2]).Gradient;
  }
}
obj.T = T;
items[1] = obj;
items[2] = { no: 3, name: "tooltip_text", kind: "scalar", T: 9 };
items[3] = {
  no: 4,
  name: "tooltip_text_localized",
  kind: "message",
  T() {
    return require("localized_string").LocalizedString;
  },
};
const prototype1 = new prototype(
  "discord_protos.premium_marketing.v1.ShopGiftIcon",
  items,
  tmp,
  T,
  ShopGiftIcon$Type,
  prototype,
  items,
);
const size = fn(2);
let result = size.fileFinishedImporting(
  "../discord_common/js/packages/protos/discord_protos/premium_marketing/v1/shop_gift_icon.tsx",
);

export const ShopGiftIcon = prototype1;
