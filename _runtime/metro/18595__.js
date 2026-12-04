// _runtime/metro/18595__.js
import module_18584_mod from "18584__.js";
import requiredArgs_mod from "../18375_requiredArgs.js";

let module_18584 = module_18584_mod;
if (!module_18584) {
  const obj = { default: module_18584 };
  let tmp3 = obj;
} else {
  tmp3 = module_18584;
}
module_18584 = tmp3;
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
  return module_18584.default(Date.now(), arg0);
};
export default exports.default;