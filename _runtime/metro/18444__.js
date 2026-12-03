// === Module 18444: ? ===

// Module 18444
import _mod18323 from "module_18323" /* 18323 */;
import assign_mod from "module_18425" /* 18425 */;

let assign = assign_mod;
if (!assign) {
  const obj = { default: assign };
  let tmp3 = obj;
} else {
  tmp3 = assign;
}
assign = tmp3;

export default function getDefaultOptions() {
  return assign.default({}, _mod18323.getDefaultOptions());
};
export default exports.default;