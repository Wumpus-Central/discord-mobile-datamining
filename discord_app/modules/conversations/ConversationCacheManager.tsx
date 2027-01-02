// === Module 20798: ConversationCacheManager ===

// Module 20798 (ConversationCacheManager)
import SelectedConversationStoreDefault from "SelectedConversationStore" /* 12582 */;
import ChannelConversationsStore from "ChannelConversationsStore" /* 12719 */;
import ConversationPreviewStore from "ConversationPreviewStore" /* 16266 */;
import ConversationStore from "ConversationStore" /* 8613 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7786 */;

function prune() {
  set = new Set();
  for (const item10011 of items) {
    let retainedConversationIds = item10011.getRetainedConversationIds();
    for (const item10018 of retainedConversationIds) {
      let addResult = set.add(item10018);
      continue;
    }
    continue;
  }
  ConversationStore.retainWhere((arg0) => set.has(arg0));
}
const items = [ChannelConversationsStore, ConversationPreviewStore, SelectedConversationStoreDefault];
const prototype = function ConversationCacheManager() {
  const applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
  applyArgumentsResult.actions = { CHANNEL_CONVERSATIONS_FETCH_SUCCESS: prune, CONVERSATION_PREVIEW_OPEN: prune, CONVERSATION_FETCH_SUCCESS: prune, CONVERSATION_FETCH_FAILURE: prune, CONVERSATION_MESSAGES_FETCH_SUCCESS: prune, SET_SELECTED_CONVERSATION: prune, CLEAR_CONVERSATION_SELECTION: prune, CHANNEL_SELECT: prune, CHANNEL_DELETE: prune, GUILD_DELETE: prune, LOGOUT: prune };
  return applyArgumentsResult;
}.prototype;
class prototype extends tmp4 {
}
const prototype1 = new prototype();
const size = fn(2);
const result = size.fileFinishedImporting("modules/conversations/ConversationCacheManager.tsx");

export default prototype1;