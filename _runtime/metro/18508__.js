// _runtime/metro/18508__.js
import _mod18387 from "18387__.js";
import assign_mod from "18489__.js";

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