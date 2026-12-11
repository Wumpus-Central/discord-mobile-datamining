// === Module 20304: ConversationPreviewStore ===

// Module 20304 (ConversationPreviewStore)
import DispatcherDefault from "Dispatcher" /* 572 */;
import privDefault from "priv" /* 1457 */;
import ConversationConsumerStore from "ConversationConsumerStore" /* 11894 */;
import ConversationStore from "ConversationStore" /* 8434 */;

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
const obj = { max: fn(5807).MAX_PREVIEW_CONVERSATIONS };
const navigation = new privDefault({ max: fn(5807).MAX_PREVIEW_CONVERSATIONS });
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
  LOGOUT: function handleLogout() {
    navigation.reset();
  }
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/conversations/ConversationPreviewStore.tsx");

export default conversationPreviewStore;