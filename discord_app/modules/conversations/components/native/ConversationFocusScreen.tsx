// discord_app/modules/conversations/components/native/ConversationFocusScreen.tsx
import ConversationFocusViewDefault from "ConversationFocusView.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import ConversationStore from "../../ConversationStore.tsx";
import SelectedConversationStore from "../../SelectedConversationStore.tsx";

const require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conversations/components/native/ConversationFocusScreen.tsx");

export default function ConversationFocusScreen() {
  const params = channelId(1509).useRoute().params;
  channelId = params.channelId;
  ({ conversationId, messageId } = params);
  let obj = channelId(1509);
  items = [SelectedConversationStore, ConversationStore];
  const items1 = [channelId];
  const messages = channelId(504).useStateFromStores(
    items,
    () => ConversationStore.getHydratedMessages(SelectedConversationStore.getSelectedConversationId(channelId)),
    items1,
  );
  const obj2 = channelId(504);
  const items2 = [SelectedConversationStore, ConversationStore];
  const items3 = [channelId];
  const stateFromStoresObject = channelId(504).useStateFromStoresObject(
    items2,
    () => {
      const obj = {
        fullyHydrated: ConversationStore.isFullyHydrated(
          SelectedConversationStore.getSelectedConversationId(channelId),
        ),
        isFullFetchPending: ConversationStore.isConversationFetchPending(
          SelectedConversationStore.getSelectedConversationId(channelId),
          true,
        ),
        startMessageId: null,
      };
      const conversation = ConversationStore.getConversation(
        SelectedConversationStore.getSelectedConversationId(channelId),
      );
      let startMessageId;
      if (conversation != null) {
        startMessageId = conversation.startMessageId;
      }
      if (startMessageId == null) {
        startMessageId = null;
      }
      obj.startMessageId = startMessageId;
      return obj;
    },
    items3,
  );
  ({ fullyHydrated, isFullFetchPending, startMessageId } = stateFromStoresObject);
  return jsx(ConversationFocusViewDefault, {
    channelId,
    conversationId,
    jumpMessageId,
    messages,
    fullyHydrated,
    isFullFetchPending,
    startMessageId,
  });
}
