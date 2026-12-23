// _runtime/01469_regexTester.js
import callBoundIntrinsic from "01333_callBoundIntrinsic.js";

const require = globalThis.__r;

let closure_2 = callBoundIntrinsic("RegExp.prototype.exec");

export default function regexTester(arg0) {
  _require = arg0;
  if (require("metro/01470__.js")(arg0)) {
    return function test(arg0) {
      return null !== closure_2(closure_0, arg0);
    };
  } else {
    const tmp5 = new tmp(1300)("`regex` must be a RegExp");
    throw tmp5;
  }
  tmp = _require;
}
