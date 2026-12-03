// === Module 18424: cloneObject ===

// Module 18424 (cloneObject)
import assign_mod from "module_18425" /* 18425 */;

let assign = assign_mod;
if (!assign) {
  const obj = { default: assign };
  let tmp3 = obj;
} else {
  tmp3 = assign;
}
assign = tmp3;

export default function cloneObject(arg0) {
  return assign.default({}, arg0);
};
export default exports.default;