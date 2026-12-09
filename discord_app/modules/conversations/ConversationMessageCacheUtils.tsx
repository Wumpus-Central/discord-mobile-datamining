// === Module 8394: ConversationMessageCacheUtils ===

// Module 8394 (ConversationMessageCacheUtils)
import ReactionUtils from "ReactionUtils" /* 5148 */;
import MessageRecordUtils from "MessageRecordUtils" /* 6133 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import RelationshipStore from "RelationshipStore" /* 5146 */;

require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conversations/ConversationMessageCacheUtils.tsx");

export function applyHydratedMessages(arg0) {
  ({ meta, messages, fullyHydrated, messageReferences } = arg0);
  if (messageReferences === undefined) {
    messageReferences = [];
  }
  ({ upsertMessage, upsertReference } = arg0);
  if (!fullyHydrated) {
    if (meta.fullyHydrated) {
      return false;
    }
  }
  items = [];
  for (const item10014 of messages) {
    let obj = MessageRecordUtils;
    let arr = items.push(upsertMessage(obj.createMessageRecord(item10014)));
    continue;
  }
  meta.hydratedMessages = items;
  meta.fullyHydrated = fullyHydrated;
  for (const item10029 of messageReferences) {
    let obj2 = MessageRecordUtils;
    let upsertReferenceResult = upsertReference(obj2.createMessageRecord(item10029));
    continue;
  }
  return true;
}
export function replaceHydratedMessage(hydratedMessages, messageId, arg2) {
  closure_0 = messageId;
  let hydratedMessages1;
  if (hydratedMessages != null) {
    hydratedMessages1 = hydratedMessages.hydratedMessages;
  }
  if (null != hydratedMessages1) {
    hydratedMessages = hydratedMessages.hydratedMessages;
    const findIndexResult = hydratedMessages.findIndex((id) => id.id === closure_0);
    if (-1 !== findIndexResult) {
      const hydratedMessages2 = hydratedMessages.hydratedMessages;
      const substr = hydratedMessages2.slice();
      substr[findIndexResult] = arg2;
      hydratedMessages.hydratedMessages = substr;
    }
  }
}
export function removeHydratedMessage(hydratedMessages, id) {
  closure_0 = id;
  hydratedMessages = undefined;
  if (hydratedMessages != null) {
    hydratedMessages = hydratedMessages.hydratedMessages;
  }
  if (null != hydratedMessages) {
    const hydratedMessages1 = hydratedMessages.hydratedMessages;
    hydratedMessages.hydratedMessages = hydratedMessages1.filter((id) => id.id !== closure_0);
  }
}
export function applyRelationshipFlags(blocked) {
  const isBlockedForMessageResult = RelationshipStore.isBlockedForMessage(blocked);
  const isIgnoredForMessageResult = RelationshipStore.isIgnoredForMessage(blocked);
  if (blocked.blocked !== isBlockedForMessageResult) {
    const result = blocked.set("blocked", isBlockedForMessageResult);
    let result1 = result.set("ignored", isIgnoredForMessageResult);
  } else {
    result1 = null;
  }
  return result1;
}
export function applyReaction(userId, addReaction) {
  if (obj.shouldApplyReaction(userId)) {
    const tmp4 = AuthenticationStore.getId() === userId.userId;
    if ("MESSAGE_REACTION_ADD" === userId.type) {
      ({ colors: obj2.colors, reactionType: obj2.reactionType } = userId);
      let addReactionResult = addReaction.addReaction(userId.emoji, tmp4, { colors: null, reactionType: null });
      const obj3 = { colors: null, reactionType: null };
    } else {
      addReactionResult = addReaction.removeReaction(userId.emoji, tmp4, userId.reactionType);
    }
    return addReactionResult;
  } else {
    return null;
  }
  obj = ReactionUtils;
}