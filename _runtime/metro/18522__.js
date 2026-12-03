// === Module 18522: ? ===

// Module 18522
import module_18523_mod from "module_18523" /* 18523 */;
import requiredArgs_mod from "requiredArgs" /* 18311 */;

let module_18523 = module_18523_mod;
if (!module_18523) {
  const obj = { default: module_18523 };
  let tmp3 = obj;
} else {
  tmp3 = module_18523;
}
module_18523 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function isSameISOWeek(arg0, arg1) {
  requiredArgs.default(2, arguments);
  return module_18523.default(arg0, arg1, { weekStartsOn: 1 });
};
export default exports.default;