// _runtime/metro/18521__.js
import module_18520_mod from "18520__.js";
import requiredArgs_mod from "../18377_requiredArgs.js";

let module_18520 = module_18520_mod;
if (!module_18520) {
  const obj = { default: module_18520 };
  let tmp3 = obj;
} else {
  tmp3 = module_18520;
}
module_18520 = tmp3;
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
  return Math.floor(module_18520.default(arg0) / 1000);
};
export default exports.default;