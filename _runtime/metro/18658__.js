// _runtime/metro/18658__.js
import module_18373_mod from "18373__.js";
import _typeof_mod from "18374__.js";
import module_18372_mod from "18372__.js";
import module_18510_mod from "18510__.js";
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
let module_18372 = module_18372_mod;
if (!module_18372) {
  const obj3 = { default: module_18372 };
  let tmp7 = obj3;
} else {
  tmp7 = module_18372;
}
module_18372 = tmp7;
let module_18510 = module_18510_mod;
if (!module_18510) {
  const obj4 = { default: module_18510 };
  let tmp9 = obj4;
} else {
  tmp9 = module_18510;
}
module_18510 = tmp9;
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
  return module_18372.default(defaultResult1, module_18373.default(arg1) - module_18510.default(defaultResult1));
};
export default exports.default;