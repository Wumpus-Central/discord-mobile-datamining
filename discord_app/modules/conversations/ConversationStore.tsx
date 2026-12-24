// === Module 8614: ConversationStore ===

// Module 8614 (ConversationStore)
import initializeDefault from "initialize" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import MessageRecordUtils from "MessageRecordUtils" /* 6335 */;
import ConversationMessageCacheUtils from "ConversationMessageCacheUtils" /* 8615 */;
import _slicedToArray from "module_32" /* 32 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import RelationshipStore from "RelationshipStore" /* 5340 */;
import UserStore from "UserStore" /* 1392 */;

require = fn;
function unindexConversation(id, value) {
  items = [...value.conversation.messageIds, ...messageByMessageId.keys()];
  messageByMessageId = value.messageByMessageId;
  const iter = new Set(items)[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp3 = nextResult;
    value = map1.get(nextResult);
    let tmp4 = value;
    if (value != null) {
      let deleteResult = value.delete(id);
    }
    let size;
    if (tmp4 != null) {
      size = tmp4.size;
    }
    if (0 === size) {
      let deleteResult1 = map1.delete(tmp3);
    }
    continue;
  }
  set = new Set(items);
}
function indexConversation(id, value4) {
  items = [...value4.conversation.messageIds, ...messageByMessageId.keys()];
  messageByMessageId = value4.messageByMessageId;
  const iter = new Set(items)[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp3 = nextResult;
    value = map1.get(nextResult);
    let obj2 = value;
    if (null == value) {
      let _Set = Set;
      let tmp5 = new.target;
      let tmp6 = new.target;
      let set1 = new Set();
      obj2 = set1;
      let result = map1.set(tmp3, set1);
    }
    let addResult = obj2.add(id);
    continue;
  }
  set = new Set(items);
}
function getMessage(arg0) {
  items = map1.get(arg0);
  if (items == null) {
    items = [];
  }
  for (const item10010 of items) {
    let value3 = map.get(item10010);
    let value4;
    if (value3 != null) {
      let messageByMessageId = value3.messageByMessageId;
      value4 = messageByMessageId.get(arg0);
    }
    if (null != value4) {
      obj.return();
      return value4;
    }
  }
  return null;
}
function upsertConversation(rawConversation, arg1) {
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  const mapConversationResult = obj2(flag[6]).mapConversation(rawConversation);
  if (null == mapConversationResult) {
    return false;
  } else {
    value = map.get(mapConversationResult.id);
    if (null != value) {
      unindexConversation(mapConversationResult.id, value);
      value.conversation = mapConversationResult;
      obj2 = value;
    } else {
      obj2 = { conversation: mapConversationResult, hydratedMessages: null, fullyHydrated: false, messageByMessageId: null };
      const _Map = Map;
      map = new Map();
      obj2.messageByMessageId = map;
      const result = map.set(mapConversationResult.id, obj2);
    }
    indexConversation(mapConversationResult.id, obj2);
    if (null != rawConversation.messages) {
      if (flag) {
        const id = obj2.conversation.id;
        items = [];
        unindexConversation(id, obj2);
        const messageByMessageId = obj2.messageByMessageId;
        messageByMessageId.clear();
        const obj3 = {
          meta: obj2,
          messages: tmp20,
          fullyHydrated: flag,
          messageReferences: items,
          upsertMessage(messageRecord) {
                  closure_0 = messageRecord;
                  let tmp2 = messageRecord;
                  if (!fullyHydrated) {
                    let tmp4 = getMessage(messageRecord.id);
                    if (tmp4 == null) {
                      tmp4 = messageRecord;
                    }
                    tmp2 = tmp4;
                  }
                  if (fullyHydrated) {
                    updateMessage(messageRecord.id, () => closure_0);
                  }
                  const messageByMessageId = value4.messageByMessageId;
                  const result = messageByMessageId.set(messageRecord.id, tmp2);
                  return tmp2;
                },
          upsertReference(messageRecord) {
                  const messageByMessageId = value4.messageByMessageId;
                  if (!messageByMessageId.has(messageRecord.id)) {
                    const messageByMessageId2 = value4.messageByMessageId;
                    let tmp3 = getMessage(messageRecord.id);
                    if (tmp3 == null) {
                      tmp3 = messageRecord;
                    }
                    const result = messageByMessageId2.set(messageRecord.id, tmp3);
                  }
                }
        };
        const result1 = tmp(tmp2[5]).applyHydratedMessages(obj3);
        indexConversation(id, obj2);
        const tmpResult = tmp(tmp2[5]);
      }
    }
    return true;
  }
  const obj = obj2(flag[6]);
  tmp = obj2;
  tmp2 = flag;
}
function updateMessage(messageId, applyRelationshipFlags) {
  const tmp = getMessage(messageId);
  if (null == tmp) {
    return false;
  } else {
    const tmp15 = applyRelationshipFlags(tmp);
    if (null == tmp15) {
      return false;
    } else {
      items = map1.get(messageId);
      if (items == null) {
        items = [];
      }
      for (const item10011 of items) {
        let value2 = map.get(item10011);
        let tmp6 = value2;
        let hasItem = null != value2;
        if (hasItem) {
          let messageByMessageId = tmp6.messageByMessageId;
          hasItem = messageByMessageId.has(arg0);
        }
        if (hasItem) {
          let messageByMessageId2 = tmp6.messageByMessageId;
          let result = messageByMessageId2.set(arg0, tmp15);
          let obj = ConversationMessageCacheUtils;
          let result1 = obj.replaceHydratedMessage(tmp6, arg0, tmp15);
        }
        continue;
      }
      return true;
    }
  }
}
function handleReaction(messageId) {
  closure_0 = messageId;
  return updateMessage(messageId.messageId, (addReaction) => ConversationMessageCacheUtils.applyReaction(closure_0, addReaction));
}
function handleRelationshipUpdate() {
  let flag = false;
  const keys = map1.keys();
  while (tmp2 !== undefined) {
    if (updateMessage(tmp3, ConversationMessageCacheUtils.applyRelationshipFlags)) {
      flag = true;
    }
    continue;
  }
  return flag;
}
function removeMessage(id) {
  value = map1.get(id);
  if (null == value) {
    return false;
  } else {
    for (const item10010 of value) {
      let value2 = map.get(item10010);
      let tmp6 = value2;
      if (null != value2) {
        let obj = ConversationMessageCacheUtils;
        let result = obj.removeHydratedMessage(tmp6, arg0);
        let messageByMessageId = tmp6.messageByMessageId;
        let deleteResult = messageByMessageId.delete(arg0);
      }
      continue;
    }
    return map1.delete(id);
  }
}
function dropConversation(id) {
  value = map.get(id);
  if (null != value) {
    unindexConversation(id, value);
  }
  let deleteResult = map.delete(id);
  const deleteResult1 = map2.delete(id);
  if (!deleteResult) {
    deleteResult = deleteResult1;
  }
  if (!deleteResult) {
    deleteResult = deleteResult2;
  }
  return deleteResult;
}
function evictWhere(fn) {
  let flag = false;
  while (tmp2 !== undefined) {
    let tmp5 = _slicedToArray(tmp3, 2);
    let first = tmp5[0];
    let conversation = tmp5[1].conversation;
    let tmp7 = fn(conversation.channelId, conversation.guildId);
    if (tmp7) {
      tmp7 = dropConversation(first);
    }
    if (tmp7) {
      flag = true;
    }
    continue;
  }
  for (const item10028 of map2) {
    let tmp11 = _slicedToArray(item10028, 2);
    [tmp12, tmp13] = tmp11;
    let tmp14 = arg0(tmp13.channelId, tmp13.guildId);
    if (tmp14) {
      tmp14 = dropConversation(tmp12);
    }
    if (tmp14) {
      flag = true;
    }
    continue;
  }
  return flag;
}
function resetState() {
  map.clear();
  map1.clear();
  map2.clear();
  map3.clear();
}
let map = new Map();
const map1 = new Map();
const map2 = new Map();
const map3 = new Map();
const Store = initializeDefault.Store;
class ConversationStore extends Store {
}
const prototype = ConversationStore.prototype;
prototype["initialize"] = function initialize() {
  this.waitFor(AuthenticationStore, ChannelStore, RelationshipStore, UserStore);
};
prototype["getConversation"] = function getConversation(selectedConversationId) {
  let tmp = null;
  if (null != selectedConversationId) {
    value = map.get(selectedConversationId);
    let conversation;
    if (value != null) {
      conversation = value.conversation;
    }
    if (conversation == null) {
      conversation = null;
    }
    tmp = conversation;
  }
  return tmp;
};
prototype["getHydratedMessages"] = function getHydratedMessages(id) {
  let tmp = null;
  if (null != id) {
    value = map.get(id);
    let hydratedMessages;
    if (value != null) {
      hydratedMessages = value.hydratedMessages;
    }
    if (hydratedMessages == null) {
      hydratedMessages = null;
    }
    tmp = hydratedMessages;
  }
  return tmp;
};
prototype["getMessage"] = function getMessage(arg0) {
  return getMessage(arg0);
};
prototype["getConversationForMessage"] = function getConversationForMessage(arg0, arg1) {
  items = map1.get(arg1);
  if (items == null) {
    items = [];
  }
  for (const item10012 of items) {
    let value2 = map.get(item10012);
    let conversation;
    if (value2 != null) {
      conversation = value2.conversation;
    }
    let channelId;
    let tmp5 = conversation;
    if (conversation != null) {
      channelId = conversation.channelId;
    }
    if (channelId === arg0) {
      let messageIds = tmp5.messageIds;
      if (messageIds.includes(arg1)) {
        obj.return();
        return item10012;
      }
    }
    continue;
  }
  return null;
};
prototype["isFullyHydrated"] = function isFullyHydrated(selectedConversationId) {
  let tmp = null != selectedConversationId;
  if (tmp) {
    value = map.get(selectedConversationId);
    let fullyHydrated;
    if (value != null) {
      fullyHydrated = value.fullyHydrated;
    }
    tmp = true === fullyHydrated;
  }
  return tmp;
};
prototype["getRecordRequestId"] = function getRecordRequestId(conversationId) {
  value = map2.get(conversationId);
  let requestId;
  if (value != null) {
    requestId = value.requestId;
  }
  if (requestId == null) {
    requestId = null;
  }
  return requestId;
};
prototype["getHydrationRequestId"] = function getHydrationRequestId(arg0, arg1) {
  value = map3.get(arg0);
  let value2;
  if (value != null) {
    let str = "preview";
    if (arg1) {
      str = "full";
    }
    value2 = value.get(str);
  }
  if (value2 == null) {
    value2 = null;
  }
  return value2;
};
prototype["isConversationFetchPending"] = function isConversationFetchPending(selectedConversationId, arg1) {
  if (null == selectedConversationId) {
    return false;
  } else {
    value = map3.get(selectedConversationId);
    if (true === arg1) {
      let hasItem;
      if (value != null) {
        hasItem = value.has("full");
      }
      let tmp3 = true === hasItem;
    } else {
      tmp3 = null != value;
    }
    return tmp3;
  }
};
prototype["retainWhere"] = function retainWhere(fn) {
  let flag = false;
  items = [...map.keys(), ...map2.keys()];
  for (const item10026 of set) {
    let tmp3 = arg0(item10026);
    let tmp4 = !tmp3;
    if (!tmp3) {
      tmp4 = dropConversation(item10026);
    }
    if (tmp4) {
      flag = true;
    }
    continue;
  }
  if (flag) {
    const self = this;
    this.emitChange();
  }
  set = new Set(items);
};
ConversationStore.displayName = "ConversationStore";
const conversationStore = new ConversationStore(DispatcherDefault, {
  CHANNEL_CONVERSATIONS_FETCH_SUCCESS: function handleListFetchSuccess(arg0) {
    let flag = false;
    while (tmp2 !== undefined) {
      if (upsertConversation(tmp3, tmp)) {
        flag = true;
      }
      continue;
    }
    return flag;
  },
  CONVERSATION_FETCH_START: function handleRecordFetchStart(channelId) {
    channelId = channelId.channelId;
    const obj = { requestId: channelId.requestId, channelId, guildId: null };
    const channel = ChannelStore.getChannel(channelId);
    let guild_id;
    if (channel != null) {
      guild_id = channel.guild_id;
    }
    if (guild_id == null) {
      guild_id = null;
    }
    obj.guildId = guild_id;
    const result = map2.set(channelId.conversationId, obj);
  },
  CONVERSATION_FETCH_SUCCESS: function handleRecordFetchSuccess(rawConversation) {
    rawConversation = rawConversation.rawConversation;
    value = map2.get(rawConversation.id);
    let requestId;
    if (value != null) {
      requestId = value.requestId;
    }
    if (requestId !== rawConversation.requestId) {
      return false;
    } else {
      map2.delete(rawConversation.id);
      upsertConversation(rawConversation);
    }
  },
  CONVERSATION_FETCH_FAILURE: function handleRecordFetchFailure(conversationId) {
    conversationId = conversationId.conversationId;
    value = map2.get(conversationId);
    let requestId;
    if (value != null) {
      requestId = value.requestId;
    }
    return requestId === conversationId.requestId && map2.delete(conversationId);
  },
  CONVERSATION_MESSAGES_FETCH_START: function handleHydrationStart(conversationId) {
    conversationId = conversationId.conversationId;
    ({ full, requestId } = conversationId);
    if (map.has(conversationId)) {
      value = map3.get(conversationId);
      if (null == value) {
        const _Map = Map;
        map = new Map();
        const result = map3.set(conversationId, map);
        value = map;
      }
      let str = "preview";
      if (full) {
        str = "full";
      }
      const result1 = value.set(str, requestId);
    } else {
      return false;
    }
  },
  CONVERSATION_MESSAGES_FETCH_SUCCESS: function handleHydrationSuccess(arg0) {
    ({ conversationId, messageReferences, fullyHydrated } = arg0);
    let str = "preview";
    ({ messages, requestId } = arg0);
    if (fullyHydrated) {
      str = "full";
    }
    value = map3.get(conversationId);
    let value3;
    if (value != null) {
      value3 = value.get(str);
    }
    let flag = value3 === requestId;
    if (flag) {
      value.delete(str);
      flag = true;
      if (0 === value.size) {
        map3.delete(conversationId);
        flag = true;
      }
    }
    if (flag) {
      const value4 = map.get(conversationId);
      if (null != value4) {
        if (messageReferences === undefined) {
          messageReferences = [];
        }
        if (fullyHydrated) {
          const id = value4.conversation.id;
          unindexConversation(id, value4);
          let messageByMessageId = value4.messageByMessageId;
          messageByMessageId.clear();
          const obj2 = {
            meta: value4,
            messages,
            fullyHydrated,
            messageReferences,
            upsertMessage(messageRecord) {
                    closure_0 = messageRecord;
                    let tmp2 = messageRecord;
                    if (!fullyHydrated) {
                      let tmp4 = getMessage(messageRecord.id);
                      if (tmp4 == null) {
                        tmp4 = messageRecord;
                      }
                      tmp2 = tmp4;
                    }
                    if (fullyHydrated) {
                      updateMessage(messageRecord.id, () => closure_0);
                    }
                    const messageByMessageId = value4.messageByMessageId;
                    const result = messageByMessageId.set(messageRecord.id, tmp2);
                    return tmp2;
                  },
            upsertReference(messageRecord) {
                    const messageByMessageId = value4.messageByMessageId;
                    if (!messageByMessageId.has(messageRecord.id)) {
                      const messageByMessageId2 = value4.messageByMessageId;
                      let tmp3 = getMessage(messageRecord.id);
                      if (tmp3 == null) {
                        tmp3 = messageRecord;
                      }
                      const result = messageByMessageId2.set(messageRecord.id, tmp3);
                    }
                  }
          };
          let result = value4(fullyHydrated[5]).applyHydratedMessages(obj2);
          indexConversation(id, value4);
          const obj3 = value4(fullyHydrated[5]);
        }
      }
    } else {
      return false;
    }
  },
  CONVERSATION_MESSAGES_FETCH_FAILURE: function handleHydrationFailure(conversationId) {
    conversationId = conversationId.conversationId;
    let str = "preview";
    if (conversationId.full) {
      str = "full";
    }
    value = map3.get(conversationId);
    let value2;
    if (value != null) {
      value2 = value.get(str);
    }
    let flag = value2 === conversationId.requestId;
    if (flag) {
      value.delete(str);
      flag = true;
      if (0 === value.size) {
        map3.delete(conversationId);
        flag = true;
      }
    }
    return flag;
  },
  CHANNEL_DELETE: function handleChannelDelete(channel) {
    channel = channel.channel;
    return evictWhere((arg0) => arg0 === channel.id);
  },
  GUILD_DELETE: function handleGuildDelete(guild) {
    guild = guild.guild;
    let tmp = !("unavailable" in guild);
    if (!tmp) {
      tmp = true !== guild.unavailable;
    }
    if (tmp) {
      tmp = evictWhere((arg0, arg1) => arg1 === guild.id);
    }
    return tmp;
  },
  MESSAGE_UPDATE: function handleMessageUpdate(message) {
    message = message.message;
    let tmp = null != message.id;
    if (tmp) {
      tmp = updateMessage(message.id, (message) => MessageRecordUtils.updateMessageRecord(message, message));
    }
    return tmp;
  },
  MESSAGE_REACTION_ADD: handleReaction,
  MESSAGE_REACTION_REMOVE: handleReaction,
  MESSAGE_REACTION_ADD_MANY: function handleReactionBatch(reactions) {
    reactions = reactions.reactions;
    return updateMessage(reactions.messageId, (addReactionBatch) => addReactionBatch.addReactionBatch(reactions, AuthenticationStore.getId()));
  },
  MESSAGE_REACTION_REMOVE_ALL: function handleRemoveAllReactions(messageId) {
    return updateMessage(messageId.messageId, (set) => set.set("reactions", []));
  },
  MESSAGE_REACTION_REMOVE_EMOJI: function handleRemoveEmojiReactions(emoji) {
    emoji = emoji.emoji;
    return updateMessage(emoji.messageId, (removeReactionsForEmoji) => removeReactionsForEmoji.removeReactionsForEmoji(emoji));
  },
  MESSAGE_DELETE: function handleMessageDelete(id) {
    return removeMessage(id.id);
  },
  MESSAGE_DELETE_BULK: function handleMessageDeleteBulk(arg0) {
    let flag = false;
    while (tmp !== undefined) {
      if (removeMessage(tmp2)) {
        flag = true;
      }
      continue;
    }
    return flag;
  },
  RELATIONSHIP_ADD: handleRelationshipUpdate,
  RELATIONSHIP_UPDATE: handleRelationshipUpdate,
  RELATIONSHIP_REMOVE: handleRelationshipUpdate,
  CONNECTION_OPEN: resetState,
  LOGOUT: resetState
});
let size = fn(2);
let result = size.fileFinishedImporting("modules/conversations/ConversationStore.tsx");

export default conversationStore;