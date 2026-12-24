// === Module 8201: getRequestFailureMessage ===

// Module 8201 (getRequestFailureMessage)
import util from "util" /* 1114 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/network/getRequestFailureMessage.tsx");

export default function getRequestFailureMessage(code) {
  let tmp = null;
  if (null != code) {
    tmp = null;
    if (typeof code === "object") {
      if ("code" in code) {
        if ("ECONNABORTED" === code.code) {
          const intl3 = util.intl;
          let stringResult = intl3.string(util.t.kEzA9E);
        }
      }
      if ("status" in code) {
        if (typeof code.status === "number") {
          if (code.status >= 500) {
            if (code.status < 600) {
              const intl2 = util.intl;
              stringResult = intl2.string(util.t.Bm7DFg);
            }
          }
        }
      }
      stringResult = null;
      if ("crossDomain" in code) {
        stringResult = null;
        if (true === code.crossDomain) {
          const intl = util.intl;
          stringResult = intl.string(util.t.VQeOps);
        }
      }
    }
  }
  return tmp;
};