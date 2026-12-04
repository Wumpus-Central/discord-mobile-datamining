// === Module 1475: callBind ===

// Module 1475 (callBind)
import callBindBasic from "callBindBasic" /* 1308 */;
import flag from "flag" /* 1321 */;
import _mod1476 from "module_1476" /* 1476 */;
import applyBind from "applyBind" /* 1479 */;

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
  return _mod1476(tmp, 1 + num, true);
};