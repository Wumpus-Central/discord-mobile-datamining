// discord_app/modules/icymi/ICYMIActionCreators.tsx
import BackoffDefault from "../../../discord_common/js/packages/backoff/Backoff.tsx";
import HTTPUtils from "../../../discord_common/js/packages/http-utils/HTTPUtils.tsx";
import UserSettings from "../user_settings/UserSettings.tsx";
import DiscoverRequestState from "DiscoverRequestState.tsx";
import WaterwheelsDiscoverExperiment from "../waterwheels/WaterwheelsDiscoverExperiment.tsx";
import ICYMIExperiment from "ICYMIExperiment.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import InterestPickerSessionStore from "../waterwheels/interest/InterestPickerSessionStore.tsx";
import AuthenticationStore from "../../stores/AuthenticationStore.tsx";
import UserStore from "../../stores/UserStore.tsx";
import Dispatcher_mod from "../../Dispatcher.tsx";

require = fn;
function notifyDiscoverRequestListeners() {
  for (const item10005 of set) {
    let item10005Result = item10005();
    continue;
  }
}
function setDiscoverUser(arg0) {
  if (id !== arg0) {
    c17 = null;
    closure_16 = {};
    c11 = 0;
    c12 = 0;
    c13 = 0;
    closure_14.succeed();
    if (_null != null) {
      _null.abort();
    }
    closure_20 = {};
    const discoverRequestGuard = DiscoverRequestState.discoverRequestGuard;
    discoverRequestGuard.resetSession();
    id = arg0;
    authSessionIdHash = null;
  }
}
function setDiscoverAuthSessionIdHash(arg0) {
  if (null != arg0) {
    let tmp2 = null != authSessionIdHash;
    if (tmp2) {
      tmp2 = authSessionIdHash !== arg0;
    }
    if (tmp2) {
      c17 = null;
      closure_16 = {};
      c11 = 0;
      c12 = 0;
      c13 = 0;
      closure_14.succeed();
      if (_null != null) {
        _null.abort();
      }
      closure_20 = {};
      const discoverRequestGuard = DiscoverRequestState.discoverRequestGuard;
      discoverRequestGuard.resetSession();
    }
    authSessionIdHash = arg0;
  }
}
let closure_24 = async function _dispatchDiscoverPickerCommit() {
  c6 = 0;
  c7 = 0;
  c5 = 0;
  return (async (arg0, value) => {
    closure_3 = tmp3;
    await Dispatcher.dispatch({ type: "DISCOVER_PICKER_COMMIT", identity, clearSnapshot });
    if (1 === tmp7) {
      c5 = 0;
      closure_130_0 = closure_4;
      closure_131_1(closure_131_2[8]).captureException(closure_130_0);
      c7 = 3;
      closure_131_1(closure_131_2[8]);
    } else if (arg0 === 1) {
      c7 = 3;
      throw value;
    } else if (arg0 !== 2) {
      c5 = 0;
    }
    return value;
  })();
};
function fetchDiscoverDehydrated(arg0) {
  ({ isInitialLoad: require, isReloading: importDefault, isDiscoverPickerCommit } = arg0);
  ({ forceRefresh: asyncGeneratorStep, isDiscoverPullRefresh: InterestPickerSessionStore } = arg0);
  UserStore = undefined;
  closure_7 = undefined;
  closure_8 = undefined;
  authSessionIdHash = undefined;
  closure_10 = undefined;
  c11 = undefined;
  c12 = undefined;
  closure_16 = undefined;
  function isSameUser() {
    let isAuthenticatedResult = closure_8 === closure_20;
    if (isAuthenticatedResult) {
      isAuthenticatedResult = null != id;
    }
    if (isAuthenticatedResult) {
      isAuthenticatedResult = AuthenticationStore.isAuthenticated();
    }
    if (isAuthenticatedResult) {
      isAuthenticatedResult = AuthenticationStore.getId() === id;
    }
    if (isAuthenticatedResult) {
      const currentUser = UserStore.getCurrentUser();
      id = undefined;
      if (currentUser != null) {
        id = currentUser.id;
      }
      isAuthenticatedResult = id === id;
    }
    if (isAuthenticatedResult) {
      authSessionIdHash = AuthenticationStore.getAuthSessionIdHash();
      if (authSessionIdHash == null) {
        authSessionIdHash = null;
      }
      isAuthenticatedResult = authSessionIdHash === authSessionIdHash.authSessionIdHash;
    }
    return isAuthenticatedResult;
  }
  function canRun() {
    let canRunResult = isSameUser();
    if (canRunResult) {
      const discoverRequestGuard = DiscoverRequestState.discoverRequestGuard;
      canRunResult = discoverRequestGuard.canRun(closure_9, WaterwheelsDiscoverExperiment.getWaterwheelsDiscoverEnabled("fetchDehydrated"));
    }
    return canRunResult;
  }
  function canApply() {
    let canRunResult = isSameUser();
    if (canRunResult) {
      const discoverRequestGuard = DiscoverRequestState.discoverRequestGuard;
      canRunResult = discoverRequestGuard.canRun(closure_9, WaterwheelsDiscoverExperiment.getWaterwheelsDiscoverEnabled("fetchDehydrated"));
    }
    if (canRunResult) {
      canRunResult = closure_7 === closure_16;
    }
    if (canRunResult) {
      const discoverRequestGuard2 = DiscoverRequestState.discoverRequestGuard;
      canRunResult = discoverRequestGuard2.matches(closure_9);
    }
    return canRunResult;
  }
  closure_17 = async function _runRequest() {
    if (c11 === 2) {
      c11 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp9 === 3) {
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
        c11 = 2;
        if (0 === c10) {
          if (arg0 === 1) {
            c11 = 3;
            throw value;
          } else if (arg0 === 2) {
            c11 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            constants = tmp4;
            const signal = tmp10;
            closure_134_0 = undefined;
            closure_134_1 = undefined;
            closure_134_2 = undefined;
            closure_134_3 = undefined;
            closure_134_4 = undefined;
            closure_134_5 = undefined;
            let signal2;
            closure_134_7 = undefined;
            c10 = 1;
            c11 = 1;
            const obj7 = { value, done: false };
            return obj7;
          }
        } else {
          if (1 === tmp10) {
            if (arg0 === 1) {
              c11 = 3;
              throw value;
            } else if (arg0 === 2) {
              c11 = 3;
              const obj9 = { value, done: true };
              return obj9;
            } else {
              if (closure_135_14()) {
                if (closure_135_2) {
                  if (!closure_135_4) {
                    closure_0 = closure_135_6;
                    if (closure_135_6 == null) {
                      closure_0 = c17;
                    }
                    closure_134_0 = closure_0;
                    if (closure_135_15()) {
                      const obj11 = { type: "DISCOVER_REQUEST_STARTED", identity: closure_135_9 };
                      c10 = 2;
                      c11 = 1;
                      const obj14 = { value: closure_1(DISCOVER_SUPPORTED_ITEM_TYPES[7]).dispatch(obj11), done: false };
                      return obj14;
                    }
                  }
                }
              }
              c11 = 3;
              closure_9 = 0;
              if (closure_9 === closure_135_12) {
                closure_9 = null;
              }
              let tmp44 = closure_135_1;
              if (closure_135_1) {
                tmp44 = closure_135_13();
              }
              if (tmp44) {
                closure_1(DISCOVER_SUPPORTED_ITEM_TYPES[7]).dispatch({ type: "ICYMI_SET_REFRESHING", refreshing: false });
                const obj2 = closure_1(DISCOVER_SUPPORTED_ITEM_TYPES[7]);
              }
              c11 = 3;
              const obj16 = { value, done: true };
              return obj16;
            }
          } else if (2 === tmp10) {
            if (arg0 === 1) {
              c11 = 3;
              throw value;
            } else if (arg0 === 2) {
              c11 = 3;
              const obj17 = { value, done: true };
              return obj17;
            } else {
              closure_135_10 = true;
            }
          } else if (3 === tmp10) {
            closure_9 = 0;
            if (closure_9 === closure_135_12) {
              closure_9 = null;
            }
            let tmp104 = closure_135_1;
            if (closure_135_1) {
              tmp104 = closure_135_13();
            }
            if (tmp104) {
              closure_1(DISCOVER_SUPPORTED_ITEM_TYPES[7]).dispatch({ type: "ICYMI_SET_REFRESHING", refreshing: false });
              const obj10 = closure_1(DISCOVER_SUPPORTED_ITEM_TYPES[7]);
            }
            throw closure_8;
          } else if (4 === tmp10) {
            closure_9 = 1;
            closure_1.return();
            throw closure_8;
          } else if (5 === tmp10) {
            closure_9 = 1;
            closure_4.return();
            throw closure_8;
          } else if (6 === tmp10) {
            if (arg0 === 1) {
              c11 = 3;
              throw value;
            } else if (arg0 === 2) {
              closure_9 = 0;
              if (closure_9 === closure_135_12) {
                closure_9 = null;
              }
              let tmp87 = closure_135_1;
              if (closure_135_1) {
                tmp87 = closure_135_13();
              }
              if (tmp87) {
                closure_1(DISCOVER_SUPPORTED_ITEM_TYPES[7]).dispatch({ type: "ICYMI_SET_REFRESHING", refreshing: false });
                const obj8 = closure_1(DISCOVER_SUPPORTED_ITEM_TYPES[7]);
              }
              c11 = 3;
              const obj18 = { value, done: true };
              return obj18;
            } else {
              closure_134_7 = value;
              if (closure_135_15()) {
                if ("broker_error" !== closure_134_7.body.error_code) {
                  const obj19 = { type: "LOAD_ICYMI_DEHYDRATED", items: closure_134_7.body.items, loadId: closure_134_7.body.load_id, startTime: closure_134_5, isReloading: closure_135_1, isInitialLoad: null, discoverRequest: null };
                  let tmp76 = null != closure_134_0;
                  if (!tmp76) {
                    tmp76 = closure_135_0;
                  }
                  obj19.isInitialLoad = tmp76;
                  obj19.discoverRequest = closure_135_9;
                  c10 = 7;
                  c11 = 1;
                  const obj20 = { value: closure_1(DISCOVER_SUPPORTED_ITEM_TYPES[7]).dispatch(obj19), done: false };
                  return obj20;
                }
                if (0 === closure_134_7.body.items.length) {
                  const _Error = Error;
                  const error = new Error("Discover feed failed");
                  throw error;
                }
              } else {
                closure_9 = 0;
                if (closure_9 === closure_135_12) {
                  closure_9 = null;
                }
                let tmp53 = closure_135_1;
                if (closure_135_1) {
                  tmp53 = closure_135_13();
                }
                if (tmp53) {
                  closure_1(DISCOVER_SUPPORTED_ITEM_TYPES[7]).dispatch({ type: "ICYMI_SET_REFRESHING", refreshing: false });
                  const obj4 = closure_1(DISCOVER_SUPPORTED_ITEM_TYPES[7]);
                }
                c11 = 3;
                return { value: "JSON", done: null };
              }
            }
          } else if (arg0 === 1) {
            c11 = 3;
            throw value;
          } else if (arg0 !== 2) {
            if (closure_135_15()) {
              canRun.succeed();
              c13 = 0;
            }
            let tmp16 = closure_135_15();
            if (tmp16) {
              let tmp19 = null == closure_134_7.body.error_code;
              if (!tmp19) {
                tmp19 = "empty_feed" === closure_134_7.body.error_code;
              }
              if (!tmp19) {
                let tmp24 = "persist_error" === closure_134_7.body.error_code;
                if (tmp24) {
                  tmp24 = closure_134_7.body.items.length > 0;
                }
                tmp19 = tmp24;
              }
              tmp16 = tmp19;
            }
            if (tmp16) {
              tmp16 = c17 === closure_134_0;
            }
            if (tmp16) {
              c17 = null;
            }
            closure_9 = 0;
            if (closure_9 === closure_135_12) {
              closure_9 = null;
            }
            let tmp35 = closure_135_1;
            if (closure_135_1) {
              tmp35 = closure_135_13();
            }
            if (tmp35) {
              closure_1(DISCOVER_SUPPORTED_ITEM_TYPES[7]).dispatch({ type: "ICYMI_SET_REFRESHING", refreshing: false });
              const obj = closure_1(DISCOVER_SUPPORTED_ITEM_TYPES[7]);
            }
          }
          if (closure_135_14()) {
            if (closure_135_1) {
              closure_1(DISCOVER_SUPPORTED_ITEM_TYPES[7]).dispatch({ type: "ICYMI_SET_REFRESHING", refreshing: true });
              const obj12 = closure_1(DISCOVER_SUPPORTED_ITEM_TYPES[7]);
            }
            closure_9 = 1;
            const _Date = Date;
            if (Date.now() < closure_1_12) {
              closure_135_11 = closure_1_12;
              const _Error2 = Error;
              const error1 = new Error("Discover is rate limited");
              throw error1;
            } else {
              const _URLSearchParams = URLSearchParams;
              const uRLSearchParams = new URLSearchParams();
              closure_134_1 = uRLSearchParams;
              DISCOVER_SUPPORTED_ITEM_TYPES = closure_0(DISCOVER_SUPPORTED_ITEM_TYPES[10]).DISCOVER_SUPPORTED_ITEM_TYPES;
              closure_1 = DISCOVER_SUPPORTED_ITEM_TYPES[Symbol.iterator]();
              while (closure_1 !== undefined) {
                closure_9 = 2;
                closure_134_2 = tmp139;
                let appendResult = closure_134_1.append("supported_item_types", closure_134_2);
                closure_9 = 1;
                continue;
              }
              let picks;
              if (closure_134_0 != null) {
                picks = closure_134_0.picks;
              }
              let picks2 = picks;
              if (picks == null) {
                picks2 = closure_4.getPicks();
              }
              closure_134_3 = picks2;
              closure_5 = closure_134_3;
              closure_5 = closure_134_3;
              closure_4 = closure_134_3[Symbol.iterator]();
              while (closure_4 !== undefined) {
                closure_9 = 3;
                closure_134_4 = tmp154;
                let appendResult1 = closure_134_1.append("game_ids", closure_134_4);
                closure_9 = 1;
                continue;
              }
              if (closure_135_3) {
                closure_134_1.append("refresh", "true");
              }
              const _Date2 = Date;
              closure_134_5 = Date.now();
              c11 = closure_134_5;
              const _AbortController = AbortController;
              const abortController = new AbortController();
              closure_135_12 = abortController;
              closure_9 = closure_135_12;
              signal2 = closure_135_12.signal;
              c10 = 6;
              c11 = 1;
              const obj21 = {
                value: closure_0(DISCOVER_SUPPORTED_ITEM_TYPES[11]).withDiscoverRequestDeadline(closure_135_12, () => {
                            const HTTP = closure_0(DISCOVER_SUPPORTED_ITEM_TYPES[12]).HTTP;
                            const request = { url: constants.GRAVITY_ITEMS_DEHYDRATED, query: closure_1_1.toString(), rejectWithError: false, failImmediatelyWhenRateLimited: true, signal, timeout: { deadline: closure_0(DISCOVER_SUPPORTED_ITEM_TYPES[11]).DISCOVER_REQUEST_DEADLINE_MS } };
                            return HTTP.get(request);
                          }),
                done: false
              };
              return obj21;
            }
          }
        }
      } catch (tmp186) {
        closure_8 = tmp186;
        if (tmp5 === closure_9) {
          c11 = tmp3;
          throw tmp186;
        } else if (tmp2 === tmp188) {
          c10 = tmp3;
        } else if (tmp === tmp188) {
          c10 = tmp7;
        } else {
          c10 = tmp6;
        }
      }
    }
  };
  closure_18 = async function _captureRequestErrors() {
    if (c6 === 2) {
      c6 = 3;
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
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            closure_1 = tmp9;
            closure_129_0 = undefined;
            closure_129_1 = undefined;
            closure_129_2 = undefined;
            closure_129_3 = undefined;
            c4 = 2;
            c5 = 3;
            c6 = 1;
            const obj6 = {
              value: (function runRequest() {
                        const self = this;
                        const apply = closure_1_17.apply;
                        if (typeof apply === "unknown") {
                          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                        } else {
                          applyArgumentsResult = apply(self, arguments);
                        }
                        return applyArgumentsResult;
                      })(),
              done: false
            };
            return obj6;
          }
        } else if (1 === tmp9) {
          c4 = 0;
          closure_10 = closure_10 - 1;
          notifyDiscoverRequestListeners();
          throw closure_3;
        } else {
          if (2 === tmp9) {
            c4 = 1;
            closure_129_4 = closure_3;
            if (closure_130_10) {
              if (closure_130_15()) {
                if (null == closure_130_11) {
                  closure_129_0 = canRun.fail();
                  const _Date = Date;
                  let num7 = 0;
                  const sum = Date.now() + closure_129_0;
                  if (closure_129_0 === canRun.max) {
                    const _Math = Math;
                    num7 = Math.random() * closure_129_0;
                  }
                  closure_13 = sum + num7;
                }
                if (null != closure_129_4) {
                  if (typeof closure_129_4 === "object") {
                    if ("status" in closure_129_4) {
                      if (429 === closure_129_4.status) {
                        closure_129_1 = closure_129_4;
                        const retryAfter = closure_129_1.retryAfter;
                        let retry_after = retryAfter;
                        if (retryAfter == null) {
                          const body = closure_129_1.body;
                          retry_after = undefined;
                          if (body != null) {
                            retry_after = body.retry_after;
                          }
                        }
                        closure_129_2 = retry_after;
                        if (typeof closure_129_2 === "number") {
                          const _Number = Number;
                          if (Number.isFinite(closure_129_2)) {
                            closure_129_3 = DEFAULT_RATE_LIMIT_RETRY_AFTER_SECS;
                            const _Math3 = Math;
                            const _Date2 = Date;
                            bound = Math.max(bound, Date.now() + 1000 * closure_129_3);
                            closure_130_11 = bound;
                          }
                          const _Math2 = Math;
                          DEFAULT_RATE_LIMIT_RETRY_AFTER_SECS = Math.max(1, closure_129_2);
                        }
                        DEFAULT_RATE_LIMIT_RETRY_AFTER_SECS = retry_after(tmp4[12]).DEFAULT_RATE_LIMIT_RETRY_AFTER_SECS;
                      }
                    }
                  }
                }
                c4 = 3;
                const obj7 = { type: "DISCOVER_REQUEST_FAILED", identity: closure_130_9, retryAfterAt: closure_130_11 };
                c5 = 5;
                c6 = 1;
                const obj8 = { value: closure_1(tmp4[7]).dispatch(obj7), done: false };
                return obj8;
              }
            }
          } else if (3 === tmp9) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 0;
              closure_10 = closure_10 - 1;
              notifyDiscoverRequestListeners();
              c6 = 3;
              const obj9 = { value, done: true };
              return obj9;
            } else {
              c4 = 1;
            }
          } else {
            if (4 === tmp9) {
              c4 = 1;
              closure_129_5 = closure_3;
              closure_1(tmp4[8]).captureException(closure_129_5);
              const obj2 = closure_1(tmp4[8]);
            } else if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 !== 2) {
              c4 = 1;
            }
            c4 = 0;
            closure_10 = closure_10 - 1;
            notifyDiscoverRequestListeners();
            c6 = 3;
            const obj = { value, done: true };
            return obj;
          }
          c4 = 0;
          closure_10 = closure_10 - 1;
          notifyDiscoverRequestListeners();
          c6 = 3;
        }
      } catch (tmp80) {
        closure_3 = tmp80;
        if (tmp5 === c4) {
          c6 = tmp3;
          throw tmp80;
        } else if (tmp2 === tmp82) {
          c5 = tmp2;
        } else if (tmp === tmp82) {
          c5 = tmp;
        } else {
          c5 = tmp6;
        }
      }
    }
  };
  let currentUser = UserStore.getCurrentUser();
  id = undefined;
  if (currentUser != null) {
    id = currentUser.id;
  }
  let tmp3 = null;
  if (isDiscoverPickerCommit) {
    tmp3 = closure_17;
  }
  UserStore = tmp3;
  closure_7 = closure_16;
  closure_8 = closure_20;
  let discoverRequestGuard = require("DiscoverRequestState").discoverRequestGuard;
  discoverRequestGuard.observeGate(require("WaterwheelsDiscoverExperiment").getWaterwheelsDiscoverEnabled("fetchDehydrated"));
  let discoverRequestGuard2 = require("DiscoverRequestState").discoverRequestGuard;
  if (id == null) {
    id = null;
  }
  authSessionIdHash = id.getAuthSessionIdHash();
  if (authSessionIdHash == null) {
    authSessionIdHash = null;
  }
  authSessionIdHash = discoverRequestGuard2.capture(id, authSessionIdHash);
  closure_10 = false;
  c11 = null;
  c12 = null;
  closure_16 = closure_8;
  closure_10 = closure_10 + 1;
  const tmp6 = (function captureRequestErrors() {
    const self = this;
    const apply = closure_18.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  })();
  closure_8 = tmp6;
  notifyDiscoverRequestListeners();
  return tmp6;
}
const Endpoints = fn(1071).Endpoints;
let closure_8 = Promise.resolve();
let c9 = null;
let c10 = 0;
let c11 = 0;
let c12 = 0;
let c13 = 0;
let closure_14 = new BackoffDefault(1000, 60000);
const set = new Set();
let closure_16 = {};
let c17 = null;
let tmp4 = null;
if (AuthenticationStore.isAuthenticated()) {
  let id = AuthenticationStore.getId();
  if (id == null) {
    id = null;
  }
  tmp4 = id;
}
id = tmp4;
let tmp6 = null;
if (null != tmp4) {
  let authSessionIdHash = AuthenticationStore.getAuthSessionIdHash();
  if (authSessionIdHash == null) {
    authSessionIdHash = null;
  }
  tmp6 = authSessionIdHash;
}
function resetDiscoverAccount() {
  c17 = null;
  closure_16 = {};
  c11 = 0;
  c12 = 0;
  c13 = 0;
  closure_14.succeed();
  if (_null != null) {
    _null.abort();
  }
  closure_20 = {};
  const discoverRequestGuard = DiscoverRequestState.discoverRequestGuard;
  discoverRequestGuard.resetSession();
  id = null;
  authSessionIdHash = null;
}
authSessionIdHash = tmp6;
let closure_20 = {};
let Dispatcher = Dispatcher_mod;
const subscription = Dispatcher.subscribe("LOGOUT", resetDiscoverAccount);
let Dispatcher = Dispatcher_mod;
const subscription1 = Dispatcher.subscribe("LOGIN_SUCCESS", resetDiscoverAccount);
let Dispatcher = Dispatcher_mod;
const subscription2 = Dispatcher.subscribe("LOGIN_RESET", (isMultiAccount) => {
  if (!isMultiAccount.isMultiAccount) {
    c17 = null;
    closure_16 = {};
    c11 = 0;
    c12 = 0;
    c13 = 0;
    closure_14.succeed();
    if (_null != null) {
      _null.abort();
    }
    closure_20 = {};
    const discoverRequestGuard = DiscoverRequestState.discoverRequestGuard;
    discoverRequestGuard.resetSession();
    id = null;
    authSessionIdHash = null;
  }
});
let Dispatcher = Dispatcher_mod;
const subscription3 = Dispatcher.subscribe("AGE_GATE_LOGOUT_UNDERAGE_NEW_USER", resetDiscoverAccount);
let Dispatcher = Dispatcher_mod;
const subscription4 = Dispatcher.subscribe("CLOSE_SUSPENDED_USER", resetDiscoverAccount);
let Dispatcher = Dispatcher_mod;
const subscription5 = Dispatcher.subscribe("CONNECTION_CLOSED", (code) => {
  if (4004 === code.code) {
    c17 = null;
    closure_16 = {};
    c11 = 0;
    c12 = 0;
    c13 = 0;
    closure_14.succeed();
    if (_null != null) {
      _null.abort();
    }
    closure_20 = {};
    const discoverRequestGuard = DiscoverRequestState.discoverRequestGuard;
    discoverRequestGuard.resetSession();
    id = null;
    authSessionIdHash = null;
  }
});
let Dispatcher = Dispatcher_mod;
const subscription6 = Dispatcher.subscribe("CONNECTION_OPEN", (authSessionIdHash) => {
  authSessionIdHash = authSessionIdHash.authSessionIdHash;
  id = authSessionIdHash.user.id;
  if (id !== id) {
    c17 = null;
    closure_16 = {};
    c11 = 0;
    c12 = 0;
    c13 = 0;
    closure_14.succeed();
    if (_null != null) {
      _null.abort();
    }
    closure_20 = {};
    const discoverRequestGuard = DiscoverRequestState.discoverRequestGuard;
    discoverRequestGuard.resetSession();
    authSessionIdHash = null;
  }
  if (null != authSessionIdHash) {
    let tmp9 = null != authSessionIdHash;
    if (tmp9) {
      tmp9 = authSessionIdHash !== authSessionIdHash;
    }
    if (tmp9) {
      c17 = null;
      closure_16 = {};
      c11 = 0;
      c12 = 0;
      c13 = 0;
      closure_14.succeed();
      if (_null != null) {
        _null.abort();
      }
      closure_20 = {};
      const discoverRequestGuard2 = DiscoverRequestState.discoverRequestGuard;
      discoverRequestGuard2.resetSession();
    }
  }
});
let Dispatcher = Dispatcher_mod;
const subscription7 = Dispatcher.subscribe("AUTH_SESSION_CHANGE", (authSessionIdHash) => {
  authSessionIdHash = authSessionIdHash.authSessionIdHash;
  if (null != authSessionIdHash) {
    let tmp2 = null != authSessionIdHash;
    if (tmp2) {
      tmp2 = authSessionIdHash !== authSessionIdHash;
    }
    if (tmp2) {
      c17 = null;
      closure_16 = {};
      c11 = 0;
      c12 = 0;
      c13 = 0;
      closure_14.succeed();
      if (_null != null) {
        _null.abort();
      }
      closure_20 = {};
      const discoverRequestGuard = DiscoverRequestState.discoverRequestGuard;
      discoverRequestGuard.resetSession();
    }
  }
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/icymi/ICYMIActionCreators.tsx");

export default {
  fetchPopularGuildsFromCategories(stateFromStoresArray1, sum) {
    closure_0 = stateFromStoresArray1;
    closure_1 = sum;
    return (async () => {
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
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              const offset = tmp3;
              const category_ids = tmp7;
              let guilds;
              c3 = 1;
              const HTTP = category_ids(tmp24[12]).HTTP;
              const request = { url: constants.GRAVITY_TOPIC_GUILDS, body: null, rejectWithError: false };
              const obj5 = { category_ids, offset };
              request.body = obj5;
              c4 = 2;
              c5 = 1;
              const obj6 = { value: HTTP.post(request), done: false };
              return obj6;
            }
          } else if (1 === tmp7) {
            c3 = 0;
            closure_128_1 = tmp24;
            offset(tmp24[8]).captureException(closure_128_1);
            c5 = 3;
            return { value: false, done: true };
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            guilds = value.body.guilds;
            const obj8 = { type: "LOAD_ICYMI_POPULAR_GUILDS", categoryIds: closure_129_0, guilds, offset: closure_129_1 };
            offset(tmp24[7]).dispatch(obj8);
            c3 = 0;
            c5 = 3;
            return { value: true, done: true };
          }
        } catch (tmp24) {
          if (tmp4 === c3) {
            c5 = tmp2;
            throw tmp24;
          } else {
            c4 = tmp;
          }
        }
      }
    })();
  },
  subscribeDiscoverRequests(requestWhenReady) {
    closure_0 = requestWhenReady;
    set.add(requestWhenReady);
    return () => {
      set.delete(closure_0);
    };
  },
  hasDiscoverRequestInFlight() {
    return c10 > 0;
  },
  canAutoRetryDiscover() {
    return Date.now() >= c13;
  },
  fetchDehydrated(arg0) {
    if (arg0 === undefined) {
      let obj = {};
    }
    return (async () => {
      if (c8 === 2) {
        c8 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp7 === 3) {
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
          if (0 === constants) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_3 = tmp5;
              closure_131_0 = undefined;
              closure_131_1 = undefined;
              closure_131_2 = undefined;
              closure_131_3 = undefined;
              ({ isInitialLoad: closure_131_0, isReloading } = obj);
              closure_131_1 = isReloading;
              currentUser = currentUser.getCurrentUser();
              id = undefined;
              if (currentUser != null) {
                id = currentUser.id;
              }
              _null = id;
              if (id == null) {
                _null = null;
              }
              setDiscoverUser(_null);
              setDiscoverAuthSessionIdHash(tmp48.getAuthSessionIdHash());
              let isDiscoverPickerCommit = tmp66.isDiscoverPickerCommit;
              if (isDiscoverPickerCommit) {
                isDiscoverPickerCommit = null != closure_1_18;
              }
              if (isDiscoverPickerCommit) {
                if (closure_1_9 != null) {
                  closure_1_9.abort();
                }
                closure_16 = {};
                { picks: null }.picks = tmp3.getPicks();
                const discoverRequestGuard = _null(8947).discoverRequestGuard;
                discoverRequestGuard.observeGate(_null(8948).getWaterwheelsDiscoverEnabled("fetchDehydrated"));
                const discoverRequestGuard2 = _null(8947).discoverRequestGuard;
                discoverRequestGuard2.commitPicker();
                const discoverRequestGuard3 = _null(8947).discoverRequestGuard;
                authSessionIdHash = tmp48.getAuthSessionIdHash();
                let _null2 = authSessionIdHash;
                if (authSessionIdHash == null) {
                  _null2 = null;
                }
                const clearDiscoverSnapshot = tmp66.clearDiscoverSnapshot;
                dependencyMap = clearDiscoverSnapshot;
                const obj7 = { picks: null };
                const obj8 = _null(8948);
                if (clearDiscoverSnapshot == null) {
                  dependencyMap = false;
                }
                (function dispatchDiscoverPickerCommit() {
                  const self = this;
                  const apply = closure_1_24.apply;
                  if (typeof apply === "unknown") {
                    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                  } else {
                    applyArgumentsResult = apply(self, arguments);
                  }
                  return applyArgumentsResult;
                })(discoverRequestGuard3.capture(closure_1_18, _null2), dependencyMap);
                const captureResult = discoverRequestGuard3.capture(closure_1_18, _null2);
              }
              if (obj9.icymiEnabled("fetchDehydrated")) {
                if (tmp38Result.getWaterwheelsDiscoverEnabled("fetchDehydrated")) {
                  if (tmp66.isDiscoverBackground) {
                    c8 = 3;
                    return { value: "JSON", done: null };
                  }
                  c8 = 3;
                  const obj10 = { value: fetchDiscoverDehydrated(tmp66), done: true };
                  return obj10;
                } else if (!tmp66.isDiscoverPickerCommit) {
                  if (isReloading) {
                    _null2(572).dispatch({ type: "ICYMI_SET_REFRESHING", refreshing: true });
                    const obj11 = _null2(572);
                  }
                  currentUser = 1;
                  const _Date = Date;
                  closure_131_2 = Date.now();
                  const HTTP = tmp38(1287).HTTP;
                  const request = { url: constants.GRAVITY_ITEMS_DEHYDRATED, query: null, rejectWithError: false };
                  const obj12 = { refresh: obj.forceRefresh };
                  request.query = obj12;
                  constants = 2;
                  c8 = 1;
                  const obj13 = { value: HTTP.get(request), done: false };
                  return obj13;
                }
                tmp38Result = tmp38(8948);
              }
              obj9 = _null(8955);
            }
          } else {
            if (1 === tmp8) {
              currentUser = 0;
              closure_131_4 = tmp48;
              _null2(1244).captureException(closure_131_4);
              const obj4 = _null2(1244);
            } else if (2 === tmp8) {
              if (arg0 === 1) {
                c8 = 3;
                throw value;
              } else if (arg0 === 2) {
                currentUser = 0;
                c8 = 3;
                const obj14 = { value, done: true };
                return obj14;
              } else {
                closure_131_3 = value;
                const obj15 = { type: "LOAD_ICYMI_DEHYDRATED", items: closure_131_3.body.items, loadId: closure_131_3.body.load_id, startTime: closure_131_2, isReloading: closure_131_1, isInitialLoad: closure_131_0 };
                constants = 3;
                c8 = 1;
                const obj16 = { value: _null2(572).dispatch(obj15), done: false };
                return obj16;
              }
            } else if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 !== 2) {
              currentUser = 0;
            }
            currentUser = 0;
            c8 = 3;
            obj = { value, done: true };
            return obj;
          }
          c8 = 3;
        } catch (tmp48) {
          if (tmp4 === currentUser) {
            c8 = tmp2;
            throw tmp48;
          } else {
            constants = tmp;
          }
        }
      }
    })();
  },
  gravityJoinGuild(items, icymi_info_modal) {
    closure_1 = icymi_info_modal;
    return (async () => {
      if (c5 === 2) {
        c5 = 3;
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
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              const _location = tmp3;
              items = tmp7;
              if (obj8.icymiEnabled("gravityJoinGuild")) {
                if (0 !== items.length) {
                  c3 = 1;
                  const HTTP = items(tmp20[12]).HTTP;
                  const request = { url: constants.GRAVITY_JOIN_GUILD, body: null, rejectWithError: false };
                  const obj5 = { guild_ids: tmp16, location: _location };
                  request.body = obj5;
                  c4 = 2;
                  c5 = 1;
                  const obj6 = { value: HTTP.post(request), done: false };
                  return obj6;
                }
              }
              c5 = 3;
              return { value: "JSON", done: null };
            }
          } else if (1 === tmp7) {
            c3 = 0;
            closure_128_0 = tmp20;
            _location(tmp20[8]).captureException(closure_128_0);
            c5 = 3;
            return { value: false, done: true };
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            c3 = 0;
            c5 = 3;
            return { value: true, done: true };
          }
        } catch (tmp20) {
          if (tmp4 === c3) {
            c5 = tmp2;
            throw tmp20;
          } else {
            c4 = tmp;
          }
        }
      }
    })();
  },
  fetchForNotification(channel_id, message_id) {
    closure_0 = channel_id;
    closure_1 = message_id;
    return (async () => {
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
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              message_id = tmp3;
              channel_id = tmp7;
              closure_128_0 = undefined;
              if (obj11.icymiEnabled("fetchInitial")) {
                c3 = 1;
                const HTTP = tmp35(tmp26[12]).HTTP;
                const request = { url: constants.GRAVITY_ITEMS_HYDRATE, body: null, rejectWithError: false };
                const obj5 = { message_items: null, activity_items: null };
                const obj6 = { channel_id, message_id };
                items = [obj6];
                obj5.message_items = items;
                obj5.activity_items = [];
                request.body = obj5;
                c4 = 2;
                c5 = 1;
                const obj7 = { value: HTTP.post(request), done: false };
                return obj7;
              }
              obj11 = channel_id(tmp26[13]);
              tmp35 = channel_id;
            }
          } else {
            if (1 === tmp7) {
              c3 = 0;
              closure_128_1 = tmp26;
              message_id(tmp26[8]).captureException(closure_128_1);
              const obj4 = message_id(tmp26[8]);
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              c5 = 3;
              const obj8 = { value, done: true };
              return obj8;
            } else {
              closure_128_0 = value;
              if (0 !== closure_128_0.body.message_items.length) {
                const obj9 = { type: "LOAD_ICYMI_FROM_NOTIFICATION", messageItem: closure_128_0.body.message_items[0] };
                message_id(tmp26[7]).dispatch(obj9);
                c3 = 0;
                const obj = message_id(tmp26[7]);
              }
            }
            c3 = 0;
            c5 = 3;
            return { value: "JSON", done: null };
          }
          c5 = 3;
        } catch (tmp26) {
          if (tmp4 === c3) {
            c5 = tmp2;
            throw tmp26;
          } else {
            c4 = tmp;
          }
        }
      }
    })();
  },
  fetchForStatusNotification(customStatusItem) {
    if (obj.icymiEnabled("fetchInitialStatus")) {
      const obj3 = { type: "LOAD_ICYMI_FROM_NOTIFICATION", customStatusItem };
      Dispatcher.dispatch(obj3);
    }
    obj = ICYMIExperiment;
  },
  fetchHydrated(arg0, dependencyMap2, arg2) {
    closure_0 = arg0;
    closure_1 = dependencyMap2;
    closure_2 = arg2;
    return (async () => {
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp6 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj5 = { value, done: true };
          return obj5;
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
              const obj7 = { value, done: true };
              return obj7;
            } else {
              const endingIndex = tmp3;
              const startingIndex = tmp7;
              closure_128_0 = undefined;
              closure_128_1 = undefined;
              closure_128_2 = undefined;
              closure_128_3 = undefined;
              if (obj15.icymiEnabled("fetchHydrated")) {
                const messageItems = tmp33.messageItems;
                closure_128_0 = messageItems;
                const activityItems = tmp33.activityItems;
                closure_128_1 = activityItems;
                if (0 === messageItems.length) {
                  if (0 === activityItems.length) {
                    const obj8 = { type: "LOAD_ICYMI_HYDRATED", requestMessageItems: [], requestActivityItems: [], messageItems: [], activityItems: [], startingIndex, endingIndex };
                    endingIndex(tmp33[7]).dispatch(obj8);
                    const obj6 = endingIndex(tmp33[7]);
                  }
                }
                c3 = 1;
                const HTTP = startingIndex(tmp33[12]).HTTP;
                const request = { url: constants.GRAVITY_ITEMS_HYDRATE, body: null, rejectWithError: false };
                const obj9 = { message_items: messageItems, activity_items: activityItems };
                request.body = obj9;
                c4 = 2;
                c5 = 1;
                const obj10 = { value: HTTP.post(request), done: false };
                return obj10;
              }
              obj15 = startingIndex(tmp33[13]);
            }
          } else {
            if (1 === tmp7) {
              c3 = 0;
              closure_128_4 = tmp33;
              endingIndex(tmp33[8]).captureException(closure_128_4);
              const obj2 = endingIndex(tmp33[8]);
              closure_128_3 = startingIndex(tmp33[14]).generateHydrationId(closure_129_0, closure_129_1);
              const obj3 = startingIndex(tmp33[14]);
              const obj11 = { type: "LOAD_ICYMI_HYDRATED_FAILED", hydrationId: closure_128_3 };
              endingIndex(tmp33[7]).dispatch(obj11);
              const obj4 = endingIndex(tmp33[7]);
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 !== 2) {
              closure_128_2 = value;
              const obj12 = { type: "LOAD_ICYMI_HYDRATED", requestMessageItems: closure_128_0, requestActivityItems: closure_128_1, messageItems: closure_128_2.body.message_items, activityItems: closure_128_2.body.activity_items, startingIndex: closure_129_0, endingIndex: closure_129_1 };
              endingIndex(tmp33[7]).dispatch(obj12);
              c3 = 0;
              const obj13 = endingIndex(tmp33[7]);
            }
            c3 = 0;
            c5 = 3;
            const obj = { value, done: true };
            return obj;
          }
          c5 = 3;
        } catch (tmp33) {
          if (tmp4 === c3) {
            c5 = tmp2;
            throw tmp33;
          } else {
            c4 = tmp;
          }
        }
      }
    })();
  },
  getGuildChannelScores() {
    return (async () => {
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
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_1 = tmp3;
              closure_0 = tmp7;
              closure_128_0 = undefined;
              if (obj9.icymiEnabled("guildChannelScores")) {
                c3 = 1;
                const HTTP = HTTPUtils.HTTP;
                const obj5 = { url: constants.GRAVITY_CUSTOM_SCORES, rejectWithError: false };
                c4 = 2;
                c5 = 1;
                const obj6 = { value: HTTP.get(obj5), done: false };
                return obj6;
              }
              obj9 = ICYMIExperiment;
            }
          } else {
            if (1 === tmp7) {
              c3 = 0;
              closure_128_1 = closure_2;
              closure_129_1(closure_129_2[8]).captureException(closure_128_1);
              const obj4 = closure_129_1(closure_129_2[8]);
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 !== 2) {
              closure_128_0 = value;
              const obj7 = { type: "LOAD_ICYMI_CUSTOM_SCORES", scores: closure_128_0.body };
              closure_129_1(closure_129_2[7]).dispatch(obj7);
              c3 = 0;
              const obj = closure_129_1(closure_129_2[7]);
            }
            c3 = 0;
            c5 = 3;
            const obj8 = { value, done: true };
            return obj8;
          }
          c5 = 3;
        } catch (tmp24) {
          closure_2 = tmp24;
          if (tmp4 === c3) {
            c5 = tmp2;
            throw tmp24;
          } else {
            c4 = tmp;
          }
        }
      }
    })();
  },
  getRecommendedGuilds() {
    return (async () => {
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
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_1 = tmp3;
              closure_0 = tmp7;
              closure_128_0 = undefined;
              if (obj9.icymiEnabled("recommendedGuilds")) {
                c3 = 1;
                const HTTP = HTTPUtils.HTTP;
                const obj5 = { url: constants.GRAVITY_RECOMMENDED_GUILDS, rejectWithError: false };
                c4 = 2;
                c5 = 1;
                const obj6 = { value: HTTP.get(obj5), done: false };
                return obj6;
              }
              obj9 = ICYMIExperiment;
            }
          } else {
            if (1 === tmp7) {
              c3 = 0;
              closure_128_1 = closure_2;
              closure_129_1(closure_129_2[8]).captureException(closure_128_1);
              const obj4 = closure_129_1(closure_129_2[8]);
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 !== 2) {
              closure_128_0 = value;
              const obj7 = { type: "LOAD_ICYMI_RECOMMENDED_GUILDS", guilds: closure_128_0.body.guilds };
              closure_129_1(closure_129_2[7]).dispatch(obj7);
              c3 = 0;
              const obj = closure_129_1(closure_129_2[7]);
            }
            c3 = 0;
            c5 = 3;
            const obj8 = { value, done: true };
            return obj8;
          }
          c5 = 3;
        } catch (tmp24) {
          closure_2 = tmp24;
          if (tmp4 === c3) {
            c5 = tmp2;
            throw tmp24;
          } else {
            c4 = tmp;
          }
        }
      }
    })();
  },
  getMediaForCurrentStatus() {
    return (async () => {
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp7 === 3) {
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
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_1 = tmp3;
              closure_0 = tmp5;
              closure_128_0 = undefined;
              closure_128_1 = undefined;
              if (obj9.icymiEnabled("mediaForCurrentStatus")) {
                const CustomStatusSetting = UserSettings.CustomStatusSetting;
                const setting = CustomStatusSetting.getSetting();
                closure_128_0 = setting;
                if (null != setting) {
                  if (null != setting.createdAtMs) {
                    c3 = 1;
                    const HTTP = HTTPUtils.HTTP;
                    const obj5 = { url: constants.GRAVITY_ATTACHMENTS, rejectWithError: false };
                    c4 = 2;
                    c5 = 1;
                    const obj6 = { value: HTTP.get(obj5), done: false };
                    return obj6;
                  }
                }
              }
              obj9 = ICYMIExperiment;
            }
          } else {
            if (1 === tmp8) {
              c3 = 0;
              closure_128_2 = closure_2;
              closure_129_1(closure_129_2[8]).captureException(closure_128_2);
              const obj4 = closure_129_1(closure_129_2[8]);
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 !== 2) {
              closure_128_1 = value;
              const obj7 = { type: "LOAD_ICYMI_CURRENT_STATUS_MEDIA", attachments: closure_128_1.body.attachments, createdAtMs: null };
              const _Number = Number;
              obj7.createdAtMs = Number(closure_128_0.createdAtMs);
              closure_129_1(closure_129_2[7]).dispatch(obj7);
              c3 = 0;
              const obj = closure_129_1(closure_129_2[7]);
            }
            c3 = 0;
            c5 = 3;
            const obj8 = { value, done: true };
            return obj8;
          }
          c5 = 3;
        } catch (tmp28) {
          closure_2 = tmp28;
          if (tmp4 === c3) {
            c5 = tmp2;
            throw tmp28;
          } else {
            c4 = tmp;
          }
        }
      }
    })();
  },
  reloadICYMITab() {
    Dispatcher.dispatch({ type: "RELOAD_ICYMI" });
  },
  loadHydratedAttempt(hydrationId) {
    Dispatcher.dispatch({ type: "LOAD_ICYMI_HYDRATED_ATTEMPT", hydrationId });
  },
  openICYMITab() {
    Dispatcher.dispatch({ type: "ICYMI_TAB_OPENED" });
  },
  closeICYMITab() {
    Dispatcher.dispatch({ type: "ICYMI_TAB_CLOSED" });
  },
  startItemsDwell(items) {
    Dispatcher.dispatch({ type: "ICYMI_ITEMS_DWELL_START", items });
  },
  triggerItemsLongImpression(items) {
    Dispatcher.dispatch({ type: "ICYMI_ITEMS_LONG_IMPRESSION", items });
  },
  ackGravityItems(items, override) {
    return Dispatcher.dispatch({ type: "ICYMI_ACK_ITEMS", items, override });
  },
  gravityScrollEvent(timestamp) {
    return Dispatcher.dispatch({ type: "ICYMI_SCROLL_EVENT", timestamp });
  },
  setFilters(filters) {
    return Dispatcher.dispatch({ type: "SET_ICYMI_FILTERS", filters });
  },
  giveFeedback() {
    return Dispatcher.dispatch({ type: "ICYMI_FEEDBACK_GIVEN" });
  },
  addedRecommendedGuild() {
    return Dispatcher.dispatch({ type: "ICYMI_JOINED_RECOMMENDED_GUILD" });
  },
  setVideosMuted(muted) {
    Dispatcher.dispatch({ type: "ICYMI_SET_VIDEOS_MUTED", muted });
  },
  setTabFocused(isFocused) {
    Dispatcher.dispatch({ type: "ICYMI_SET_FOCUSED_TAB", focused: isFocused });
  },
  setCardHeight(itemId, height) {
    Dispatcher.dispatch({ type: "ICYMI_SET_CARD_HEIGHT", itemId, height });
  },
  takeSurvey() {
    let timestamp = arg0;
    if (arg0 === undefined) {
      const _Date = Date;
      timestamp = Date.now();
    }
    Dispatcher.dispatch({ type: "ICYMI_TAKE_SURVEY", takenAt: timestamp });
  },
  itemInteracted(id, hotwheels_gaming_activity, open_profile) {
    Dispatcher.dispatch({ type: "ICYMI_ITEM_INTERACTED", itemId: id, itemType: hotwheels_gaming_activity, actionType: open_profile });
  },
  feedItemActioned(arg0) {
    const merged = Object.assign(arg0);
    Dispatcher.dispatch({ type: "ICYMI_FEED_ITEM_ACTIONED" });
  },
  feedFilterActioned(arg0) {
    const merged = Object.assign(arg0);
    Dispatcher.dispatch({ type: "ICYMI_FEED_FILTER_ACTIONED" });
  },
  feedPageActioned(arg0) {
    const merged = Object.assign(arg0);
    Dispatcher.dispatch({ type: "ICYMI_FEED_PAGE_ACTIONED" });
  }
};