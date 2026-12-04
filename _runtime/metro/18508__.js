// === Module 18508: ? ===

// Module 18508
import _mod18387 from "module_18387" /* 18387 */;
import assign_mod from "module_18489" /* 18489 */;

let assign = assign_mod;
if (!assign) {
  const obj = { default: assign };
  let tmp3 = obj;
} else {
  tmp3 = assign;
}
assign = tmp3;

export default function getDefaultOptions() {
  return assign.default({}, _mod18387.getDefaultOptions());
};
export default exports.default;