// _runtime/metro/18599__.js
import module_18591_mod from "18591__.js";
import requiredArgs_mod from "../18375_requiredArgs.js";

let module_18591 = module_18591_mod;
if (!module_18591) {
  const obj = { default: module_18591 };
  let tmp3 = obj;
} else {
  tmp3 = module_18591;
}
module_18591 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function isThisQuarter(arg0) {
  requiredArgs.default(1, arguments);
  return module_18591.default(Date.now(), arg0);
};
export default exports.default;