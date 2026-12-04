// _runtime/metro/18393__.js
import module_18373_mod from "18373__.js";
import module_18382_mod from "18382__.js";
import requiredArgs_mod from "../18375_requiredArgs.js";

let module_18373 = module_18373_mod;
if (!module_18373) {
  const obj = { default: module_18373 };
  let tmp3 = obj;
} else {
  tmp3 = module_18373;
}
module_18373 = tmp3;
let module_18382 = module_18382_mod;
if (!module_18382) {
  const obj2 = { default: module_18382 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18382;
}
module_18382 = tmp5;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj3 = { default: requiredArgs };
  let tmp7 = obj3;
} else {
  tmp7 = requiredArgs;
}
requiredArgs = tmp7;
let c3 = 60000;

export default function addMinutes(interval, arg1) {
  requiredArgs.default(2, arguments);
  return module_18382.default(interval, module_18373.default(arg1) * c3);
};
export default exports.default;