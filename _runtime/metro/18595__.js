// === Module 18595: ? ===

// Module 18595
import module_18584_mod from "module_18584" /* 18584 */;
import requiredArgs_mod from "requiredArgs" /* 18375 */;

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