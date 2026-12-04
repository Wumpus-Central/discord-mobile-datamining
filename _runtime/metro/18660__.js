// _runtime/metro/18660__.js
import module_18375_mod from "18375__.js";
import _typeof_mod from "18376__.js";
import module_18374_mod from "18374__.js";
import module_18512_mod from "18512__.js";
import requiredArgs_mod from "../18377_requiredArgs.js";

let module_18375 = module_18375_mod;
if (!module_18375) {
  const obj = { default: module_18375 };
  let tmp3 = obj;
} else {
  tmp3 = module_18375;
}
module_18375 = tmp3;
let _typeof = _typeof_mod;
if (!_typeof) {
  const obj2 = { default: _typeof };
  let tmp5 = obj2;
} else {
  tmp5 = _typeof;
}
_typeof = tmp5;
let module_18374 = module_18374_mod;
if (!module_18374) {
  const obj3 = { default: module_18374 };
  let tmp7 = obj3;
} else {
  tmp7 = module_18374;
}
module_18374 = tmp7;
let module_18512 = module_18512_mod;
if (!module_18512) {
  const obj4 = { default: module_18512 };
  let tmp9 = obj4;
} else {
  tmp9 = module_18512;
}
module_18512 = tmp9;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj5 = { default: requiredArgs };
  let tmp11 = obj5;
} else {
  tmp11 = requiredArgs;
}
requiredArgs = tmp11;

export default function setISODay(arg0, arg1) {
  requiredArgs.default(2, arguments);
  const defaultResult1 = _typeof.default(arg0);
  return module_18374.default(defaultResult1, module_18375.default(arg1) - module_18512.default(defaultResult1));
};
export default exports.default;