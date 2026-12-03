// === Module 18329: ? ===

// Module 18329
import module_18309_mod from "module_18309" /* 18309 */;
import module_18318_mod from "module_18318" /* 18318 */;
import requiredArgs_mod from "requiredArgs" /* 18311 */;

let module_18309 = module_18309_mod;
if (!module_18309) {
  const obj = { default: module_18309 };
  let tmp3 = obj;
} else {
  tmp3 = module_18309;
}
module_18309 = tmp3;
let module_18318 = module_18318_mod;
if (!module_18318) {
  const obj2 = { default: module_18318 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18318;
}
module_18318 = tmp5;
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
  return module_18318.default(interval, module_18309.default(arg1) * c3);
};
export default exports.default;