// === Module 1466: ? ===

// Module 1466
import _mod1303 from "module_1303" /* 1303 */;
import callBoundIntrinsic from "callBoundIntrinsic" /* 1331 */;
import _mod1465 from "module_1465" /* 1465 */;
import regexTester from "regexTester" /* 1467 */;

let closure_3 = regexTester(/^\s*(?:function)?\*/);
let closure_4 = _mod1465();
let closure_5 = callBoundIntrinsic("Object.prototype.toString");
let closure_6 = callBoundIntrinsic("Function.prototype.toString");

export default function isGeneratorFunction(fn) {
  if (typeof fn !== "function") {
    return false;
  } else if (closure_3(closure_6(fn))) {
    return true;
  } else if (closure_4) {
    if (_mod1303) {
      if (undefined === closure_2) {
        const tmp6 = (() => {
          if (closure_1_4) {
            try {
              const _Function = Function;
              return Function("return function*() {}")();
            } catch (err) {
            }
          } else {
            return false;
          }
        })();
        closure_2 = tmp6 && _mod1303(tmp6);
        const tmp7 = tmp6 && _mod1303(tmp6);
      }
      return _mod1303(fn) === closure_2;
    } else {
      return false;
    }
  } else {
    return "[object GeneratorFunction]" === closure_5(fn);
  }
};