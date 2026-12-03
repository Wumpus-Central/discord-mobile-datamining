// === Module 18319: ? ===

// Module 18319
import module_18309_mod from "module_18309" /* 18309 */;
import module_18320_mod from "module_18320" /* 18320 */;
import module_18324_mod from "module_18324" /* 18324 */;
import requiredArgs_mod from "requiredArgs" /* 18311 */;

let module_18309 = module_18309_mod;
if (!module_18309) {
  const obj = { default: module_18309 };
  let tmp3 = obj;
} else {
  tmp3 = module_18309;
}
module_18309 = tmp3;
let module_18320 = module_18320_mod;
if (!module_18320) {
  const obj2 = { default: module_18320 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18320;
}
module_18320 = tmp5;
let module_18324 = module_18324_mod;
if (!module_18324) {
  const obj3 = { default: module_18324 };
  let tmp7 = obj3;
} else {
  tmp7 = module_18324;
}
module_18324 = tmp7;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj4 = { default: requiredArgs };
  let tmp9 = obj4;
} else {
  tmp9 = requiredArgs;
}
requiredArgs = tmp9;

export default function addISOWeekYears(arg0, arg1) {
  requiredArgs.default(2, arguments);
  return module_18324.default(arg0, module_18320.default(arg0) + module_18309.default(arg1));
};
export default exports.default;