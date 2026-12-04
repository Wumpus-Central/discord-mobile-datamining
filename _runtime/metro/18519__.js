// _runtime/metro/18519__.js
import module_18518_mod from "18518__.js";
import requiredArgs_mod from "../18375_requiredArgs.js";

let module_18518 = module_18518_mod;
if (!module_18518) {
  const obj = { default: module_18518 };
  let tmp3 = obj;
} else {
  tmp3 = module_18518;
}
module_18518 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function getUnixTime(arg0) {
  requiredArgs.default(1, arguments);
  return Math.floor(module_18518.default(arg0) / 1000);
};
export default exports.default;