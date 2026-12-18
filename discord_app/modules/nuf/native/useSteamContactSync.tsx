// discord_app/modules/nuf/native/useSteamContactSync.tsx
import LoggerDefault from "../../debug/Logger.tsx";
import BrowserManager from "../../links/native/BrowserManager.tsx";
import SteamContactSyncConnection from "SteamContactSyncConnection.tsx";
import SteamContactSyncSettings from "SteamContactSyncSettings.tsx";
import SteamContactSyncUtils from "SteamContactSyncUtils.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";
import ConnectedAccountsStore from "../../../stores/ConnectedAccountsStore.tsx";
import RelationshipStore from "../../../stores/RelationshipStore.tsx";

const require = globalThis.__r;

require = fn;
function getSteamConnection() {
  const accounts = ConnectedAccountsStore.getAccounts();
  return accounts.find((type) => type.type === constants.STEAM && !type.revoked);
}
const AppState = fn(17).AppState;
const Constants = fn(1071);
({ PlatformTypes: closure_10, RelationshipTypes: closure_11, WebBrowserType: closure_12 } = Constants);
const mobile_nuf_steam_contact_sync = "mobile_nuf_steam_contact_sync";
let c14 = 120000;
let closure_15 = new LoggerDefault("SteamContactSync");
const size = fn(2);
let result = size.fileFinishedImporting("modules/nuf/native/useSteamContactSync.tsx");

export default function useSteamContactSync(current) {
  function sendFriendRequests() {
    const self = this;
    const apply = closure_32.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }
  closure_32 = async function _sendFriendRequests(arg0) {
    dependencyMap = arg0;
    c13 = 0;
    c14 = 0;
    c11 = 0;
    return (async (arg0) => {
      if (c14 === 2) {
        c14 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          let obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        while (true) {
          c14 = 2;
          let tmp5 = c13;
          if (0 === c13) {
            if (arg0 === 1) {
              c14 = 3;
              throw value;
            } else if (arg0 === 2) {
              c14 = 3;
              let obj3 = { value, done: true };
              return obj3;
            } else {
              closure_10 = tmp;
              closure_137_1 = undefined;
              closure_137_2 = undefined;
              closure_137_3 = undefined;
              closure_137_4 = undefined;
              closure_137_5 = undefined;
              closure_137_6 = undefined;
              let current = ref.current;
              closure_137_0 = current;
              if (callback(current.operation)) {
                if (!current.busy) {
                  current.busy = true;
                  let sum = current.operation + 1;
                  current.operation = sum;
                  closure_137_1 = sum;
                  let tmp34 = findFriends("sending");
                  let _Set = Set;
                  let tmp36 = new.target;
                  let tmp37 = new.target;
                  set = new Set(first3);
                  closure_137_3 = set;
                  closure_137_4 = function _loop(userId) {
                    c4 = 0;
                    c5 = 0;
                    c3 = 0;
                    return (function* _loop(arg0) {
                      if (c5 === 2) {
                        c5 = 3;
                        throw new TypeError("Generator functions may not be called on executing generators");
                      } else if (tmp6 === 3) {
                        if (arg0 === 1) {
                          throw value;
                        } else if (arg0 === 2) {
                          const obj2 = { value, done: true };
                          return obj2;
                        } else {
                          return { value: "JSON", done: null };
                        }
                      } else {
                        try {
                          c5 = 2;
                          if (0 === v2) {
                            if (arg0 === 1) {
                              c5 = 3;
                              throw value;
                            } else if (arg0 === 2) {
                              c5 = 3;
                              const obj3 = { value, done: true };
                              return obj3;
                            } else {
                              closure_2 = tmp3;
                              closure_1 = tmp7;
                              closure_129_0 = userId;
                              if (closure_1_17(closure_2_1)) {
                                const sentIds2 = dependencyMap.sentIds;
                                if (!sentIds2.has(userId)) {
                                  if (relationshipType.getRelationshipType(userId) === constants.NONE) {
                                    c3 = 1;
                                    const obj4 = { userId, context: null, fromFriendSuggestion: true, steamAccountId: null };
                                    const obj5 = { location: _location };
                                    obj4.context = obj5;
                                    obj4.steamAccountId = dependencyMap.resultSteamAccountId;
                                    v2 = 2;
                                    c5 = 1;
                                    const obj6 = { value: closure_2_1(8122).addRelationship(obj4, undefined, dependencyMap(8122).RelationshipErrorUXConfig.SHOW_ONLY_IF_ACTION_NEEDED), done: false };
                                    return obj6;
                                  }
                                }
                                set.delete(userId);
                                v2(/* F149034 */ function() { ... });
                                c5 = 3;
                                return { value: 0, done: true };
                              } else {
                                c5 = 3;
                                const obj7 = { value: { v: "isArray" }, done: true };
                                return obj7;
                              }
                            }
                          } else {
                            if (1 === tmp7) {
                              c3 = 0;
                              if (closure_1_17(closure_130_1)) {
                                closure_130_3.add(closure_129_0);
                                c5 = 3;
                              } else {
                                c5 = 3;
                                const obj9 = { value: { v: "isArray" }, done: true };
                                return obj9;
                              }
                            } else if (arg0 === 1) {
                              c5 = 3;
                              throw value;
                            } else if (arg0 !== 2) {
                              if (closure_1_17(closure_130_1)) {
                                closure_130_0.sentFriendRequest = true;
                                const sentIds = closure_130_0.sentIds;
                                sentIds.add(closure_129_0);
                                closure_130_3.delete(closure_129_0);
                                const _Set = Set;
                                set = new Set(closure_130_0.sentIds);
                                closure_1_6(set);
                                v2(/* F149035 */ function() { ... });
                                c3 = 0;
                              } else {
                                c3 = 0;
                                c5 = 3;
                                const obj = { value: { v: "isArray" }, done: true };
                                return obj;
                              }
                            }
                            c3 = 0;
                            c5 = 3;
                            const obj10 = { value, done: true };
                            return obj10;
                          }
                        } catch (tmp41) {
                          if (tmp4 === c3) {
                            c5 = tmp2;
                            throw tmp41;
                          } else {
                            v2 = tmp;
                          }
                        }
                      }
                    })();
                  };
                  closure_1 = dependencyMap[Symbol.iterator]();
                  if (closure_1 === undefined) {
                    if (closure_138_17(closure_137_1)) {
                      closure_137_0.busy = false;
                      closure_6 = closure_137_3;
                      closure_5 = closure_137_3[Symbol.iterator]();
                      while (closure_5 !== undefined) {
                        constants = 3;
                        closure_137_6 = tmp64;
                        let sentIds = closure_137_0.sentIds;
                        let hasItem = sentIds.has(closure_137_6);
                        if (!hasItem) {
                          hasItem = tmp2.getRelationshipType(closure_137_6) !== constants.NONE;
                        }
                        if (hasItem) {
                          let deleteResult = closure_137_3.delete(closure_137_6);
                        }
                        constants = 0;
                        continue;
                      }
                      let tmp82 = closure_138_8(closure_137_3);
                      let str9 = "ok";
                      if (closure_137_3.size > 0) {
                        str9 = "send_failed";
                      }
                      let tmp83Result = closure_138_1(str9);
                    }
                  } else {
                    constants = 1;
                    closure_137_5 = tmp43;
                    let tmp97 = closure_137_4(closure_137_5);
                    iter4 = tmp97[tmp89.iterator]();
                    let str20 = "iterator is not an object";
                    let ensureObjectResult = HermesBuiltin.ensureObject("iterator is not an object");
                    next = iter4.next;
                    set = undefined;
                  }
                }
              }
              c14 = 3;
              return { value: "JSON", done: null };
            }
          } else if (1 === tmp5) {
            constants = 0;
            closure_1.return();
            throw closure_1_12;
          } else {
            if (2 === tmp5) {
              constants = 2;
              if (arg0 === 1) {
                c14 = 3;
                throw value;
              } else {
                set = value;
                if (arg0 === 2) {
                  set = value;
                  constants = 1;
                  let str6 = "return";
                  let method = HermesBuiltin.getMethod("return");
                  if (method === undefined) {
                    constants = 0;
                    closure_1.return();
                    c14 = 3;
                    let obj4 = { value, done: true };
                    return obj4;
                  } else {
                    let iter2 = method(set);
                    let str7 = "iterator.return() did not return an object";
                    let ensureObjectResult1 = HermesBuiltin.ensureObject("iterator.return() did not return an object");
                    if (iter2.done) {
                      constants = 0;
                      closure_1.return();
                      c14 = 3;
                      let obj = { value: iter2.value, done: true };
                      return obj;
                    } else {
                      c13 = 2;
                      c14 = 1;
                      return iter2;
                    }
                  }
                } else {
                  constants = 1;
                  let tmp20 = value;
                }
              }
            } else if (3 === tmp5) {
              constants = 1;
              let str = "throw";
              let method1 = HermesBuiltin.getMethod("throw");
              if (method1 === undefined) {
                let str3 = "return";
                let method2 = HermesBuiltin.getMethod("return");
                if (method2 !== undefined) {
                  let str4 = "iterator.return() did not return an object";
                  let ensureObjectResult2 = HermesBuiltin.ensureObject("iterator.return() did not return an object");
                }
                let str5 = "yield* delegate must have a .throw() method";
                throw new TypeError("yield* delegate must have a .throw() method");
              } else {
                let iter = method1(closure_1_12);
                let str2 = "iterator.throw() did not return an object";
                let ensureObjectResult3 = HermesBuiltin.ensureObject("iterator.throw() did not return an object");
                if (iter.done) {
                  iter3 = iter;
                } else {
                  c13 = 2;
                  c14 = 1;
                  return iter;
                }
              }
            } else {
              constants = 0;
              closure_5.return();
              throw closure_1_12;
            }
            value = iter3.value;
            closure_137_2 = value;
            if (0 !== value) {
              if (closure_137_2) {
                constants = 0;
                closure_1.return();
                c14 = 3;
                let obj5 = { value: closure_137_2.v, done: true };
                return obj5;
              }
            }
            constants = 0;
          }
          iter3 = next(tmp20);
          let str8 = "iterator.next() did not return an object";
          let ensureObjectResult4 = HermesBuiltin.ensureObject("iterator.next() did not return an object");
          if (!iter3.done) {
            c13 = 2;
            c14 = 1;
            return iter3;
          }
        }
      }
    })();
  };
  [first, findFriends] = first2.useState("intro");
  _require = first;
  let tmp3 = _slicedToArray(first2.useState(null), 2);
  dependencyMap = tmp3[1];
  [first1, _slicedToArray] = first2.useState(new Set());
  set = new Set();
  [first2, AppState] = first2.useState(new Set());
  const set1 = new Set();
  [first3, closure_8] = first2.useState(new Set());
  const set2 = new Set();
  items = [first4];
  const items1 = [first3, first2];
  const stateFromStores = require("initialize").useStateFromStores(items, () => SteamContactSyncUtils.countSteamContactSyncAddableFriends(first3, first2, (arg0) => relationshipType.getRelationshipType(arg0)), items1);
  [first4, closure_10] = first2.useState(0);
  [first5, closure_12] = first2.useState(0);
  [first6, closure_14] = first2.useState(false);
  const ref = first2.useRef(current);
  ref.current = current;
  let obj3 = { active: false, busy: false, linking: false, linkSucceeded: false, pendingSearchOperation: null, linkStatus: "unknown", browserOpeningOperation: null, browserConnectionPending: false, browserConnectionChecking: false, browserConnectionScheduled: false, browserConnectionDeadline: 0, browserConnectionIds: null, browserConnectionState: null, browserConnectionBackoff: null, appState: null, linkGeneration: 0, linkTimer: null, returnTimer: null, operation: 0, userId: null, controller: null, unregisterLinks: null, sentFriendRequest: false, sentIds: null, resultSteamAccountId: "formatToPlainString", needsLinkSettingsSave: null, settingsState: false, routerOwnsSettings: false, exitSaveQueued: null, backoff: "Dummy implementation" };
  let obj2 = require("initialize");
  obj3.browserConnectionIds = new Set();
  const set3 = new Set();
  let tmp23 = findFriends;
  obj3.browserConnectionBackoff = new findFriends(559)(1000, 8000);
  let str = AppState.currentState;
  if (str == null) {
    str = "active";
  }
  obj3.appState = str;
  obj3.userId = first3.getId();
  let tmp24 = new findFriends(559)(1000, 8000);
  obj3.unregisterLinks = new Set();
  const set4 = new Set();
  obj3.sentIds = new Set();
  const set5 = new Set();
  obj3.backoff = new tmp23(559)(1000, 8000);
  closure_16 = first2.useRef(obj3);
  const callback = obj.useCallback((arg0) => {
    const current = closure_16.current;
    let active = current.active;
    if (active) {
      active = current.operation === arg0;
    }
    if (active) {
      active = current.userId === AuthenticationStore.getId();
    }
    return active;
  }, []);
  const callback1 = obj.useCallback(() => {
    const current = closure_16.current;
    if (null != current.returnTimer) {
      const _clearTimeout = clearTimeout;
      clearTimeout(current.returnTimer);
    }
    current.returnTimer = null;
  }, []);
  const items2 = [callback1];
  const callback2 = obj.useCallback(() => {
    const current = closure_16.current;
    if (null != current.linkTimer) {
      const _clearTimeout = clearTimeout;
      clearTimeout(current.linkTimer);
    }
    current.linkTimer = null;
    callback1();
  }, items2);
  const items3 = [callback2];
  const callback3 = obj.useCallback(() => {
    const current = closure_16.current;
    callback2();
    current.linking = false;
    current.linkSucceeded = false;
    current.pendingSearchOperation = null;
    current.linkGeneration = current.linkGeneration + 1;
    current.browserConnectionPending = false;
    current.browserConnectionScheduled = false;
    const browserConnectionBackoff = current.browserConnectionBackoff;
    browserConnectionBackoff.cancel();
    for (const item10016 of tmp3) {
      let item10016Result = item10016();
      continue;
    }
    const unregisterLinks = current.unregisterLinks;
    unregisterLinks.clear();
  }, items3);
  const callback4 = obj.useCallback(() => {
    const current = closure_16.current;
    const userId = current.userId;
    if (current.routerOwnsSettings) {
      current.needsLinkSettingsSave = false;
    } else {
      let exitSaveQueued = null == userId;
      if (!exitSaveQueued) {
        exitSaveQueued = userId !== AuthenticationStore.getId();
      }
      if (!exitSaveQueued) {
        exitSaveQueued = current.exitSaveQueued;
      }
      if (!exitSaveQueued) {
        exitSaveQueued = !current.needsLinkSettingsSave;
      }
      if (!exitSaveQueued) {
        exitSaveQueued = SteamContactSyncConnection.hasDisconnectedSteamContactSyncConnection(userId);
      }
      if (!exitSaveQueued) {
        current.exitSaveQueued = true;
        const result = SteamContactSyncSettings.queueSteamContactSyncSave(asyncGeneratorStep(async () => {
          if (c4 === 2) {
            c4 = 3;
            throw new TypeError("Generator functions may not be called on executing generators");
          } else if (tmp6 === 3) {
            if (arg0 === 1) {
              throw value;
            } else if (arg0 === 2) {
              const obj3 = { value, done: true };
              return obj3;
            } else {
              return { value: "JSON", done: null };
            }
          } else {
            try {
              c4 = 2;
              if (0 === c2) {
                if (arg0 === 1) {
                  c4 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c4 = 3;
                  const obj4 = { value, done: true };
                  return obj4;
                } else {
                  closure_1 = tmp3;
                  c3 = 1;
                  if (current.needsLinkSettingsSave) {
                    const settingsState = tmp21.settingsState;
                    let _undefined = settingsState;
                    if (settingsState == null) {
                      _undefined = undefined;
                    }
                    c2 = 2;
                    c4 = 1;
                    const obj5 = {
                      value: _undefined(c2[13]).saveSteamContactSyncSettings(() => closure_1_1 === id.getId(), () => {
                                  _undefined.needsLinkSettingsSave = false;
                                }, _undefined),
                      done: false
                    };
                    return obj5;
                  } else {
                    c3 = 0;
                    c4 = 3;
                    return { value: "JSON", done: null };
                  }
                }
              } else {
                if (1 === tmp7) {
                  c3 = 0;
                  logger.info("Steam connection settings could not be saved");
                  c4 = 3;
                } else if (arg0 === 1) {
                  c4 = 3;
                  throw value;
                } else if (arg0 !== 2) {
                  c3 = 0;
                }
                c3 = 0;
                c4 = 3;
                const obj = { value, done: true };
                return obj;
              }
            } catch (tmp14) {
              if (tmp4 === c3) {
                c4 = tmp2;
                throw tmp14;
              } else {
                c2 = tmp;
              }
            }
          }
        }));
      }
    }
  }, []);
  const items4 = [callback3, callback4];
  const callback5 = obj.useCallback(() => {
    const current = closure_16.current;
    if (current.active) {
      callback4();
      current.active = false;
      current.busy = false;
      current.operation = current.operation + 1;
      const controller = current.controller;
      if (controller != null) {
        controller.abort();
      }
      callback3();
      const backoff = current.backoff;
      backoff.cancel();
      const current2 = ref.current;
      if (current2 != null) {
        current2(current.userId !== AuthenticationStore.getId() || !current.sentFriendRequest);
        const tmp10 = current.userId !== AuthenticationStore.getId() || !current.sentFriendRequest;
      }
    }
  }, items4);
  const items5 = [callback2, callback1, callback];
  const callback6 = obj.useCallback((arg0, arg1, arg2) => {
    closure_0 = arg0;
    closure_1 = arg2;
    callback2();
    const current = closure_16.current;
    current.linkTimer = setTimeout(() => {
      let tmp2 = callback(closure_0);
      if (tmp2) {
        tmp2 = current.linking || current.pendingSearchOperation === closure_0;
        const tmp3 = current.linking || current.pendingSearchOperation === closure_0;
      }
      if (tmp2) {
        current.linkTimer = null;
        callback1();
        current.browserOpeningOperation = null;
        if (null == closure_1) {
          current.operation = current.operation + 1;
          current.busy = false;
          current.linking = false;
          findFriends("intro");
        } else {
          tmp8();
        }
      }
    }, arg1);
  }, items5);
  first1(function*(arg0, arg1) {
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        let obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_3 = tmp5;
            closure_130_0 = closure_0;
            closure_130_1 = closure_1;
            let current;
            c4 = 1;
            c5 = 1;
            const obj5 = {
              value: closure_0(tmp2[13]).queueSteamContactSyncSave(first1(function*() {
                        if (c0 === 2) {
                          c0 = 3;
                          throw new TypeError("Generator functions may not be called on executing generators");
                        } else if (tmp3 === 3) {
                          if (arg0 === 1) {
                            throw value;
                          } else if (arg0 === 2) {
                            const obj2 = { value, done: true };
                            return obj2;
                          } else {
                            return { value: "JSON", done: null };
                          }
                        } else {
                          try {
                            c0 = 2;
                            if (arg0 === 1) {
                              c0 = 3;
                              throw value;
                            } else if (arg0 === 2) {
                              c0 = 3;
                              const obj = { value, done: true };
                              return obj;
                            } else {
                              c0 = 3;
                              return { value: "JSON", done: null };
                            }
                          } catch (tmp4) {
                            c0 = tmp;
                            throw tmp4;
                          }
                        }
                      })),
              done: false
            };
            return obj5;
          }
        } else {
          if (1 === tmp5) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj6 = { value, done: true };
              return obj6;
            } else if (callback(closure_130_0)) {
              current = ref.current;
              current.busy = false;
              if ("active" === current.appState) {
                c4 = 2;
                c5 = 1;
                const obj7 = { value: closure_130_1(), done: false };
                return obj7;
              } else {
                closure_1_14(true);
                closure_1("failed");
              }
            }
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            let obj = { value, done: true };
            return obj;
          }
          c5 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp23) {
        c5 = tmp;
        throw tmp23;
      }
    }
  });
  const items6 = [callback];
  const callback7 = obj.useCallback(function() {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items6);
  const items7 = [callback7, callback6];
  const callback8 = obj.useCallback((pendingSearchOperation, arg1) => {
    closure_0 = pendingSearchOperation;
    closure_1 = arg1;
    const current = closure_16.current;
    current.pendingSearchOperation = pendingSearchOperation;
    callback6(pendingSearchOperation, closure_14, () => {
      current.pendingSearchOperation = null;
      current.linking = false;
      current.linkSucceeded = false;
      if ("active" !== current.appState) {
        current.busy = false;
        closure_14(true);
        findFriends("failed");
      } else {
        current.busy = true;
        callback7(closure_0, closure_1);
      }
    });
  }, items7);
  findFriends = function findFriends() {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  };
  _require = first1(function*() {
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp8 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c5 = 2;
        if (0 === v6) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_128_0 = undefined;
            closure_128_1 = undefined;
            let steamContactSyncLinkEpoch;
            closure_128_3 = undefined;
            closure_128_4 = undefined;
            let body;
            closure_128_6 = undefined;
            closure_128_7 = undefined;
            let status;
            const current = ref.current;
            closure_128_0 = current;
            if (callback(current.operation)) {
              if (!current.busy) {
                callback3();
                current.busy = true;
                const sum = current.operation + 1;
                current.operation = sum;
                closure_128_1 = sum;
                steamContactSyncLinkEpoch = tmp6(tmp195[12]).getSteamContactSyncLinkEpoch();
                current.resultSteamAccountId = undefined;
                const _AbortController = AbortController;
                const abortController = new AbortController();
                current.controller = abortController;
                tmp4("searching");
                closure_1_14(false);
                c3 = 2;
                const tmp184 = ref();
                const accounts = closure_8.getAccounts();
                const found = accounts.filter((type) => type.type === constants.STEAM && !type.revoked);
                let id;
                if (1 === found.length) {
                  id = found[0].id;
                }
                closure_128_3 = id;
                if (null != tmp184) {
                  if (!tmp184.friendSync) {
                    v6 = 4;
                    c5 = 1;
                    const obj5 = { value: findFriends(tmp195[14]).setFriendSync(constants.STEAM, tmp184.id, true), done: false };
                    return obj5;
                  }
                }
                const HTTP = tmp6(tmp195[15]).HTTP;
                const obj6 = { url: "/users/@me/connections/steam/friend-matches", oldFormErrors: true, rejectWithError: true, retries: 0, timeout: 20000, signal: closure_128_0.controller.signal };
                v6 = 3;
                c5 = 1;
                const obj8 = { value: HTTP.post(obj6), done: false };
                return obj8;
              }
            }
            c5 = 3;
          }
        } else if (1 !== tmp9) {
          if (2 === tmp9) {
            c3 = 1;
            closure_128_9 = tmp195;
            if (callback(closure_128_1)) {
              status = closure_128_9.status;
              if (404 === status) {
                ref.info("Steam friend matching is unavailable; continuing onboarding");
                callback5();
              } else {
                let str2 = "failed";
                if (429 === status) {
                  str2 = "rate_limited";
                }
                tmp4(str2);
              }
            }
          } else if (3 === tmp9) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              if (callback(closure_128_1)) {
                closure_128_0.busy = false;
              }
              c5 = 3;
              const obj10 = { value, done: true };
              return obj10;
            } else {
              closure_128_4 = value;
              if (callback(closure_128_1)) {
                body = closure_128_4.body;
                if ("not_connected" === body.status) {
                  if (steamContactSyncLinkEpoch !== obj19.getSteamContactSyncLinkEpoch()) {
                    v6 = 5;
                    c5 = 1;
                    const obj11 = {
                      value: tmp6(tmp195[13]).queueSteamContactSyncSave(first1(function*() {
                                        if (c0 === 2) {
                                          c0 = 3;
                                          throw new TypeError("Generator functions may not be called on executing generators");
                                        } else if (tmp3 === 3) {
                                          if (arg0 === 1) {
                                            throw value;
                                          } else if (arg0 === 2) {
                                            const obj2 = { value, done: true };
                                            return obj2;
                                          } else {
                                            return { value: "JSON", done: null };
                                          }
                                        } else {
                                          try {
                                            c0 = 2;
                                            if (arg0 === 1) {
                                              c0 = 3;
                                              throw value;
                                            } else if (arg0 === 2) {
                                              c0 = 3;
                                              const obj = { value, done: true };
                                              return obj;
                                            } else {
                                              c0 = 3;
                                              return { value: "JSON", done: null };
                                            }
                                          } catch (tmp4) {
                                            c0 = tmp;
                                            throw tmp4;
                                          }
                                        }
                                      })),
                      done: false
                    };
                    return obj11;
                  } else {
                    closure_128_0.linkStatus = "not_connected";
                    if (null != closure_128_0.userId) {
                      const result = tmp6(tmp195[12]).setSteamContactSyncConnectionLinked(closure_128_0.userId, false);
                      const obj7 = tmp6(tmp195[12]);
                    }
                  }
                  obj19 = tmp6(tmp195[12]);
                }
                if ("ok" === body.status) {
                  const accounts1 = closure_8.getAccounts();
                  closure_128_6 = accounts1.filter((type) => type.type === constants.STEAM && !type.revoked);
                  let tmp96;
                  if (1 === closure_128_6.length) {
                    if (closure_128_6[0].id === closure_128_3) {
                      tmp96 = closure_128_3;
                    }
                  }
                  closure_128_0.resultSteamAccountId = tmp96;
                  const backoff = closure_128_0.backoff;
                  backoff.succeed();
                  const friend_suggestions = body.friend_suggestions;
                  closure_128_7 = friend_suggestions.filter((suggested_user) => relationshipType.getRelationshipType(suggested_user.suggested_user.id) === constants2.NONE);
                  const obj14 = {};
                  const merged = Object.assign(body);
                  obj14.friend_suggestions = closure_128_7;
                  let tmp112 = body.friend_suggestions.length > 0;
                  if (tmp112) {
                    tmp112 = 0 === closure_128_7.length;
                  }
                  obj14.allMatchesFiltered = tmp112;
                  tmp195(obj14);
                  const _Set = Set;
                  const found1 = closure_128_7.filter((suggested_user) => {
                    sentIds = sentIds.sentIds;
                    return !sentIds.has(suggested_user.suggested_user.id);
                  });
                  set = new Set(found1.map((suggested_user) => suggested_user.suggested_user.id));
                  v6(set);
                  tmp4("ok");
                } else {
                  if ("private" !== body.status) {
                    if ("rate_limited" !== body.status) {
                      let str = "failed";
                    }
                    tmp82(str);
                  }
                  str = body.status;
                }
                c3 = 1;
              } else {
                c3 = 0;
                if (callback(closure_128_1)) {
                  closure_128_0.busy = false;
                }
                c5 = 3;
                return { value: "JSON", done: null };
              }
            }
          } else if (4 === tmp9) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              if (callback(closure_128_1)) {
                closure_128_0.busy = false;
              }
              c5 = 3;
              const obj15 = { value, done: true };
              return obj15;
            } else if (!callback(closure_128_1)) {
              c3 = 0;
              if (callback(closure_128_1)) {
                closure_128_0.busy = false;
              }
              c5 = 3;
              return { value: "JSON", done: null };
            }
          } else {
            if (5 === tmp9) {
              if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 0;
                if (callback(closure_128_1)) {
                  closure_128_0.busy = false;
                }
                c5 = 3;
                const obj16 = { value, done: true };
                return obj16;
              } else if (callback(closure_128_1)) {
                closure_128_0.busy = false;
                if ("active" === closure_128_0.appState) {
                  if (!obj2.getIsInAppBrowserOpen()) {
                    if (null == closure_128_0.browserOpeningOperation) {
                      v6 = 6;
                      c5 = 1;
                      const obj17 = { value: closure_129_1(), done: false };
                      return obj17;
                    }
                  }
                  obj2 = tmp6(tmp195[16]);
                }
                callback8(closure_128_1, closure_129_1);
              } else {
                c3 = 0;
                if (callback(closure_128_1)) {
                  closure_128_0.busy = false;
                }
                c5 = 3;
                return { value: "JSON", done: null };
              }
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              if (callback(closure_128_1)) {
                closure_128_0.busy = false;
              }
              c5 = 3;
              let obj = { value, done: true };
              return obj;
            }
            c3 = 0;
            if (callback(closure_128_1)) {
              closure_128_0.busy = false;
            }
            c5 = 3;
            const obj18 = { value: undefined, done: true };
            return obj18;
          }
          c3 = 0;
          if (callback(closure_128_1)) {
            closure_128_0.busy = false;
          }
        }
        c3 = 0;
        if (callback(closure_128_1)) {
          closure_128_0.busy = false;
        }
        throw tmp195;
      } catch (tmp195) {
        if (tmp5 === c3) {
          c5 = tmp3;
          throw tmp195;
        } else if (tmp2 === tmp197) {
          v6 = tmp2;
        } else {
          v6 = tmp;
        }
      }
    }
  });
  const items8 = [callback3, callback5, callback, callback8];
  const callback9 = obj.useCallback(findFriends, items8);
  const items9 = [callback2, callback1, callback9, callback];
  const callback10 = obj.useCallback(() => {
    const current = closure_16.current;
    ({ pendingSearchOperation, operation } = current);
    if (callback(current.operation)) {
      if (current.linking) {
        if ("active" === current.appState) {
          if (!obj.getIsInAppBrowserOpen()) {
            if (null == current.browserOpeningOperation) {
              if (!current.linkSucceeded) {
                if (!tmp) {
                  if (null == current.returnTimer) {
                    operation = current.operation;
                    const _setTimeout = setTimeout;
                    current.returnTimer = setTimeout(() => {
                      current.returnTimer = null;
                      let tmp2 = callback(operation) && current.linking;
                      if (tmp2) {
                        tmp2 = "active" === current.appState;
                      }
                      if (tmp2) {
                        tmp2 = !BrowserManager.getIsInAppBrowserOpen();
                      }
                      if (tmp2) {
                        tmp2 = null == current.browserOpeningOperation;
                      }
                      if (tmp2) {
                        callback2();
                        current.operation = current.operation + 1;
                        current.busy = false;
                        current.linking = false;
                        findFriends("intro");
                      }
                    }, 10000);
                  }
                }
              }
              current.pendingSearchOperation = null;
              current.busy = false;
              callback9();
            }
          }
          obj = closure_0(6075);
        }
        callback1();
      }
      tmp = pendingSearchOperation === operation;
    }
  }, items9);
  const items10 = [callback3, callback9, callback10, callback, callback8];
  const callback11 = obj.useCallback(first1(function*() {
    if (c8 === 2) {
      c8 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp8 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c8 = 2;
        if (0 === c7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_4 = tmp4;
            closure_3 = tmp6;
            closure_131_0 = undefined;
            closure_131_1 = undefined;
            let flag2 = closure_0;
            if (closure_0 === undefined) {
              flag2 = false;
            }
            closure_131_0 = flag2;
            closure_131_1 = closure_1;
            let current;
            closure_131_4 = undefined;
            closure_131_3 = function ownsRecovery() {
              let active = settingsState.active;
              if (active) {
                active = settingsState.userId === first3.getId();
              }
              return active;
            };
            closure_131_5 = function save() {
              const self = this;
              const apply = closure_6.apply;
              if (typeof apply === "unknown") {
                let applyArgumentsResult = HermesBuiltin.applyArguments(self);
              } else {
                applyArgumentsResult = apply(self, arguments);
              }
              return applyArgumentsResult;
            };
            closure_131_6 = function _save() {
              const self = this;
              const tmp = first1(function*() {
                yield closure_2_0(closure_2_2[13]).saveSteamContactSyncSettings(() => closure_2_17(closure_1_4), () => {
                  closure_1_2.needsLinkSettingsSave = false;
                }, closure_2_1);
                return value;
              });
              closure_6 = tmp;
              const apply = tmp.apply;
              if (typeof apply === "unknown") {
                let applyArgumentsResult = HermesBuiltin.applyArguments(self);
              } else {
                applyArgumentsResult = apply(self, arguments);
              }
              return applyArgumentsResult;
            };
            c7 = 1;
            c8 = 1;
            return { value: "formatToPlainString", done: true };
          }
        } else if (1 === tmp9) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            current = closure_132_16.current;
            let settingsState = closure_131_1;
            if (closure_131_1 == null) {
              settingsState = null;
            }
            current.settingsState = settingsState;
            closure_132_20();
            const sum = current.operation + 1;
            current.operation = sum;
            closure_131_4 = sum;
            current.busy = true;
            closure_132_1("saving_settings");
            current.routerOwnsSettings = closure_131_0;
            c6 = 2;
            if (closure_131_0) {
              closure_131_5();
            } else {
              const result = closure_0(settingsState[13]).queueSteamContactSyncSave(closure_131_5);
              const obj3 = closure_0(settingsState[13]);
            }
            c7 = 4;
            c8 = 1;
          }
        } else if (2 === tmp9) {
          c6 = 0;
          current.routerOwnsSettings = false;
          throw closure_5;
        } else if (3 === tmp9) {
          c6 = 1;
          if (closure_132_17(closure_131_4)) {
            current.busy = false;
            closure_132_1("settings_failed");
          }
          c6 = 0;
          current.routerOwnsSettings = false;
          c8 = 3;
          const obj6 = { value: closure_131_3(), done: true };
          return obj6;
        } else if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 0;
          current.routerOwnsSettings = false;
          c8 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          if (null == value) {
            closure_131_3();
            c6 = 0;
            current.routerOwnsSettings = false;
            c8 = 3;
          }
          current.linking = true;
          current.linkSucceeded = true;
          closure_132_1("linking");
          closure_132_25(closure_131_4, closure_132_26);
          closure_132_27();
        }
      } catch (tmp72) {
        closure_5 = tmp72;
        if (tmp5 === c6) {
          c8 = tmp3;
          throw tmp72;
        } else if (tmp2 === tmp74) {
          c7 = tmp;
        } else {
          c7 = tmp3;
        }
      }
    }
  }), items10);
  function scheduleBrowserConnectionCheck() {
    function isWaiting() {
      let browserConnectionPending = current.active;
      if (browserConnectionPending) {
        browserConnectionPending = current.userId === AuthenticationStore.getId();
      }
      if (browserConnectionPending) {
        browserConnectionPending = current.browserConnectionPending;
      }
      if (browserConnectionPending) {
        browserConnectionPending = current.browserConnectionIds === browserConnectionIds;
      }
      return browserConnectionPending;
    }
    function hasNewConnection() {
      return SteamContactSyncConnection.hasConfirmedSteamContactSyncConnection(ConnectedAccountsStore.getAccounts(), browserConnectionIds);
    }
    const current = closure_16.current;
    const browserConnectionIds = current.browserConnectionIds;
    let browserConnectionPending = current.active;
    if (browserConnectionPending) {
      browserConnectionPending = current.userId === first3.getId();
    }
    if (browserConnectionPending) {
      browserConnectionPending = current.browserConnectionPending;
    }
    if (browserConnectionPending) {
      browserConnectionPending = current.browserConnectionIds === browserConnectionIds;
    }
    if (browserConnectionPending) {
      if (!current.browserConnectionChecking) {
        if (!current.browserConnectionScheduled) {
          if (current.browserConnectionDeadline > 0) {
            let _Date = Date;
            if (Date.now() >= current.browserConnectionDeadline) {
              current.browserConnectionPending = false;
              ref.info("Steam connection was not confirmed before the browser return deadline");
            }
            return tmp9;
          }
          let isInAppBrowserOpen = "active" !== current.appState;
          if (!isInAppBrowserOpen) {
            isInAppBrowserOpen = closure_0(6075).getIsInAppBrowserOpen();
            let obj = closure_0(6075);
          }
          if (!isInAppBrowserOpen) {
            isInAppBrowserOpen = null != current.browserOpeningOperation;
          }
          if (!isInAppBrowserOpen) {
            current.browserConnectionScheduled = true;
            const browserConnectionBackoff = current.browserConnectionBackoff;
            browserConnectionBackoff.fail(first1(function*() {
              if (c5 === 2) {
                c5 = 3;
                throw new TypeError("Generator functions may not be called on executing generators");
              } else if (tmp7 === 3) {
                if (arg0 === 1) {
                  throw value;
                } else if (arg0 === 2) {
                  let obj3 = { value, done: true };
                  return obj3;
                } else {
                  return { value: "JSON", done: null };
                }
              } else {
                try {
                  c5 = 2;
                  if (0 === c4) {
                    if (arg0 === 1) {
                      c5 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c5 = 3;
                      let obj4 = { value, done: true };
                      return obj4;
                    } else {
                      closure_1 = tmp4;
                      current.browserConnectionScheduled = false;
                      if (isWaiting()) {
                        if ("active" === current.appState) {
                          if (!obj9.getIsInAppBrowserOpen()) {
                            if (current.browserConnectionDeadline > 0) {
                              const _Date = Date;
                              if (Date.now() >= current.browserConnectionDeadline) {
                                current.browserConnectionPending = false;
                              }
                            }
                            if (0 === current.browserConnectionDeadline) {
                              const _Date2 = Date;
                              current.browserConnectionDeadline = Date.now() + closure_2_14;
                            }
                            current.browserConnectionChecking = true;
                            c3 = 2;
                            c4 = 3;
                            c5 = 1;
                            let obj6 = { value: browserConnectionIds(isWaiting[14]).fetch(), done: false };
                            return obj6;
                          }
                          obj9 = current(isWaiting[16]);
                        }
                      }
                      c5 = 3;
                    }
                  } else if (1 !== tmp8) {
                    if (2 === tmp8) {
                      c3 = 1;
                      logger.info("Steam connection could not be confirmed after browser return");
                    } else if (3 === tmp8) {
                      if (arg0 === 1) {
                        c5 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        c3 = 0;
                        closure_129_0.browserConnectionChecking = false;
                        scheduleBrowserConnectionCheck();
                        c5 = 3;
                        let obj7 = { value, done: true };
                        return obj7;
                      } else {
                        if (closure_129_2()) {
                          if (closure_129_3()) {
                            c4 = 4;
                            c5 = 1;
                            let obj8 = {
                              value: current(isWaiting[13]).queueSteamContactSyncSave(hasNewConnection(function*() {
                                              if (c4 === 2) {
                                                c4 = 3;
                                                throw new TypeError("Generator functions may not be called on executing generators");
                                              } else if (tmp4 === 3) {
                                                if (arg0 === 1) {
                                                  throw value;
                                                } else if (arg0 === 2) {
                                                  const obj3 = { value, done: true };
                                                  return obj3;
                                                } else {
                                                  return { value: "JSON", done: null };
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
                                                      const obj4 = { value, done: true };
                                                      return obj4;
                                                    } else {
                                                      closure_2 = tmp5;
                                                      closure_1 = tmp2;
                                                      closure_129_0 = undefined;
                                                      closure_129_1 = undefined;
                                                      if (dependencyMap()) {
                                                        if (v0()) {
                                                          const userId = tmp4.userId;
                                                          closure_129_0 = userId;
                                                          if (null != userId) {
                                                            tmp4.linkStatus = "linked";
                                                            tmp4.needsLinkSettingsSave = true;
                                                            const result = tmp4(15504).setSteamContactSyncConnectionLinked(userId, true);
                                                            logger.info("Steam connection confirmed after browser return");
                                                            const browserConnectionState = tmp4.browserConnectionState;
                                                            c0 = browserConnectionState;
                                                            if (browserConnectionState == null) {
                                                              c0 = undefined;
                                                            }
                                                            closure_129_1 = c0;
                                                            c3 = 1;
                                                            c4 = 1;
                                                            const obj6 = { value: closure_1_28(true, c0), done: false };
                                                            return obj6;
                                                          }
                                                        }
                                                      }
                                                    }
                                                  } else if (1 === tmp5) {
                                                    if (arg0 === 1) {
                                                      c4 = 3;
                                                      throw value;
                                                    } else if (arg0 === 2) {
                                                      c4 = 3;
                                                      const obj7 = { value, done: true };
                                                      return obj7;
                                                    } else if (!value) {
                                                      c3 = 2;
                                                      c4 = 1;
                                                      const obj8 = { value: tmp4(15505).saveSteamContactSyncSettings(() => closure_1_0 === id.getId(), undefined, closure_129_1), done: false };
                                                      return obj8;
                                                    }
                                                  } else if (arg0 === 1) {
                                                    c4 = 3;
                                                    throw value;
                                                  } else if (arg0 === 2) {
                                                    c4 = 3;
                                                    const obj = { value, done: true };
                                                    return obj;
                                                  }
                                                  c4 = 3;
                                                  return { value: "JSON", done: null };
                                                } catch (tmp21) {
                                                  c4 = tmp;
                                                  throw tmp21;
                                                }
                                              }
                                            })),
                              done: false
                            };
                            return obj8;
                          }
                        }
                        c3 = 0;
                        closure_129_0.browserConnectionChecking = false;
                        scheduleBrowserConnectionCheck();
                        c5 = 3;
                        return { value: "JSON", done: null };
                      }
                    } else if (arg0 === 1) {
                      c5 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c3 = 0;
                      closure_129_0.browserConnectionChecking = false;
                      scheduleBrowserConnectionCheck();
                      c5 = 3;
                      let obj = { value, done: true };
                      return obj;
                    } else {
                      c3 = 1;
                    }
                    c3 = 0;
                    closure_129_0.browserConnectionChecking = false;
                    scheduleBrowserConnectionCheck();
                  }
                  c3 = 0;
                  closure_129_0.browserConnectionChecking = false;
                  scheduleBrowserConnectionCheck();
                  throw dependencyMap;
                } catch (tmp51) {
                  dependencyMap = tmp51;
                  if (tmp5 === c3) {
                    c5 = tmp3;
                    throw tmp51;
                  } else if (tmp2 === tmp53) {
                    c4 = tmp2;
                  } else {
                    c4 = tmp;
                  }
                }
              }
            }));
          }
        }
      }
    }
  }
  const items11 = [callback11];
  const callback12 = obj.useCallback(scheduleBrowserConnectionCheck, items11);
  const items12 = [callback2, callback11, callback10, callback, callback12, callback6];
  const callback13 = obj.useCallback(first1(function*() {
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp8 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        let obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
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
            closure_3 = tmp3;
            closure_130_0 = undefined;
            closure_130_1 = undefined;
            let linkGeneration;
            let body;
            closure_130_4 = undefined;
            closure_130_5 = undefined;
            state = undefined;
            closure_130_7 = undefined;
            const current = ref.current;
            closure_130_0 = current;
            if (callback(current.operation)) {
              if (!current.busy) {
                current.busy = true;
                const sum = current.operation + 1;
                current.operation = sum;
                closure_130_1 = sum;
                linkGeneration = current.linkGeneration;
                findFriends("linking");
                c5 = 1;
                accounts = accounts.getAccounts();
                const found = accounts.filter((type) => type.type === constants.STEAM);
                let result = "not_connected" === current.linkStatus;
                if (!result) {
                  result = _undefined(tmp6[12]).hasDisconnectedSteamContactSyncConnection(current.userId);
                  const obj8 = _undefined(tmp6[12]);
                }
                if (!result) {
                  let everyResult = found.length > 0;
                  if (everyResult) {
                    everyResult = found.every((revoked) => revoked.revoked);
                  }
                  result = everyResult;
                }
                if (!result) {
                  if ("linked" !== current.linkStatus) {
                    if (!found.some((revoked) => !revoked.revoked)) {
                      _undefined(tmp6[12]);
                    }
                  }
                  current.linkStatus = "linked";
                  current.needsLinkSettingsSave = true;
                  const settingsState = current.settingsState;
                  _undefined = settingsState;
                  if (settingsState == null) {
                    _undefined = undefined;
                  }
                  c6 = 3;
                  c7 = 1;
                  const obj6 = { value: callback11(false, _undefined), done: false };
                  return obj6;
                }
                current.linking = true;
                current.linkSucceeded = false;
                current.browserConnectionPending = false;
                current.browserConnectionScheduled = false;
                const browserConnectionBackoff2 = current.browserConnectionBackoff;
                browserConnectionBackoff2.cancel();
                current.browserConnectionIds = _undefined(tmp6[12]).getLinkedSteamContactSyncConnectionIds(found, result);
                callback6(sum, closure_1_14);
                const obj11 = _undefined(tmp6[12]);
                const obj7 = { location: _location };
                c6 = 2;
                c7 = 1;
                const obj10 = { value: url(tmp6[14]).authorize(constants.STEAM, obj7), done: false };
                return obj10;
              }
            }
          }
        } else {
          if (1 === tmp9) {
            c5 = 0;
            if (closure_131_17(closure_130_1)) {
              closure_131_19();
              closure_130_0.busy = false;
              closure_130_0.linking = false;
              closure_130_0.browserConnectionPending = false;
              const browserConnectionBackoff = closure_130_0.browserConnectionBackoff;
              browserConnectionBackoff.cancel();
              closure_130_0.browserConnectionScheduled = false;
              closure_131_1("not_connected");
            }
          } else if (2 === tmp9) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 0;
              c7 = 3;
              const obj13 = { value, done: true };
              return obj13;
            } else {
              body = value.body;
              if (closure_131_17(closure_130_1)) {
                closure_130_4 = url(tmp6[17]).toURLSafe(body.url);
                value = undefined;
                if (closure_130_4 != null) {
                  const searchParams = closure_130_4.searchParams;
                  value = searchParams.get("openid.return_to");
                }
                closure_130_5 = value;
                let obj4 = url(tmp6[17]);
                url = closure_130_5;
                if (closure_130_5 == null) {
                  url = body.url;
                }
                state = _undefined(tmp6[18]).getCallbackParamsFromURL(url).state;
                if (null == state) {
                  const _Error = Error;
                  const error = new Error("Steam authorization state is missing");
                  throw error;
                } else {
                  closure_130_0.browserConnectionState = state;
                  closure_130_7 = _undefined(tmp6[12]).registerSteamContactSyncConnection(state, (() => {
                    closure_0 = closure_3((arg0) => {
                      let active = arg0;
                      c1 = 0;
                      return (function*(arg0) {
                        if (c1 === 2) {
                          c1 = 3;
                          throw new TypeError("Generator functions may not be called on executing generators");
                        } else if (tmp3 === 3) {
                          if (arg0 === 1) {
                            throw value;
                          } else if (arg0 === 2) {
                            const obj2 = { value, done: true };
                            return obj2;
                          } else {
                            return { value: "JSON", done: null };
                          }
                        } else {
                          try {
                            c1 = 2;
                            if (0 === num3) {
                              num3 = 1;
                              if (arg0 === 1) {
                                c1 = 3;
                                throw value;
                              } else if (arg0 === 2) {
                                c1 = 3;
                                const obj3 = { value, done: true };
                                return obj3;
                              } else {
                                active = active.active;
                                let tmp6 = !active;
                                if (active) {
                                  tmp6 = tmp25.userId !== id.getId();
                                }
                                if (!tmp6) {
                                  tmp6 = tmp25.linkGeneration !== num3;
                                }
                                if (tmp6) {
                                  c1 = 3;
                                } else if (!active) {
                                  let flag = false;
                                  if (closure_2_17(c1)) {
                                    closure_2_19();
                                    tmp25.busy = false;
                                    tmp25.linking = false;
                                    closure_2_1("not_connected");
                                    flag = false;
                                  }
                                }
                                active.needsLinkSettingsSave = true;
                                active.linkStatus = "linked";
                                c1 = num3;
                                const obj4 = { value: closure_2_28(true, closure_1_6), done: false };
                                return obj4;
                              }
                            } else {
                              num3 = 1;
                              if (arg0 === 1) {
                                c1 = 3;
                                throw value;
                              } else {
                                flag = value;
                                if (arg0 === 2) {
                                  c1 = 3;
                                  const obj = { value, done: true };
                                  return obj;
                                }
                              }
                            }
                          } catch (tmp19) {
                            c1 = tmp;
                            throw tmp19;
                          }
                        }
                      })();
                    });
                    return function() {
                      const self = this;
                      const apply = closure_0.apply;
                      if (typeof apply === "unknown") {
                        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                      } else {
                        applyArgumentsResult = apply(self, arguments);
                      }
                      return applyArgumentsResult;
                    };
                  })());
                  const unregisterLinks = closure_130_0.unregisterLinks;
                  unregisterLinks.add(closure_130_7);
                  closure_130_0.browserConnectionPending = true;
                  closure_130_0.browserConnectionDeadline = 0;
                  closure_130_0.browserOpeningOperation = closure_130_1;
                  c5 = 2;
                  const obj17 = _undefined(tmp6[12]);
                  c6 = 5;
                  c7 = 1;
                  const obj14 = { value: _undefined(tmp6[16]).browserManagerOpenUrl(body.url, constants2.IN_APP), done: false };
                  return obj14;
                }
                const obj5 = _undefined(tmp6[18]);
              } else {
                c5 = 0;
                c7 = 3;
                return { value: "JSON", done: null };
              }
            }
          } else if (3 === tmp9) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 0;
              c7 = 3;
              const obj15 = { value, done: true };
              return obj15;
            } else {
              c5 = 0;
              c7 = 3;
              const obj16 = { value: undefined, done: true };
              return obj16;
            }
          } else if (4 === tmp9) {
            c5 = 1;
            if (closure_130_0.browserOpeningOperation === closure_130_1) {
              closure_130_0.browserOpeningOperation = null;
            }
            closure_131_27();
            closure_131_29();
            throw closure_4;
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 !== 2) {
            c5 = 1;
            if (closure_130_0.browserOpeningOperation === closure_130_1) {
              closure_130_0.browserOpeningOperation = null;
            }
            closure_131_27();
            closure_131_29();
            c5 = 0;
          }
          c5 = 1;
          if (closure_130_0.browserOpeningOperation === closure_130_1) {
            closure_130_0.browserOpeningOperation = null;
          }
          closure_131_27();
          closure_131_29();
          c5 = 0;
          c7 = 3;
          let obj = { value, done: true };
          return obj;
        }
        c7 = 3;
      } catch (tmp100) {
        closure_4 = tmp100;
        if (tmp4 === c5) {
          c7 = tmp2;
          throw tmp100;
        } else if (tmp === tmp102) {
          c6 = tmp;
        } else {
          c6 = tmp5;
        }
      }
    }
  }), items12);
  const items13 = [callback3, callback9, callback10, callback4, callback12];
  const effect = obj.useEffect(() => {
    const current = closure_16.current;
    current.active = true;
    closure_1 = closure_0(6075).subscribeToIsInAppBrowserOpen(() => {
      callback10();
      callback12();
    });
    dependencyMap = closure_6.addEventListener("change", (event) => {
      let tmp2 = "background" === current.appState;
      if (tmp2) {
        tmp2 = "active" === event;
      }
      current.appState = event;
      if (tmp2) {
        tmp2 = !BrowserManager.getIsInAppBrowserOpen();
      }
      if (tmp2) {
        current.browserOpeningOperation = null;
      }
      callback10();
      callback12();
    });
    return () => {
      callback4();
      current.active = false;
      current.busy = false;
      current.operation = current.operation + 1;
      const controller = current.controller;
      if (controller != null) {
        controller.abort();
      }
      callback3();
      const backoff = current.backoff;
      backoff.cancel();
      closure_1();
      closure_2.remove();
    };
  }, items13);
  if ("send_failed" !== first) {
    let str2 = first;
  } else {
    str2 = "ok";
  }
  let obj4 = { status: str2, result: tmp3[0], selected: first1, sent: first2, canRetry: null, connect: null, retry: null, addFriend: null, addFriends: null, continueOnboarding: null };
  if ("failed" === first && first6) {
    obj4.canRetry = tmp43;
    obj4.connect = callback13;
    obj4.retry = function retry() {
      const current = closure_16.current;
      if (callback(current.operation)) {
        if (!current.busy) {
          if ("rate_limited" !== current) {
            if ("failed" === tmp) {
              if (first6) {
                closure_14(false);
                current.busy = true;
                const sum = current.operation + 1;
                current.operation = sum;
                sum1("searching");
                callback7(sum, callback9);
              }
            }
            if ("settings_failed" === tmp) {
              if (first5 < 3) {
                closure_12((arg0) => arg0 + 1);
                callback13();
              }
            } else if ("private" === tmp) {
              if ("synced" !== tmp) {
                if (tmp25) {
                  closure_10((arg0) => arg0 + 1);
                }
                sum1 = current.operation + 1;
                current.operation = sum1;
                current.busy = true;
                sum1("searching");
                const backoff = current.backoff;
                backoff.fail(() => {
                  if (callback(sum1)) {
                    current.busy = false;
                    if ("not_connected" === closure_0) {
                      callback13();
                    } else {
                      const accounts = ConnectedAccountsStore.getAccounts();
                      if (null != accounts.find((type) => type.type === constants.STEAM && !type.revoked)) {
                        callback9();
                      } else {
                        callback13();
                      }
                    }
                  }
                });
              } else {
                callback9();
              }
            }
          }
        }
      }
    };
    obj4.addFriend = function addFriend(arg0) {
      items = [arg0];
      return sendFriendRequests(items);
    };
    obj4.addFriends = function addFriends() {
      return sendFriendRequests(first1);
    };
    obj4.continueOnboarding = callback5;
    return obj4;
  } else if ("settings_failed" === first) {
    let tmp44 = first5 < 3;
  } else {
    tmp44 = "rate_limited" !== first;
    if (tmp44) {
      let tmp45 = "private" === first;
      if (!tmp45) {
        tmp45 = first4 < 3;
      }
      tmp44 = tmp45;
    }
  }
};