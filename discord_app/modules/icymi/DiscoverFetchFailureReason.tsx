// === Module 9193: DiscoverFetchFailureReason ===

// Module 9193 (DiscoverFetchFailureReason)
import DiscoverRequestDeadline from "DiscoverRequestDeadline" /* 9192 */;
import size from "module_2" /* 2 */;

let closure_2 = { 1: "status_1xx", 2: "status_2xx", 3: "status_3xx" };
const result = size.fileFinishedImporting("modules/icymi/DiscoverFetchFailureReason.tsx");

export function getDiscoverFetchFailureErrorKind(arg0) {
  let str = arg0;
  let str2 = "non_object";
  if (null != arg0) {
    str2 = "non_object";
    if (typeof str === "object") {
      if ("status" in str) {
        if (typeof str.status === "number") {
          let str7 = globalThis;
          const _Number = Number;
        }
        const status = str.status;
        str = "status_0";
        if (0 !== status) {
          const _Math = str7.Math;
          str7 = closure_2[_Math.floor(_Math, status / 100)];
          if (str7 == null) {
            str7 = "status_other";
          }
          str = str7;
        }
      }
      if (!("code" in str)) {
        const _TypeError = TypeError;
        const str5 = "type_error";
        if (!(str instanceof TypeError)) {
          const _Error = Error;
          let str6 = "no_status";
          if (str instanceof Error) {
            str6 = "error";
          }
        }
      } else {
        const str4 = "error_code";
      }
    }
  }
  return str2;
}
export function classifyDiscoverHttpFailure(code, arg1) {
  if (code instanceof DiscoverRequestDeadline.DiscoverRequestDeadlineError) {
    return "deadline";
  } else {
    if (null != code) {
      if (typeof code === "object") {
        if ("code" in code) {
          if ("ABORTED" === code.code) {
            return null;
          }
        }
        if ("code" in code) {
          if ("ECONNABORTED" === code.code) {
            if ("timeout" in code) {
              if (null != code.timeout) {
                return "deadline";
              }
            }
          }
        }
        if ("parse" in code) {
          if (true === code.parse) {
            return "parse";
          }
        }
        if ("crossDomain" in code) {
          if (true === code.crossDomain) {
            return "network";
          }
        }
        if ("status" in code) {
          if (typeof code.status === "number") {
            const _Number = Number;
            if (Number.isInteger(code.status)) {
              if (!arg1) {
                if (429 === code.status) {
                  if (!("headers" in code)) {
                    return "rate_limited_local";
                  }
                }
              }
              if (code.status >= 400) {
                if (code.status < 500) {
                  return "http_4xx";
                }
              }
              if (code.status >= 500) {
                if (code.status < 600) {
                  return "http_5xx";
                }
              }
            }
          }
        }
        return "unknown";
      }
    }
    return "unknown";
  }
}