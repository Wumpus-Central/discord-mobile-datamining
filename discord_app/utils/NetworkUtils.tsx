// === Module 1482: NetworkUtils ===

// Module 1482 (NetworkUtils)
import utils_NetworkUtils from "utils/NetworkUtils" /* 1483 */;
import size from "module_2" /* 2 */;

function whenOnline() {
  const item = closure_2.forEach((fn) => fn());
  closure_2.length = 0;
  c3 = false;
  utils_NetworkUtils.default.removeOnlineCallback(whenOnline);
}
let closure_2 = [];
let c3 = false;
const obj = {};
const merged = Object.assign(utils_NetworkUtils.default);
obj.awaitOnline = function awaitOnline(arg0) {
  closure_0 = arg0;
  return new Promise((fn, fn2) => {
    closure_0 = fn;
    closure_1 = fn2;
    let aborted;
    if (closure_0 != null) {
      aborted = obj.aborted;
    }
    if (true === aborted) {
      let reason1;
      if (obj != null) {
        reason1 = obj.reason;
      }
      if (undefined !== reason1) {
        let reason = obj.reason;
      } else {
        let _Error = Error;
        reason = new Error("Waiting for the network was aborted");
      }
      return fn2(reason);
    } else {
      if (_default2.isOnline()) {
        return fn();
      } else {
        function onOnline() {
          if (closure_0 != null) {
            const removed = closure_0.removeEventListener("abort", onAbort);
          }
          closure_0();
        }
        function onAbort() {
          const index = onOnline.indexOf(onOnline);
          if (-1 !== index) {
            onOnline.splice(index, 1);
          }
          if (tmp3) {
            c3 = false;
            utils_NetworkUtils.default.removeOnlineCallback(whenOnline);
            const _default = utils_NetworkUtils.default;
          }
          let reason1;
          if (closure_0 != null) {
            reason1 = closure_0.reason;
          }
          if (undefined !== reason1) {
            let reason = closure_0.reason;
          } else {
            const _Error = Error;
            reason = new Error("Waiting for the network was aborted");
          }
          closure_1(reason);
          tmp3 = 0 === onOnline.length && c3;
        }
        closure_1_2.push(onOnline);
        if (obj != null) {
          const listener = obj.addEventListener("abort", onAbort, { once: true });
        }
        if (!c3) {
          c3 = true;
          tmp12(dependencyMap[0]).default.addOnlineCallback(whenOnline);
          let _default = tmp12(dependencyMap[0]).default;
        }
      }
      _default2 = closure_0(dependencyMap[0]).default;
      tmp12 = closure_0;
    }
  });
};
const result = size.fileFinishedImporting("utils/NetworkUtils.tsx");

export default obj;