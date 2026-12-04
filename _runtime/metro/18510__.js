// === Module 18510: ? ===

// Module 18510
import _mod18389 from "module_18389" /* 18389 */;
import assign_mod from "module_18491" /* 18491 */;

let assign = assign_mod;
if (!assign) {
  const obj = { default: assign };
  let tmp3 = obj;
} else {
  tmp3 = assign;
}
assign = tmp3;

export default function getDefaultOptions() {
  return assign.default({}, _mod18389.getDefaultOptions());
};
export default exports.default;