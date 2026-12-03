// _runtime/metro/18600__.js
import module_18456_mod from "18456__.js";
import _typeof_mod from "18310__.js";
import requiredArgs_mod from "../18311_requiredArgs.js";
import module_18309_mod from "18309__.js";

let module_18456 = module_18456_mod;
if (!module_18456) {
  const obj = { default: module_18456 };
  let tmp3 = obj;
} else {
  tmp3 = module_18456;
}
module_18456 = tmp3;
let _typeof = _typeof_mod;
if (!_typeof) {
  const obj2 = { default: _typeof };
  let tmp5 = obj2;
} else {
  tmp5 = _typeof;
}
_typeof = tmp5;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj3 = { default: requiredArgs };
  let tmp7 = obj3;
} else {
  tmp7 = requiredArgs;
}
requiredArgs = tmp7;
let module_18309 = module_18309_mod;
if (!module_18309) {
  const obj4 = { default: module_18309 };
  let tmp9 = obj4;
} else {
  tmp9 = module_18309;
}
module_18309 = tmp9;

export default function setWeek(arg0, arg1, arg2) {
  requiredArgs.default(2, arguments);
  const defaultResult1 = _typeof.default(arg0);
  const diff = module_18456.default(defaultResult1, arg2) - module_18309.default(arg1);
  defaultResult1.setDate(defaultResult1.getDate() - 7 * diff);
  return defaultResult1;
};
export default exports.default;