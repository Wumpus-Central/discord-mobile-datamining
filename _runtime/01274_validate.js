// === Module 1274: validate ===

// Module 1274 (validate)
import _modDef1275 from "module_1275" /* 1275 */;

importDefault = arg2;
const dependencyMap = arg6;

export default function validate(str) {
  let isMatch = typeof str === "string";
  if (typeof str === "string") {
    isMatch = _modDef1275.test(str);
  }
  return isMatch;
};