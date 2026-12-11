// discord_app/modules/conjure/server_share/conjureMoveSettling.tsx
import Storage8 from "../../../../discord_common/js/packages/storage/Storage.tsx";
import conjureChatTurns from "../chat/conjureChatTurns.tsx";
import conjureChatHistory from "../chat/conjureChatHistory.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _objectWithoutProperties from "../../../../_runtime/metro/00109__objectWithoutProperties.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ConjureChatStore from "../chat/ConjureChatStore.tsx";

const require = globalThis.__r;

require = fn;
function _toPropertyKey(obj) {
  let StringResult = obj;
  if (typeof obj === "object") {
    StringResult = obj;
    if (obj) {
      const _Symbol = Symbol;
      if (undefined !== obj[Symbol.toPrimitive]) {
        const call = tmp3.call;
        if (typeof call === "unknown") {
          let callResult = tmp3("string");
        } else {
          callResult = call(obj, "string");
        }
        StringResult = callResult;
        if (typeof callResult === "object") {
          const _TypeError = TypeError;
          const typeError = new TypeError("@@toPrimitive must return a primitive value.");
          throw typeError;
        }
      } else {
        const _String = String;
        StringResult = String(obj);
      }
    }
  }
  let text = StringResult;
  if (typeof StringResult !== "symbol") {
    text = `${tmp}`;
  }
  return text;
}
function emit() {
  items = [...set1];
  for (const item10009 of items) {
    let item10009Result = item10009();
    continue;
  }
}
function readStored() {
  const Storage = Storage8.Storage;
  let obj = Storage.get(conjureMoveSettling);
  if (obj == null) {
    obj = {};
  }
  return obj;
}
function writeStored(arg0, arg1) {
  const Storage = Storage8.Storage;
  let obj = Storage.get(conjureMoveSettling);
  if (obj == null) {
    obj = {};
  }
  items = [arg0];
  const tmp4 = _objectWithoutProperties(obj, items.map(_toPropertyKey));
  // // eliminated: always false
  if (0 === Object.keys(tmp4).length) {
    const Storage3 = Storage8.Storage;
    Storage3.remove(conjureMoveSettling);
  } else {
    const Storage2 = Storage8.Storage;
    const result = Storage2.set(conjureMoveSettling, tmp4);
  }
}
function ownsStored(arg0, owner) {
  const Storage = Storage8.Storage;
  let obj = Storage.get(conjureMoveSettling);
  if (obj == null) {
    obj = {};
  }
  owner = undefined;
  if (obj[arg0] != null) {
    owner = tmp.owner;
  }
  return owner === owner.owner;
}
function store(dependencyMap, movedAt) {
  const Storage = Storage8.Storage;
  let obj1 = Storage.get(conjureMoveSettling);
  if (obj1 == null) {
    obj1 = {};
  }
  items = [dependencyMap];
  const tmp4 = _objectWithoutProperties(obj1, items.map(_toPropertyKey));
  tmp4[dependencyMap] = { movedAt: movedAt.movedAt, moved: movedAt.moved, owner: movedAt.owner };
  if (0 === Object.keys(tmp4).length) {
    const Storage3 = Storage8.Storage;
    Storage3.remove(conjureMoveSettling);
  } else {
    const Storage2 = Storage8.Storage;
    const result = Storage2.set(conjureMoveSettling, tmp4);
  }
  const obj = { movedAt: movedAt.movedAt, moved: movedAt.moved, owner: movedAt.owner };
}
function settle(arg0, timers) {
  if (map.get(arg0) === timers) {
    timers = timers.timers;
    const _clearTimeout2 = clearTimeout;
    const item = timers.forEach(clearTimeout);
    timers.timers = [];
    if (null != timers.quietTimer) {
      const _clearTimeout = clearTimeout;
      clearTimeout(timers.quietTimer);
    }
    timers.quietTimer = null;
    map.delete(arg0);
    set.add(arg0);
    const Storage = Storage8.Storage;
    let obj1 = Storage.get(conjureMoveSettling);
    if (obj1 == null) {
      obj1 = {};
    }
    let owner;
    if (obj1[arg0] != null) {
      owner = tmp8.owner;
    }
    if (owner === timers.owner) {
      const Storage4 = Storage8.Storage;
      let value2 = Storage4.get(conjureMoveSettling);
      if (value2 == null) {
        value2 = {};
      }
      items = [arg0];
      const tmp13 = _objectWithoutProperties(value2, items.map(_toPropertyKey));
      const _Object = Object;
      if (0 === Object.keys(tmp13).length) {
        const Storage3 = Storage8.Storage;
        Storage3.remove(conjureMoveSettling);
      } else {
        const Storage2 = Storage8.Storage;
        const result = Storage2.set(conjureMoveSettling, tmp13);
      }
    }
    if (0 === map.size) {
      ConjureChatStore.removeChangeListener(checkTurns);
    }
    emit();
  }
}
let closure_20 = async function _readAppThenSettle(arg0) {
  closure_3 = tmp3;
  closure_2 = tmp19;
  closure_130_0 = closure_0;
  closure_130_1 = closure_1;
  await require("ConjureActionCreators").refreshPreviewApplication(closure_0);
  if (1 === tmp7) {
    c4 = 0;
    closure_131_19(closure_130_0, closure_130_1);
    c6 = 3;
  } else if (arg0 === 1) {
    c6 = 3;
    throw value;
  } else if (arg0 !== 2) {
    c4 = 0;
  }
  return value;
};
function finish(arg0, finishing) {
  closure_0 = arg0;
  closure_1 = finishing;
  if (!tmp) {
    finishing.finishing = true;
    const timers = finishing.timers;
    const _clearTimeout = clearTimeout;
    const item = timers.forEach(clearTimeout);
    finishing.timers = [];
    if (null != finishing.quietTimer) {
      const _clearTimeout2 = clearTimeout;
      clearTimeout(finishing.quietTimer);
    }
    finishing.quietTimer = null;
    const timers1 = finishing.timers;
    const _setTimeout = setTimeout;
    timers1.push(
      setTimeout(() => {
        settle(closure_0, closure_1);
      }, 10000),
    );
    (function readAppThenSettle() {
      const self = this;
      const apply = closure_1_20.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    })(arg0, finishing);
  }
}
function arm(arg0, timers) {
  closure_0 = arg0;
  closure_1 = timers;
  timers = timers.timers;
  const item = timers.forEach(clearTimeout);
  const sum = timers.movedAt + c9;
  items = [
    setTimeout(
      () => {
        if (!tmp3) {
          tmp2.finishing = true;
          const timers = tmp2.timers;
          const _clearTimeout = clearTimeout;
          const item = timers.forEach(clearTimeout);
          tmp2.timers = [];
          if (null != tmp2.quietTimer) {
            const _clearTimeout2 = clearTimeout;
            clearTimeout(tmp2.quietTimer);
          }
          tmp2.quietTimer = null;
          const timers1 = tmp2.timers;
          const _setTimeout = setTimeout;
          timers1.push(
            setTimeout(() => {
              settle(closure_0, closure_1);
            }, 10000),
          );
          (function readAppThenSettle() {
            const self = this;
            const apply = closure_1_20.apply;
            if (typeof apply === "unknown") {
              let applyArgumentsResult = HermesBuiltin.applyArguments(self);
            } else {
              applyArgumentsResult = apply(self, arguments);
            }
            return applyArgumentsResult;
          })(closure_0, tmp2);
        }
      },
      Math.max(0, sum - Date.now()),
    ),
  ];
  timers.timers = items;
  if (null != timers.turnStartBy) {
    const timers1 = timers.timers;
    const _setTimeout = setTimeout;
    const _Math = Math;
    const _Date = Date;
    timers1.push(
      setTimeout(
        () => {
          if (!turnSeen.turnSeen) {
            turnSeen = tmp;
            if (!tmp4) {
              tmp.finishing = true;
              const timers = tmp.timers;
              const _clearTimeout = clearTimeout;
              const item = timers.forEach(clearTimeout);
              tmp.timers = [];
              if (null != tmp.quietTimer) {
                const _clearTimeout2 = clearTimeout;
                clearTimeout(tmp.quietTimer);
              }
              tmp.quietTimer = null;
              const timers1 = tmp.timers;
              const _setTimeout = setTimeout;
              timers1.push(
                setTimeout(() => {
                  settle(closure_0, closure_1);
                }, 10000),
              );
              (function readAppThenSettle() {
                const self = this;
                const apply = closure_1_20.apply;
                if (typeof apply === "unknown") {
                  let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                } else {
                  applyArgumentsResult = apply(self, arguments);
                }
                return applyArgumentsResult;
              })(closure_0, tmp);
            }
            tmp4 = map.get(closure_0) !== tmp || tmp.finishing;
          }
        },
        Math.max(0, timers.turnStartBy - Date.now()),
      ),
    );
  }
}
function turnId(role) {
  let tmp = null;
  if ("assistant" === role.role) {
    tmp = null;
    if (!obj.isOutsideTurn(role)) {
      if (null != role.turn_id) {
        let turn_id = role.turn_id;
      } else {
        const id = role.id;
        turn_id = null;
        if (id.startsWith(conjureChatHistory.TURN_ENTRY_PREFIX)) {
          const id1 = role.id;
          turn_id = id1.slice(conjureChatHistory.TURN_ENTRY_PREFIX.length);
        }
      }
    }
    obj = conjureChatTurns;
  }
  return tmp;
}
function checkTurn(id, replaced) {
  let tmp7;
  _require = id;
  dependencyMap = replaced;
  if (replaced.watching) {
    if (!replaced.finishing) {
      let earlierTurn = replaced.earlierTurn;
      if (earlierTurn) {
        earlierTurn = null != replaced.earlierTurns;
      }
      if (!earlierTurn) {
        if (earlierTurn) {
          replaced.earlierTurn = false;
          replaced.earlierTurns = null;
          replaced.turnSeen = true;
          if (null != replaced.quietTimer) {
            let _clearTimeout = clearTimeout;
            clearTimeout(replaced.quietTimer);
          }
          replaced.quietTimer = null;
        }
        const earlierTurn2 = replaced.earlierTurn;
        if (ConjureChatStore.isThinking(id)) {
          if (!earlierTurn2) {
            replaced.turnSeen = true;
          }
          if (null != replaced.quietTimer) {
            let _clearTimeout3 = clearTimeout;
            clearTimeout(replaced.quietTimer);
          }
          replaced.quietTimer = null;
        } else if (earlierTurn2) {
          const messages = ConjureChatStore.getMessages(id);
          let diff = messages.length - 1;
          let flag5 = false;
          if (0 <= diff) {
            while ("assistant" === messages[diff].role) {
              let obj2 = require("conjureChatTurns");
              if (!obj2.isOutsideTurn(tmp16)) {
                break;
              } else {
                diff = diff - 1;
                flag5 = false;
              }
            }
            flag5 = true === tmp16.settledAsIdle;
          }
          let num6 = 1500;
          if (flag5) {
            num6 = c10;
          }
          if (!tmp21) {
            if (null != replaced.quietTimer) {
              let _clearTimeout2 = clearTimeout;
              clearTimeout(replaced.quietTimer);
            }
            replaced.quietMs = num6;
            let _setTimeout = setTimeout;
            replaced.quietTimer = setTimeout(() => {
              earlierTurn.quietTimer = null;
              if (earlierTurn.earlierTurn) {
                tmp2.earlierTurn = false;
                tmp2.earlierTurns = null;
                const _Date = Date;
                tmp2.turnStartBy = Date.now() + c10;
                closure_0 = tmp;
                earlierTurn = tmp2;
                let timers = tmp2.timers;
                const _clearTimeout3 = clearTimeout;
                let item = timers.forEach(clearTimeout);
                const _setTimeout2 = setTimeout;
                const _Math = Math;
                const _Date2 = Date;
                const sum = tmp2.movedAt + c9;
                items = [
                  setTimeout(
                    () => {
                      if (!tmp3) {
                        tmp2.finishing = true;
                        const timers = tmp2.timers;
                        const _clearTimeout = clearTimeout;
                        const item = timers.forEach(clearTimeout);
                        tmp2.timers = [];
                        if (null != tmp2.quietTimer) {
                          const _clearTimeout2 = clearTimeout;
                          clearTimeout(tmp2.quietTimer);
                        }
                        tmp2.quietTimer = null;
                        const timers1 = tmp2.timers;
                        const _setTimeout = setTimeout;
                        timers1.push(
                          setTimeout(() => {
                            settle(closure_0, closure_1);
                          }, 10000),
                        );
                        (function readAppThenSettle() {
                          const self = this;
                          const apply = closure_1_20.apply;
                          if (typeof apply === "unknown") {
                            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                          } else {
                            applyArgumentsResult = apply(self, arguments);
                          }
                          return applyArgumentsResult;
                        })(closure_0, tmp2);
                      }
                    },
                    Math.max(0, sum - Date.now()),
                  ),
                ];
                tmp2.timers = items;
                if (null != tmp2.turnStartBy) {
                  let timers1 = tmp2.timers;
                  const _setTimeout3 = setTimeout;
                  const _Math2 = Math;
                  const _Date3 = Date;
                  timers1.push(
                    setTimeout(
                      () => {
                        if (!turnSeen.turnSeen) {
                          turnSeen = tmp;
                          if (!tmp4) {
                            tmp.finishing = true;
                            const timers = tmp.timers;
                            const _clearTimeout = clearTimeout;
                            const item = timers.forEach(clearTimeout);
                            tmp.timers = [];
                            if (null != tmp.quietTimer) {
                              const _clearTimeout2 = clearTimeout;
                              clearTimeout(tmp.quietTimer);
                            }
                            tmp.quietTimer = null;
                            const timers1 = tmp.timers;
                            const _setTimeout = setTimeout;
                            timers1.push(
                              setTimeout(() => {
                                settle(closure_0, closure_1);
                              }, 10000),
                            );
                            (function readAppThenSettle() {
                              const self = this;
                              const apply = closure_1_20.apply;
                              if (typeof apply === "unknown") {
                                let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                              } else {
                                applyArgumentsResult = apply(self, arguments);
                              }
                              return applyArgumentsResult;
                            })(closure_0, tmp);
                          }
                          tmp4 = map.get(closure_0) !== tmp || tmp.finishing;
                        }
                      },
                      Math.max(0, tmp2.turnStartBy - Date.now()),
                    ),
                  );
                }
              } else {
                closure_0 = tmp;
                earlierTurn = tmp2;
                if (!tmp4) {
                  tmp2.finishing = true;
                  const timers2 = tmp2.timers;
                  let _clearTimeout = clearTimeout;
                  const item1 = timers2.forEach(clearTimeout);
                  tmp2.timers = [];
                  if (null != tmp2.quietTimer) {
                    let _clearTimeout2 = clearTimeout;
                    clearTimeout(tmp2.quietTimer);
                  }
                  tmp2.quietTimer = null;
                  const timers3 = tmp2.timers;
                  let _setTimeout = setTimeout;
                  timers3.push(
                    setTimeout(() => {
                      settle(closure_0, closure_1);
                    }, 10000),
                  );
                  (function readAppThenSettle() {
                    const self = this;
                    const apply = closure_1_20.apply;
                    if (typeof apply === "unknown") {
                      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                    } else {
                      applyArgumentsResult = apply(self, arguments);
                    }
                    return applyArgumentsResult;
                  })(tmp, tmp2);
                }
                tmp4 = map.get(tmp) !== tmp2 || tmp2.finishing;
              }
            }, num6);
          }
          tmp21 = null != replaced.quietTimer && replaced.quietMs === num6;
        }
      } else {
        let earlierTurns = replaced.earlierTurns;
        const messages1 = ConjureChatStore.getMessages(id);
        let diff1 = messages1.length - 1;
        let flag2 = false;
        if (0 <= diff1) {
          while (true) {
            let tmp5 = messages1[diff1];
            tmp7 = null;
            if ("assistant" === tmp5.role) {
              let tmp28 = _require;
              let obj3 = require("conjureChatTurns");
              tmp7 = null;
              if (!obj3.isOutsideTurn(tmp5)) {
                if (null != tmp5.turn_id) {
                  let turn_id = tmp5.turn_id;
                } else {
                  id = tmp5.id;
                  turn_id = null;
                  if (id.startsWith(tmp28(7809).TURN_ENTRY_PREFIX)) {
                    let id1 = tmp5.id;
                    turn_id = id1.slice(tmp28(7809).TURN_ENTRY_PREFIX.length);
                  }
                }
              }
            }
            if (null != tmp7) {
              break;
            } else {
              diff1 = diff1 - 1;
              flag2 = false;
            }
          }
        }
        const ids = earlierTurns.ids;
        let hasItem = ids.has(tmp7);
        if (!hasItem) {
          let num3 = earlierTurns.unnamed;
          if (num3) {
            earlierTurns.unnamed = false;
            const ids2 = earlierTurns.ids;
            earlierTurns = ids2.add(tmp7);
            num3 = 1;
          }
          hasItem = num3;
        }
        flag2 = !hasItem;
      }
    }
  }
}
function checkTurns() {
  while (tmp2 !== undefined) {
    let tmp5 = _slicedToArray(tmp3, 2);
    let tmp7 = checkTurn(tmp5[0], tmp5[1]);
    continue;
  }
  tmp2 = map[Symbol.iterator]();
}
function hold(id, movedAt, moved, owner) {
  value = map.get(id);
  if (value == null) {
    value = null;
  }
  if (null != value) {
    const timers = value.timers;
    const _clearTimeout = clearTimeout;
    const item = timers.forEach(clearTimeout);
    value.timers = [];
    if (null != value.quietTimer) {
      const _clearTimeout2 = clearTimeout;
      clearTimeout(value.quietTimer);
    }
    value.quietTimer = null;
  }
  const obj2 = {
    movedAt,
    moved,
    owner,
    watching: false,
    earlierTurn: false,
    earlierTurns: null,
    turnSeen: false,
    turnStartBy: null,
    finishing: false,
    timers: [],
    quietTimer: null,
    quietMs: 0,
    replaced: value,
  };
  if (0 === map.size) {
    ConjureChatStore.addChangeListener(checkTurns);
  }
  const result = map.set(id, obj2);
  set.delete(id);
  closure_0 = id;
  const timers1 = obj2.timers;
  const item1 = timers1.forEach(clearTimeout);
  const sum = obj2.movedAt + c9;
  items = [
    setTimeout(
      () => {
        if (!tmp3) {
          tmp2.finishing = true;
          const timers = tmp2.timers;
          const _clearTimeout = clearTimeout;
          const item = timers.forEach(clearTimeout);
          tmp2.timers = [];
          if (null != tmp2.quietTimer) {
            const _clearTimeout2 = clearTimeout;
            clearTimeout(tmp2.quietTimer);
          }
          tmp2.quietTimer = null;
          const timers1 = tmp2.timers;
          const _setTimeout = setTimeout;
          timers1.push(
            setTimeout(() => {
              settle(closure_0, closure_1);
            }, 10000),
          );
          (function readAppThenSettle() {
            const self = this;
            const apply = closure_1_20.apply;
            if (typeof apply === "unknown") {
              let applyArgumentsResult = HermesBuiltin.applyArguments(self);
            } else {
              applyArgumentsResult = apply(self, arguments);
            }
            return applyArgumentsResult;
          })(closure_0, tmp2);
        }
      },
      Math.max(0, sum - Date.now()),
    ),
  ];
  obj2.timers = items;
  if (null != obj2.turnStartBy) {
    const timers2 = obj2.timers;
    const _setTimeout = setTimeout;
    const _Math = Math;
    const _Date = Date;
    timers2.push(
      setTimeout(
        () => {
          if (!turnSeen.turnSeen) {
            turnSeen = tmp;
            if (!tmp4) {
              tmp.finishing = true;
              const timers = tmp.timers;
              const _clearTimeout = clearTimeout;
              const item = timers.forEach(clearTimeout);
              tmp.timers = [];
              if (null != tmp.quietTimer) {
                const _clearTimeout2 = clearTimeout;
                clearTimeout(tmp.quietTimer);
              }
              tmp.quietTimer = null;
              const timers1 = tmp.timers;
              const _setTimeout = setTimeout;
              timers1.push(
                setTimeout(() => {
                  settle(closure_0, closure_1);
                }, 10000),
              );
              (function readAppThenSettle() {
                const self = this;
                const apply = closure_1_20.apply;
                if (typeof apply === "unknown") {
                  let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                } else {
                  applyArgumentsResult = apply(self, arguments);
                }
                return applyArgumentsResult;
              })(closure_0, tmp);
            }
            tmp4 = map.get(closure_0) !== tmp || tmp.finishing;
          }
        },
        Math.max(0, obj2.turnStartBy - Date.now()),
      ),
    );
  }
  emit();
  return obj2;
}
let closure_27 = async function _watchConjureMoveTurn(arg0) {
  closure_0 = arg0;
  c5 = 0;
  c6 = 0;
  c4 = 0;
  return (async (arg0, value) => {
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp6 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_3 = tmp3;
            closure_2 = tmp7;
            closure_130_0 = closure_0;
            closure_130_1 = undefined;
            closure_130_2 = undefined;
            closure_130_3 = undefined;
            closure_130_4 = undefined;
            value = map.get(closure_0);
            closure_130_1 = value;
            if (null != value) {
              value.moved = true;
              value.replaced = null;
              if (ownsStored(closure_0, value)) {
                store(closure_0, value);
              }
              const isThinkingResult = thinking.isThinking(closure_0);
              closure_130_2 = isThinkingResult;
              let tmp58 = null;
              if (isThinkingResult) {
                tmp58 = (function turnsHeld(arg0) {
                  messages = messages.getMessages(arg0);
                  set = new Set();
                  while (tmp2 !== undefined) {
                    let tmp5 = closure_1_23(tmp3);
                    if (null != tmp5) {
                      let addResult = set.add(tmp6);
                    }
                    continue;
                  }
                  tmp2 = messages[Symbol.iterator]();
                  const findOpenTurnResult = closure_1_0(closure_1_1[7]).findOpenTurn(messages);
                  const obj = { ids: set, unnamed: null };
                  let tmp10 = null == findOpenTurnResult;
                  if (!tmp10) {
                    tmp10 = null == closure_1_23(findOpenTurnResult);
                  }
                  obj.unnamed = tmp10;
                  return obj;
                })(closure_0);
              }
              closure_130_3 = tmp58;
              closure_130_4 = false;
              c4 = 1;
              c5 = 2;
              c6 = 1;
              const obj4 = { value, done: false };
              return obj4;
            }
          }
        } else {
          if (1 === tmp7) {
            c4 = 0;
            closure_130_4 = false;
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            let obj = { value, done: true };
            return obj;
          } else {
            closure_130_4 = value;
            c4 = 0;
          }
          let watching = closure_130_1.finishing;
          if (!watching) {
            watching = closure_130_1.watching;
          }
          if (!watching) {
            closure_130_1.watching = true;
            let isThinkingResult1 = closure_130_4;
            if (closure_130_4) {
              isThinkingResult1 = closure_130_2;
            }
            if (isThinkingResult1) {
              isThinkingResult1 = closure_131_6.isThinking(closure_130_0);
            }
            closure_130_1.earlierTurn = isThinkingResult1;
            let tmp26 = null;
            if (closure_130_1.earlierTurn) {
              tmp26 = closure_130_3;
            }
            closure_130_1.earlierTurns = tmp26;
            if (closure_130_4) {
              if (!tmp31.earlierTurn) {
                const _Date2 = Date;
                closure_130_1.turnStartBy = Date.now() + closure_131_10;
              }
            } else {
              const _Date = Date;
              tmp31.turnStartBy = Date.now();
            }
            if (closure_131_11.get(closure_130_0) === closure_130_1) {
              if (!closure_130_4) {
                closure_131_21(closure_130_0, closure_130_1);
              }
            }
            closure_131_22(closure_130_0, closure_130_1);
            closure_131_24(closure_130_0, closure_130_1);
          }
        }
        c6 = 3;
      } catch (tmp59) {
        if (tmp4 === c4) {
          c6 = tmp2;
          throw tmp59;
        } else {
          c5 = tmp;
        }
      }
    }
  })();
};
function subscribe(arg0) {
  closure_0 = arg0;
  set1.add(arg0);
  return () => set1.delete(closure_0);
}
const conjureMoveSettling = "conjureMoveSettling";
let c9 = 300000;
let c10 = 30000;
const map = new Map();
let set = new Set();
const set1 = new Set();
(function resumeConjureMoveSettling() {
  const entries = Object.entries(readStored());
  while (tmp2 !== undefined) {
    [first, tmp8] = tmp3;
    let tmp7 = first;
    if (!map.has(first)) {
      if (!set.has(tmp7)) {
        let movedAt;
        if (tmp8 != null) {
          movedAt = tmp8.movedAt;
        }
        if (typeof movedAt === "number") {
          let _Date2 = Date;
          if (Date.now() - tmp8.movedAt < c9) {
            let tmp17 = hold(tmp7, tmp8.movedAt, true === tmp8.moved, tmp8.owner);
            let tmp18 = tmp17;
            tmp17.watching = true;
            if (tmp17.moved) {
              let _Date = Date;
              tmp18.turnStartBy = Date.now() + c10;
            }
            let tmp24 = arm(tmp7, tmp18);
            let tmp26 = checkTurn(tmp7, tmp18);
          }
        }
        let tmp29 = writeStored(tmp7, null);
      }
    }
    continue;
  }
  tmp2 = entries[Symbol.iterator]();
})();
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/server_share/conjureMoveSettling.tsx");

export const CONJURE_MOVE_SETTLING_MAX_MS = 300000;
export const CONJURE_MOVE_TURN_START_MS = 30000;
export const CONJURE_MOVE_TURN_END_QUIET_MS = 1500;
export const CONJURE_MOVE_APP_READ_MAX_MS = 10000;
export function startConjureMoveSettling(id) {
  const timestamp = Date.now();
  const tmp2 = hold(id, timestamp, false, "" + timestamp + ":" + Math.random());
  const Storage = Storage8.Storage;
  let obj1 = Storage.get(conjureMoveSettling);
  if (obj1 == null) {
    obj1 = {};
  }
  items = [id];
  const tmp6 = _objectWithoutProperties(obj1, items.map(_toPropertyKey));
  tmp6[id] = { movedAt: tmp2.movedAt, moved: tmp2.moved, owner: tmp2.owner };
  if (0 === Object.keys(tmp6).length) {
    const Storage3 = Storage8.Storage;
    Storage3.remove(conjureMoveSettling);
  } else {
    const Storage2 = Storage8.Storage;
    const result = Storage2.set(conjureMoveSettling, tmp6);
  }
  const obj = { movedAt: tmp2.movedAt, moved: tmp2.moved, owner: tmp2.owner };
}
export function cancelConjureMoveSettling(id) {
  value = map.get(id);
  if (null != value) {
    const timers = value.timers;
    const _clearTimeout3 = clearTimeout;
    const item = timers.forEach(clearTimeout);
    value.timers = [];
    if (null != value.quietTimer) {
      const _clearTimeout = clearTimeout;
      clearTimeout(value.quietTimer);
    }
    value.quietTimer = null;
    const replaced = value.replaced;
    const Storage = require("Storage").Storage;
    let value4 = Storage.get(conjureMoveSettling);
    if (value4 == null) {
      value4 = {};
    }
    let owner;
    if (value4[id] != null) {
      owner = tmp6.owner;
    }
    if (null == replaced) {
      map.delete(id);
      if (tmp8) {
        const Storage5 = tmp3(tmp4[5]).Storage;
        let value5 = Storage5.get(conjureMoveSettling);
        if (value5 == null) {
          value5 = {};
        }
        items = [id];
        const tmp27 = _objectWithoutProperties(value5, items.map(_toPropertyKey));
        const _Object2 = Object;
        if (0 === Object.keys(tmp27).length) {
          const Storage7 = tmp3(tmp4[5]).Storage;
          Storage7.remove(conjureMoveSettling);
        } else {
          const Storage6 = tmp3(tmp4[5]).Storage;
          const result = Storage6.set(conjureMoveSettling, tmp27);
        }
      }
      if (0 === map.size) {
        ConjureChatStore.removeChangeListener(checkTurns);
      }
      emit();
    } else {
      const result1 = map.set(id, replaced);
      if (tmp8) {
        ({ movedAt: obj3.movedAt, moved: obj3.moved, owner: obj3.owner } = replaced);
        const Storage2 = tmp3(tmp4[5]).Storage;
        let value6 = Storage2.get(conjureMoveSettling);
        if (value6 == null) {
          value6 = {};
        }
        const items1 = [id];
        const tmp12 = _objectWithoutProperties(value6, items1.map(_toPropertyKey));
        tmp12[id] = { movedAt: null, moved: null, owner: null };
        const _Object = Object;
        if (0 === Object.keys(tmp12).length) {
          const Storage4 = tmp3(tmp4[5]).Storage;
          Storage4.remove(conjureMoveSettling);
        } else {
          const Storage3 = tmp3(tmp4[5]).Storage;
          const result2 = Storage3.set(conjureMoveSettling, tmp12);
        }
        const obj2 = { movedAt: null, moved: null, owner: null };
      }
      if (replaced.finishing) {
        settle(id, replaced);
      } else {
        _require = id;
        const timers1 = replaced.timers;
        const _clearTimeout2 = clearTimeout;
        const item1 = timers1.forEach(clearTimeout);
        const _setTimeout = setTimeout;
        const _Math = Math;
        const _Date = Date;
        const sum = replaced.movedAt + c9;
        const items2 = [
          setTimeout(
            () => {
              if (!tmp3) {
                tmp2.finishing = true;
                const timers = tmp2.timers;
                const _clearTimeout = clearTimeout;
                const item = timers.forEach(clearTimeout);
                tmp2.timers = [];
                if (null != tmp2.quietTimer) {
                  const _clearTimeout2 = clearTimeout;
                  clearTimeout(tmp2.quietTimer);
                }
                tmp2.quietTimer = null;
                const timers1 = tmp2.timers;
                const _setTimeout = setTimeout;
                timers1.push(
                  setTimeout(() => {
                    settle(closure_0, closure_1);
                  }, 10000),
                );
                (function readAppThenSettle() {
                  const self = this;
                  const apply = closure_1_20.apply;
                  if (typeof apply === "unknown") {
                    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                  } else {
                    applyArgumentsResult = apply(self, arguments);
                  }
                  return applyArgumentsResult;
                })(closure_0, tmp2);
              }
            },
            Math.max(0, sum - Date.now()),
          ),
        ];
        replaced.timers = items2;
        if (null != replaced.turnStartBy) {
          const timers2 = replaced.timers;
          const _setTimeout2 = setTimeout;
          const _Math2 = Math;
          const _Date2 = Date;
          timers2.push(
            setTimeout(
              () => {
                if (!turnSeen.turnSeen) {
                  turnSeen = tmp;
                  if (!tmp4) {
                    tmp.finishing = true;
                    const timers = tmp.timers;
                    const _clearTimeout = clearTimeout;
                    const item = timers.forEach(clearTimeout);
                    tmp.timers = [];
                    if (null != tmp.quietTimer) {
                      const _clearTimeout2 = clearTimeout;
                      clearTimeout(tmp.quietTimer);
                    }
                    tmp.quietTimer = null;
                    const timers1 = tmp.timers;
                    const _setTimeout = setTimeout;
                    timers1.push(
                      setTimeout(() => {
                        settle(closure_0, closure_1);
                      }, 10000),
                    );
                    (function readAppThenSettle() {
                      const self = this;
                      const apply = closure_1_20.apply;
                      if (typeof apply === "unknown") {
                        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                      } else {
                        applyArgumentsResult = apply(self, arguments);
                      }
                      return applyArgumentsResult;
                    })(closure_0, tmp);
                  }
                  tmp4 = map.get(closure_0) !== tmp || tmp.finishing;
                }
              },
              Math.max(0, replaced.turnStartBy - Date.now()),
            ),
          );
        }
        checkTurn(id, replaced);
      }
    }
  }
}
export function watchConjureMoveTurn() {
  const self = this;
  const apply = closure_27.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function getConjureMoveSettlingState(arg0) {
  let str = "settling";
  if (!map.has(arg0)) {
    let str2 = null;
    if (set.has(arg0)) {
      str2 = "settled";
    }
    str = str2;
  }
  return str;
}
export function useConjureMoveSettlingState(projectId) {
  closure_0 = projectId;
  return noop.useSyncExternalStore(subscribe, () => {
    let tmp2 = null;
    if (null != closure_0) {
      let str = "settling";
      if (!map.has(closure_0)) {
        let str2 = null;
        if (set.has(closure_0)) {
          str2 = "settled";
        }
        str = str2;
      }
      tmp2 = str;
    }
    return tmp2;
  });
}
