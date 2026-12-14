// === Module 19905: getRestrictedHiddenMediaCount ===

// Module 19905 (getRestrictedHiddenMediaCount)
import StickersUtils from "StickersUtils" /* 6555 */;
import formatMessageForwards from "formatMessageForwards" /* 8466 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/message_request/getRestrictedHiddenMediaCount.tsx");

export default function getRestrictedHiddenMediaCount(message) {
  const result = formatMessageForwards.maybeCreateSingleForwardForMessage(message);
  if (null != result) {
    message = result.messageSnapshot.message;
  }
  const sum = message.attachments.length + message.embeds.length;
  return sum + StickersUtils.getMessageStickers(message).length;
};