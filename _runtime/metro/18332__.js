// === Module 18332: ? ===

// Module 18332
import module_18309_mod from "module_18309" /* 18309 */;
import module_18308_mod from "module_18308" /* 18308 */;
import requiredArgs_mod from "requiredArgs" /* 18311 */;

let module_18309 = module_18309_mod;
if (!module_18309) {
  const obj = { default: module_18309 };
  let tmp3 = obj;
} else {
  tmp3 = module_18309;
}
module_18309 = tmp3;
let module_18308 = module_18308_mod;
if (!module_18308) {
  const obj2 = { default: module_18308 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18308;
}
module_18308 = tmp5;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj3 = { default: requiredArgs };
  let tmp7 = obj3;
} else {
  tmp7 = requiredArgs;
}
requiredArgs = tmp7;

export default function addWeeks(arg0, arg1) {
  requiredArgs.default(2, arguments);
  return module_18308.default(arg0, 7 * module_18309.default(arg1));
};
export default exports.default;