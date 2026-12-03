// _runtime/metro/18531__.js
import module_18520_mod from "18520__.js";
import requiredArgs_mod from "../18311_requiredArgs.js";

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

export default function isThisHour(arg0) {
  requiredArgs.default(1, arguments);
  return module_18520.default(Date.now(), arg0);
};
export default exports.default;