// _runtime/metro/18455__.js
import module_18454_mod from "18454__.js";
import requiredArgs_mod from "../18311_requiredArgs.js";

let module_18454 = module_18454_mod;
if (!module_18454) {
  const obj = { default: module_18454 };
  let tmp3 = obj;
} else {
  tmp3 = module_18454;
}
module_18454 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function getUnixTime(arg0) {
  requiredArgs.default(1, arguments);
  return Math.floor(module_18454.default(arg0) / 1000);
};
export default exports.default;