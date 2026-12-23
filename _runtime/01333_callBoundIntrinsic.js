// === Module 1333: callBoundIntrinsic ===

// Module 1333 (callBoundIntrinsic)
import _mod1299 from "module_1299" /* 1299 */;
import callBindBasic from "callBindBasic" /* 1310 */;

let items = [_mod1299("%String.prototype.indexOf%")];
let closure_2 = callBindBasic(items);

export default function callBoundIntrinsic(arg0, arg1) {
  const tmp3 = _mod1299(arg0, arg1);
  let tmp4 = tmp3;
  if (typeof tmp3 === "function") {
    tmp4 = tmp3;
    if (closure_2(arg0, ".prototype.") > -1) {
      items = [tmp3];
      tmp4 = callBindBasic(items);
    }
  }
  return tmp4;
};