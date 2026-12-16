// === Module 11657: MessagePreviewReactions ===

// Module 11657 (MessagePreviewReactions)
import useAnalyticsLocationsDefault from "useAnalyticsLocations" /* 7737 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7764 */;
import noop from "module_19" /* 19 */;
import ConversationStore from "ConversationStore" /* 8515 */;
import MessagePreviewStore from "MessagePreviewStore" /* 9091 */;

const require = fn;
const jsx = fn(21).jsx;
let closure_6 = [];
const size = fn(2);
const result = size.fileFinishedImporting("modules/reactions/native/MessagePreviewReactions.tsx");

export default function MessagePreviewReactions(messageId) {
  messageId = messageId.messageId;
  ({ channelId, emoji } = messageId);
  items = [MessagePreviewStore, ConversationStore];
  const items1 = [messageId];
  const stateFromStores = messageId(504).useStateFromStores(items, () => {
    let message = MessagePreviewStore.getMessage(messageId);
    if (message == null) {
      message = ConversationStore.getMessage(messageId);
    }
    return null != message ? message.reactions : closure_6;
  }, items1);
  const obj = messageId(504);
  const obj2 = { value: useAnalyticsLocationsDefault(AnalyticsLocationDefault.MESSAGE_PREVIEW_REACTIONS).analyticsLocations, children: null };
  if (stateFromStores.length > 0) {
    const obj3 = { channelId, messageId, emoji, reactions: stateFromStores };
    let tmp4Result = jsx(tmp(11641).MessageReactionsContent, { channelId, messageId, emoji, reactions: stateFromStores });
  } else {
    tmp4Result = jsx(tmp(11641).MessageReactionsEmpty, {});
  }
  obj2.children = tmp4Result;
  return jsx(messageId(7737).AnalyticsLocationProvider, { value: useAnalyticsLocationsDefault(AnalyticsLocationDefault.MESSAGE_PREVIEW_REACTIONS).analyticsLocations, children: null });
};