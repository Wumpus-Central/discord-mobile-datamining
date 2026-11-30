// === Module 1330: callBoundIntrinsic ===

// Module 1330 (callBoundIntrinsic)
import _mod1296 from "module_1296" /* 1296 */;
import callBindBasic from "callBindBasic" /* 1307 */;

let items = [_mod1296("%String.prototype.indexOf%")];
let closure_2 = callBindBasic(items);

export default function callBoundIntrinsic(arg0, arg1) {
  const tmp3 = _mod1296(arg0, arg1);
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