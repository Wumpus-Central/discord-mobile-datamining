// _runtime/metro/18333__.js
import module_18309_mod from "18309__.js";
import module_18312_mod from "18312__.js";
import requiredArgs_mod from "../18311_requiredArgs.js";

let module_18309 = module_18309_mod;
if (!module_18309) {
  const obj = { default: module_18309 };
  let tmp3 = obj;
} else {
  tmp3 = module_18309;
}
module_18309 = tmp3;
let module_18312 = module_18312_mod;
if (!module_18312) {
  const obj2 = { default: module_18312 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18312;
}
module_18312 = tmp5;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj3 = { default: requiredArgs };
  let tmp7 = obj3;
} else {
  tmp7 = requiredArgs;
}
requiredArgs = tmp7;

export default function addYears(interval, arg1) {
  requiredArgs.default(2, arguments);
  return module_18312.default(interval, 12 * module_18309.default(arg1));
};
export default exports.default;