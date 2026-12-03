// === Module 18615: subYears ===

// Module 18615 (subYears)
import module_18309_mod from "module_18309" /* 18309 */;
import module_18333_mod from "module_18333" /* 18333 */;
import requiredArgs_mod from "requiredArgs" /* 18311 */;

let module_18309 = module_18309_mod;
if (!module_18309) {
  const obj = { default: module_18309 };
  let tmp3 = obj;
} else {
  tmp3 = module_18309;
}
module_18309 = tmp3;
let module_18333 = module_18333_mod;
if (!module_18333) {
  const obj2 = { default: module_18333 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18333;
}
module_18333 = tmp5;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj3 = { default: requiredArgs };
  let tmp7 = obj3;
} else {
  tmp7 = requiredArgs;
}
requiredArgs = tmp7;

export default function subYears(arg0, arg1) {
  requiredArgs.default(2, arguments);
  return module_18333.default(arg0, -module_18309.default(arg1));
};
export default exports.default;