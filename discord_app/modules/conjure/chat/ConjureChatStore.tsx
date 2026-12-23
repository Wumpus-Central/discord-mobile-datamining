// discord_app/modules/conjure/chat/ConjureChatStore.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import conjureChatTurns from "conjureChatTurns.tsx";
import conjureStepTimeline from "conjureStepTimeline.tsx";
import conjureChatHistory from "conjureChatHistory.tsx";
import conjureAgentReaction from "conjureAgentReaction.tsx";
import conjureAgentHiddenMessages from "conjureAgentHiddenMessages.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import _objectWithoutProperties from "../../../../_runtime/metro/00109__objectWithoutProperties.js";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

require = fn;
function withoutDisposition(disposition) {
  if (null == disposition.disposition) {
    return disposition;
  } else {
    disposition = disposition.disposition;
    return _objectWithoutProperties(disposition, closure_3);
  }
}
function releaseQueued(projectId, arg1) {
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  ({ at, keepTags } = obj);
  if (keepTags === undefined) {
    keepTags = false;
  }
  value = map9.get(projectId);
  if (null == value) {
    return false;
  } else {
    map9.delete(projectId);
    map10.delete(projectId);
    let value2 = map.get(projectId);
    if (value2 == null) {
      value2 = [];
    }
    if (at == null) {
      const findLastIndexResult = value2.findLastIndex((role) => {
        let tmp = "assistant" !== role.role;
        if (!tmp) {
          tmp = !conjureChatTurns.isOutsideTurn(role);
        }
        return tmp;
      });
      let num = -1;
      if (-1 !== findLastIndexResult) {
        let everyResult = null != tmp19;
        if (everyResult) {
          everyResult = "assistant" === tmp19.role;
        }
        if (everyResult) {
          everyResult = null == tmp19.turn_id;
        }
        if (everyResult) {
          const steps = tmp19.steps;
          everyResult = steps.every((kind) => "preview_ready" === kind.kind);
        }
        if (everyResult) {
          everyResult = !conjureChatTurns.isOutsideTurn(tmp19);
        }
        if (everyResult) {
          everyResult = !conjureChatTurns.turnSettled(tmp19);
        }
        num = -1;
        if (everyResult) {
          num = findLastIndexResult;
        }
      }
      at = num;
    }
    if (-1 === at) {
      at = value2.length;
    }
    let mapped = value;
    if (!keepTags) {
      mapped = value.map(withoutDisposition);
    }
    items = [];
    HermesBuiltin.arraySpread(
      value2.slice(at),
      HermesBuiltin.arraySpread(mapped, HermesBuiltin.arraySpread(value2.slice(0, at), 0)),
    );
    const result = map.set(projectId, items);
    return true;
  }
}
function patchTurn(projectId, turnId, fn) {
  value = map.get(projectId);
  if (null != value) {
    const turnIndex = conjureChatTurns.resolveTurnIndex(value, turnId);
    let hasItem = null != turnId;
    if (hasItem) {
      hasItem = map9.has(projectId);
    }
    if (hasItem) {
      hasItem = map10.get(projectId) !== turnId;
    }
    if (-1 !== turnIndex) {
      let tmp13 = tmp12;
      if (null != turnId) {
        tmp13 = tmp12;
        if (null == tmp12.turn_id) {
          tmp13 = tmp12;
          if (!tmp23Result.isSegmentOfTurn(tmp12, turnId)) {
            const obj2 = {};
            const merged = Object.assign(tmp12);
            obj2.turn_id = turnId;
            tmp13 = obj2;
          }
          tmp23Result = conjureChatTurns;
        }
      }
      if (tmp13 !== value[turnIndex]) {
        if (hasItem) {
          const obj3 = { at: turnIndex };
          releaseQueued(projectId, obj3);
          let value3 = map.get(projectId);
          if (value3 == null) {
            value3 = value;
          }
          const diff = turnIndex + value3.length - value.length;
          const result = map.set(projectId, conjureChatTurns.replaceAt(value3, diff, fn(tmp13)));
          const tmp23Result4 = conjureChatTurns;
        }
      }
      const tmp17 = fn(tmp13);
      if (tmp17 !== value[turnIndex]) {
        const result1 = map.set(projectId, conjureChatTurns.replaceAt(value, turnIndex, tmp17));
        const tmp23Result5 = conjureChatTurns;
      }
    } else {
      if (hasItem) {
        releaseQueued(projectId, { at: -1 });
      }
      let value4 = map.get(projectId);
      if (value4 == null) {
        value4 = value;
      }
      items = [];
      const arraySpreadResult = HermesBuiltin.arraySpread(value4, 0);
      if (null != turnId) {
        const obj4 = { turnId };
        let obj5 = obj4;
      } else {
        obj5 = {};
      }
      items[arraySpreadResult] = fn(conjureChatHistory.newMessage("assistant", "", obj5));
      const result2 = map.set(projectId, items);
      const tmp23Result6 = conjureChatHistory;
    }
  }
}
function recordThinkingTransition(projectId) {
  let hasItem = map9.has(projectId);
  if (hasItem) {
    let hasOpenTurnResult = conjureChatTurns.hasOpenTurn(map.get(projectId));
    if (!hasOpenTurnResult) {
      hasOpenTurnResult = set1.has(projectId);
    }
    if (!hasOpenTurnResult) {
      hasOpenTurnResult = map7.has(projectId);
    }
    hasItem = !hasOpenTurnResult;
  }
  if (hasItem) {
    releaseQueued(projectId);
  }
  let flag = map2.get(projectId);
  if (flag == null) {
    flag = false;
  }
  const hasOpenTurnResult1 = conjureChatTurns.hasOpenTurn(map.get(projectId));
  if (flag !== hasOpenTurnResult1) {
    const result = map2.set(projectId, hasOpenTurnResult1);
    const index = closure_14.indexOf(projectId);
    if (-1 !== index) {
      closure_14.splice(index, 1);
    }
    closure_14.unshift(projectId);
    if (hasOpenTurnResult1) {
      map1.delete(projectId);
    } else {
      value = map.get(projectId);
      let tmp13 = null;
      if (null != value) {
        let diff = value.length - 1;
        tmp13 = null;
        if (0 <= diff) {
          while (true) {
            if ("assistant" === value[diff].role) {
              let obj5 = conjureChatTurns;
              if (!obj5.isOutsideTurn(value[diff])) {
                break;
              }
            }
            diff = diff - 1;
            tmp13 = null;
          }
          tmp13 = value[diff];
        }
      }
      let tmp18 = null != tmp13;
      if (tmp18) {
        let someResult =
          "" !== tmp13.content.trim() || null != tmp13.proposal || null != tmp13.clarification || null != tmp13.intake;
        if (!someResult) {
          const steps = tmp13.steps;
          someResult = steps.some((kind) => {
            const TERMINAL_STEP_KINDS = conjureStepTimeline.TERMINAL_STEP_KINDS;
            let hasItem = TERMINAL_STEP_KINDS.has(kind.kind);
            if (hasItem) {
              hasItem = "terminal_error" !== kind.kind;
            }
            return hasItem;
          });
        }
        tmp18 = someResult;
      }
      if (tmp18) {
        const _Date = Date;
        const result1 = map1.set(projectId, Date.now());
      } else {
        map1.delete(projectId);
      }
      const value2 = map.get(projectId);
      if (null != value2) {
        let diff1 = value2.length - 1;
        if (0 <= diff1) {
          while ("assistant" !== value2[diff1].role) {
            diff1 = diff1 - 1;
          }
          if (null == value2[diff1].finished_at) {
            if (obj8.turnSettled(tmp24)) {
              items = [];
              const arraySpreadResult = HermesBuiltin.arraySpread(value2.slice(0, diff1), 0);
              const obj7 = {};
              const merged = Object.assign(tmp24);
              const _Date2 = Date;
              obj7.finished_at = Date.now();
              items[arraySpreadResult] = obj7;
              HermesBuiltin.arraySpread(value2.slice(diff1 + 1), arraySpreadResult + 1);
              const result2 = map.set(projectId, items);
            }
            obj8 = conjureChatTurns;
          }
        }
      }
    }
  }
}
function purgeProject(projectId) {
  let deleteResult = map.delete(projectId);
  const deleteResult1 = map11.delete(projectId);
  const deleteResult2 = set2.delete(projectId);
  const deleteResult3 = map1.delete(projectId);
  const deleteResult4 = map2.delete(projectId);
  const deleteResult5 = map3.delete(projectId);
  const deleteResult6 = map4.delete(projectId);
  const deleteResult7 = map5.delete(projectId);
  const deleteResult8 = set.delete(projectId);
  const deleteResult9 = map6.delete(projectId);
  const deleteResult10 = set1.delete(projectId);
  map8.delete(projectId);
  const deleteResult11 = map7.delete(projectId);
  map10.delete(projectId);
  const index = closure_14.indexOf(projectId);
  if (-1 !== index) {
    closure_14.splice(index, 1);
  }
  if (!deleteResult) {
    deleteResult = deleteResult13;
  }
  if (!deleteResult) {
    deleteResult = deleteResult1;
  }
  if (!deleteResult) {
    deleteResult = deleteResult2;
  }
  if (!deleteResult) {
    deleteResult = deleteResult3;
  }
  if (!deleteResult) {
    deleteResult = deleteResult4;
  }
  if (!deleteResult) {
    deleteResult = deleteResult5;
  }
  if (!deleteResult) {
    deleteResult = deleteResult6;
  }
  if (!deleteResult) {
    deleteResult = deleteResult7;
  }
  if (!deleteResult) {
    deleteResult = deleteResult8;
  }
  if (!deleteResult) {
    deleteResult = deleteResult9;
  }
  if (!deleteResult) {
    deleteResult = deleteResult10;
  }
  if (!deleteResult) {
    deleteResult = deleteResult11;
  }
  if (!deleteResult) {
    deleteResult = tmp17;
  }
  return deleteResult;
}
function applyAgentReactions(items) {
  map = new Map();
  const iter = items[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    if ("assistant" === nextResult.role) {
      let steps = tmp2.steps;
      for (const item10022 of steps) {
        if ("reaction" === item10022.kind) {
          if (null != item10022.message_id) {
            let obj2 = map(7981);
            let result = obj2.agentReactionFromStep(item10022);
            if (null != result) {
              let result1 = map.set(item10022.message_id, tmp10);
            }
          }
        }
        continue;
      }
    }
    continue;
  }
  let mapped = items;
  if (0 !== map.size) {
    mapped = items.map((role) => {
      value = undefined;
      if ("user" === role.role) {
        value = map.get(role.id);
      }
      let tmp3 = role;
      if (null != value) {
        tmp3 = role;
        if (!obj.sameAgentReaction(role.agentReaction, value)) {
          const obj2 = {};
          const merged = Object.assign(role);
          obj2.agentReaction = value;
          tmp3 = obj2;
        }
        obj = conjureAgentReaction;
      }
      return tmp3;
    });
  }
  return mapped;
}
function nextTurnPlaceholder(value5, findIndexResult) {
  let sum = findIndexResult + 1;
  if (sum < value5.length) {
    do {
      if ("user" !== value5[sum].role) {
        let obj3 = conjureChatTurns;
        if (!obj3.isOutsideTurn(value5[sum])) {
          let tmp3 = value5[sum];
          let everyResult = null != tmp3;
          if (everyResult) {
            let str = "assistant";
            everyResult = "assistant" === tmp3.role;
          }
          if (everyResult) {
            everyResult = null == tmp3.turn_id;
          }
          if (everyResult) {
            let steps = tmp3.steps;
            everyResult = steps.every((kind) => "preview_ready" === kind.kind);
          }
          if (everyResult) {
            let tmp6Result = conjureChatTurns;
            everyResult = !tmp6Result.isOutsideTurn(tmp3);
          }
          if (everyResult) {
            let tmp6Result2 = conjureChatTurns;
            everyResult = !tmp6Result2.turnSettled(tmp3);
          }
          let num = -1;
          if (everyResult) {
            num = sum;
          }
          return num;
        }
      }
      sum = sum + 1;
    } while (sum < value5.length);
  }
  return -1;
}
function handleTurnSummary(arg0) {
  ({ projectId, nonce } = arg0);
  if (null != nonce) {
    value = map5.get(projectId);
    let num;
    if (value != null) {
      num = value.nonce;
    }
    if (num == null) {
      num = 0;
    }
    if (nonce > num) {
      const obj2 = { text: tmp, nonce };
      const result = map5.set(projectId, obj2);
    }
  }
  return false;
}
let closure_3 = ["disposition"];
let closure_4 = ["disposition"];
let closure_5 = ["disposition"];
let closure_6 = ["finished", "finished_at", "settledAsIdle"];
let closure_7 = ["disposition"];
let map = new Map();
const map1 = new Map();
const map2 = new Map();
let closure_14 = [];
const map3 = new Map();
const map4 = new Map();
const map5 = new Map();
let set = new Set();
const map6 = new Map();
const set1 = new Set();
const map7 = new Map();
const map8 = new Map();
const map9 = new Map();
const map10 = new Map();
let closure_25 = [];
const Store = initializeDefault.Store;
class ConjureChatStore extends Store {}
const prototype = ConjureChatStore.prototype;
prototype["initialize"] = function initialize() {
  this.waitFor(ConjureProjectStore);
};
prototype["getMessages"] = function getMessages(arg0) {
  value = map.get(arg0);
  if (value == null) {
    value = closure_25;
  }
  return value;
};
prototype["getQueuedMessages"] = function getQueuedMessages(arg0) {
  value = map9.get(arg0);
  if (value == null) {
    value = closure_25;
  }
  return value;
};
prototype["hasPendingSettingsRequest"] = function hasPendingSettingsRequest(arg0) {
  const messages = this.getMessages(arg0);
  let tmp2 = null != tmp;
  if (tmp2) {
    tmp2 = "assistant" === tmp.role;
  }
  if (tmp2) {
    tmp2 = null != tmp.settingsRequest;
  }
  if (tmp2) {
    tmp2 = !tmp.setupRequestCanceled;
  }
  return tmp2;
};
prototype["isThinking"] = function isThinking(id) {
  return conjureChatTurns.hasOpenTurn(map.get(id));
};
prototype["hasLoadedHistory"] = function hasLoadedHistory(projectId) {
  return map11.has(projectId);
};
prototype["isHistoryUnavailable"] = function isHistoryUnavailable(projectId) {
  return set2.has(projectId);
};
prototype["getFinishedAt"] = function getFinishedAt(id) {
  let tmp = null;
  if (!obj.hasOpenTurn(map.get(id))) {
    value = map1.get(id);
    if (value == null) {
      value = null;
    }
    tmp = value;
  }
  return tmp;
};
prototype["getProjectUsage"] = function getProjectUsage(projectId) {
  value = map3.get(projectId);
  if (value == null) {
    value = null;
  }
  return value;
};
prototype["getThinkingActivity"] = function getThinkingActivity(projectId) {
  value = map4.get(projectId);
  if (value == null) {
    value = null;
  }
  return value;
};
prototype["getTurnSummary"] = function getTurnSummary(projectId) {
  value = map5.get(projectId);
  if (value == null) {
    value = null;
  }
  return value;
};
prototype["isCompacting"] = function isCompacting(projectId) {
  return set.has(projectId);
};
prototype["getModelRetry"] = function getModelRetry(projectId) {
  value = map6.get(projectId);
  if (value == null) {
    value = null;
  }
  return value;
};
prototype["isSaving"] = function isSaving(arg0) {
  let hasItem = set1.has(arg0);
  if (!hasItem) {
    hasItem = map7.has(arg0);
  }
  return hasItem;
};
prototype["getActivityOrderedProjectIds"] = function getActivityOrderedProjectIds() {
  return closure_14.slice();
};
const map11 = new Map();
const set2 = new Set();
const conjureChatStore = new ConjureChatStore(DispatcherDefault, {
  LOGOUT: function handleLogout() {
    if (0 === map.size) {
      if (0 === map1.size) {
        if (0 === map2.size) {
          if (0 === map3.size) {
            if (0 === map4.size) {
              if (0 === map5.size) {
                if (0 === set.size) {
                  if (0 === map6.size) {
                    if (0 === set1.size) {
                      if (0 === map11.size) {
                        if (0 === set2.size) {
                          if (0 === map9.size) {
                            if (0 === closure_14.length) {
                              return false;
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    map.clear();
    map1.clear();
    map2.clear();
    map3.clear();
    map4.clear();
    map5.clear();
    set.clear();
    map6.clear();
    set1.clear();
    map7.clear();
    map8.clear();
    map11.clear();
    set2.clear();
    map9.clear();
    map10.clear();
    closure_14.length = 0;
  },
  CONJURE_CHAT_HISTORY_SET: function handleChatHistorySet(arg0) {
    ({ projectId, entries, cursor, degraded } = arg0);
    set = undefined;
    c1 = undefined;
    let num;
    value = map11.get(projectId);
    if (map11.has(projectId)) {
      let value2 = map.get(projectId);
      if (value2 == null) {
        value2 = [];
      }
      items = value2;
    } else {
      items = [];
    }
    let tmp4 = cursor;
    if (cursor == null) {
      tmp4 = null;
    }
    const result = map11.set(projectId, tmp4);
    if (true === degraded) {
      set2.add(projectId);
    } else {
      set2.delete(projectId);
    }
    map4.delete(projectId);
    set.delete(projectId);
    map6.delete(projectId);
    set1.delete(projectId);
    map7.delete(projectId);
    map9.delete(projectId);
    map10.delete(projectId);
    set = new Set();
    const found = entries.filter((id) => {
      let tmp = null == id.id;
      if (!tmp) {
        const hasItem = set.has(id.id);
        let flag = !hasItem;
        if (!hasItem) {
          set.add(id.id);
          flag = true;
        }
        tmp = flag;
      }
      return tmp;
    });
    const messagesFromHistoryResult = conjureChatHistory.messagesFromHistory(found);
    c1 = messagesFromHistoryResult;
    num = -1;
    if (null != cursor) {
      num = -1;
      if (true !== degraded) {
        num = messagesFromHistoryResult.findIndex((id) => null != id.id);
      }
    }
    let num2 = -1;
    if (-1 !== num) {
      num2 = items.findIndex((id) => id.id === _undefined[num].id);
    }
    if (-1 !== num2) {
      if (value == null) {
        value = null;
      }
      const result1 = map11.set(projectId, value);
    }
    let tmp22 = messagesFromHistoryResult;
    if (-1 !== num2) {
      const items1 = [];
      HermesBuiltin.arraySpread(
        messagesFromHistoryResult.slice(num),
        HermesBuiltin.arraySpread(items.slice(0, num2), 0),
      );
      tmp22 = items1;
      const arraySpreadResult = HermesBuiltin.arraySpread(items.slice(0, num2), 0);
    }
    const result2 = map.set(projectId, applyAgentReactions(tmp22));
    recordThinkingTransition(projectId);
  },
  CONJURE_CHAT_HISTORY_PREPEND: function handleChatHistoryPrepend(cursor) {
    ({ projectId, entries } = cursor);
    set = undefined;
    const result = map11.set(projectId, cursor.cursor);
    if (0 !== entries.length) {
      let items1 = map.get(projectId);
      if (items1 == null) {
        items1 = [];
      }
      const _Set = Set;
      set = new Set(
        items1.flatMap((id) => {
          if (null == id.id) {
            items = [];
          } else {
            items = [id.id];
          }
          return items;
        }),
      );
      items = [];
      HermesBuiltin.arraySpread(
        items1,
        HermesBuiltin.arraySpread(
          conjureChatHistory.messagesFromHistory(entries).filter((id) => {
            let tmp = null == id.id;
            if (!tmp) {
              tmp = !set.has(id.id);
            }
            return tmp;
          }),
          0,
        ),
      );
      const result1 = map.set(projectId, applyAgentReactions(items));
      const messagesFromHistoryResult = conjureChatHistory.messagesFromHistory(entries);
    }
  },
  CONJURE_CHAT_MESSAGE_APPEND: function handleChatMessageAppend(optimisticId) {
    ({ projectId, content, id } = optimisticId);
    optimisticId = optimisticId.optimisticId;
    let num5;
    c3 = undefined;
    ({ userId, timestamp, inReplyTo, attachments } = optimisticId);
    let items2 = map.get(projectId);
    if (items2 == null) {
      items2 = [];
    }
    if (!items2.some((id) => id.id === id)) {
      const value2 = map9.get(projectId);
      let someResult;
      if (value2 != null) {
        someResult = value2.some((id) => id.id === id);
      }
      if (true !== someResult) {
        const obj2 = { ts: timestamp, id, userId, inReplyTo, attachments };
        const newMessageResult = conjureChatHistory.newMessage("user", content, obj2);
        let num = -1;
        if (null != optimisticId) {
          num = items2.findIndex((id) => id.id === optimisticId);
        }
        if (-1 !== num) {
          newMessageResult.render_id = items2[num].render_id;
          items = [];
          const arraySpreadResult = HermesBuiltin.arraySpread(items2.slice(0, num), 0);
          items[arraySpreadResult] = newMessageResult;
          HermesBuiltin.arraySpread(items2.slice(num + 1), arraySpreadResult + 1);
          const result = map.set(projectId, items);
          recordThinkingTransition(projectId);
        } else {
          const items1 = [];
          items1[HermesBuiltin.arraySpread(items2, 0)] = newMessageResult;
          let result1 = conjureAgentHiddenMessages.isConjureAgentHiddenMessage(content);
          if (!result1) {
            let hasOpenTurnResult = conjureChatTurns.hasOpenTurn(map.get(projectId));
            if (!hasOpenTurnResult) {
              hasOpenTurnResult = set1.has(projectId);
            }
            if (!hasOpenTurnResult) {
              hasOpenTurnResult = map7.has(projectId);
            }
            result1 = hasOpenTurnResult;
            const tmp29Result3 = conjureChatTurns;
          }
          let tmp7 = items1;
          if (!result1) {
            let mapped = items1;
            if (items1.some((disposition) => "queued" === disposition.disposition)) {
              mapped = items1.map((disposition) => {
                if ("queued" !== disposition.disposition) {
                  return disposition;
                } else {
                  disposition = disposition.disposition;
                  return _objectWithoutProperties(disposition, closure_1_4);
                }
              });
            }
            mapped.push(conjureChatHistory.newMessage("assistant", ""));
            tmp7 = mapped;
            const tmp29Result4 = conjureChatHistory;
          }
          const result2 = map.set(projectId, tmp7);
          recordThinkingTransition(projectId);
          const tmp29Result = conjureAgentHiddenMessages;
        }
      }
    }
    num5 = -1;
    if (null != optimisticId) {
      num5 = items2.findIndex((id) => id.id === optimisticId);
    }
    if (-1 === num5) {
      return false;
    } else {
      c3 = -1;
      let sum = num5 + 1;
      if (sum < items2.length) {
        while (obj5.isOutsideTurn(items2[sum])) {
          sum = sum + 1;
        }
        let everyResult = null != tmp22;
        if (everyResult) {
          everyResult = "assistant" === tmp22.role;
        }
        if (everyResult) {
          everyResult = null == tmp22.turn_id;
        }
        if (everyResult) {
          const steps = tmp22.steps;
          everyResult = steps.every((kind) => "preview_ready" === kind.kind);
        }
        if (everyResult) {
          everyResult = !conjureChatTurns.isOutsideTurn(tmp22);
          const tmp19Result = conjureChatTurns;
        }
        if (everyResult) {
          everyResult = !conjureChatTurns.turnSettled(tmp22);
          const tmp19Result2 = conjureChatTurns;
        }
        if (everyResult) {
          c3 = sum;
        }
        obj5 = conjureChatTurns;
      }
      const result3 = map.set(
        projectId,
        items2.filter((item, index) => {
          let tmp = index !== num5;
          if (tmp) {
            tmp = index !== c3;
          }
          return tmp;
        }),
      );
      recordThinkingTransition(projectId);
    }
  },
  CONJURE_CHAT_MESSAGE_DISPOSITION: function handleChatMessageDisposition(arg0) {
    ({ projectId, id: require, activeTurnId, disposition } = arg0);
    c2 = undefined;
    value = map9.get(projectId);
    let found;
    if (value != null) {
      found = value.find((id) => id.id === require);
    }
    if (null != value) {
      if (null != found) {
        if ("queued" === disposition) {
          return false;
        } else {
          const found1 = value.filter((item) => item !== found);
          if (0 === found1.length) {
            map9.delete(projectId);
            map10.delete(projectId);
          } else {
            const result = map9.set(projectId, found1);
          }
          let value4 = map.get(projectId);
          if (value4 == null) {
            value4 = [];
          }
          items = [];
          items[HermesBuiltin.arraySpread(value4, 0)] = found;
          const result1 = map.set(projectId, items);
        }
      }
    }
    const value5 = map.get(projectId);
    if (null == value5) {
      return false;
    } else {
      const findIndexResult = value5.findIndex((id) => id.id === require);
      c2 = findIndexResult;
      if (-1 === findIndexResult) {
        return false;
      } else {
        if ("queued" === disposition) {
          const findTurnSegmentResult = conjureChatTurns.findTurnSegment(value5, activeTurnId);
          let turnSettledResult = -1 !== findTurnSegmentResult;
          if (turnSettledResult) {
            turnSettledResult = conjureChatTurns.turnSettled(value5[findTurnSegmentResult]);
            const tmp79Result = conjureChatTurns;
          }
          if (turnSettledResult) {
            turnSettledResult = -1 !== nextTurnPlaceholder(value5, findIndexResult);
          }
          if (turnSettledResult) {
            return false;
          } else {
            const tmp13 = nextTurnPlaceholder(value5, findIndexResult);
            const findOpenTurnResult = conjureChatTurns.findOpenTurn(value5);
            let tmp15 = null != findOpenTurnResult && findOpenTurnResult !== value5[tmp13];
            if (!tmp15) {
              let tmp16 = -1 === tmp13;
              if (tmp16) {
                let hasOpenTurnResult = conjureChatTurns.hasOpenTurn(map.get(projectId));
                if (!hasOpenTurnResult) {
                  hasOpenTurnResult = set1.has(projectId);
                }
                if (!hasOpenTurnResult) {
                  hasOpenTurnResult = map7.has(projectId);
                }
                tmp16 = hasOpenTurnResult;
                const tmp79Result4 = conjureChatTurns;
              }
              tmp15 = tmp16;
            }
            if (tmp15) {
              const items1 = [];
              HermesBuiltin.arraySpread(
                value5.slice(findIndexResult + 1),
                HermesBuiltin.arraySpread(value5.slice(0, findIndexResult), 0),
              );
              const result2 = map.set(projectId, items1);
              let value6 = map9.get(projectId);
              if (value6 == null) {
                value6 = [];
              }
              const items2 = [];
              const obj3 = {};
              const arraySpreadResult = HermesBuiltin.arraySpread(value5.slice(0, findIndexResult), 0);
              const merged = Object.assign(tmp63);
              obj3.disposition = disposition;
              items2[HermesBuiltin.arraySpread(value6, 0)] = obj3;
              const result3 = map9.set(projectId, items2);
              const result4 = map10.set(projectId, activeTurnId);
              const arraySpreadResult14 = HermesBuiltin.arraySpread(value6, 0);
            }
            const tmp79Result3 = conjureChatTurns;
          }
        }
        let found2 = value5;
        if ("steered" === disposition) {
          found2 = value5.filter((in_reply_to, index) => {
            let tmp = index <= c2;
            if (!tmp) {
              tmp = in_reply_to.in_reply_to !== require;
            }
            if (!tmp) {
              tmp = "queued" !== in_reply_to.acknowledges;
            }
            return tmp;
          });
        }
        let arr6 = found2;
        if (found2[findIndexResult].disposition !== disposition) {
          const items3 = [];
          const arraySpreadResult15 = HermesBuiltin.arraySpread(found2.slice(0, findIndexResult), 0);
          const obj4 = {};
          const merged1 = Object.assign(found2[findIndexResult]);
          obj4.disposition = disposition;
          items3[arraySpreadResult15] = obj4;
          HermesBuiltin.arraySpread(found2.slice(findIndexResult + 1), arraySpreadResult15 + 1);
          arr6 = items3;
        }
        let num7 = -1;
        if ("steered" === disposition) {
          num7 = conjureChatTurns.findTurnSegment(arr6, activeTurnId);
        }
        let tmp29 = num7;
        let arr8 = arr6;
        if ("steered" === disposition) {
          tmp29 = num7;
          arr8 = arr6;
          if (-1 === num7) {
            tmp29 = num7;
            arr8 = arr6;
            if (null != activeTurnId) {
              const turnIndex = conjureChatTurns.resolveTurnIndex(arr6, activeTurnId);
              tmp29 = num7;
              arr8 = arr6;
              if (-1 !== turnIndex) {
                tmp29 = num7;
                arr8 = arr6;
                if (turnIndex < findIndexResult) {
                  const obj5 = {};
                  const merged2 = Object.assign(arr6[turnIndex]);
                  obj5.turn_id = activeTurnId;
                  if (0 === obj5.steps.length) {
                    const items4 = [];
                    const arraySpreadResult18 = HermesBuiltin.arraySpread(
                      arr6.slice(turnIndex + 1, findIndexResult + 1),
                      HermesBuiltin.arraySpread(arr6.slice(0, turnIndex), 0),
                    );
                    items4[arraySpreadResult18] = obj5;
                    HermesBuiltin.arraySpread(arr6.slice(findIndexResult + 1), arraySpreadResult18 + 1);
                    const result5 = map.set(projectId, items4);
                    recordThinkingTransition(projectId);
                    const arraySpreadResult17 = HermesBuiltin.arraySpread(arr6.slice(0, turnIndex), 0);
                  } else {
                    const items5 = [];
                    const arraySpreadResult20 = HermesBuiltin.arraySpread(arr6.slice(0, turnIndex), 0);
                    items5[arraySpreadResult20] = obj5;
                    HermesBuiltin.arraySpread(arr6.slice(turnIndex + 1), arraySpreadResult20 + 1);
                    tmp29 = turnIndex;
                    arr8 = items5;
                  }
                }
              }
            }
          }
        }
        if (-1 !== tmp29) {
          if (tmp29 <= findIndexResult) {
            let everyResult = null != tmp89;
            if (everyResult) {
              everyResult = "assistant" === tmp89.role;
            }
            if (everyResult) {
              everyResult = null == tmp89.turn_id;
            }
            if (everyResult) {
              const steps = tmp89.steps;
              everyResult = steps.every((kind) => "preview_ready" === kind.kind);
            }
            if (everyResult) {
              everyResult = !conjureChatTurns.isOutsideTurn(tmp89);
            }
            if (everyResult) {
              everyResult = !conjureChatTurns.turnSettled(tmp89);
            }
            if (everyResult) {
              let sum = findIndexResult + 2;
            } else {
              sum = findIndexResult + 1;
            }
            const items6 = [,];
            const arraySpreadResult22 = HermesBuiltin.arraySpread(arr8.slice(0, tmp29), 0);
            const obj6 = {};
            const merged3 = Object.assign(arr8[tmp29]);
            obj6.continued = true;
            let finished_at = arr8[tmp29].finished_at;
            if (finished_at == null) {
              const _Date = Date;
              finished_at = Date.now();
            }
            obj6.finished_at = finished_at;
            items6[arraySpreadResult22] = obj6;
            const arraySpreadResult23 = HermesBuiltin.arraySpread(
              arr8.slice(tmp29 + 1, findIndexResult + 1),
              arraySpreadResult22 + 1,
            );
            const obj8 = { turnId: activeTurnId };
            items6[arraySpreadResult23] = conjureChatHistory.newMessage("assistant", "", obj8);
            HermesBuiltin.arraySpread(arr8.slice(sum), arraySpreadResult23 + 1);
            const result6 = map.set(projectId, items6);
            recordThinkingTransition(projectId);
          }
        }
        if (arr8 !== value5) {
          const result7 = map.set(projectId, arr8);
        }
        return arr8 !== value5;
      }
    }
  },
  CONJURE_CHAT_SETUP_REQUEST_CANCELED: function handleSetupRequestCanceled(arg0) {
    ({ projectId, id: require } = arg0);
    value = map.get(projectId);
    if (null == value) {
      return false;
    } else {
      const findLastIndexResult = value.findLastIndex((secretRequest) => {
        let tmp = conjureChatTurns.setupRequestId(secretRequest) === closure_1_0;
        if (tmp) {
          let tmp3 = null != secretRequest.secretRequest || null != secretRequest.settingsRequest;
          if (!tmp3) {
            const projectEvent = secretRequest.projectEvent;
            let type;
            if (projectEvent != null) {
              type = projectEvent.type;
            }
            tmp3 = "remixed" === type;
          }
          tmp = tmp3;
        }
        return tmp;
      });
      if (-1 !== findLastIndexResult) {
        if (!value[findLastIndexResult].setupRequestCanceled) {
          const obj2 = {};
          const merged = Object.assign(value[findLastIndexResult]);
          obj2.setupRequestCanceled = true;
          const result = map.set(projectId, conjureChatTurns.replaceAt(value, findLastIndexResult, obj2));
        }
      }
      return false;
    }
  },
  CONJURE_CHAT_MESSAGE_REACTION: function handleChatMessageReaction(arg0) {
    ({ projectId, id: require, reaction } = arg0);
    value = map.get(projectId);
    if (null == value) {
      return false;
    } else {
      const findIndexResult = value.findIndex((role) => {
        let tmp = "user" === role.role;
        if (tmp) {
          tmp = role.id === require;
        }
        return tmp;
      });
      if (-1 !== findIndexResult) {
        if (!obj3.sameAgentReaction(value[findIndexResult].agentReaction, reaction)) {
          const obj2 = {};
          const merged = Object.assign(value[findIndexResult]);
          obj2.agentReaction = reaction;
          const result = map.set(projectId, conjureChatTurns.replaceAt(value, findIndexResult, obj2));
          const tmpResult = conjureChatTurns;
        }
        obj3 = conjureAgentReaction;
      }
      return false;
    }
  },
  CONJURE_CHAT_MESSAGE_CANCELLED: function handleChatMessageCancelled(withdrawn) {
    ({ projectId, id: require } = withdrawn);
    let id;
    value = map9.get(projectId);
    let found;
    if (value != null) {
      found = value.filter((id) => id.id !== require);
    }
    if (null != value && null != found && found.length !== value.length) {
      if (0 === found.length) {
        map9.delete(projectId);
        map10.delete(projectId);
      } else {
        const result = map9.set(projectId, found);
      }
    }
    const value2 = map.get(projectId);
    if (null == value2) {
      return tmp2 && undefined;
    } else {
      let tmp7;
      if (true === withdrawn.withdrawn) {
        tmp7 = value2[value2.findIndex(value2, (id) => id.id === require) + 1];
      }
      id = null;
      if (null != tmp7) {
        id = null;
        if ("assistant" === tmp7.role) {
          id = null;
          if ("" === tmp7.content) {
            id = null;
            if (null == tmp7.turn_id) {
              id = null;
              if (0 === tmp7.steps.length) {
                id = tmp7.id;
              }
            }
          }
        }
      }
      const found1 = value2.filter((id) => {
        let tmp2 = id.id !== require && id.in_reply_to !== tmp;
        if (tmp2) {
          tmp2 = id.id !== id;
        }
        return tmp2;
      });
      if (found1.length === value2.length) {
        return tmp2 && undefined;
      } else {
        const result1 = map.set(projectId, found1);
        if (null != id) {
          recordThinkingTransition(projectId);
        }
      }
    }
  },
  CONJURE_CHAT_SIDE_REPLY: function handleChatSideReply(inReplyTo) {
    ({ projectId, id } = inReplyTo);
    inReplyTo = inReplyTo.inReplyTo;
    ({ content, timestamp, attachments } = inReplyTo);
    value = map.get(projectId);
    if (null == value) {
      return false;
    } else if (value.some((id) => id.id === id)) {
      return false;
    } else {
      const value2 = map9.get(projectId);
      let someResult;
      if (value2 != null) {
        someResult = value2.some((id) => id.id === inReplyTo);
      }
      if (true === someResult) {
        return false;
      } else {
        const obj2 = { ts: timestamp, id, attachments };
        const newMessageResult = id(7980).newMessage("assistant", content, obj2);
        newMessageResult.kind = "side_reply";
        newMessageResult.in_reply_to = inReplyTo;
        const findIndexResult = value.findIndex((id) => id.id === inReplyTo);
        if (-1 !== findIndexResult) {
          const disposition = value[findIndexResult].disposition;
          if (null != disposition) {
            newMessageResult.acknowledges = disposition;
          }
          let tmp7 = tmp6;
          if ("answered" === disposition) {
            let everyResult = null != tmp8 && "assistant" === tmp8.role && null == tmp8.turn_id;
            if (everyResult) {
              const steps = tmp8.steps;
              everyResult = steps.every((kind) => "preview_ready" === kind.kind);
            }
            if (everyResult) {
              everyResult = !id(7978).isOutsideTurn(tmp8);
              const tmp22Result = id(7978);
            }
            if (everyResult) {
              everyResult = !id(7978).turnSettled(tmp8);
              const tmp22Result3 = id(7978);
            }
            tmp7 = everyResult;
          }
          items = [];
          const arraySpreadResult = HermesBuiltin.arraySpread(value.slice(0, findIndexResult + 1), 0);
          items[arraySpreadResult] = newMessageResult;
          if (tmp7) {
            let sum = findIndexResult + 2;
          } else {
            sum = findIndexResult + 1;
          }
          const sum1 = arraySpreadResult + 1;
          HermesBuiltin.arraySpread(value.slice(sum), sum1);
          const findLastIndexResult = items.findLastIndex((role) => {
            let tmp = "assistant" === role.role;
            if (tmp) {
              tmp = !id(dependencyMap[3]).isOutsideTurn(role);
              const obj = id(dependencyMap[3]);
            }
            return tmp;
          });
          if ("answered" === disposition) {
            if (-1 !== findLastIndexResult) {
              if (findLastIndexResult < findIndexResult) {
                if (!tmp22Result4.turnSettled(items[findLastIndexResult])) {
                  items.splice(findIndexResult + 1, 0, _slicedToArray(items.splice(findLastIndexResult, 1), 1)[0]);
                }
                tmp22Result4 = id(7978);
              }
            }
          }
          const result = map.set(projectId, items);
          if (tmp7) {
            recordThinkingTransition(projectId);
          }
        } else {
          const items1 = [];
          items1[HermesBuiltin.arraySpread(value, 0)] = newMessageResult;
          const result1 = map.set(projectId, items1);
        }
        const obj6 = id(7980);
      }
    }
  },
  CONJURE_CHAT_PUBLISH_NOTICE: function handleChatPublishNotice(arg0) {
    ({ projectId, id } = arg0);
    ({ content, timestamp, publishNotice } = arg0);
    value = map.get(projectId);
    if (null == value) {
      return false;
    } else if (value.some((id) => id.id === id)) {
      return false;
    } else {
      const obj3 = { ts: timestamp, id };
      const newMessageResult = id(7980).newMessage("assistant", content, obj3);
      newMessageResult.kind = "publish_notice";
      newMessageResult.publishNotice = publishNotice;
      newMessageResult.finished = true;
      const findLastIndexResult = value.findLastIndex((role) => {
        let tmp = "assistant" === role.role;
        if (tmp) {
          tmp = !id(dependencyMap[3]).isOutsideTurn(role);
          const obj = id(dependencyMap[3]);
        }
        return tmp;
      });
      let turn_id = null;
      if (-1 !== findLastIndexResult) {
        turn_id = null;
        if (!tmpResult.turnSettled(value[findLastIndexResult])) {
          turn_id = value[findLastIndexResult];
        }
        tmpResult = id(7978);
      }
      if (null != turn_id) {
        if (0 !== turn_id.steps.length) {
          items = [, ,];
          const arraySpreadResult = HermesBuiltin.arraySpread(value.slice(0, findLastIndexResult), 0);
          const obj4 = {};
          const merged = Object.assign(turn_id);
          obj4.continued = true;
          let finished_at = turn_id.finished_at;
          if (finished_at == null) {
            const _Date = Date;
            finished_at = Date.now();
          }
          obj4.finished_at = finished_at;
          items[arraySpreadResult] = obj4;
          let arraySpreadResult4 = HermesBuiltin.arraySpread(
            value.slice(findLastIndexResult + 1),
            arraySpreadResult + 1,
          );
          items[arraySpreadResult4] = newMessageResult;
          if (null != turn_id.turn_id) {
            const obj5 = { turnId: null };
            turn_id = turn_id.turn_id;
            obj5.turnId = turn_id;
            let obj6 = obj5;
          } else {
            obj6 = {};
          }
          arraySpreadResult4 = arraySpreadResult4 + 1;
          items[arraySpreadResult4] = id(7980).newMessage("assistant", "", obj6);
          items = map.set(projectId, items);
          const tmpResult2 = id(7980);
        } else {
          const items1 = [,];
          const arraySpreadResult6 = HermesBuiltin.arraySpread(
            value.slice(findLastIndexResult + 1),
            HermesBuiltin.arraySpread(value.slice(0, findLastIndexResult), 0),
          );
          items1[arraySpreadResult6] = newMessageResult;
          items1[arraySpreadResult6 + 1] = turn_id;
          const result = map.set(projectId, items1);
          const arraySpreadResult5 = HermesBuiltin.arraySpread(value.slice(0, findLastIndexResult), 0);
        }
      } else {
        const items2 = [];
        items2[HermesBuiltin.arraySpread(value, 0)] = newMessageResult;
        const result1 = map.set(projectId, items2);
      }
      const obj2 = id(7980);
    }
  },
  CONJURE_CHAT_PROJECT_EVENT: function handleChatProjectEvent(arg0) {
    ({ projectId, event } = arg0);
    value = map.get(projectId);
    if (null == value) {
      return false;
    } else if (value.some((id) => id.id === event.id)) {
      return false;
    } else {
      ({ ts: obj4.ts, id: obj4.id } = event);
      const newMessageResult = conjureChatHistory.newMessage("assistant", "", { ts: null, id: null });
      newMessageResult.kind = "project_event";
      newMessageResult.projectEvent = event;
      newMessageResult.finished = true;
      items = [];
      items[HermesBuiltin.arraySpread(value, 0)] = newMessageResult;
      const result = map.set(projectId, items);
      const obj2 = { ts: null, id: null };
    }
  },
  CONJURE_CHAT_STEP_APPEND: function handleChatStepAppend(turnId) {
    ({ projectId, step } = turnId);
    turnId = turnId.turnId;
    value = map.get(projectId);
    let tmp2 = "preview_ready" !== step.kind;
    if (!tmp2) {
      tmp2 = null != turnId;
    }
    if (!tmp2) {
      let tmp5 = null != value;
      if (tmp5) {
        tmp5 = -1 !== step(7978).resolveTurnIndex(value, undefined);
        let obj2 = step(7978);
      }
      tmp2 = tmp5;
    }
    if (tmp2) {
      patchTurn(projectId, turnId, (steps) => {
        const recordStepResult = conjureStepTimeline.recordStep(steps.steps, step);
        let tmp2 = steps;
        if (recordStepResult !== steps.steps) {
          const obj2 = {};
          const merged = Object.assign(steps);
          obj2.steps = recordStepResult;
          tmp2 = obj2;
        }
        return tmp2;
      });
      const tmp10 = map.get(projectId) !== value;
      if (tmp10) {
        recordThinkingTransition(projectId);
      }
      tmp2 = tmp10;
    }
    return tmp2;
  },
  CONJURE_CHAT_TURN_FINISHED: function handleChatTurnFinished(discardSetupRequest) {
    ({ projectId, summary: require, turnId } = discardSetupRequest);
    discardSetupRequest = discardSetupRequest.discardSetupRequest;
    value = map.get(projectId);
    let tmp = null != value;
    if (tmp) {
      if (!discardSetupRequest) {
        discardSetupRequest = value.some((disposition) => null != disposition.disposition);
      }
      tmp = discardSetupRequest;
    }
    if (tmp) {
      const result = map.set(
        projectId,
        value.map((disposition) => {
          if (discardSetupRequest) {
            if (null != turnId) {
              if (obj.isSegmentOfTurn(disposition, tmp)) {
                const obj2 = {};
                const merged = Object.assign(disposition);
                obj2.secretRequest = undefined;
                obj2.settingsRequest = undefined;
                obj2.awaitingUser = undefined;
                return obj2;
              }
              obj = conjureChatTurns;
            }
          }
          if (null == disposition.disposition) {
            return disposition;
          } else {
            const tmp7 = _objectWithoutProperties(disposition, closure_5);
            let tmp8 = tmp7;
            if ("queued" !== disposition.disposition) {
              const obj3 = {};
              const merged1 = Object.assign(tmp7);
              obj3.handledMidTurn = true;
              tmp8 = obj3;
            }
            return tmp8;
          }
        }),
      );
    }
    patchTurn(projectId, turnId, (content) => {
      const obj = {};
      const merged = Object.assign(content);
      obj.finished = true;
      obj.finished_at = Date.now();
      obj.settledAsIdle = undefined;
      obj.provisionalTodo = undefined;
      if ("" !== content.content) {
        let str = content.content;
      } else {
        str = require;
        if (require == null) {
          str = "";
        }
      }
      obj.content = str;
      return obj;
    });
    if (obj2.hasOpenTurn(map.get(projectId))) {
      let tmp12 = null != turnId;
      if (tmp12) {
        const value4 = map6.get(projectId);
        let turnId1;
        if (value4 != null) {
          turnId1 = value4.turnId;
        }
        tmp12 = turnId1 === turnId;
      }
      if (tmp12) {
        map6.delete(projectId);
      }
    } else {
      map4.delete(projectId);
      set.delete(projectId);
      map6.delete(projectId);
    }
    set1.delete(projectId);
    if (tmp19) {
      const value5 = map.get(projectId);
      if (null != value5) {
        const value6 = map7.get(projectId);
        let turnId2;
        if (value6 != null) {
          turnId2 = value6.turnId;
        }
        if (turnId2 !== turnId) {
          if (map8.get(projectId) !== turnId) {
            const findTurnSegmentResult = require("conjureChatTurns").findTurnSegment(value5, turnId);
            let tmp24 = -1 === findTurnSegmentResult;
            if (!tmp24) {
              tmp24 = !require("conjureChatTurns").turnSettled(value5[findTurnSegmentResult]);
              const tmp4Result2 = require("conjureChatTurns");
            }
            if (!tmp24) {
              let obj3 = { turnId, replayed: false };
              const result1 = map7.set(projectId, obj3);
            }
            const tmp4Result = require("conjureChatTurns");
          }
        }
      }
    }
    recordThinkingTransition(projectId);
    obj2 = require("conjureChatTurns");
    tmp19 = true === discardSetupRequest.awaitsRelease && null != turnId;
  },
  CONJURE_CHAT_TURN_FINISHING: function handleChatTurnFinishing(arg0) {
    ({ projectId, turnId, replayed } = arg0);
    if (replayed === undefined) {
      replayed = false;
    }
    value = map.get(projectId);
    let flag = false;
    if (null != value) {
      const value2 = map7.get(projectId);
      let turnId1;
      if (value2 != null) {
        turnId1 = value2.turnId;
      }
      flag = false;
      if (turnId1 !== turnId) {
        flag = false;
        if (map8.get(projectId) !== turnId) {
          const findTurnSegmentResult = conjureChatTurns.findTurnSegment(value, turnId);
          let tmp7 = -1 === findTurnSegmentResult;
          if (!tmp7) {
            tmp7 = !conjureChatTurns.turnSettled(value[findTurnSegmentResult]);
            const tmp4Result = conjureChatTurns;
          }
          let flag2 = !tmp7;
          if (!tmp7) {
            const obj3 = { turnId, replayed };
            const result = map7.set(projectId, obj3);
            flag2 = true;
          }
          flag = flag2;
        }
      }
    }
    return flag && undefined;
  },
  CONJURE_CHAT_TURN_RELEASED: function handleChatTurnReleased(arg0) {
    ({ projectId, turnId } = arg0);
    const result = map8.set(projectId, turnId);
    value = map7.get(projectId);
    let turnId1;
    if (value != null) {
      turnId1 = value.turnId;
    }
    if (turnId1 !== turnId) {
      return false;
    } else {
      map7.delete(projectId);
      releaseQueued(projectId, { keepTags: true });
      const value2 = map.get(projectId);
      if (null != value2) {
        const replayed = value.replayed;
        let diff = value2.length - 1;
        let flag = false;
        if (0 <= diff) {
          let str = value2[diff];
          while ("user" !== str.role) {
            let obj2 = conjureChatTurns;
            flag = false;
            if (obj2.isOutsideTurn(str)) {
              diff = diff - 1;
              flag = false;
            }
          }
          if (null != str.disposition) {
            str = "queued";
            let tmp8 = "queued" === str.disposition;
          } else {
            tmp8 = !replayed;
            if (!replayed) {
              tmp8 = true !== `queued`.handledMidTurn;
            }
            if (tmp8) {
              tmp8 = !conjureAgentHiddenMessages.isConjureAgentHiddenMessage(str.content);
            }
          }
        }
        let mapped = value2;
        if (value2.some((disposition) => "queued" === disposition.disposition)) {
          mapped = value2.map((disposition) => {
            if ("queued" !== disposition.disposition) {
              return disposition;
            } else {
              disposition = disposition.disposition;
              return _objectWithoutProperties(disposition, closure_1_4);
            }
          });
        }
        if (flag) {
          mapped.push(conjureChatHistory.newMessage("assistant", ""));
        }
        if (tmp15) {
          let tmp16 = mapped;
          if (mapped === value2) {
            items = [];
            HermesBuiltin.arraySpread(mapped, 0);
            tmp16 = items;
          }
          const result1 = map.set(projectId, tmp16);
          recordThinkingTransition(projectId);
        }
        tmp15 = mapped !== value2 || flag;
      }
    }
  },
  CONJURE_CHAT_INTERRUPTED: function handleChatInterrupted(projectId) {
    projectId = projectId.projectId;
    value = map.get(projectId);
    if (null == value) {
      return false;
    } else {
      const newMessageResult = conjureChatHistory.newMessage("assistant", "");
      newMessageResult.finished = true;
      const _Date = Date;
      newMessageResult.finished_at = Date.now();
      newMessageResult.interrupted = true;
      items = [];
      items[HermesBuiltin.arraySpread(value, 0)] = newMessageResult;
      const result = map.set(projectId, items);
    }
  },
  CONJURE_CHAT_RUNNING_TURN_SET: function handleChatRunningTurnSet(arg0) {
    ({ projectId, turnId } = arg0);
    let value2;
    value = map7.get(projectId);
    if (null != turnId && null != value && value.turnId !== turnId) {
      map7.delete(projectId);
    }
    value2 = map.get(projectId);
    if (null == value2) {
      return tmp2 && undefined;
    } else {
      const mapped = value2.map((settledAsIdle, index) => {
        if (null != turnId) {
          if (true === settledAsIdle.settledAsIdle) {
            if (obj.isSegmentOfTurn(settledAsIdle, turnId)) {
              ({ finished, finished_at, settledAsIdle } = settledAsIdle);
              return _objectWithoutProperties(settledAsIdle, closure_6);
            }
            obj = conjureChatTurns;
          }
        }
        let tmp4 = settledAsIdle;
        if ("assistant" === settledAsIdle.role) {
          tmp4 = settledAsIdle;
          if (!obj6.isOutsideTurn(settledAsIdle)) {
            tmp4 = settledAsIdle;
            if (!obj2.turnSettled(settledAsIdle)) {
              if (null == turnId) {
                let flag2 = false;
                if (null == value2[index].turn_id) {
                  flag2 = false;
                  if (tmp11.steps.length <= 0) {
                    let diff = index - 1;
                    flag2 = false;
                    if (0 <= diff) {
                      flag2 = true;
                      while ("user" !== value2[diff].role) {
                        let obj4 = conjureChatTurns;
                        flag2 = false;
                        if (!obj4.isOutsideTurn(value2[diff])) {
                          break;
                        } else {
                          diff = diff - 1;
                          flag2 = false;
                          if (0 > diff) {
                            break;
                          }
                        }
                      }
                    }
                  }
                }
                tmp4 = settledAsIdle;
                if (!flag2) {
                  const obj5 = {};
                  const merged = Object.assign(settledAsIdle);
                  obj5.finished = true;
                  const _Date = Date;
                  obj5.finished_at = Date.now();
                  obj5.provisionalTodo = undefined;
                  obj5.settledAsIdle = true;
                  tmp4 = obj5;
                }
              } else {
                conjureChatTurns;
                tmp4 = settledAsIdle;
              }
            }
            obj2 = conjureChatTurns;
          }
          obj6 = conjureChatTurns;
        }
        return tmp4;
      });
      if (mapped.every((item, index) => item === value2[index])) {
        return tmp2 && undefined;
      } else {
        const result = map.set(projectId, mapped);
        recordThinkingTransition(projectId);
      }
    }
  },
  CONJURE_CHAT_STOP_REQUESTED: function handleChatStopRequested(projectId) {
    projectId = projectId.projectId;
    value = map.get(projectId);
    let tmp = null != value;
    if (tmp) {
      const someResult = value.some(conjureChatTurns.stoppable);
      if (someResult) {
        const result = map.set(
          projectId,
          value.map((item) => {
            let tmp = item;
            if (obj.stoppable(item)) {
              const obj2 = {};
              const merged = Object.assign(item);
              obj2.stopRequested = true;
              tmp = obj2;
            }
            return tmp;
          }),
        );
      }
      tmp = someResult;
    }
    return tmp;
  },
  CONJURE_CHAT_PROVISIONAL_TODO: function handleChatProvisionalTodo(projectId) {
    projectId = projectId.projectId;
    ({ turnId, text } = projectId);
    value = map.get(projectId);
    let flag = false;
    if (null != value) {
      const findTurnSegmentResult = conjureChatTurns.findTurnSegment(value, turnId);
      let flag2 = -1 !== findTurnSegmentResult;
      if (flag2) {
        const obj3 = {};
        const merged = Object.assign(value[findTurnSegmentResult]);
        obj3.provisionalTodo = text;
        const result = map.set(projectId, conjureChatTurns.replaceAt(value, findTurnSegmentResult, obj3));
        flag2 = true;
        const tmp2Result = conjureChatTurns;
      }
      flag = flag2;
    }
    return flag ? undefined : false;
  },
  CONJURE_CHAT_SOURCE_CHECKPOINT: function handleChatSourceCheckpoint(arg0) {
    ({ projectId, turnId: require, sourceSha: importDefault } = arg0);
    value = map.get(projectId);
    c2 = value;
    if (null == value) {
      return false;
    } else {
      const mapped = value.map((role) => {
        let tmp = role;
        if ("assistant" === role.role) {
          tmp = role;
          if (role.sourceSha !== importDefault) {
            let tmp6 = role;
            if (obj.isSegmentOfTurn(role, closure_1_0)) {
              const obj2 = {};
              const merged = Object.assign(role);
              obj2.sourceSha = tmp2;
              tmp6 = obj2;
            }
            tmp = tmp6;
            obj = conjureChatTurns;
          }
        }
        return tmp;
      });
      if (mapped.every((item, index) => item === _undefined[index])) {
        return false;
      } else {
        const result = map.set(projectId, mapped);
      }
    }
  },
  CONJURE_CHAT_THINKING_SET: function handleChatThinkingSet(arg0) {
    ({ projectId, activity } = arg0);
    if (null == activity) {
      return map4.delete(projectId) && undefined;
    } else {
      value = map4.get(projectId);
      if (null != value) {
        if (activity.session === value.session) {
          if (activity.seq <= value.seq) {
            return false;
          }
        }
      }
      const result = map4.set(projectId, activity);
    }
  },
  CONJURE_CHAT_COMPACTING_SET: function handleChatCompactingSet(arg0) {
    ({ projectId, compacting } = arg0);
    if (compacting === set.has(projectId)) {
      return false;
    } else if (compacting) {
      set.add(projectId);
    } else {
      set.delete(projectId);
    }
  },
  CONJURE_CHAT_RETRY_SET: function handleChatRetrySet(arg0) {
    ({ projectId, retry, turnId, seq } = arg0);
    let deleteResult = map6.get(projectId);
    let tmp2 = null;
    let tmp3 = null != deleteResult && deleteResult.turnId === turnId;
    let seq1;
    if (tmp3) {
      seq1 = deleteResult.seq;
    }
    if (tmp2 != seq && tmp2 != seq1 && seq <= seq1) {
      return !tmp5;
    } else if (tmp2 == retry) {
      tmp2 = tmp2 == deleteResult || !tmp3;
      tmp3 = !tmp2;
      if (!tmp2) {
        deleteResult = map6.delete(projectId);
      }
    } else if (tmp2 == turnId) {
      const tmp12 = !tmp17;
      if (!tmp17) {
        let tmp13 = !tmp3;
        if (tmp3) {
          tmp13 = tmp2 != seq && tmp2 != seq1;
          const tmp14 = tmp2 != seq && tmp2 != seq1;
        }
        if (!tmp13) {
          tmp13 = deleteResult.attempt !== retry.attempt;
        }
        if (tmp13) {
          const result = map6.set(projectId, retry);
        }
      }
    } else {
      let tmp6 = map;
      let turnSettled = map.get;
      const turnSettledResult = turnSettled(projectId);
      let flag = false;
      if (tmp2 != turnSettledResult) {
        tmp6 = require;
        turnSettled = dependencyMap;
        let findTurnSegmentResult = conjureChatTurns.findTurnSegment(turnSettledResult, turnId);
        if (-1 === findTurnSegmentResult) {
          const findOpenTurnResult = tmp6(7978).findOpenTurn(turnSettledResult);
          let tmp10 = tmp2 != findOpenTurnResult && tmp2 == findOpenTurnResult.turn_id;
          if (tmp10) {
            const id = findOpenTurnResult.id;
            tmp10 = !id.startsWith(tmp6(7980).TURN_ENTRY_PREFIX);
          }
          flag = tmp10;
          const tmp6Result = tmp6(7978);
        }
      }
      tmp6 = tmp6(7978);
      turnSettled = tmp6.turnSettled;
      findTurnSegmentResult = turnSettled(turnSettledResult[findTurnSegmentResult]);
      flag = !findTurnSegmentResult;
    }
  },
  CONJURE_CHAT_SAVING_SET: function handleChatSavingSet(arg0) {
    ({ projectId, saving } = arg0);
    if (saving === set1.has(projectId)) {
      return false;
    } else if (saving) {
      set1.add(projectId);
    } else {
      set1.delete(projectId);
    }
  },
  CONJURE_CHAT_USAGE_SET: function handleChatUsageSet(projectId) {
    const result = map3.set(projectId.projectId, projectId.project);
  },
  CONJURE_CHAT_TURN_PATCH: function handleChatTurnPatch(turnId) {
    ({ projectId, patch: require } = turnId);
    patchTurn(projectId, turnId.turnId, (arg0) => {
      const obj = {};
      const merged = Object.assign(arg0);
      const merged1 = Object.assign(secretRequest);
      if (!tmp4) {
        ({ secretRequest: obj.secretRequest, settingsRequest: obj.settingsRequest } = secretRequest);
        obj.setupRequestCanceled = undefined;
      }
      if ("todos" in secretRequest) {
        obj.provisionalTodo = undefined;
      }
      return obj;
    });
    recordThinkingTransition(projectId);
  },
  CONJURE_CHAT_CONN_STATE: function handleChatConnState(arg0) {
    ({ projectId, connState } = arg0);
    if ("connecting" === connState) {
      return map6.delete(projectId) && undefined;
    } else {
      if ("closed" !== connState) {
        if ("failed" !== connState) {
          return false;
        }
      }
      const tmp2 = releaseQueued(projectId);
      const deleteResult = set.delete(projectId);
      const deleteResult1 = map6.delete(projectId);
      const deleteResult2 = set1.delete(projectId);
      let deleteResult4 = map4.delete(projectId);
      value = map.get(projectId);
      if (null != value) {
        if (
          value.some((role) => {
            let tmp = "assistant" === role.role;
            if (tmp) {
              tmp = !conjureChatTurns.turnSettled(role);
            }
            return tmp;
          })
        ) {
          const result = map.set(
            projectId,
            value.map((disposition) => {
              if (null != disposition.disposition) {
                disposition = disposition.disposition;
                return _objectWithoutProperties(disposition, closure_1_7);
              } else {
                let tmp7 = disposition;
                if ("assistant" === disposition.role) {
                  tmp7 = disposition;
                  if (!obj3.turnSettled(disposition)) {
                    const obj = {};
                    const merged = Object.assign(disposition);
                    obj.provisionalTodo = undefined;
                    items = [];
                    const obj2 = { type: "step", kind: "terminal_error", message: null };
                    const intl = util.intl;
                    obj2.message = intl.string(_modDef4499.lmiuFX);
                    items[HermesBuiltin.arraySpread(disposition.steps, 0)] = obj2;
                    obj.steps = items;
                    tmp7 = obj;
                    const arraySpreadResult = HermesBuiltin.arraySpread(disposition.steps, 0);
                  }
                  obj3 = conjureChatTurns;
                }
                return tmp7;
              }
            }),
          );
          recordThinkingTransition(projectId);
        }
      }
      if (!deleteResult4) {
        deleteResult4 = deleteResult;
      }
      if (!deleteResult4) {
        deleteResult4 = deleteResult1;
      }
      if (!deleteResult4) {
        deleteResult4 = deleteResult2;
      }
      if (!deleteResult4) {
        deleteResult4 = deleteResult3;
      }
      if (!deleteResult4) {
        deleteResult4 = tmp2;
      }
      return deleteResult4 && undefined;
    }
  },
  CONJURE_TURN_NOTIFICATION: handleTurnSummary,
  CONJURE_TURN_SETTLED: handleTurnSummary,
  CONJURE_PROJECT_CREATE_SUCCESS: function handleProjectCreateSuccess(project) {
    project = project.project;
    if (map11.has(project.id)) {
      return false;
    } else {
      const result = map11.set(project.id, null);
    }
  },
  CONJURE_PROJECT_DELETE_SUCCESS: function handleProjectDeleteSuccess(projectId) {
    if (!purgeProject(projectId.projectId)) {
      return false;
    }
  },
  CONJURE_PROJECTS_FETCH_SUCCESS: function handleProjectsFetchSuccess() {
    items = [...map.keys(), ...map11.keys(), ...map1.keys(), ...map2.keys(), ...map3.keys(), ...map5.keys()];
    let flag = false;
    const iter = new Set(items)[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp3 = nextResult;
      let tmp5 = null == ConjureProjectStore.getProject(nextResult);
      if (tmp5) {
        tmp5 = purgeProject(tmp3);
      }
      if (tmp5) {
        flag = true;
      }
      continue;
    }
    return flag ? undefined : false;
  },
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/chat/ConjureChatStore.tsx");

export default conjureChatStore;
export function getOlderHistoryCursor(arg0) {
  value = map11.get(arg0);
  if (value == null) {
    value = null;
  }
  return value;
}
