// discord_app/modules/instant_invite/resolveMessageInvite.tsx
import LoggerDefault from "../debug/Logger.tsx";
import Storage2 from "../../../discord_common/js/packages/storage/Storage.tsx";
import InviteCodeUtils from "InviteCodeUtils.tsx";
import inviteLookupCooldown from "inviteLookupCooldown.tsx";
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import InviteStore from "../../stores/InviteStore.tsx";

require = fn;
function scheduleBudgetNotification() {
  if (null == timeout) {
    if (0 !== set1.size) {
      const arr = getRecentFailedLookups();
      if (c8 - arr.length - map.size > 0) {
        let num = 0;
        if (arr.length >= c8) {
          num = arr[0] + c9;
        }
        const _Math = Math;
        const _Date = Date;
        const bound = Math.max(inviteLookupCooldown.getInviteLookupRetryAt(), num);
        const _setTimeout = setTimeout;
        const _Math2 = Math;
        const _Math3 = Math;
        timeout = setTimeout(
          () => {
            c3 = undefined;
            const timestamp = Date.now();
            if (timestamp < obj.getInviteLookupRetryAt()) {
              scheduleBudgetNotification();
            } else {
              let diff = closure_1_8 - getRecentFailedLookups().length - size.size;
              for (const item10014 of closure_1_17) {
                if (diff <= 0) {
                  obj2.return();
                  break;
                } else {
                  diff = diff - 1;
                  let deleteResult = set.delete(item10014);
                  let tmp3Result = item10014();
                  continue;
                }
                let tmp13 = scheduleBudgetNotification();
              }
            }
            obj = require("inviteLookupCooldown");
          },
          Math.min(2147483647, Math.max(0, bound - Date.now())),
        );
      }
    }
  }
}
function removeBudgetListener(arg0) {
  set1.delete(arg0);
  let tmp2 = 0 === set1.size;
  if (tmp2) {
    tmp2 = null != c3;
  }
  if (tmp2) {
    const _clearTimeout = clearTimeout;
    clearTimeout(c3);
    c3 = undefined;
  }
}
function getRecentFailedLookups() {
  const diff = Date.now() - c9;
  const require = diff;
  while (tmp3 !== undefined) {
    let tmp6 = _slicedToArray(tmp4, 2);
    let first = tmp6[0];
    if (tmp6[1] <= diff) {
      let deleteResult = map2.delete(first);
    }
    continue;
  }
  if (null == closure_12) {
    const Storage = Storage2.Storage;
    value = Storage.get(MessageInviteFailedLookups);
    const _Array = Array;
    if (Array.isArray(value)) {
      const found = value.filter((item) => {
        let isFiniteResult = typeof item === "number";
        if (typeof item === "number") {
          const _Number = Number;
          isFiniteResult = Number.isFinite(item);
        }
        if (isFiniteResult) {
          isFiniteResult = item > diff;
        }
        return isFiniteResult;
      });
      let sorted = found.sort((arg0, arg1) => arg0 - arg1);
    } else {
      sorted = [];
    }
    closure_12 = sorted;
  } else {
    if (closure_12.length > 0) {
      if (closure_12[0] <= diff) {
        let num2 = 1;
        if (1 < closure_12.length) {
          let num = 1;
          num2 = 1;
          if (closure_12[1] <= diff) {
            const sum = num + 1;
            num2 = sum;
            while (sum < closure_12.length) {
              num = sum;
              num2 = sum;
              if (closure_12[sum] > diff) {
                break;
              }
            }
          }
        }
        closure_12 = closure_12.slice(num2);
      }
    }
    return closure_12;
  }
  tmp3 = map2[Symbol.iterator]();
}
function getLookupConsumer(arg0) {
  value = map1.get(arg0);
  if (null != value) {
    for (const item10010 of value) {
      let signal = item10010.signal;
      let aborted;
      if (signal != null) {
        aborted = signal.aborted;
      }
      if (aborted) {
        continue;
      } else {
        obj.return();
        return item10010;
      }
    }
  }
}
function addLookupConsumer(arg0, signal) {
  closure_0 = arg0;
  closure_1 = signal;
  function cancelOrphanedLookup() {
    value = map.get(InviteCodeUtils.parseInviteCodeFromInviteKey(closure_0));
    let inviteKey;
    if (value != null) {
      inviteKey = value.inviteKey;
    }
    let tmp4 = inviteKey !== closure_0 || value.controller.signal.aborted;
    if (!tmp4) {
      tmp4 = null != getLookupConsumer(closure_0);
    }
    if (!tmp4) {
      const controller = value.controller;
      controller.abort();
    }
  }
  set = map1.get(arg0);
  if (set == null) {
    const _Set = Set;
    set = new Set();
  }
  const result = map1.set(arg0, set);
  set.add(signal);
  signal = signal.signal;
  if (signal != null) {
    const listener = signal.addEventListener("abort", cancelOrphanedLookup, { once: true });
  }
  return () => {
    signal = signal.signal;
    if (signal != null) {
      const removed = signal.removeEventListener("abort", closure_3);
    }
    set.delete(signal);
    if (0 === set.size) {
      map1.delete(closure_0);
    }
    value = map.get(InviteCodeUtils.parseInviteCodeFromInviteKey(closure_0));
    let inviteKey;
    if (value != null) {
      inviteKey = value.inviteKey;
    }
    let tmp11 = inviteKey !== closure_0 || value.controller.signal.aborted;
    if (!tmp11) {
      tmp11 = null != getLookupConsumer(closure_0);
    }
    if (!tmp11) {
      const controller = value.controller;
      controller.abort();
    }
  };
}
function wakeLookupWaiters() {
  if (0 !== set.size) {
    const length = getRecentFailedLookups().length;
    let diff = c8 - length - map.size;
    const _Date = Date;
    const timestamp = Date.now();
    const _Set = Set;
    set = new Set();
    const iter = tmp[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let obj = nextResult;
      let obj2 = InviteCodeUtils;
      let result = obj2.parseInviteCodeFromInviteKey(nextResult.inviteKey);
      if (null == InviteStore.getInvite(nextResult.inviteKey)) {
        if (!map2.has(result)) {
          if (length < c8) {
            if (!tmp32) {
              let tmp13 = diff > 0;
              if (tmp13) {
                tmp13 = !map.has(result);
              }
              if (tmp13) {
                tmp13 = !set.has(result);
              }
              if (tmp13) {
                diff = diff - 1;
                let addResult = set.add(result);
                let finishResult = obj.finish();
              }
            }
            continue;
          }
        }
      }
      let finishResult1 = obj.finish();
    }
    tmp32 = timestamp < inviteLookupCooldown.getInviteLookupRetryAt();
  }
}
function hasPendingLookup(inviteKey) {
  value = map.get(InviteCodeUtils.parseInviteCodeFromInviteKey(inviteKey));
  inviteKey = undefined;
  if (value != null) {
    inviteKey = value.inviteKey;
  }
  return inviteKey === inviteKey && !value.controller.signal.aborted;
}
function notifyPendingLookup(inviteKey) {
  value = map1.get(inviteKey);
  if (null != value) {
    const iter = value[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let obj = nextResult;
      let tmp6 = null == nextResult.onPendingChange;
      if (!tmp6) {
        let signal = obj.signal;
        let aborted;
        if (signal != null) {
          aborted = signal.aborted;
        }
        tmp6 = aborted;
      }
      if (!tmp6) {
        let onPendingChangeResult = obj.onPendingChange(hasPendingLookup(inviteKey));
      }
      continue;
    }
  }
}
function isMessageInviteLookupPending(inviteKey) {
  value = map.get(InviteCodeUtils.parseInviteCodeFromInviteKey(inviteKey));
  inviteKey = undefined;
  if (value != null) {
    inviteKey = value.inviteKey;
  }
  if (tmp5) {
    return true;
  } else {
    const result = InviteCodeUtils.parseInviteCodeFromInviteKey(inviteKey);
    const hasItem = map2.has(result);
    let tmp10 = !hasItem;
    if (!hasItem) {
      tmp10 = getRecentFailedLookups().length < c8;
    }
    if (tmp10) {
      const _Date = Date;
      const timestamp = Date.now();
      tmp10 = timestamp >= inviteLookupCooldown.getInviteLookupRetryAt();
      const tmpResult2 = inviteLookupCooldown;
    }
    return tmp10;
  }
  tmp5 = inviteKey === inviteKey && !value.controller.signal.aborted;
}
function tryReserve(result, inviteKey, arg2) {
  let _Promise = arg2;
  let aborted;
  if (arg2 != null) {
    aborted = _Promise.aborted;
  }
  if (aborted) {
    return "blocked";
  } else {
    value = map.get(result);
    let aborted1;
    if (value != null) {
      aborted1 = value.controller.signal.aborted;
    }
    if (!aborted1) {
      if (null != InviteStore.getInvite(inviteKey)) {
        return "cached";
      }
    }
    const length = getRecentFailedLookups().length;
    let str3 = "blocked";
    if (!map2.has(result)) {
      str3 = "blocked";
      if (length < c8) {
        let tmp11 = globalThis;
        const _Date = Date;
        const timestamp = Date.now();
        str3 = "blocked";
        if (timestamp >= obj.getInviteLookupRetryAt()) {
          if (null != value) {
            closure_129_0 = inviteKey;
            closure_129_1 = _Promise;
            _Promise = tmp11.Promise;
            tmp11 = new.target;
            let str4 = new _Promise((fn) => {
              inviteKey = fn;
              function abort() {
                set.delete(_Promise);
                if (_Promise != null) {
                  const removed = _Promise.removeEventListener("abort", abort);
                }
                closure_0(false);
              }
              const obj = {
                inviteKey,
                finish() {
                  set.delete(_Promise);
                  if (_Promise != null) {
                    const removed = _Promise.removeEventListener("abort", abort);
                  }
                  closure_0(true);
                },
              };
              let aborted;
              if (obj != null) {
                aborted = obj2.aborted;
              }
              if (aborted) {
                fn(false);
              } else {
                set.add(obj);
                if (obj2 != null) {
                  const listener = obj2.addEventListener("abort", abort, { once: true });
                }
              }
            });
          } else {
            str4 = "reserved";
            if (length + map.size >= tmp10) {
              _require = inviteKey;
              str4 = new Promise((fn) => {
                inviteKey = fn;
                function abort() {
                  set.delete(_Promise);
                  if (_Promise != null) {
                    const removed = _Promise.removeEventListener("abort", abort);
                  }
                  closure_0(false);
                }
                const obj = {
                  inviteKey,
                  finish() {
                    set.delete(_Promise);
                    if (_Promise != null) {
                      const removed = _Promise.removeEventListener("abort", abort);
                    }
                    closure_0(true);
                  },
                };
                let aborted;
                if (obj != null) {
                  aborted = obj2.aborted;
                }
                if (aborted) {
                  fn(false);
                } else {
                  set.add(obj);
                  if (obj2 != null) {
                    const listener = obj2.addEventListener("abort", abort, { once: true });
                  }
                }
              });
            }
          }
        }
        obj = require("inviteLookupCooldown");
      }
    }
    return str3;
  }
}
let closure_28 = async function _resolveMessageInvite(arg0) {
  closure_0 = arg0;
  c4 = 0;
  c7 = 0;
  c6 = 0;
  return (async (arg0, value, arg2) => {
    if (c7 === 2) {
      c7 = 3;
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
        c7 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_3 = tmp4;
            closure_131_0 = undefined;
            const obj4 = { signal, extraOptions };
            closure_131_0 = addLookupConsumer(closure_0, obj4);
            c6 = 1;
            c4 = 2;
            c7 = 1;
            const obj5 = { value: resolveWithReservation(closure_0, signal), done: false };
            return obj5;
          }
        } else if (1 === tmp7) {
          c6 = 0;
          closure_131_0();
          throw closure_5;
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 0;
          closure_131_0();
          c7 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          c6 = 0;
          closure_131_0();
          c7 = 3;
          const obj = { value, done: true };
          return obj;
        }
      } catch (tmp24) {
        closure_5 = tmp24;
        if (tmp3 === c6) {
          c7 = tmp2;
          throw tmp24;
        } else {
          c4 = tmp;
        }
      }
    }
  })();
};
function resolveWithReservation() {
  const self = this;
  const apply = closure_30.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_30 = async function _resolveWithReservation(arg0) {
  if (c7 === 2) {
    c7 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp7 === 3) {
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
      c7 = 2;
      if (0 === c6) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          let obj3 = { value, done: true };
          return obj3;
        } else {
          closure_3 = tmp4;
          closure_2 = tmp8;
          closure_130_0 = closure_0;
          closure_130_1 = closure_1;
          closure_130_2 = undefined;
          closure_130_3 = undefined;
          closure_130_4 = undefined;
          closure_130_5 = undefined;
          let result = require("InviteCodeUtils").parseInviteCodeFromInviteKey(closure_0);
          closure_130_2 = result;
          closure_130_3 = tryReserve(result, closure_0, closure_1);
          if (!(closure_130_3 instanceof Promise)) {
            if ("reserved" !== closure_130_3) {
              c7 = 3;
              let obj4 = { value: "cached" === closure_130_3, done: true };
              return obj4;
            } else {
              let obj5 = { controller: null, inviteKey: null };
              const _AbortController = AbortController;
              const abortController = new AbortController();
              obj5.controller = abortController;
              obj5.inviteKey = closure_130_0;
              closure_130_4 = obj5;
              const result1 = closure_131_13.set(closure_130_2, closure_130_4);
              closure_131_25(closure_130_0);
              c5 = 2;
              closure_130_5 = (() => {
                closure_0 = closure_1_5(function* () {
                  if (c3 === 2) {
                    c3 = 3;
                    throw new TypeError("Generator functions may not be called on executing generators");
                  } else if (tmp5 === 3) {
                    if (arg0 === 1) {
                      throw value;
                    } else if (arg0 === 2) {
                      const obj3 = { value, done: true };
                      return obj3;
                    } else {
                      return { value: "IconComponent", done: "IconComponent" };
                    }
                  } else {
                    try {
                      c3 = 2;
                      if (0 === c2) {
                        if (arg0 === 1) {
                          c3 = 3;
                          throw value;
                        } else if (arg0 === 2) {
                          c3 = 3;
                          const obj4 = { value, done: true };
                          return obj4;
                        } else {
                          closure_1 = tmp2;
                          closure_128_0 = undefined;
                          let invite2;
                          let status;
                          let rateLimitedLocally;
                          closure_128_4 = undefined;
                          const tmp49 = closure_2_21(tmp3);
                          if (null == tmp49) {
                            c3 = 3;
                            return { value: false, done: true };
                          } else if (null != closure_2_6.getInvite(tmp3)) {
                            c3 = 3;
                            return { value: true, done: true };
                          } else {
                            const _Date2 = Date;
                            let timestamp = Date.now();
                            if (timestamp < obj7.getInviteLookupRetryAt()) {
                              c3 = 3;
                              return { value: false, done: true };
                            } else {
                              const obj5 = {};
                              const merged = Object.assign(tmp49.extraOptions);
                              obj5.signal = controller.controller.signal;
                              obj5.failImmediatelyWhenRateLimited = true;
                              c2 = 1;
                              c3 = 1;
                              const obj6 = {
                                value: closure_2_1(dependencyMap[8]).resolveInvite(tmp3, undefined, obj5),
                                done: false,
                              };
                              return obj6;
                            }
                            obj7 = tmp3(dependencyMap[5]);
                          }
                        }
                      } else if (arg0 === 1) {
                        c3 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        c3 = 3;
                        const obj = { value, done: true };
                        return obj;
                      } else {
                        closure_128_0 = value;
                        invite2 = closure_128_0.invite;
                        status = closure_128_0.status;
                        rateLimitedLocally = closure_128_0.rateLimitedLocally;
                        if (closure_128_0.cancelled) {
                          c3 = 3;
                          return { value: false, done: true };
                        } else {
                          if (null == invite2) {
                            if (!rateLimitedLocally) {
                              if (null != status) {
                                if (0 !== status) {
                                  (function recordFailedLookup() {
                                    const arr = closure_1_20();
                                    const timestamp = Date.now();
                                    items = [];
                                    items[HermesBuiltin.arraySpread(arr, 0)] = timestamp;
                                    let tmp2 = arr.length > 0;
                                    if (tmp2) {
                                      tmp2 = timestamp < arr[arr.length - 1];
                                    }
                                    if (tmp2) {
                                      const sorted = items.sort((arg0, arg1) => arg0 - arg1);
                                    }
                                    const Storage = closure_1_0(closure_1_2[7]).Storage;
                                    const result = Storage.set(closure_1_10, items);
                                  })();
                                  const invite = closure_2_6.getInvite(tmp3);
                                  state = undefined;
                                  if (invite != null) {
                                    state = invite.state;
                                  }
                                  closure_128_4 = state;
                                  let tmp14 = 404 !== status;
                                  if (tmp14) {
                                    tmp14 = closure_128_4 !== constants.BANNED;
                                  }
                                  if (!tmp14) {
                                    const _Date = Date;
                                    let result = closure_2_15.set(c2, Date.now());
                                  }
                                }
                              }
                            }
                          }
                          c3 = 3;
                          return { value: true, done: true };
                        }
                      }
                    } catch (tmp28) {
                      c3 = tmp;
                      throw tmp28;
                    }
                  }
                });
                return function lookup() {
                  const self = this;
                  const apply = closure_0.apply;
                  if (typeof apply === "unknown") {
                    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                  } else {
                    applyArgumentsResult = apply(self, arguments);
                  }
                  return applyArgumentsResult;
                };
              })();
              c6 = 4;
              c7 = 1;
              let obj6 = {
                value: closure_131_0(closure_131_2[9]).queueMessageInviteFetch(
                  closure_130_5,
                  closure_130_4.controller.signal,
                  false,
                ),
                done: false,
              };
              return obj6;
            }
          }
          const obj9 = require("InviteCodeUtils");
        }
      } else if (1 === tmp8) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          let obj7 = { value, done: true };
          return obj7;
        } else if (value) {
          const tmp71 = closure_131_27(closure_130_2, closure_130_0, closure_130_1);
          closure_130_3 = tmp71;
          let tmp72 = "blocked" !== tmp71;
          if (tmp72) {
            tmp72 = "cached" !== closure_130_3;
          }
          if (!tmp72) {
            closure_131_23();
            closure_131_18();
          }
        } else {
          c7 = 3;
          return { value: false, done: true };
        }
      } else if (2 === tmp8) {
        c5 = 0;
        closure_131_13.delete(closure_130_2);
        closure_131_25(closure_130_0);
        closure_131_23();
        closure_131_18();
        throw closure_4;
      } else if (3 === tmp8) {
        c5 = 1;
        closure_130_6 = closure_4;
        if (closure_130_4.controller.signal.aborted) {
          c5 = 0;
          closure_131_13.delete(closure_130_2);
          closure_131_25(closure_130_0);
          closure_131_23();
          closure_131_18();
          c7 = 3;
          return { value: false, done: true };
        } else {
          throw closure_130_6;
        }
      } else if (arg0 === 1) {
        c7 = 3;
        throw value;
      } else if (arg0 === 2) {
        c5 = 0;
        closure_131_13.delete(closure_130_2);
        closure_131_25(closure_130_0);
        closure_131_23();
        closure_131_18();
        c7 = 3;
        const obj8 = { value, done: true };
        return obj8;
      } else {
        c5 = 0;
        closure_131_13.delete(closure_130_2);
        closure_131_25(closure_130_0);
        closure_131_23();
        closure_131_18();
        c7 = 3;
        let obj = { value, done: true };
        return obj;
      }
      c6 = 1;
      c7 = 1;
      const obj10 = { value: closure_130_3, done: false };
      return obj10;
    } catch (tmp85) {
      closure_4 = tmp85;
      if (tmp5 === c5) {
        c7 = tmp3;
        throw tmp85;
      } else if (tmp2 === tmp87) {
        c6 = tmp;
      } else {
        c6 = tmp3;
      }
    }
  }
};
const InviteStates = fn(1071).InviteStates;
let c8 = 100;
let c9 = 3600000;
const MessageInviteFailedLookups = "MessageInviteFailedLookups";
let closure_11 = new LoggerDefault("resolveMessageInvite");
let closure_12 = null;
const map = new Map();
const map1 = new Map();
const map2 = new Map();
let set = new Set();
const set1 = new Set();
const size = fn(2);
let result = size.fileFinishedImporting("modules/instant_invite/resolveMessageInvite.tsx");

export default function resolveMessageInvite() {
  const self = this;
  const apply = closure_28.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function watchMessageInvite(arg0, extraOptions, arg2, arg3) {
  closure_0 = arg0;
  let signal = arg2;
  set = arg3;
  function isActive() {
    return !abortController.signal.aborted;
  }
  function retry() {
    const self = this;
    const apply = closure_9.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }
  closure_9 = async function _retry() {
    if (c4 === 2) {
      c4 = 3;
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
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_1 = tmp3;
            closure_0 = tmp7;
            closure_128_0 = undefined;
            if (isActive()) {
              removeBudgetListener(retry);
              if (onPendingChange != null) {
                tmp49(isMessageInviteLookupPending(_require));
              }
              if (isActive()) {
                set = 1;
                c3 = 2;
                c4 = 1;
                const obj4 = { value: resolveWithReservation(_require, signal.signal), done: false };
                return obj4;
              }
            }
            c4 = 3;
          }
        } else if (1 === tmp7) {
          set = 0;
          if (closure_129_7()) {
            let tmp40Result;
            if (closure_129_5 != null) {
              tmp40Result = tmp40(hasPendingLookup(closure_129_0));
            }
          }
          c4 = 3;
          const obj5 = { value: undefined, done: true };
          return obj5;
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 !== 2) {
          closure_128_0 = value;
          set = 0;
          if (closure_129_7()) {
            if (closure_129_5 != null) {
              tmp9(hasPendingLookup(closure_129_0));
            }
            if (closure_129_7()) {
              if (closure_129_1 != null) {
                tmp17(closure_128_0);
              }
              const tmp23 = closure_129_7();
              let hasItem = !tmp23;
              if (tmp23) {
                hasItem = closure_128_0;
              }
              if (!hasItem) {
                hasItem = set.has(closure_0(set[6]).parseInviteCodeFromInviteKey(closure_129_0));
                const obj = closure_0(set[6]);
              }
              if (!hasItem) {
                set2.add(closure_129_8);
                scheduleBudgetNotification();
              }
            }
          }
        }
        set = 0;
        c4 = 3;
        const obj6 = { value, done: true };
        return obj6;
      } catch (tmp57) {
        if (tmp4 === set) {
          c4 = tmp2;
          throw tmp57;
        } else {
          c3 = tmp;
        }
      }
    }
  };
  const abortController = new AbortController();
  let onPendingChange;
  if (null != arg3) {
    onPendingChange = (arg0) => {
      if (closure_3 !== arg0) {
        closure_3 = arg0;
        try {
          set(arg0);
        } catch (err) {
          logger.error("Message invite pending listener failed");
        }
      }
    };
  }
  let obj = { signal: abortController.signal, extraOptions, onPendingChange };
  closure_129_0 = arg0;
  closure_129_1 = obj;
  closure_129_2 = undefined;
  function cancelOrphanedLookup() {
    value = map.get(InviteCodeUtils.parseInviteCodeFromInviteKey(closure_0));
    let inviteKey;
    if (value != null) {
      inviteKey = value.inviteKey;
    }
    let tmp4 = inviteKey !== closure_0 || value.controller.signal.aborted;
    if (!tmp4) {
      tmp4 = null != getLookupConsumer(closure_0);
    }
    if (!tmp4) {
      const controller = value.controller;
      controller.abort();
    }
  }
  closure_129_3 = cancelOrphanedLookup;
  set = map1.get(arg0);
  if (set == null) {
    const _Set = Set;
    set = new Set();
  }
  closure_129_2 = set;
  const result = map1.set(arg0, set);
  set.add(obj);
  signal = obj.signal;
  if (signal != null) {
    const listener = signal.addEventListener("abort", cancelOrphanedLookup, { once: true });
  }
  const f122080 = () => {
    signal = signal.signal;
    if (signal != null) {
      const removed = signal.removeEventListener("abort", closure_3);
    }
    set.delete(signal);
    if (0 === set.size) {
      map1.delete(closure_0);
    }
    value = map.get(InviteCodeUtils.parseInviteCodeFromInviteKey(closure_0));
    let inviteKey;
    if (value != null) {
      inviteKey = value.inviteKey;
    }
    let tmp11 = inviteKey !== closure_0 || value.controller.signal.aborted;
    if (!tmp11) {
      tmp11 = null != getLookupConsumer(closure_0);
    }
    if (!tmp11) {
      const controller = value.controller;
      controller.abort();
    }
  };
  retry();
  return () => {
    abortController.abort();
    f122080();
    set1.delete(retry);
    let tmp4 = 0 === set1.size;
    if (tmp4) {
      tmp4 = null != c3;
    }
    if (tmp4) {
      const _clearTimeout = clearTimeout;
      clearTimeout(c3);
      c3 = undefined;
    }
  };
}
export function isMessageInviteBudgetSpent() {
  return getRecentFailedLookups().length >= c8;
}
export { isMessageInviteLookupPending };
