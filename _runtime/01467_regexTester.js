// === Module 1467: regexTester ===

// Module 1467 (regexTester)
import callBoundIntrinsic from "callBoundIntrinsic" /* 1331 */;

const require = globalThis.__r;

let closure_2 = callBoundIntrinsic("RegExp.prototype.exec");

export default function regexTester(arg0) {
  _require = arg0;
  if (require("module_1468")(arg0)) {
    return function test(arg0) {
      return null !== closure_2(closure_0, arg0);
    };
  } else {
    const tmp5 = new tmp(1298)("`regex` must be a RegExp");
    throw tmp5;
  }
  tmp = _require;
};