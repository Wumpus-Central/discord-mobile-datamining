// === Module 1276: validate ===

// Module 1276 (validate)
import _modDef1277 from "module_1277" /* 1277 */;

importDefault = arg2;
const dependencyMap = arg6;

export default function validate(str) {
  let isMatch = typeof str === "string";
  if (typeof str === "string") {
    isMatch = _modDef1277.test(str);
  }
  return isMatch;
};