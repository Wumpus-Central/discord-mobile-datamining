// _runtime/metro/18545__.js
import module_18345_mod from "18345__.js";
import subDays_mod from "../18546_subDays.js";
import requiredArgs_mod from "../18311_requiredArgs.js";

let module_18345 = module_18345_mod;
if (!module_18345) {
  const obj = { default: module_18345 };
  let tmp3 = obj;
} else {
  tmp3 = module_18345;
}
module_18345 = tmp3;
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
  return module_18345.default(arg0, subDays.default(Date.now(), 1));
};
export default exports.default;