// _runtime/metro/18557__.js
import module_18373_mod from "18373__.js";
import _typeof_mod from "18374__.js";
import module_18468_mod from "18468__.js";
import requiredArgs_mod from "../18375_requiredArgs.js";

let module_18373 = module_18373_mod;
if (!module_18373) {
  const obj = { default: module_18373 };
  let tmp3 = obj;
} else {
  tmp3 = module_18373;
}
module_18373 = tmp3;
let _typeof = _typeof_mod;
if (!_typeof) {
  const obj2 = { default: _typeof };
  let tmp5 = obj2;
} else {
  tmp5 = _typeof;
}
_typeof = tmp5;
let module_18468 = module_18468_mod;
if (!module_18468) {
  const obj3 = { default: module_18468 };
  let tmp7 = obj3;
} else {
  tmp7 = module_18468;
}
module_18468 = tmp7;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj4 = { default: requiredArgs };
  let tmp9 = obj4;
} else {
  tmp9 = requiredArgs;
}
requiredArgs = tmp9;

export default function setUTCWeek(arg0, arg1, arg2) {
  requiredArgs.default(2, arguments);
  const defaultResult1 = _typeof.default(arg0);
  const diff = module_18468.default(defaultResult1, arg2) - module_18373.default(arg1);
  defaultResult1.setUTCDate(defaultResult1.getUTCDate() - 7 * diff);
  return defaultResult1;
};
export default exports.default;