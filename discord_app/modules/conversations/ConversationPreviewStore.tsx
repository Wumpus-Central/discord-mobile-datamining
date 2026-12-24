// === Module 16100: ConversationPreviewStore ===

// Module 16100 (ConversationPreviewStore)
import DispatcherDefault from "Dispatcher" /* 572 */;
import privDefault from "priv" /* 1460 */;
import ConversationConsumerStore from "ConversationConsumerStore" /* 12346 */;
import ConversationStore from "ConversationStore" /* 8614 */;

function removeMissingConversations() {
  let flag = false;
  const keys = navigation.keys();
  const iter = keys[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp3 = nextResult;
    let tmp4 = null == ConversationStore.getConversation(nextResult);
    if (tmp4) {
      tmp4 = null == ConversationStore.getRecordRequestId(tmp3);
    }
    if (tmp4) {
      let delResult = navigation.del(tmp3);
      flag = true;
    }
    continue;
  }
  return flag;
}
function resetState() {
  navigation.reset();
}
const obj = { max: fn(5971).MAX_PREVIEW_CONVERSATIONS };
const navigation = new privDefault({ max: fn(5971).MAX_PREVIEW_CONVERSATIONS });
class ConversationPreviewStore extends tmp2 {
}
const prototype = ConversationPreviewStore.prototype;
prototype["initialize"] = function initialize() {
  this.waitFor(ConversationStore);
};
prototype["hasConversation"] = function hasConversation(arg0) {
  return navigation.has(arg0);
};
prototype["getRetainedConversationIds"] = function getRetainedConversationIds() {
  return navigation.keys();
};
ConversationPreviewStore.displayName = "ConversationPreviewStore";
const conversationPreviewStore = new ConversationPreviewStore(DispatcherDefault, {
  CONVERSATION_PREVIEW_OPEN: function handlePreviewOpen(conversationId) {
    conversationId = conversationId.conversationId;
    if (true === navigation.get(conversationId)) {
      return false;
    } else {
      const result = navigation.set(conversationId, true);
    }
  },
  CONVERSATION_FETCH_FAILURE: removeMissingConversations,
  CHANNEL_DELETE: removeMissingConversations,
  GUILD_DELETE: removeMissingConversations,
  CONNECTION_OPEN: resetState,
  LOGOUT: resetState
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/conversations/ConversationPreviewStore.tsx");

export default conversationPreviewStore;