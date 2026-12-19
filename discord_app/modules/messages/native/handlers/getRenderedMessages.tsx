// === Module 12220: getRenderedMessages ===

// Module 12220 (getRenderedMessages)
import ReferencedMessageStore from "ReferencedMessageStore" /* 8511 */;

const MessageTypes = fn(1071).MessageTypes;
const size = fn(2);
const result = size.fileFinishedImporting("modules/messages/native/handlers/getRenderedMessages.tsx");

export function getRenderedMessages(message) {
  let tmp = message.type === MessageTypes.THREAD_STARTER_MESSAGE;
  if (tmp) {
    tmp = null != message.messageReference;
  }
  let obj = message;
  if (tmp) {
    message = ReferencedMessageStore.getMessageByReference(message.messageReference).message;
    obj = message;
  }
  return { sourceMessage: obj, contentMessage: obj.getContentMessage() };
}
export function getRenderedComponents(contentMessage, embedId) {
  closure_0 = embedId;
  if (null == embedId) {
    let components = contentMessage.components;
  } else {
    const embeds = contentMessage.embeds;
    const found = embeds.find((id) => id.id === closure_0);
    if (found != null) {
      components = found.components;
    }
  }
  return components;
}