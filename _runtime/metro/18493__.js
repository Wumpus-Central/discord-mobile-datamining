// _runtime/metro/18493__.js
import module_18309_mod from "18309__.js";
import _typeof_mod from "18310__.js";
import module_18404_mod from "18404__.js";
import requiredArgs_mod from "../18311_requiredArgs.js";

let module_18309 = module_18309_mod;
if (!module_18309) {
  const obj = { default: module_18309 };
  let tmp3 = obj;
} else {
  tmp3 = module_18309;
}
module_18309 = tmp3;
let _typeof = _typeof_mod;
if (!_typeof) {
  const obj2 = { default: _typeof };
  let tmp5 = obj2;
} else {
  tmp5 = _typeof;
}
_typeof = tmp5;
let module_18404 = module_18404_mod;
if (!module_18404) {
  const obj3 = { default: module_18404 };
  let tmp7 = obj3;
} else {
  tmp7 = module_18404;
}
module_18404 = tmp7;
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
  const diff = module_18404.default(defaultResult1, arg2) - module_18309.default(arg1);
  defaultResult1.setUTCDate(defaultResult1.getUTCDate() - 7 * diff);
  return defaultResult1;
};
export default exports.default;