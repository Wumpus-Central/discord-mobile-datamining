// discord_app/modules/messages/native/jumpToReferencedMessage.tsx
import MessageActionCreatorsDefault from "../../../actions/MessageActionCreators.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";

const require = fn;
let closure_4 = async function _jumpToReferencedMessage(arg0) {
  let messageReference = arg0;
  c2 = 0;
  c3 = 0;
  return (async (arg0) => {
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj4 = { value, done: true };
        return obj4;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c3 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            closure_1 = tmp4;
            messageReference = messageReference.messageReference;
            let channel_id;
            if (messageReference != null) {
              channel_id = messageReference.channel_id;
            }
            let tmp6 = null != channel_id;
            if (tmp6) {
              tmp6 = null != messageReference.message_id;
            }
            if (tmp6) {
              const obj6 = { channelId: null, messageId: null, flash: true, returnMessageId: null };
              ({ channel_id: obj3.channelId, message_id: obj3.messageId } = messageReference);
              obj6.returnMessageId = tmp18.id;
              c2 = 1;
              c3 = 1;
              const obj11 = { value: MessageActionCreatorsDefault.jumpToMessage(obj6), done: false };
              return obj11;
            } else {
              c3 = 3;
            }
            tmp18 = messageReference;
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 !== 2) {
          if (false === value) {
            const result = closure_129_0(closure_129_2[2]).presentMessageJumpLoadFailed();
            const obj7 = closure_129_0(closure_129_2[2]);
          }
        }
        c3 = 3;
        const obj = { value, done: true };
        return obj;
      } catch (tmp9) {
        c3 = tmp;
        throw tmp9;
      }
    }
  })();
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/messages/native/jumpToReferencedMessage.tsx");

export default function jumpToReferencedMessage() {
  const self = this;
  const apply = closure_4.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
