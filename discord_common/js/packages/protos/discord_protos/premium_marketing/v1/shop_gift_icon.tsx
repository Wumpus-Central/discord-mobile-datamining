// discord_common/js/packages/protos/discord_protos/premium_marketing/v1/shop_gift_icon.tsx
import _mod1198 from "../../../../../../../_runtime/metro/01198__.js";
import _slicedToArray from "../../../../../../../_runtime/metro/00032__.js";

require = fn;
const MessageType = fn(1198).MessageType;
class ShopGiftIcon$Type extends MessageType {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "trinket_animation", kind: "scalar", T: 9 };
    tmp1 = new tmp("discord_protos.premium_marketing.v1.ShopGiftIcon", items, new.target);
    return tmp1;
  }
}
const prototype = ShopGiftIcon$Type.prototype;
prototype["create"] = function create(partialSettings) {
  const obj = { trinketAnimation: "" };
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
        obj.trinketAnimation = pos.string();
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
prototype["internalBinaryWrite"] = function internalBinaryWrite(trinketAnimation, tag, writeUnknownFields) {
  if ("" !== trinketAnimation.trinketAnimation) {
    tag.tag(1, _mod1198.WireType.LengthDelimited).string(trinketAnimation.trinketAnimation);
    const tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1198.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, trinketAnimation, tag);
  }
  return tag;
};
let items = [{ no: 1, name: "trinket_animation", kind: "scalar", T: 9 }];
const prototype1 = new prototype(
  "discord_protos.premium_marketing.v1.ShopGiftIcon",
  items,
  tmp,
  ShopGiftIcon$Type,
  prototype,
  items,
  fn,
);
const size = fn(2);
let result = size.fileFinishedImporting(
  "../discord_common/js/packages/protos/discord_protos/premium_marketing/v1/shop_gift_icon.tsx",
);

export const ShopGiftIcon = prototype1;
