// discord_app/modules/conjure/suggested_actions/conjureSuggestedActions.tsx
import Server from "../../../flow/Server.tsx";
import interactions_InteractionTypes from "../../interactions/InteractionTypes.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ApplicationCommandStore from "../../application_commands/ApplicationCommandStore.tsx";
import InteractionStore from "../../interactions/InteractionStore.tsx";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import DraftStore from "../../../stores/DraftStore.tsx";
import MessageStore from "../../../stores/MessageStore.tsx";
import TypingStore from "../../../stores/TypingStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";

const require = globalThis.__r;

require = fn;
function notifyStateListeners() {
  for (const item10005 of set1) {
    let item10005Result = item10005();
    continue;
  }
}
function subscribeState(arg0) {
  closure_0 = arg0;
  set1.add(arg0);
  return () => {
    set1.delete(closure_0);
  };
}
function getMessageKey(message) {
  const editedTimestamp = message.editedTimestamp;
  let str;
  if (editedTimestamp != null) {
    str = editedTimestamp.valueOf();
  }
  if (str == null) {
    str = "";
  }
  return "" + message.id + ":" + str;
}
function uncheckBotSuggestedAction(channel_id, messageKey, componentId) {
  value = map.get(channel_id);
  if (null != value) {
    if (value.messageKey === messageKey) {
      const checkedIds = value.checkedIds;
      if (checkedIds.has(componentId)) {
        const _Set = Set;
        set = new Set(value.checkedIds);
        const _Set2 = Set;
        set1 = new Set(value.collapsedIds);
        set.delete(componentId);
        set1.delete(componentId);
        const obj2 = { messageKey, checkedIds: set, collapsedIds: set1 };
        const result = map.set(channel_id, obj2);
        notifyStateListeners();
      } else {
        const collapsedIds = value.collapsedIds;
      }
    }
  }
}
function isSuggestedButton(item10033) {
  let isMatch = item10033.type === Server.ComponentType.BUTTON;
  if (isMatch) {
    isMatch = item10033.style !== Server.ButtonStyle.LINK;
  }
  if (isMatch) {
    isMatch = item10033.style !== Server.ButtonStyle.PREMIUM;
  }
  if (isMatch) {
    isMatch = null != item10033.customId;
  }
  if (isMatch) {
    isMatch = re13.test(item10033.customId);
  }
  if (isMatch) {
    isMatch = null != item10033.label;
  }
  if (isMatch) {
    isMatch = item10033.label.trim().length > 0;
  }
  return isMatch;
}
function isSuggestedActionRow(nextResult) {
  let everyResult = nextResult.type === Server.ComponentType.ACTION_ROW;
  if (everyResult) {
    everyResult = nextResult.components.length > 0;
  }
  if (everyResult) {
    const components = nextResult.components;
    everyResult = components.every(isSuggestedButton);
  }
  return everyResult;
}
function extractSuggestedActionButtons(components) {
  items = [];
  const iter = components[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    if (isSuggestedActionRow(nextResult)) {
      let components2 = tmp2.components;
      for (const item10047 of components2) {
        if (isSuggestedButton(item10047)) {
          let arr = items.push(item10047);
        }
        continue;
      }
    } else if (tmp2.type === Server.ComponentType.CONTAINER) {
      let components3 = tmp2.components;
      for (const item10023 of components3) {
        if (isSuggestedActionRow(item10023)) {
          components = item10023.components;
          for (const item10033 of components) {
            if (isSuggestedButton(item10033)) {
              let arr3 = items.push(item10033);
            }
            continue;
          }
        }
        continue;
      }
    }
    continue;
  }
  return items;
}
function stripContainerSuggestedRows(arg0) {
  let flag = false;
  items = [];
  const iter = arg0.components[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    if (isSuggestedActionRow(nextResult)) {
      flag = true;
      let tmp6 = items.length > 0;
      if (tmp6) {
        tmp6 = items[items.length - 1].type === Server.ComponentType.SEPARATOR;
      }
      if (tmp6) {
        let arr = items.pop();
      }
    } else {
      let arr3 = items.push(tmp2);
    }
    continue;
  }
  let tmp10 = arg0;
  if (flag) {
    let tmp11 = null;
    if (0 !== items.length) {
      const obj = {};
      const merged = Object.assign(arg0);
      obj.components = items;
      tmp11 = obj;
    }
    tmp10 = tmp11;
  }
  return tmp10;
}
function detachInteractionListenerIfIdle() {
  if (tmp) {
    InteractionStore.removeChangeListener(flushQueuedSuggestedActions);
    c26 = false;
  }
  tmp = 0 === map1.size && c26;
}
function startDispatch(dispatchTimer, arg1, fn) {
  closure_0 = dispatchTimer;
  closure_1 = arg1;
  dispatchTimer.dispatching = true;
  if (null != dispatchTimer.dispatchTimer) {
    const _clearTimeout = clearTimeout;
    clearTimeout(dispatchTimer.dispatchTimer);
  }
  dispatchTimer.dispatchTimer = setTimeout(() => {
    obj2.dispatchTimer = null;
    if (obj2.dispatching) {
      obj2.dispatching = false;
      if (0 === obj2.queue.length) {
        map1.delete(id);
        if (tmp7) {
          InteractionStore.removeChangeListener(flushQueuedSuggestedActions);
          c26 = false;
        }
        tmp7 = 0 === map1.size && c26;
      } else {
        flushQueuedSuggestedActions();
      }
    }
  }, 0);
  fn();
}
function flushQueuedSuggestedActions() {
  while (tmp2 !== undefined) {
    let tmp5 = _slicedToArray(tmp3, 2);
    [tmp6, tmp7] = tmp5;
    let interaction = InteractionStore.getInteraction(tmp7.message);
    let tmp11 = interaction;
    if (null != interaction) {
      if (tmp11.state !== interactions_InteractionTypes.InteractionState.FAILED) {
        if (tmp7.dispatching) {
          tmp7.dispatching = false;
          if (null != tmp7.dispatchTimer) {
            let _clearTimeout = clearTimeout;
            let clearTimeoutResult = clearTimeout(tmp7.dispatchTimer);
            tmp7.dispatchTimer = null;
          }
        }
      }
      continue;
    }
    if (!tmp7.dispatching) {
      state = undefined;
      if (tmp11 != null) {
        state = tmp11.state;
      }
      let tmp22 = state === interactions_InteractionTypes.InteractionState.FAILED;
      if (tmp22) {
        tmp22 = "componentId" in tmp11.data;
      }
      if (tmp22) {
        let tmp28 = uncheckBotSuggestedAction(
          tmp7.message.channel_id,
          getMessageKey(tmp7.message),
          tmp11.data.componentId,
        );
      }
      if (0 !== tmp7.queue.length) {
        let queue = tmp7.queue;
        let tmp36 = startDispatch(tmp7, tmp6, queue.shift());
      } else {
        let deleteResult = map1.delete(tmp6);
      }
    }
  }
  detachInteractionListenerIfIdle();
  tmp2 = map1[Symbol.iterator]();
}
const DraftType = fn(8450).DraftType;
const ChannelTypes = fn(1071).ChannelTypes;
const re13 = /^(?:ui:(?:@[^:]+:)?)?suggest:/;
let set = new Set();
const map = new Map();
let set1 = new Set();
const map1 = new Map();
let c26 = false;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/suggested_actions/conjureSuggestedActions.tsx");

export function checkBotSuggestedAction(arg0, messageKey, arg2) {
  value = map.get(arg0);
  if (null != value) {
    if (value.messageKey === messageKey) {
      const checkedIds = value.checkedIds;
      if (!checkedIds.has(arg2)) {
        const _Set = Set;
        set = new Set(value.checkedIds);
        set.add(arg2);
        const obj2 = { messageKey, checkedIds: set, collapsedIds: value.collapsedIds };
        const result = map.set(arg0, obj2);
      }
    }
    notifyStateListeners();
  }
  const obj3 = { messageKey, checkedIds: null, collapsedIds: null };
  items = [arg2];
  obj3.checkedIds = new Set(items);
  set1 = new Set(items);
  obj3.collapsedIds = new Set();
  const result1 = map.set(arg0, obj3);
  const set2 = new Set();
}
export function finishCollapseBotSuggestedAction(arg0, messageKey, arg2) {
  value = map.get(arg0);
  if (null != value) {
    if (value.messageKey === messageKey) {
      const checkedIds = value.checkedIds;
      if (checkedIds.has(arg2)) {
        const collapsedIds = value.collapsedIds;
        if (!collapsedIds.has(arg2)) {
          const _Set = Set;
          set = new Set(value.collapsedIds);
          set.add(arg2);
          const obj2 = { messageKey, checkedIds: value.checkedIds, collapsedIds: set };
          const result = map.set(arg0, obj2);
          notifyStateListeners();
        }
      }
    }
  }
}
export { uncheckBotSuggestedAction };
export function clearBotSuggestedActionsState() {
  map.clear();
  (function clearQueuedSuggestedActions() {
    const values = map1.values();
    const iter = values[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      if (null != nextResult.dispatchTimer) {
        let _clearTimeout = clearTimeout;
        let clearTimeoutResult = clearTimeout(tmp3.dispatchTimer);
      }
      continue;
    }
    map1.clear();
    detachInteractionListenerIfIdle();
  })();
  if (tmp) {
    notifyStateListeners();
  }
  tmp = map.size > 0;
}
export function isBotDMChannel(channel) {
  if (null != channel) {
    if (channel.type === ChannelTypes.DM) {
      if (!channel.isSystemDM()) {
        const user = UserStore.getUser(channel.getRecipientId());
        let bot;
        if (user != null) {
          bot = user.bot;
        }
        return true === bot;
      }
    }
  }
  return false;
}
export function useIsBotDMChannel(arg0) {
  _require = arg0;
  items = [ChannelStore, UserStore];
  const items1 = [arg0];
  return require("initialize").useStateFromStores(
    items,
    () => {
      const channel = ChannelStore.getChannel(closure_0);
      if (null != channel) {
        if (channel.type === ChannelTypes.DM) {
          if (!channel.isSystemDM()) {
            const user = UserStore.getUser(channel.getRecipientId());
            let bot;
            if (user != null) {
              bot = user.bot;
            }
            return true === bot;
          }
        }
      }
      return false;
    },
    items1,
  );
}
export { isSuggestedActionRow };
export { extractSuggestedActionButtons };
export function stripSuggestedActionRows(components) {
  let tmp = components;
  let flag = false;
  items = [];
  const iter = components[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp3 = nextResult;
    if (isSuggestedActionRow(nextResult)) {
      flag = true;
    } else if (tmp3.type !== Server.ComponentType.CONTAINER) {
      let arr = items.push(tmp3);
    } else {
      let tmp10 = stripContainerSuggestedRows(tmp3);
      let tmp11 = tmp10;
      if (tmp10 !== tmp3) {
        flag = true;
      }
      if (null != tmp11) {
        let arr3 = items.push(tmp11);
      }
    }
    continue;
  }
  if (flag) {
    tmp = items;
  }
  return tmp;
}
export function formatSuggestedButtonLabel(button) {
  let str2;
  if (button.label != null) {
    str2 = str.trim();
  }
  if (str2 == null) {
    str2 = "";
  }
  let combined = str2;
  if (null != button.emoji) {
    combined = str2;
    if (null == button.emoji.id) {
      combined = str2;
      if (button.emoji.name.length > 0) {
        const _HermesInternal = HermesInternal;
        combined = "" + button.emoji.name + " " + str2;
      }
    }
  }
  return combined;
}
export function mapButtonStyleToManaVariant(style) {
  if (Server.ButtonStyle.PRIMARY === style) {
    return "primary";
  } else if (Server.ButtonStyle.SUCCESS === style) {
    return "active";
  } else if (Server.ButtonStyle.DESTRUCTIVE === style) {
    return "critical-primary";
  } else {
    return "secondary";
  }
}
export function useLatestBotSuggestedActions(channel, arg1) {
  _require = channel;
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  let flag = obj.suppressed;
  if (flag === undefined) {
    flag = false;
  }
  let syncExternalStore;
  let stateFromStores1;
  let combined;
  let onTap;
  let callback1;
  items = [UserStore];
  const items1 = [channel];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      if (user.type === ChannelTypes.DM) {
        if (!obj.isSystemDM()) {
          user = UserStore.getUser(obj.getRecipientId());
          let bot;
          if (user != null) {
            bot = user.bot;
          }
          let id = null;
          if (true === bot) {
            id = user.id;
          }
          return id;
        }
      }
      return null;
    },
    items1,
  );
  syncExternalStore = syncExternalStore.useSyncExternalStore(
    subscribeState,
    () => map.get(user.id),
    () => {},
  );
  let obj2 = require("initialize");
  const items2 = [callback1, combined, stateFromStores1];
  const items3 = [flag, stateFromStores, channel.id];
  stateFromStores1 = require("initialize").useStateFromStores(
    items2,
    () => {
      if (!flag) {
        if (null != stateFromStores) {
          if (null != ApplicationCommandStore.getActiveCommand(user.id)) {
            return null;
          } else {
            if (str.trim().length > 0) {
              return null;
            } else {
              const messages = MessageStore.getMessages(user.id);
              if (messages.hasMoreAfter) {
                return null;
              } else {
                const lastResult = messages.last();
                let tmp5 = null;
                if (null != lastResult) {
                  const author = lastResult.author;
                  let id;
                  if (author != null) {
                    id = author.id;
                  }
                  tmp5 = null;
                  if (id === tmp) {
                    let tmp7 = null;
                    if (lastResult.components.length > 0) {
                      tmp7 = lastResult;
                    }
                    tmp5 = tmp7;
                  }
                }
                return tmp5;
              }
            }
            str = DraftStore.getDraft(user.id, DraftType.ChannelMessage);
          }
        }
      }
      return null;
    },
    items3,
  );
  const obj4 = require("initialize");
  const items4 = [TypingStore];
  const items5 = [channel.id, stateFromStores];
  const stateFromStores2 = require("initialize").useStateFromStores(
    items4,
    () => {
      let isTypingResult = null != stateFromStores;
      if (isTypingResult) {
        isTypingResult = TypingStore.isTyping(user.id, tmp);
      }
      return isTypingResult;
    },
    items5,
  );
  const obj5 = require("initialize");
  const items6 = [stateFromStores2];
  const items7 = [stateFromStores1];
  const stateFromStores3 = require("initialize").useStateFromStores(
    items6,
    () => {
      if (null == stateFromStores1) {
        return null;
      } else {
        const interaction = InteractionStore.getInteraction(tmp);
        state = undefined;
        if (interaction != null) {
          state = interaction.state;
        }
        let tmp7 = null;
        if (state === interactions_InteractionTypes.InteractionState.FAILED) {
          let componentId = null;
          if ("componentId" in interaction.data) {
            componentId = interaction.data.componentId;
          }
          tmp7 = componentId;
        }
        return tmp7;
      }
    },
    items7,
  );
  combined = null;
  if (null != stateFromStores1) {
    const editedTimestamp = stateFromStores1.editedTimestamp;
    let str;
    if (editedTimestamp != null) {
      str = editedTimestamp.valueOf();
    }
    if (str == null) {
      str = "";
    }
    const _HermesInternal = HermesInternal;
    combined = "" + stateFromStores1.id + ":" + str;
  }
  const items8 = [channel.id];
  const effect = obj3.useEffect(
    () => () => {
      set.delete(id.id);
    },
    items8,
  );
  const items9 = [channel.id, combined, stateFromStores3];
  const effect1 = obj3.useEffect(() => {
    let tmp2 = null != combined;
    if (tmp2) {
      tmp2 = null != stateFromStores3;
    }
    if (tmp2) {
      const id = user.id;
      value = map.get(id);
      if (null != value) {
        if (value.messageKey === combined) {
          const checkedIds = value.checkedIds;
          if (checkedIds.has(stateFromStores3)) {
            const _Set = Set;
            set = new Set(value.checkedIds);
            const _Set2 = Set;
            set1 = new Set(value.collapsedIds);
            set.delete(stateFromStores3);
            set1.delete(stateFromStores3);
            const obj2 = { messageKey: combined, checkedIds: set, collapsedIds: set1 };
            const result = map.set(id, obj2);
            notifyStateListeners();
          } else {
            const collapsedIds = value.collapsedIds;
          }
        }
      }
    }
  }, items9);
  const items10 = [channel.id, combined];
  onTap = obj3.useCallback((arg0) => {
    if (null != combined) {
      set = arg0;
      const id = user.id;
      let collapsedIds = map.get(id);
      if (null == collapsedIds) {
        const obj = { messageKey: combined, checkedIds: null, collapsedIds: null };
        const _Set = Set;
        items = [set];
        set1 = new Set(items);
        obj.checkedIds = set1;
        const _Set2 = Set;
        const set2 = new Set();
        obj.collapsedIds = set2;
        const result = map.set(id, obj);
        notifyStateListeners();
      }
      const checkedIds = collapsedIds.checkedIds;
      if (!checkedIds.has(set)) {
        const _Set3 = Set;
        const set3 = new Set(collapsedIds.checkedIds);
        set3.add(set);
        set = map.set;
        const obj2 = { messageKey: combined, checkedIds: set3, collapsedIds: null };
        collapsedIds = collapsedIds.collapsedIds;
        obj2.collapsedIds = collapsedIds;
        const result1 = set(id, obj2);
      }
    }
  }, items10);
  const items11 = [channel.id, combined];
  callback1 = obj3.useCallback((arg0) => {
    if (null != combined) {
      const id = user.id;
      value = map.get(id);
      if (null != value) {
        if (value.messageKey === combined) {
          const checkedIds = value.checkedIds;
          if (checkedIds.has(arg0)) {
            const collapsedIds = value.collapsedIds;
            if (!collapsedIds.has(arg0)) {
              const _Set = Set;
              set = new Set(value.collapsedIds);
              set.add(arg0);
              const obj = { messageKey: combined, checkedIds: value.checkedIds, collapsedIds: set };
              const result = map.set(id, obj);
              notifyStateListeners();
            }
          }
        }
      }
    }
  }, items11);
  const items12 = [stateFromStores1, combined, syncExternalStore, stateFromStores2, onTap, callback1];
  return syncExternalStore.useMemo(() => {
    if (null != stateFromStores1) {
      if (null != combined) {
        const arr2 = extractSuggestedActionButtons(stateFromStores1.components);
        if (0 === arr2.length) {
          return null;
        } else {
          let messageKey;
          if (syncExternalStore != null) {
            messageKey = syncExternalStore.messageKey;
          }
          const tmp3 = messageKey === combined ? syncExternalStore.checkedIds : set;
          let messageKey1;
          if (syncExternalStore != null) {
            messageKey1 = syncExternalStore.messageKey;
          }
          const tmp5 = messageKey1 === combined ? syncExternalStore.collapsedIds : set;
          if (stateFromStores2) {
            if (0 === tmp3.size) {
              return null;
            }
          }
          let found = arr2;
          if (tmp5.size > 0) {
            found = arr2.filter((id) => !set.has(id.id));
          }
          let tmp7 = null;
          if (0 !== found.length) {
            const obj = {
              message: stateFromStores1,
              buttons: found,
              checkedIds: tmp3,
              onTap,
              onCollapseComplete: callback1,
            };
            tmp7 = obj;
          }
          return tmp7;
        }
      }
    }
    return null;
  }, items12);
}
export function queueSuggestedActionExecution(message, fn) {
  if (!c26) {
    InteractionStore.addChangeListener(flushQueuedSuggestedActions);
    c26 = true;
  }
  value = map1.get(message.id);
  const interaction = InteractionStore.getInteraction(message);
  let tmp6 = null != interaction;
  if (tmp6) {
    tmp6 = interaction.state !== obj2(id[12]).InteractionState.FAILED;
  }
  if (!tmp6) {
    let dispatching;
    if (value != null) {
      dispatching = value.dispatching;
    }
    if (true !== dispatching) {
      let tmp10 = value;
      if (value == null) {
        obj2 = { message, queue: [], dispatching: false, dispatchTimer: null };
        tmp10 = obj2;
      }
      tmp10.message = message;
      const result = map1.set(message.id, tmp10);
      obj2 = tmp10;
      id = message.id;
      tmp10.dispatching = true;
      if (null != tmp10.dispatchTimer) {
        const _clearTimeout = clearTimeout;
        clearTimeout(tmp10.dispatchTimer);
      }
      const _setTimeout = setTimeout;
      tmp10.dispatchTimer = setTimeout(() => {
        obj2.dispatchTimer = null;
        if (obj2.dispatching) {
          obj2.dispatching = false;
          if (0 === obj2.queue.length) {
            map1.delete(id);
            if (tmp7) {
              InteractionStore.removeChangeListener(flushQueuedSuggestedActions);
              c26 = false;
            }
            tmp7 = 0 === map1.size && c26;
          } else {
            flushQueuedSuggestedActions();
          }
        }
      }, 0);
      fn();
    }
  }
  if (null != value) {
    value.message = message;
    const queue = value.queue;
    queue.push(fn);
  } else {
    const obj3 = { message, queue: null, dispatching: false, dispatchTimer: null };
    items = [fn];
    obj3.queue = items;
    const result1 = map1.set(message.id, obj3);
  }
}
