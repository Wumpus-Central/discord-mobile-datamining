// discord_app/modules/reactions/native/MessagePreviewReactions.tsx
import useAnalyticsLocationsDefault from "../../app_analytics/useAnalyticsLocations.tsx";
import AnalyticsLocationDefault from "../../app_analytics/AnalyticsLocation.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import ConversationStore from "../../conversations/ConversationStore.tsx";
import MessagePreviewStore from "../../../stores/native/MessagePreviewStore.tsx";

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
  const stateFromStores = messageId(504).useStateFromStores(
    items,
    () => {
      let message = MessagePreviewStore.getMessage(messageId);
      if (message == null) {
        message = ConversationStore.getMessage(messageId);
      }
      return null != message ? message.reactions : closure_6;
    },
    items1,
  );
  const obj = messageId(504);
  const obj2 = {
    value: useAnalyticsLocationsDefault(AnalyticsLocationDefault.MESSAGE_PREVIEW_REACTIONS).analyticsLocations,
    children: null,
  };
  if (stateFromStores.length > 0) {
    const obj3 = { channelId, messageId, emoji, reactions: stateFromStores };
    let tmp4Result = jsx(tmp(11541).MessageReactionsContent, {
      channelId,
      messageId,
      emoji,
      reactions: stateFromStores,
    });
  } else {
    tmp4Result = jsx(tmp(11541).MessageReactionsEmpty, {});
  }
  obj2.children = tmp4Result;
  return jsx(messageId(7666).AnalyticsLocationProvider, {
    value: useAnalyticsLocationsDefault(AnalyticsLocationDefault.MESSAGE_PREVIEW_REACTIONS).analyticsLocations,
    children: null,
  });
}
