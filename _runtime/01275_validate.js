// === Module 1275: validate ===

// Module 1275 (validate)
import _modDef1276 from "module_1276" /* 1276 */;

importDefault = arg2;
const dependencyMap = arg6;

export default function validate(str) {
  let isMatch = typeof str === "string";
  if (typeof str === "string") {
    isMatch = _modDef1276.test(str);
  }
  return isMatch;
};