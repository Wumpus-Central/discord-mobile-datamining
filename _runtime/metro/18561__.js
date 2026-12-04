// _runtime/metro/18561__.js
import module_18375_mod from "18375__.js";
import _typeof_mod from "18376__.js";
import module_18466_mod from "18466__.js";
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
let module_18466 = module_18466_mod;
if (!module_18466) {
  const obj3 = { default: module_18466 };
  let tmp7 = obj3;
} else {
  tmp7 = module_18466;
}
module_18466 = tmp7;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj4 = { default: requiredArgs };
  let tmp9 = obj4;
} else {
  tmp9 = requiredArgs;
}
requiredArgs = tmp9;

export default function setUTCISOWeek(arg0, arg1) {
  requiredArgs.default(2, arguments);
  const defaultResult1 = _typeof.default(arg0);
  const diff = module_18466.default(defaultResult1) - module_18375.default(arg1);
  defaultResult1.setUTCDate(defaultResult1.getUTCDate() - 7 * diff);
  return defaultResult1;
};
export default exports.default;