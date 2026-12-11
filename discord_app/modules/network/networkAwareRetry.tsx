// === Module 1481: networkAwareRetry ===

// Module 1481 (networkAwareRetry)
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import NetworkUtilsDefault from "NetworkUtils" /* 1482 */;
import retryAsyncDefault from "retryAsync" /* 1492 */;
import asyncGeneratorStep from "asyncGeneratorStep" /* 5 */;

const require = globalThis.__r;

require = fn;
function getCurrentUserId() {
  return AuthenticationStore.default.getId();
}
let closure_5 = async function _waitUntilOnline(arg0) {
  if (c6 === 2) {
    c6 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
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
      c6 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          closure_2 = tmp4;
          closure_130_0 = importDefault;
          closure_130_1 = undefined;
          closure_130_2 = undefined;
          let aborted;
          if (importDefault != null) {
            aborted = importDefault.aborted;
          }
          if (true !== aborted) {
            closure_130_1 = function stopWaiting() {

            };
            const promise = new Promise((arg0) => {
              closure_1 = arg0;
            });
            let timerId;
            if (null != closure_0) {
              const _setTimeout = setTimeout;
              const _Math = Math;
              timerId = setTimeout(closure_130_1, Math.max(0, closure_0));
            }
            closure_130_2 = timerId;
            if (importDefault != null) {
              const listener = importDefault.addEventListener("abort", closure_130_1, { once: true });
            }
            c5 = 1;
            items = [NetworkUtilsDefault.awaitOnline(importDefault), promise];
            c3 = 2;
            c6 = 1;
            const obj7 = { value: Promise.race(items), done: false };
            return obj7;
          } else {
            c6 = 3;
          }
        }
      } else if (1 === tmp7) {
        c5 = 0;
        const _clearTimeout3 = clearTimeout;
        clearTimeout(closure_130_2);
        if (closure_130_0 != null) {
          const removed = closure_130_0.removeEventListener("abort", closure_130_1);
        }
        throw closure_4;
      } else if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 !== 2) {
        c5 = 0;
        const _clearTimeout = clearTimeout;
        clearTimeout(closure_130_2);
        if (closure_130_0 != null) {
          const removed1 = obj.removeEventListener("abort", closure_130_1);
        }
        obj = closure_130_0;
      }
      c5 = 0;
      const _clearTimeout2 = clearTimeout;
      clearTimeout(closure_130_2);
      if (closure_130_0 != null) {
        const removed2 = closure_130_0.removeEventListener("abort", closure_130_1);
      }
      c6 = 3;
      const obj8 = { value, done: true };
      return obj8;
    } catch (tmp36) {
      closure_4 = tmp36;
      if (tmp3 === c5) {
        c6 = tmp2;
        throw tmp36;
      } else {
        c3 = tmp;
      }
    }
  }
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/network/networkAwareRetry.tsx");

export default function networkAwareRetry(arg0) {
  _require = arg0;
  let obj = range;
  if (range === undefined) {
    obj = {};
  }
  importDefault = undefined;
  dependencyMap = undefined;
  let str;
  let signal;
  let id;
  let tmp = obj;
  if (typeof obj === "number") {
    let obj2 = { maxAttempts: obj };
    tmp = obj2;
  }
  const maxAttempts = tmp.maxAttempts;
  let num = 3;
  if (undefined !== maxAttempts) {
    num = maxAttempts;
  }
  ({ onlineTimeoutMs: c2, onUserChange } = tmp);
  str = "throwUserChanged";
  ({ isRetryable, retryAfterMs, onRetry } = tmp);
  if (undefined !== onUserChange) {
    str = onUserChange;
  }
  signal = tmp.signal;
  id = null;
  if ("ignore" !== str) {
    id = require("AuthenticationStore").default.getId();
    const _default = require("AuthenticationStore").default;
  }
  if (null != tmp.delayMs) {
    let obj3 = { delayMs: tmp.delayMs };
    let obj4 = obj3;
  } else {
    ({ min, max, jitter } = tmp);
    if (undefined === min) {
      if (undefined === max) {
        if (undefined === jitter) {
          obj4 = {
            delayMs(arg0) {
                      return 2000 * arg0;
                    }
          };
        }
      }
    }
    range = { min, max, jitter };
    obj4 = range;
  }
  const obj5 = {};
  const fn = () => closure_0();
  const merged = Object.assign(obj4);
  obj5.maxAttempts = num;
  obj5.isRetryable = isRetryable;
  obj5.retryAfterMs = retryAfterMs;
  obj5.onRetry = onRetry;
  obj5.signal = signal;
  importDefault = str(function*(arg0) {
    if (v3 === 2) {
      v3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp5 === 3) {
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
        v3 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            v3 = 3;
            throw value;
          } else if (arg0 === 2) {
            v3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_2 = tmp2;
            closure_1 = tmp3;
            closure_129_0 = closure_0;
            let tmp20Result = c2;
            if (typeof c2 === "function") {
              tmp20Result = tmp20();
            }
            c3 = 1;
            v3 = 1;
            const obj4 = {
              value: (function waitUntilOnline() {
                        const self = this;
                        const apply = closure_1_5.apply;
                        if (typeof apply === "unknown") {
                          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                        } else {
                          applyArgumentsResult = apply(self, arguments);
                        }
                        return applyArgumentsResult;
                      })(tmp20Result, signal),
              done: false
            };
            return obj4;
          }
        } else if (arg0 === 1) {
          v3 = 3;
          throw value;
        } else if (arg0 === 2) {
          v3 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          let aborted;
          if (closure_130_4 != null) {
            aborted = closure_130_4.aborted;
          }
          if (true !== aborted) {
            if ("ignore" !== closure_130_3) {
              if (closure_130_5 !== v3()) {
                if ("throwLastError" === closure_130_3) {
                  let error = closure_129_0;
                } else {
                  const _Error = Error;
                  error = new Error("User changed.");
                }
                throw error;
              }
            }
          }
          v3 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp23) {
        v3 = tmp;
        throw tmp23;
      }
    }
  });
  obj5.beforeRetry = function beforeRetry() {
    const self = this;
    const apply = closure_1.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  };
  return retryAsyncDefault(fn, obj5);
};