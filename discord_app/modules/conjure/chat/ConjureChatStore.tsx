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
import conjurePendingCreateId from "../create/conjurePendingCreateId.tsx";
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
function withoutQueuedRows(value2, set) {
  const found = value2.filter((id) => {
    let hasItem = set.has(id.id);
    if (!hasItem) {
      let hasItem1 = "queued" === id.acknowledges;
      if (hasItem1) {
        hasItem1 = null != id.in_reply_to;
      }
      if (hasItem1) {
        hasItem1 = set.has(id.in_reply_to);
      }
      hasItem = hasItem1;
    }
    return !hasItem;
  });
  items = [];
  let num = 0;
  if (0 < found.length) {
    do {
      let tmp = found[num];
      let tmp3 = num;
      if (null != tmp.turn_id) {
        tmp3 = num;
        if (true === found[num].continued) {
          let tmp4 = found[num + 1];
          let turn_id;
          if (tmp4 != null) {
            turn_id = tmp4.turn_id;
          }
          let tmp6 = num;
          tmp3 = num;
          if (turn_id === tmp.turn_id) {
            let sum = tmp6 + 1;
            tmp3 = sum;
            while (null != tmp.turn_id) {
              tmp3 = sum;
              if (true !== found[sum].continued) {
                break;
              } else {
                let tmp8 = found[sum + 1];
                let turn_id1;
                if (tmp8 != null) {
                  turn_id1 = tmp8.turn_id;
                }
                tmp6 = sum;
                tmp3 = sum;
                if (turn_id1 !== tmp.turn_id) {
                  break;
                }
              }
            }
          }
        }
      }
      if (num === tmp3) {
        let arr = items.push(tmp);
      } else {
        let obj = conjureStepTimeline;
        let substr = found.slice(num, tmp3 + 1);
        let obj2 = {};
        let replayTimelineResult = obj.replayTimeline(substr.flatMap((steps) => steps.steps));
        let merged = Object.assign(found[tmp3]);
        obj2.created_at = tmp.created_at;
        obj2.steps = replayTimelineResult;
        let arr2 = items.push(obj2);
      }
      num = tmp3 + 1;
    } while (num < found.length);
  }
  return items;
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
    const _Set = Set;
    set = new Set(value.map((id) => id.id));
    const arr3 = withoutQueuedRows(value2, set);
    if (null == at) {
      const findLastIndexResult = arr3.findLastIndex((role) => {
        let tmp = "assistant" !== role.role;
        if (!tmp) {
          tmp = !conjureChatTurns.isOutsideTurn(role);
        }
        return tmp;
      });
      let num4 = -1;
      if (-1 !== findLastIndexResult) {
        let everyResult = null != tmp25;
        if (everyResult) {
          everyResult = "assistant" === tmp25.role;
        }
        if (everyResult) {
          everyResult = null == tmp25.turn_id;
        }
        if (everyResult) {
          const steps = tmp25.steps;
          everyResult = steps.every((kind) => "preview_ready" === kind.kind);
        }
        if (everyResult) {
          everyResult = !conjureChatTurns.isOutsideTurn(tmp25);
        }
        if (everyResult) {
          everyResult = !conjureChatTurns.turnSettled(tmp25);
        }
        num4 = -1;
        if (everyResult) {
          num4 = findLastIndexResult;
        }
      }
      let num2 = num4;
    } else {
      num2 = -1;
      if (-1 !== at) {
        num2 = arr3.indexOf(value2[at]);
      }
    }
    if (-1 === num2) {
      num2 = arr3.length;
    }
    let mapped = value;
    if (!keepTags) {
      mapped = value.map(withoutDisposition);
    }
    items = [];
    HermesBuiltin.arraySpread(
      arr3.slice(num2),
      HermesBuiltin.arraySpread(mapped, HermesBuiltin.arraySpread(arr3.slice(0, num2), 0)),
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
            let obj2 = map(7986);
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
function isUnclaimedPlaceholder(role) {
  let everyResult = null != role;
  if (everyResult) {
    everyResult = "assistant" === role.role;
  }
  if (everyResult) {
    everyResult = null == role.turn_id;
  }
  if (everyResult) {
    const steps = role.steps;
    everyResult = steps.every((kind) => "preview_ready" === kind.kind);
  }
  if (everyResult) {
    everyResult = !conjureChatTurns.isOutsideTurn(role);
  }
  if (everyResult) {
    everyResult = !conjureChatTurns.turnSettled(role);
  }
  return everyResult;
}
function nextTurnPlaceholder(value4, findIndexResult) {
  let tmp = findIndexResult;
  if (findIndexResult + 1 < value4.length) {
    let tmp4 = findIndexResult;
    if ("user" !== value4[findIndexResult + 1].role) {
      tmp4 = findIndexResult;
      if (!obj.isOutsideTurn(value4[findIndexResult + 1])) {
        tmp4 = findIndexResult;
        tmp = findIndexResult;
      }
      obj = conjureChatTurns;
    }
    const sum = tmp4 + 1;
    tmp = sum;
    while (sum + 1 < value4.length) {
      tmp4 = sum;
      if ("user" === value4[sum + 1].role) {
        continue;
      } else {
        let obj2 = conjureChatTurns;
        tmp4 = sum;
        if (obj2.isOutsideTurn(value4[sum + 1])) {
          continue;
        } else {
          let flag2 = true;
          tmp4 = sum;
          tmp = sum;
          if (true !== value4[sum + 1].continued) {
            break;
          }
        }
        continue;
      }
      continue;
    }
  }
  const sum1 = tmp + 1;
  let everyResult = null != tmp9;
  if (everyResult) {
    everyResult = "assistant" === tmp9.role;
  }
  if (everyResult) {
    everyResult = null == tmp9.turn_id;
  }
  if (everyResult) {
    const steps = tmp9.steps;
    everyResult = steps.every((kind) => "preview_ready" === kind.kind);
  }
  if (everyResult) {
    everyResult = !conjureChatTurns.isOutsideTurn(tmp9);
  }
  if (everyResult) {
    everyResult = !conjureChatTurns.turnSettled(tmp9);
  }
  let num = -1;
  if (everyResult) {
    num = sum1;
  }
  return num;
}
function splitTurn(arr10) {
  const obj = {};
  const merged = Object.assign(arr10);
  obj.continued = true;
  let finished_at = arr10.finished_at;
  if (finished_at == null) {
    const _Date = Date;
    finished_at = Date.now();
  }
  obj.finished_at = finished_at;
  const newMessageResult = conjureChatHistory.newMessage("assistant", "", { turnId: arr10.turn_id });
  const steps = arr10.steps;
  const findLastResult = steps.findLast((kind) => {
    let tmp = "assistant_delta" === kind.kind;
    if (tmp) {
      tmp = null == kind.task_id;
    }
    return tmp;
  });
  require = findLastResult;
  let kind;
  if (findLastResult != null) {
    kind = findLastResult.kind;
  }
  if (!tmp6) {
    const steps1 = arr10.steps;
    obj.steps = steps1.filter((kind) => {
      let tmp = "assistant_delta" !== kind.kind;
      if (!tmp) {
        tmp = null != kind.task_id;
      }
      if (!tmp) {
        tmp = kind.segment !== findLastResult.segment;
      }
      return tmp;
    });
    items = [findLastResult];
    newMessageResult.steps = items;
  }
  const items1 = [obj, newMessageResult];
  return items1;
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
let set1 = new Set();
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
prototype["isThinking"] = function isThinking(c0) {
  return conjureChatTurns.hasOpenTurn(map.get(c0));
};
prototype["hasLoadedHistory"] = function hasLoadedHistory(c0) {
  return map11.has(c0);
};
prototype["isHistoryUnavailable"] = function isHistoryUnavailable(c0) {
  return set2.has(c0);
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
prototype["getProjectUsage"] = function getProjectUsage(c0) {
  value = map3.get(c0);
  if (value == null) {
    value = null;
  }
  return value;
};
prototype["getThinkingActivity"] = function getThinkingActivity(c0) {
  value = map4.get(c0);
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
prototype["isCompacting"] = function isCompacting(c0) {
  return set.has(c0);
};
prototype["getModelRetry"] = function getModelRetry(c0) {
  value = map6.get(c0);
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
let set2 = new Set();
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
    ({ projectId, entries, cursor, degraded, preserveOptimisticIds } = arg0);
    set1 = undefined;
    c1 = undefined;
    let num3;
    set2 = undefined;
    let items5 = map.get(projectId);
    if (items5 == null) {
      items5 = [];
    }
    let value2 = map11.get(projectId);
    items = items5;
    if (!map11.has(projectId)) {
      items = [];
    }
    set = null;
    if (null != preserveOptimisticIds) {
      set = null;
      if (preserveOptimisticIds.length > 0) {
        const _Set = Set;
        set = new Set(preserveOptimisticIds);
      }
    }
    const items1 = [];
    let tmp7 = null;
    if (null != set) {
      const iter = items5[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let tmp12 = nextResult;
        if (set.has(nextResult.id)) {
          let arr = items1.push(tmp12);
        } else {
          let tmp13 = items1.length > 0;
          if (tmp13) {
            tmp13 = null == tmp7;
          }
          if (tmp13) {
            tmp13 = isUnclaimedPlaceholder(tmp12);
          }
          if (tmp13) {
            tmp7 = nextResult;
          }
        }
        continue;
      }
    }
    let tmp19 = cursor;
    if (cursor == null) {
      tmp19 = null;
    }
    const result = map11.set(projectId, tmp19);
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
    set1 = new Set();
    const found = entries.filter((id) => {
      let tmp = null == id.id;
      if (!tmp) {
        const hasItem = set1.has(id.id);
        let flag = !hasItem;
        if (!hasItem) {
          set1.add(id.id);
          flag = true;
        }
        tmp = flag;
      }
      return tmp;
    });
    const messagesFromHistoryResult = set1(num3[5]).messagesFromHistory(found);
    c1 = messagesFromHistoryResult;
    num3 = -1;
    if (null != cursor) {
      num3 = -1;
      if (true !== degraded) {
        num3 = messagesFromHistoryResult.findIndex((id) => null != id.id);
      }
    }
    let num4 = -1;
    if (-1 !== num3) {
      num4 = items.findIndex((id) => id.id === _undefined[num3].id);
    }
    if (-1 !== num4) {
      if (value2 == null) {
        value2 = null;
      }
      const result1 = map11.set(projectId, value2);
    }
    let tmp38 = messagesFromHistoryResult;
    if (-1 !== num4) {
      const items2 = [];
      HermesBuiltin.arraySpread(
        messagesFromHistoryResult.slice(num3),
        HermesBuiltin.arraySpread(items.slice(0, num4), 0),
      );
      tmp38 = items2;
      const arraySpreadResult = HermesBuiltin.arraySpread(items.slice(0, num4), 0);
    }
    const tmp37Result = applyAgentReactions(tmp38);
    if (items1.length > 0) {
      const _Set2 = Set;
      set2 = new Set(tmp37Result.map((id) => id.id));
      const found1 = items1.filter((id) => !set2.has(id.id));
      if (found1.length > 0) {
        const findIndexResult = found1.findIndex(
          (content) => !set1(num3[8]).isConjureAgentHiddenMessage(content.content),
        );
        if (!tmp34Result.hasOpenTurn(tmp37Result)) {
          if (-1 !== findIndexResult) {
            let newMessageResult = tmp7;
            if (tmp7 == null) {
              const obj3 = { ts: null };
              const _Date = Date;
              const date = new Date(found1[findIndexResult].created_at);
              obj3.ts = date.toISOString();
              newMessageResult = tmp34(tmp35[5]).newMessage("assistant", "", obj3);
              const tmp34Result2 = tmp34(tmp35[5]);
            }
            const items3 = [];
            const arraySpreadResult8 = HermesBuiltin.arraySpread(
              found1.slice(0, findIndexResult + 1),
              HermesBuiltin.arraySpread(tmp37Result, 0),
            );
            items3[arraySpreadResult8] = newMessageResult;
            HermesBuiltin.arraySpread(found1.slice(findIndexResult + 1), arraySpreadResult8 + 1);
            const result2 = map.set(projectId, items3);
            const arraySpreadResult7 = HermesBuiltin.arraySpread(tmp37Result, 0);
          }
        }
        const items4 = [];
        HermesBuiltin.arraySpread(found1, HermesBuiltin.arraySpread(tmp37Result, 0));
        const result3 = map.set(projectId, items4);
        tmp34Result = tmp34(tmp35[3]);
      } else {
        const result4 = map.set(projectId, tmp37Result);
      }
    } else {
      const result5 = map.set(projectId, tmp37Result);
    }
    recordThinkingTransition(projectId);
    const obj2 = set1(num3[5]);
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
    const timestamp = optimisticId.timestamp;
    let num5;
    c3 = undefined;
    ({ userId, inReplyTo, attachments } = optimisticId);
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
            const obj3 = { ts: timestamp };
            mapped.push(conjureChatHistory.newMessage("assistant", "", obj3));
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
        while (obj6.isOutsideTurn(items2[sum])) {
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
        obj6 = conjureChatTurns;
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
    ({ projectId, id } = arg0);
    ({ activeTurnId, disposition, queueReply } = arg0);
    let sum2;
    value = map9.get(projectId);
    let found;
    if (value != null) {
      found = value.find((id) => id.id === id);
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
          let value3 = map.get(projectId);
          if (value3 == null) {
            value3 = [];
          }
          let tmp6 = found;
          if ("received" === disposition) {
            const obj3 = {};
            const merged = Object.assign(found);
            const _Date = Date;
            obj3.created_at = Date.now();
            tmp6 = obj3;
          }
          const _Set = Set;
          items = [id];
          set = new Set(items);
          const items1 = [];
          items1[HermesBuiltin.arraySpread(withoutQueuedRows(value3, set), 0)] = tmp6;
          const result1 = map.set(projectId, items1);
        }
      }
    }
    const value4 = map.get(projectId);
    if (null == value4) {
      return false;
    } else {
      const findIndexResult = value4.findIndex((id) => id.id === id);
      sum2 = findIndexResult;
      if (-1 === findIndexResult) {
        return false;
      } else {
        let tmp35 = "queued" === disposition;
        if (tmp35) {
          const findTurnSegmentResult = conjureChatTurns.findTurnSegment(value4, activeTurnId);
          let turnSettledResult = -1 !== findTurnSegmentResult;
          if (turnSettledResult) {
            turnSettledResult = conjureChatTurns.turnSettled(value4[findTurnSegmentResult]);
            const tmp20Result = conjureChatTurns;
          }
          if (turnSettledResult) {
            turnSettledResult = -1 !== nextTurnPlaceholder(value4, findIndexResult);
          }
          if (turnSettledResult) {
            return false;
          }
        }
        if (tmp35) {
          const tmp26 = nextTurnPlaceholder(value4, findIndexResult);
          const findOpenTurnResult = conjureChatTurns.findOpenTurn(value4);
          let tmp30 = null != findOpenTurnResult && findOpenTurnResult !== value4[tmp26];
          if (!tmp30) {
            let tmp31 = -1 === tmp26;
            if (tmp31) {
              let hasOpenTurnResult = conjureChatTurns.hasOpenTurn(map.get(projectId));
              if (!hasOpenTurnResult) {
                hasOpenTurnResult = set1.has(projectId);
              }
              if (!hasOpenTurnResult) {
                hasOpenTurnResult = map7.has(projectId);
              }
              tmp31 = hasOpenTurnResult;
              const tmp27Result = conjureChatTurns;
            }
            tmp30 = tmp31;
          }
          tmp35 = tmp30;
        }
        if (tmp35) {
          let items2 = value;
          if (value == null) {
            items2 = [];
          }
          const items3 = [];
          const obj6 = {};
          const merged1 = Object.assign(tmp36);
          obj6.disposition = disposition;
          items3[HermesBuiltin.arraySpread(items2, 0)] = obj6;
          const result2 = map9.set(projectId, items3);
          const result3 = map10.set(projectId, activeTurnId);
          if (null == queueReply) {
            const _Set2 = Set;
            const items4 = [id];
            set1 = new Set(items4);
            const result4 = map.set(projectId, withoutQueuedRows(value4, set1));
          }
          const arraySpreadResult = HermesBuiltin.arraySpread(items2, 0);
        }
        let found2 = value4;
        if ("steered" === disposition) {
          found2 = value4.filter((in_reply_to, index) => {
            let tmp = index <= sum2;
            if (!tmp) {
              tmp = in_reply_to.in_reply_to !== id;
            }
            if (!tmp) {
              tmp = "queued" !== in_reply_to.acknowledges;
            }
            return tmp;
          });
        }
        if (tmp35) {
          tmp35 = null != queueReply;
        }
        if (tmp35) {
          const obj8 = { id: null, inReplyTo: null };
          const _HermesInternal = HermesInternal;
          obj8.id = "queue:" + id;
          obj8.inReplyTo = id;
          const newMessageResult = conjureChatHistory.newMessage("assistant", queueReply, obj8);
          newMessageResult.kind = "side_reply";
          newMessageResult.acknowledges = "queued";
          newMessageResult.finished = true;
          let tmp54 = tmp53;
          if (null != found2[findIndexResult].disposition) {
            const disposition2 = tmp53.disposition;
            tmp54 = _objectWithoutProperties(tmp53, closure_3);
          }
          const replaceAtResult = conjureChatTurns.replaceAt(found2, findIndexResult, tmp54);
          let tmp57 = findIndexResult;
          if (findIndexResult + 1 < replaceAtResult.length) {
            let tmp58 = findIndexResult;
            if ("user" !== replaceAtResult[findIndexResult + 1].role) {
              tmp58 = findIndexResult;
              if (!tmp49Result.isOutsideTurn(replaceAtResult[findIndexResult + 1])) {
                tmp58 = findIndexResult;
                tmp57 = findIndexResult;
              }
              tmp49Result = conjureChatTurns;
            }
            const sum = tmp58 + 1;
            tmp57 = sum;
            while (sum + 1 < replaceAtResult.length) {
              tmp58 = sum;
              if ("user" === replaceAtResult[sum + 1].role) {
                continue;
              } else {
                let obj14 = conjureChatTurns;
                tmp58 = sum;
                if (obj14.isOutsideTurn(replaceAtResult[sum + 1])) {
                  continue;
                } else {
                  tmp58 = sum;
                  tmp57 = sum;
                  if (true !== replaceAtResult[sum + 1].continued) {
                    break;
                  }
                }
                continue;
              }
              continue;
            }
          }
          const sum1 = tmp57 + 1;
          sum2 = sum1;
          replaceAtResult.splice(sum1, 0, newMessageResult);
          let replaceAtResult1 = replaceAtResult;
          let tmp48 = sum1;
        } else {
          replaceAtResult1 = found2;
          tmp48 = findIndexResult;
          if (found2[findIndexResult].disposition !== disposition) {
            const obj9 = {};
            const merged2 = Object.assign(found2[findIndexResult]);
            obj9.disposition = disposition;
            replaceAtResult1 = conjureChatTurns.replaceAt(found2, findIndexResult, obj9);
            tmp48 = findIndexResult;
          }
        }
        let tmp65 = tmp48;
        if ("answered" === disposition) {
          let tmp66 = tmp48;
          if (tmp48 + 1 < replaceAtResult1.length) {
            let tmp69 = tmp48;
            if ("user" !== replaceAtResult1[tmp48 + 1].role) {
              tmp69 = tmp48;
              if (!obj15.isOutsideTurn(replaceAtResult1[tmp48 + 1])) {
                tmp69 = tmp48;
                tmp66 = tmp48;
              }
              obj15 = conjureChatTurns;
            }
            sum2 = tmp69 + 1;
            tmp66 = sum2;
            while (sum2 + 1 < replaceAtResult1.length) {
              tmp69 = sum2;
              if ("user" === replaceAtResult1[sum2 + 1].role) {
                continue;
              } else {
                let obj16 = conjureChatTurns;
                tmp69 = sum2;
                if (obj16.isOutsideTurn(replaceAtResult1[sum2 + 1])) {
                  continue;
                } else {
                  let flag3 = true;
                  tmp69 = sum2;
                  tmp66 = sum2;
                  if (true !== replaceAtResult1[sum2 + 1].continued) {
                    break;
                  }
                }
                continue;
              }
              continue;
            }
          }
          sum2 = tmp66;
          tmp65 = tmp66;
        }
        let num9 = -1;
        if ("received" === disposition || "steered" === disposition || "answered" === disposition || tmp35) {
          num9 = conjureChatTurns.findTurnSegment(replaceAtResult1, activeTurnId);
        }
        let tmp76 = num9;
        let arr10 = replaceAtResult1;
        if ("received" === disposition || "steered" === disposition || "answered" === disposition || tmp35) {
          tmp76 = num9;
          arr10 = replaceAtResult1;
          if (-1 === num9) {
            tmp76 = num9;
            arr10 = replaceAtResult1;
            if (null != activeTurnId) {
              const turnIndex = conjureChatTurns.resolveTurnIndex(replaceAtResult1, activeTurnId);
              tmp76 = num9;
              arr10 = replaceAtResult1;
              if (-1 !== turnIndex) {
                tmp76 = num9;
                arr10 = replaceAtResult1;
                if (turnIndex < tmp65) {
                  const obj11 = {};
                  const merged3 = Object.assign(replaceAtResult1[turnIndex]);
                  obj11.turn_id = activeTurnId;
                  if (0 === obj11.steps.length) {
                    const items5 = [];
                    const arraySpreadResult10 = HermesBuiltin.arraySpread(
                      replaceAtResult1.slice(turnIndex + 1, tmp65 + 1),
                      HermesBuiltin.arraySpread(replaceAtResult1.slice(0, turnIndex), 0),
                    );
                    items5[arraySpreadResult10] = obj11;
                    HermesBuiltin.arraySpread(replaceAtResult1.slice(tmp65 + 1), arraySpreadResult10 + 1);
                    const result5 = map.set(projectId, items5);
                    recordThinkingTransition(projectId);
                    const arraySpreadResult9 = HermesBuiltin.arraySpread(replaceAtResult1.slice(0, turnIndex), 0);
                  } else {
                    const items6 = [];
                    const arraySpreadResult12 = HermesBuiltin.arraySpread(replaceAtResult1.slice(0, turnIndex), 0);
                    items6[arraySpreadResult12] = obj11;
                    HermesBuiltin.arraySpread(replaceAtResult1.slice(turnIndex + 1), arraySpreadResult12 + 1);
                    tmp76 = turnIndex;
                    arr10 = items6;
                  }
                }
              }
            }
          }
        }
        if (-1 !== tmp76) {
          if (tmp76 <= tmp65) {
            if ("steered" !== disposition) {
              conjureChatTurns;
            }
            let everyResult = null != tmp81;
            if (everyResult) {
              everyResult = "assistant" === tmp81.role;
            }
            if (everyResult) {
              everyResult = null == tmp81.turn_id;
            }
            if (everyResult) {
              const steps = tmp81.steps;
              everyResult = steps.every((kind) => "preview_ready" === kind.kind);
            }
            if (everyResult) {
              everyResult = !conjureChatTurns.isOutsideTurn(tmp81);
            }
            if (everyResult) {
              everyResult = !conjureChatTurns.turnSettled(tmp81);
            }
            if (everyResult) {
              let sum3 = tmp65 + 2;
            } else {
              sum3 = tmp65 + 1;
            }
            [tmp91, tmp92] = splitTurn(arr10[tmp76]);
            const items7 = [,];
            const arraySpreadResult14 = HermesBuiltin.arraySpread(arr10.slice(0, tmp76), 0);
            items7[arraySpreadResult14] = tmp91;
            const arraySpreadResult15 = HermesBuiltin.arraySpread(
              arr10.slice(tmp76 + 1, tmp65 + 1),
              arraySpreadResult14 + 1,
            );
            items7[arraySpreadResult15] = tmp92;
            HermesBuiltin.arraySpread(arr10.slice(sum3), arraySpreadResult15 + 1);
            const result6 = map.set(projectId, items7);
            recordThinkingTransition(projectId);
            const tmp90 = _slicedToArray(splitTurn(arr10[tmp76]), 2);
          }
        }
        if (arr10 !== value4) {
          const result7 = map.set(projectId, arr10);
        }
        return arr10 !== value4;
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
    ({ projectId, id } = withdrawn);
    let id1;
    value = map9.get(projectId);
    let found;
    if (value != null) {
      found = value.filter((id) => id.id !== id);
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
    } else if (tmp2) {
      const _Set = Set;
      items = [id];
      set = new Set(items);
      const result1 = map.set(projectId, withoutQueuedRows(value2, set));
    } else {
      let tmp7;
      if (true === withdrawn.withdrawn) {
        tmp7 = value2[value2.findIndex(value2, (id) => id.id === id) + 1];
      }
      id1 = null;
      if (null != tmp7) {
        id1 = null;
        if ("assistant" === tmp7.role) {
          id1 = null;
          if ("" === tmp7.content) {
            id1 = null;
            if (null == tmp7.turn_id) {
              id1 = null;
              if (0 === tmp7.steps.length) {
                id1 = tmp7.id;
              }
            }
          }
        }
      }
      const found1 = value2.filter((id) => {
        let tmp2 = id.id !== id && id.in_reply_to !== tmp;
        if (tmp2) {
          tmp2 = id.id !== id1;
        }
        return tmp2;
      });
      if (found1.length === value2.length) {
        return false;
      } else {
        const result2 = map.set(projectId, found1);
        if (null != id1) {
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
        const newMessageResult = conjureChatHistory.newMessage("assistant", content, obj2);
        newMessageResult.kind = "side_reply";
        newMessageResult.finished = true;
        newMessageResult.in_reply_to = inReplyTo;
        const findIndexResult = value.findIndex((id) => id.id === inReplyTo);
        if (-1 !== findIndexResult) {
          const disposition = value[findIndexResult].disposition;
          if (null != disposition) {
            newMessageResult.acknowledges = disposition;
          }
          let tmp6 = findIndexResult;
          if (findIndexResult + 1 < value.length) {
            let tmp7 = findIndexResult;
            if ("user" !== value[findIndexResult + 1].role) {
              tmp7 = findIndexResult;
              if (!tmp28Result.isOutsideTurn(value[findIndexResult + 1])) {
                tmp7 = findIndexResult;
                tmp6 = findIndexResult;
              }
              tmp28Result = conjureChatTurns;
            }
            const sum = tmp7 + 1;
            tmp6 = sum;
            while (sum + 1 < value.length) {
              tmp7 = sum;
              if ("user" === value[sum + 1].role) {
                continue;
              } else {
                let obj4 = conjureChatTurns;
                tmp7 = sum;
                if (obj4.isOutsideTurn(value[sum + 1])) {
                  continue;
                } else {
                  tmp7 = sum;
                  tmp6 = sum;
                  if (true !== value[sum + 1].continued) {
                    break;
                  }
                }
                continue;
              }
              continue;
            }
          }
          const sum1 = tmp6 + 1;
          let tmp12 = "answered" === disposition;
          if (tmp12) {
            let everyResult = null != tmp13 && "assistant" === tmp13.role && null == tmp13.turn_id;
            if (everyResult) {
              const steps = tmp13.steps;
              everyResult = steps.every((kind) => "preview_ready" === kind.kind);
            }
            if (everyResult) {
              everyResult = !conjureChatTurns.isOutsideTurn(tmp13);
            }
            if (everyResult) {
              everyResult = !conjureChatTurns.turnSettled(tmp13);
            }
            tmp12 = everyResult;
          }
          items = [];
          const arraySpreadResult = HermesBuiltin.arraySpread(value.slice(0, sum1), 0);
          items[arraySpreadResult] = newMessageResult;
          let sum2 = sum1;
          if (tmp12) {
            sum2 = sum1 + 1;
          }
          const sum3 = arraySpreadResult + 1;
          HermesBuiltin.arraySpread(value.slice(sum2), sum3);
          const result = map.set(projectId, items);
          if (tmp12) {
            recordThinkingTransition(projectId);
          }
        } else {
          const items1 = [];
          items1[HermesBuiltin.arraySpread(value, 0)] = newMessageResult;
          const result1 = map.set(projectId, items1);
        }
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
      const newMessageResult = id(7984).newMessage("assistant", content, obj3);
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
      let tmp5 = null;
      if (-1 !== findLastIndexResult) {
        tmp5 = null;
        if (!tmpResult.turnSettled(value[findLastIndexResult])) {
          tmp5 = value[findLastIndexResult];
        }
        tmpResult = id(7982);
      }
      if (null != tmp5) {
        if (0 !== tmp5.steps.length) {
          [tmp17, tmp18] = splitTurn(tmp5);
          items = [, ,];
          const arraySpreadResult = HermesBuiltin.arraySpread(value.slice(0, findLastIndexResult), 0);
          items[arraySpreadResult] = tmp17;
          const arraySpreadResult4 = HermesBuiltin.arraySpread(
            value.slice(findLastIndexResult + 1),
            arraySpreadResult + 1,
          );
          items[arraySpreadResult4] = newMessageResult;
          items[arraySpreadResult4 + 1] = tmp18;
          const result = map.set(projectId, items);
          const tmp16 = _slicedToArray(splitTurn(tmp5), 2);
        } else {
          const items1 = [,];
          const arraySpreadResult6 = HermesBuiltin.arraySpread(
            value.slice(findLastIndexResult + 1),
            HermesBuiltin.arraySpread(value.slice(0, findLastIndexResult), 0),
          );
          items1[arraySpreadResult6] = newMessageResult;
          items1[arraySpreadResult6 + 1] = tmp5;
          const result1 = map.set(projectId, items1);
          const arraySpreadResult5 = HermesBuiltin.arraySpread(value.slice(0, findLastIndexResult), 0);
        }
      } else {
        const items2 = [];
        items2[HermesBuiltin.arraySpread(value, 0)] = newMessageResult;
        const result2 = map.set(projectId, items2);
      }
      const obj2 = id(7984);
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
        tmp5 = -1 !== step(7982).resolveTurnIndex(value, undefined);
        let obj2 = step(7982);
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
    ({ awaitsRelease, interrupted } = discardSetupRequest);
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
            disposition = disposition.disposition;
            const tmp7 = _objectWithoutProperties(disposition, closure_5);
            let tmp8 = tmp7;
            if ("queued" !== disposition) {
              tmp8 = tmp7;
              if ("received" !== disposition) {
                const obj3 = {};
                const merged1 = Object.assign(tmp7);
                obj3.handledMidTurn = true;
                tmp8 = obj3;
              }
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
        const value5 = map6.get(projectId);
        let turnId1;
        if (value5 != null) {
          turnId1 = value5.turnId;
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
      const value6 = map.get(projectId);
      if (null != value6) {
        const value7 = map7.get(projectId);
        let turnId2;
        if (value7 != null) {
          turnId2 = value7.turnId;
        }
        if (turnId2 !== turnId) {
          if (map8.get(projectId) !== turnId) {
            const findTurnSegmentResult = require("conjureChatTurns").findTurnSegment(value6, turnId);
            let tmp24 = -1 === findTurnSegmentResult;
            if (!tmp24) {
              tmp24 = !require("conjureChatTurns").turnSettled(value6[findTurnSegmentResult]);
              const tmp4Result3 = require("conjureChatTurns");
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
    if (true === interrupted) {
      const value8 = map.get(projectId);
      if (null != value8) {
        const newMessageResult = require("conjureChatHistory").newMessage("assistant", "");
        newMessageResult.finished = true;
        const _Date = Date;
        newMessageResult.finished_at = Date.now();
        newMessageResult.interrupted = true;
        items = [];
        items[HermesBuiltin.arraySpread(value8, 0)] = newMessageResult;
        const result2 = map.set(projectId, items);
        const tmp4Result4 = require("conjureChatHistory");
      }
    }
    recordThinkingTransition(projectId);
    obj2 = require("conjureChatTurns");
    tmp19 = true === awaitsRelease && null != turnId;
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
            let tmp11 = "queued" === str.disposition;
            if (!tmp11) {
              str = "received";
              tmp11 = "received" === str.disposition;
            }
            let tmp8 = tmp11;
          } else {
            tmp8 = !replayed;
            if (!replayed) {
              tmp8 = true !== str.handledMidTurn;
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
        if (tmp14) {
          let tmp15 = mapped;
          if (flag) {
            items = [];
            const arraySpreadResult = HermesBuiltin.arraySpread(mapped, 0);
            items[arraySpreadResult] = conjureChatHistory.newMessage("assistant", "");
            tmp15 = items;
          }
          const result1 = map.set(projectId, tmp15);
          recordThinkingTransition(projectId);
        }
        tmp14 = mapped !== value2 || flag;
      }
    }
  },
  CONJURE_CHAT_INTERRUPTED: function handleChatInterrupted(projectId) {
    projectId = projectId.projectId;
    value = map.get(projectId);
    let flag = false;
    if (null != value) {
      const newMessageResult = conjureChatHistory.newMessage("assistant", "");
      newMessageResult.finished = true;
      const _Date = Date;
      newMessageResult.finished_at = Date.now();
      newMessageResult.interrupted = true;
      items = [];
      items[HermesBuiltin.arraySpread(value, 0)] = newMessageResult;
      const result = map.set(projectId, items);
      flag = true;
    }
    return flag ? undefined : false;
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
          const findOpenTurnResult = tmp6(7982).findOpenTurn(turnSettledResult);
          let tmp10 = tmp2 != findOpenTurnResult && tmp2 == findOpenTurnResult.turn_id;
          if (tmp10) {
            const id = findOpenTurnResult.id;
            tmp10 = !id.startsWith(tmp6(7984).TURN_ENTRY_PREFIX);
          }
          flag = tmp10;
          const tmp6Result = tmp6(7982);
        }
      }
      tmp6 = tmp6(7982);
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
      let obj = conjurePendingCreateId;
      if (!obj.isPendingNativeCreateId(nextResult)) {
        let tmp8 = null == ConjureProjectStore.getProject(tmp3);
        if (tmp8) {
          tmp8 = purgeProject(tmp3);
        }
        if (tmp8) {
          flag = true;
        }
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
