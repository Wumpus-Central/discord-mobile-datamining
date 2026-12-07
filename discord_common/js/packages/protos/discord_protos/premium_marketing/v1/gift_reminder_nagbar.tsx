// discord_common/js/packages/protos/discord_protos/premium_marketing/v1/gift_reminder_nagbar.tsx
import _mod1198 from "../../../../../../../_runtime/metro/01198__.js";
import localized_string from "../../common/v1/localized_string.tsx";
import help_article from "help_article.tsx";
import _slicedToArray from "../../../../../../../_runtime/metro/00032__.js";

require = fn;
const MessageType = fn(1198).MessageType;
class GiftReminderNagbar$Type extends MessageType {
  constructor() {
    items = [, ,];
    items[0] = { no: 1, name: "body", kind: "scalar", T: 9 };
    obj = { no: 2, name: "body_localized", kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_0(closure_1_1[2]).LocalizedString;
      }
    }
    obj.T = T;
    items[1] = obj;
    items[2] = {
      no: 3,
      name: "help_article",
      kind: "message",
      T() {
        return require("help_article").HelpArticle;
      },
    };
    tmp1 = new tmp("discord_protos.premium_marketing.v1.GiftReminderNagbar", items, T);
    return tmp1;
  }
}
const prototype = GiftReminderNagbar$Type.prototype;
prototype["create"] = function create(partialSettings) {
  const obj = { body: "" };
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
        obj.body = pos.string();
      } else if (2 === tmp5) {
        let LocalizedString = localized_string.LocalizedString;
        obj.bodyLocalized = LocalizedString.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.bodyLocalized);
      } else if (3 === tmp5) {
        let HelpArticle = help_article.HelpArticle;
        obj.helpArticle = HelpArticle.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.helpArticle);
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
prototype["internalBinaryWrite"] = function internalBinaryWrite(body, tag, writeUnknownFields) {
  if ("" !== body.body) {
    tag.tag(1, _mod1198.WireType.LengthDelimited).string(body.body);
    const tagResult = tag.tag(1, _mod1198.WireType.LengthDelimited);
  }
  if (body.bodyLocalized) {
    const LocalizedString = localized_string.LocalizedString;
    const tagResult1 = tag.tag(2, _mod1198.WireType.LengthDelimited);
    const joined = LocalizedString.internalBinaryWrite(
      body.bodyLocalized,
      tag.tag(2, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = LocalizedString.internalBinaryWrite(
      body.bodyLocalized,
      tag.tag(2, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (body.helpArticle) {
    const HelpArticle = help_article.HelpArticle;
    const tagResult2 = tag.tag(3, _mod1198.WireType.LengthDelimited);
    const joined1 = HelpArticle.internalBinaryWrite(
      body.helpArticle,
      tag.tag(3, _mod1198.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = HelpArticle.internalBinaryWrite(
      body.helpArticle,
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
    onWrite(this.typeName, body, tag);
  }
  return tag;
};
let items = [{ no: 1, name: "body", kind: "scalar", T: 9 }, ,];
let obj = { no: 2, name: "body_localized", kind: "message", T: null };
class T {
  constructor() {
    return closure_1_0(closure_1_1[2]).LocalizedString;
  }
}
obj.T = T;
items[1] = obj;
items[2] = {
  no: 3,
  name: "help_article",
  kind: "message",
  T() {
    return require("help_article").HelpArticle;
  },
};
const prototype1 = new prototype(
  "discord_protos.premium_marketing.v1.GiftReminderNagbar",
  items,
  tmp,
  T,
  GiftReminderNagbar$Type,
  prototype,
  items,
);
const size = fn(2);
let result = size.fileFinishedImporting(
  "../discord_common/js/packages/protos/discord_protos/premium_marketing/v1/gift_reminder_nagbar.tsx",
);

export const GiftReminderNagbar = prototype1;
