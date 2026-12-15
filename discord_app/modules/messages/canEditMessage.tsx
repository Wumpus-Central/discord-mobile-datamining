// === Module 6690: canEditMessage ===

// Module 6690 (canEditMessage)
import MessageRecordUtils from "MessageRecordUtils" /* 6234 */;
import isSystemMessageDefault from "isSystemMessage" /* 6691 */;
import isForwardMessageDefault from "isForwardMessage" /* 6692 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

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
};