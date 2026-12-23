// === Module 1277: validate ===

// Module 1277 (validate)
import _modDef1278 from "module_1278" /* 1278 */;

importDefault = arg2;
const dependencyMap = arg6;

export default function validate(str) {
  let isMatch = typeof str === "string";
  if (typeof str === "string") {
    isMatch = _modDef1278.test(str);
  }
  return isMatch;
};