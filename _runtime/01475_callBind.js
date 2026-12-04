// _runtime/01475_callBind.js
import callBindBasic from "01308_callBindBasic.js";
import flag from "01321_flag.js";
import _mod1476 from "metro/01476__.js";
import applyBind from "01479_applyBind.js";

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
}
