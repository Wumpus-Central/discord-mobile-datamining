// _runtime/18563_nextDay.js
import module_18308_mod from "metro/18308__.js";
import module_18438_mod from "metro/18438__.js";
import requiredArgs_mod from "18311_requiredArgs.js";

let module_18308 = module_18308_mod;
if (!module_18308) {
  const obj = { default: module_18308 };
  let tmp3 = obj;
} else {
  tmp3 = module_18308;
}
module_18308 = tmp3;
let module_18438 = module_18438_mod;
if (!module_18438) {
  const obj2 = { default: module_18438 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18438;
}
module_18438 = tmp5;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj3 = { default: requiredArgs };
  let tmp7 = obj3;
} else {
  tmp7 = requiredArgs;
}
requiredArgs = tmp7;

export default function nextDay(arg0, arg1) {
  requiredArgs.default(2, arguments);
  const diff = arg1 - module_18438.default(arg0);
  let sum = diff;
  if (diff <= 0) {
    sum = diff + 7;
  }
  return module_18308.default(arg0, sum);
};
export default exports.default;