// === Module 1477: callBind ===

// Module 1477 (callBind)
import callBindBasic from "callBindBasic" /* 1310 */;
import flag from "flag" /* 1323 */;
import _mod1478 from "module_1478" /* 1478 */;
import applyBind from "applyBind" /* 1481 */;

if (flag) {
  const obj = { value: null };
  const _module = flag;
  obj.value = applyBind;
  _module(module.exports, "apply", obj);
} else {
  module.exports.apply = applyBind;
}

export default function callBind(arg0) {
  const diff = arg0.length - (arguments.length - 1);
  let num = 0;
  const tmp = callBindBasic(arguments);
  if (0 < diff) {
    num = diff;
  }
  return _mod1478(tmp, 1 + num, true);
};