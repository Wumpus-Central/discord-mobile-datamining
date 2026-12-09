// === Module 11836: useSelectedConversation ===

// Module 11836 (useSelectedConversation)
import ConversationStore from "ConversationStore" /* 8393 */;
import SelectedConversationStore from "SelectedConversationStore" /* 11837 */;

const require = globalThis.__r;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conversations/useSelectedConversation.tsx");

export default function useSelectedConversation(arg0) {
  _require = arg0;
  items = [SelectedConversationStore, ConversationStore];
  const items1 = [arg0];
  return require("initialize").useStateFromStores(items, () => ConversationStore.getConversation(SelectedConversationStore.getSelectedConversationId(closure_0)), items1);
};