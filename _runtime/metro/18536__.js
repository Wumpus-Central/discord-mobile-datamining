// _runtime/metro/18536__.js
import module_18528_mod from "18528__.js";
import requiredArgs_mod from "../18311_requiredArgs.js";

let module_18528 = module_18528_mod;
if (!module_18528) {
  const obj = { default: module_18528 };
  let tmp3 = obj;
} else {
  tmp3 = module_18528;
}
module_18528 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function isThisSecond(arg0) {
  requiredArgs.default(1, arguments);
  return module_18528.default(Date.now(), arg0);
};
export default exports.default;