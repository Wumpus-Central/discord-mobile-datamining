// === Module 18428: ? ===

// Module 18428
import module_18426_mod from "module_18426" /* 18426 */;
import requiredArgs_mod from "requiredArgs" /* 18311 */;

let module_18426 = module_18426_mod;
if (!module_18426) {
  const obj = { default: module_18426 };
  let tmp3 = obj;
} else {
  tmp3 = module_18426;
}
module_18426 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function formatDistanceToNowStrict(arg0, arg1) {
  requiredArgs.default(1, arguments);
  return module_18426.default(arg0, Date.now(), arg1);
};
export default exports.default;