// === Module 12345: SelectedConversationStore ===

// Module 12345 (SelectedConversationStore)
import DispatcherDefault from "Dispatcher" /* 572 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import ConversationConsumerStore from "ConversationConsumerStore" /* 12346 */;

function resetState() {
  c1 = null;
  closure_2 = 0;
  closure_3 = 0;
  closure_4 = null;
}
let c1 = null;
let closure_2 = 0;
let closure_3 = 0;
let closure_4 = null;
class SelectedConversationStore extends tmp2 {
}
const prototype = SelectedConversationStore.prototype;
prototype["initialize"] = function initialize() {
  this.waitFor(ChannelStore);
};
prototype["getSelectedConversationId"] = function getSelectedConversationId(channelId) {
  channelId = undefined;
  if (_null != null) {
    channelId = _null.channelId;
  }
  let conversationId = null;
  if (channelId === channelId) {
    conversationId = _null.conversationId;
  }
  return conversationId;
};
prototype["getRetainedConversationIds"] = function getRetainedConversationIds() {
  if (null == _null) {
    items = [];
  } else {
    items = [_null.conversationId];
  }
  return items;
};
prototype["getFocusRequest"] = function getFocusRequest() {
  let tmp = null;
  if (closure_2 !== closure_3) {
    tmp = closure_4;
  }
  return tmp;
};
prototype["consumeFocusRequest"] = function consumeFocusRequest() {
  closure_3 = closure_2;
  return this.getFocusRequest();
};
SelectedConversationStore.displayName = "SelectedConversationStore";
const selectedConversationStore = new SelectedConversationStore(DispatcherDefault, {
  SET_SELECTED_CONVERSATION: function handleSetSelectedConversation(channelId) {
    c1 = { channelId: channelId.channelId, conversationId: channelId.conversationId };
  },
  CLEAR_CONVERSATION_SELECTION: function handleClearConversationSelection(conversationId) {
    conversationId = conversationId.conversationId;
    let channelId;
    if (_null != null) {
      channelId = _null.channelId;
    }
    let tmp2 = channelId === conversationId.channelId;
    if (tmp2) {
      let tmp3 = null == conversationId;
      if (!tmp3) {
        tmp3 = _null.conversationId === conversationId;
      }
      if (tmp3) {
        _null = null;
        closure_3 = closure_2;
        closure_4 = null;
      }
      tmp2 = tmp3;
    }
    return tmp2;
  },
  CHANNEL_SELECT: function handleChannelSelect(arg0) {
    if (null != _null) {
      if (_null.channelId !== tmp) {
        _null = null;
        closure_3 = closure_2;
        closure_4 = null;
      }
    }
    return false;
  },
  CHANNEL_DELETE: function handleChannelDelete(channel) {
    let channelId;
    if (_null != null) {
      channelId = _null.channelId;
    }
    if (channelId !== channel.channel.id) {
      return false;
    } else {
      _null = null;
      closure_3 = closure_2;
      closure_4 = null;
    }
  },
  GUILD_DELETE: function handleGuildDelete(guild) {
    guild = guild.guild;
    let tmp = !("unavailable" in guild);
    if (!tmp) {
      tmp = true !== guild.unavailable;
    }
    if (tmp) {
      let tmp4 = null != _null;
      if (tmp4) {
        tmp4 = null == ChannelStore.getChannel(_null.channelId);
      }
      if (tmp4) {
        _null = null;
        closure_3 = closure_2;
        closure_4 = null;
      }
      tmp = tmp4;
    }
    return tmp;
  },
  CONVERSATION_FOCUS_REQUEST: function handleConversationFocusRequest(messageId) {
    messageId = messageId.messageId;
    closure_2 = closure_2 + 1;
    if (messageId == null) {
      messageId = null;
    }
    closure_4 = { messageId };
  },
  CONNECTION_OPEN: resetState,
  LOGOUT: resetState
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/conversations/SelectedConversationStore.tsx");

export default selectedConversationStore;