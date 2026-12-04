// _runtime/metro/18510__.js
import _mod18389 from "18389__.js";
import assign_mod from "18491__.js";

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