// discord_app/modules/age_assurance/AgeVerificationRateLimit.tsx
import DispatcherDefault from "../../Dispatcher.tsx";
import util from "../../intl/index.native.tsx";
import HTTPUtils from "../../../discord_common/js/packages/http-utils/HTTPUtils.tsx";
import _modDef3567 from "AgeAssurance.messages.js";
import noop from "../../../_runtime/metro/00019__.js";

require = fn;
function notify() {
  const item = set.forEach((fn) => fn());
}
function handleForeground() {
  let tmp2 = 0 === c4;
  if (!tmp2) {
    const _Date = Date;
    tmp2 = tmp > Date.now();
  }
  let flag = !tmp2;
  if (!tmp2) {
    c4 = 0;
    if (null != c5) {
      const _clearTimeout = clearTimeout;
      clearTimeout(c5);
      c5 = null;
    }
    const item = closure_7.forEach((item) => closure_1_1(closure_1_2[4]).unsubscribe(item, closure_1_9));
    flag = true;
  }
  if (flag) {
    const item1 = set.forEach((fn) => fn());
  }
}
function isAgeVerificationRateLimited() {
  let tmp2 = 0 === c4;
  if (!tmp2) {
    const _Date = Date;
    tmp2 = tmp > Date.now();
  }
  let flag = !tmp2;
  if (!tmp2) {
    c4 = 0;
    if (null != c5) {
      const _clearTimeout = clearTimeout;
      clearTimeout(c5);
      c5 = null;
    }
    const item = closure_7.forEach((item) => closure_1_1(closure_1_2[4]).unsubscribe(item, closure_1_9));
    flag = true;
  }
  if (flag) {
    const _queueMicrotask = queueMicrotask;
    queueMicrotask(notify);
  }
  return c4 > Date.now();
}
function subscribe(arg0) {
  closure_0 = arg0;
  set.add(arg0);
  return () => {
    set.delete(closure_0);
  };
}
let c4 = 0;
let c5 = null;
const set = new Set();
let closure_7 = ["WINDOW_FOCUS", "WINDOW_VISIBILITY_CHANGE", "APP_STATE_UPDATE"];
const size = fn(2);
const result = size.fileFinishedImporting("modules/age_assurance/AgeVerificationRateLimit.tsx");

export function getRateLimitRetryAfterSeconds(arg0) {
  let obj = arg0;
  if (arg0 == null) {
    obj = {};
  }
  let tmp3 = null;
  if (429 === obj.status) {
    let parseRetryAfterResult = HTTPUtils.parseRetryAfter(tmp, tmp2);
    if (parseRetryAfterResult == null) {
      parseRetryAfterResult = null;
    }
    tmp3 = parseRetryAfterResult;
  }
  return tmp3;
}
export function getRateLimitToastMessage() {
  const intl = util.intl;
  return intl.formatToPlainString(_modDef3567.XtOb8Q, {});
}
export { isAgeVerificationRateLimited };
export function setAgeVerificationRateLimited(rateLimitRetryAfterSeconds) {
  const sum = Date.now() + 1000 * rateLimitRetryAfterSeconds;
  if (sum > c4) {
    c4 = sum;
    if (null != timeout) {
      const _clearTimeout = clearTimeout;
      clearTimeout(timeout);
    }
    const _setTimeout = setTimeout;
    const _Math = Math;
    const _Date = Date;
    timeout = setTimeout(() => {
      let timeout = null;
      let tmp2 = 0 === closure_1_4;
      if (!tmp2) {
        let _Date = Date;
        tmp2 = tmp > Date.now();
      }
      let flag = !tmp2;
      if (!tmp2) {
        closure_1_4 = 0;
        if (null != timeout) {
          let _clearTimeout = clearTimeout;
          clearTimeout(timeout);
          timeout = null;
        }
        let item = closure_1_7.forEach((item) => closure_1_1(closure_1_2[4]).unsubscribe(item, closure_1_9));
        flag = true;
      }
      if (flag) {
        let item1 = closure_1_6.forEach((fn) => fn());
      } else if (0 !== closure_1_4) {
        if (null != timeout) {
          let _clearTimeout2 = clearTimeout;
          clearTimeout(timeout);
        }
        let _setTimeout = setTimeout;
        let _Math = Math;
        let _Date2 = Date;
        timeout = setTimeout(() => {
          let timeout = null;
          let tmp2 = 0 === closure_1_4;
          if (!tmp2) {
            let _Date = Date;
            tmp2 = tmp > Date.now();
          }
          let flag = !tmp2;
          if (!tmp2) {
            closure_1_4 = 0;
            if (null != timeout) {
              let _clearTimeout = clearTimeout;
              clearTimeout(timeout);
              timeout = null;
            }
            let item = closure_1_7.forEach((item) => closure_1_1(closure_1_2[4]).unsubscribe(item, closure_1_9));
            flag = true;
          }
          if (flag) {
            let item1 = closure_1_6.forEach((fn) => fn());
          } else if (0 !== closure_1_4) {
            if (null != timeout) {
              let _clearTimeout2 = clearTimeout;
              clearTimeout(timeout);
            }
            let _setTimeout = setTimeout;
            let _Math = Math;
            let _Date2 = Date;
            timeout = setTimeout(() => {
              let timeout = null;
              let tmp2 = 0 === closure_1_4;
              if (!tmp2) {
                let _Date = Date;
                tmp2 = tmp > Date.now();
              }
              let flag = !tmp2;
              if (!tmp2) {
                closure_1_4 = 0;
                if (null != timeout) {
                  let _clearTimeout = clearTimeout;
                  clearTimeout(timeout);
                  timeout = null;
                }
                let item = closure_1_7.forEach((item) => closure_1_1(closure_1_2[4]).unsubscribe(item, closure_1_9));
                flag = true;
              }
              if (flag) {
                let item1 = closure_1_6.forEach((fn) => fn());
              } else if (0 !== closure_1_4) {
                if (null != timeout) {
                  let _clearTimeout2 = clearTimeout;
                  clearTimeout(timeout);
                }
                let _setTimeout = setTimeout;
                let _Math = Math;
                let _Date2 = Date;
                timeout = setTimeout(() => {
                  let timeout = null;
                  let tmp2 = 0 === closure_1_4;
                  if (!tmp2) {
                    let _Date = Date;
                    tmp2 = tmp > Date.now();
                  }
                  let flag = !tmp2;
                  if (!tmp2) {
                    closure_1_4 = 0;
                    if (null != timeout) {
                      let _clearTimeout = clearTimeout;
                      clearTimeout(timeout);
                      timeout = null;
                    }
                    let item = closure_1_7.forEach(/* F94233 */ function() { ... });
                    flag = true;
                  }
                  if (flag) {
                    let item1 = closure_1_6.forEach(/* F94232 */ function() { ... });
                  } else if (0 !== closure_1_4) {
                    if (null != timeout) {
                      let _clearTimeout2 = clearTimeout;
                      clearTimeout(timeout);
                    }
                    let _setTimeout = setTimeout;
                    let _Math = Math;
                    let _Date2 = Date;
                    timeout = setTimeout(/* F94234 */ function() { ... }, Math.max(0, closure_1_4 - Date.now()));
                  }
                }, Math.max(0, closure_1_4 - Date.now()));
              }
            }, Math.max(0, closure_1_4 - Date.now()));
          }
        }, Math.max(0, closure_1_4 - Date.now()));
      }
    }, Math.max(0, c4 - Date.now()));
    if (0 === tmp2) {
      const item = closure_7.forEach((item) => DispatcherDefault.subscribe(item, handleForeground));
    }
    const item1 = set.forEach((fn) => fn());
  }
}
export function clearAgeVerificationRateLimit() {
  let tmp2 = 0 === c4;
  if (!tmp2) {
    const _Date = Date;
    tmp2 = tmp > Date.now();
  }
  let flag = !tmp2;
  if (!tmp2) {
    c4 = 0;
    if (null != c5) {
      const _clearTimeout = clearTimeout;
      clearTimeout(c5);
      c5 = null;
    }
    const item = closure_7.forEach((item) => closure_1_1(closure_1_2[4]).unsubscribe(item, closure_1_9));
    flag = true;
  }
  if (flag) {
    const _queueMicrotask = queueMicrotask;
    queueMicrotask(notify);
  }
  c4 = 0;
  if (null != c5) {
    const _clearTimeout2 = clearTimeout;
    clearTimeout(c5);
    c5 = null;
  }
  const item1 = closure_7.forEach((item) => closure_1_1(closure_1_2[4]).unsubscribe(item, closure_1_9));
  if (tmp14) {
    const item2 = set.forEach((fn) => fn());
  }
  tmp14 = c4 > Date.now();
}
export function useIsAgeVerificationRateLimited() {
  return noop.useSyncExternalStore(subscribe, isAgeVerificationRateLimited);
}