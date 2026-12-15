// discord_app/modules/messages/canEditMessage.tsx
import MessageRecordUtils from "MessageRecordUtils.tsx";
import isSystemMessageDefault from "isSystemMessage.tsx";
import isForwardMessageDefault from "../forwarding/isForwardMessage.tsx";
import Constants from "../../Constants.tsx";
import size from "../../../_runtime/metro/00002__.js";

({ MessageFlags: c3, MessageStates: closure_4, MessageTypes: hasOwnProperty } = Constants);
let result = size.fileFinishedImporting("modules/messages/canEditMessage.tsx");

export default function canEditMessage(author, id) {
  let tmp = null != id;
  if (tmp) {
    let tmp3 = author.author.id === id;
    if (tmp3) {
      let tmp5 = author.state === constants2.SENT;
      if (tmp5) {
        const tmp8 = isSystemMessageDefault(author);
        let tmp9 = !tmp8;
        if (!tmp8) {
          let result = MessageRecordUtils.canEditMessageWithStickers(author);
          if (result) {
            const hasFlagResult = author.hasFlag(constants.IS_VOICE_MESSAGE);
            let tmp14 = !hasFlagResult;
            if (!hasFlagResult) {
              const hasFlagResult1 = author.hasFlag(constants.DISCORD_MANAGED);
              let tmp16 = !hasFlagResult1;
              if (!hasFlagResult1) {
                let tmp17 = null == author.referralTrialOfferId;
                if (tmp17) {
                  const isPollResult = author.isPoll();
                  let tmp19 = !isPollResult;
                  if (!isPollResult) {
                    const tmp20 = isForwardMessageDefault(author);
                    let tmp21 = !tmp20;
                    if (!tmp20) {
                      tmp21 = author.type !== constants3.MEDIA_MENTION_MESSAGE;
                    }
                    tmp19 = tmp21;
                  }
                  tmp17 = tmp19;
                }
                tmp16 = tmp17;
              }
              tmp14 = tmp16;
            }
            result = tmp14;
          }
          tmp9 = result;
        }
        tmp5 = tmp9;
      }
      tmp3 = tmp5;
    }
    tmp = tmp3;
  }
  return tmp;
}
