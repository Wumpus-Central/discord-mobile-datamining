// _runtime/metro/18609__.js
import module_18409_mod from "18409__.js";
import subDays_mod from "../18610_subDays.js";
import requiredArgs_mod from "../18375_requiredArgs.js";

let module_18409 = module_18409_mod;
if (!module_18409) {
  const obj = { default: module_18409 };
  let tmp3 = obj;
} else {
  tmp3 = module_18409;
}
module_18409 = tmp3;
let subDays = subDays_mod;
if (!subDays) {
  const obj2 = { default: subDays };
  let tmp5 = obj2;
} else {
  tmp5 = subDays;
}
subDays = tmp5;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj3 = { default: requiredArgs };
  let tmp7 = obj3;
} else {
  tmp7 = requiredArgs;
}
requiredArgs = tmp7;

export default function isYesterday(arg0) {
  requiredArgs.default(1, arguments);
  return module_18409.default(arg0, subDays.default(Date.now(), 1));
};
export default exports.default;