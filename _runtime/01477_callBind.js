// _runtime/01477_callBind.js
import callBindBasic from "01310_callBindBasic.js";
import flag from "01323_flag.js";
import _mod1478 from "metro/01478__.js";
import applyBind from "01481_applyBind.js";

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
}
