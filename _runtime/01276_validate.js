// _runtime/01276_validate.js
import _modDef1277 from "metro/01277__.js";

importDefault = arg2;
const dependencyMap = arg6;

export default function validate(str) {
  let isMatch = typeof str === "string";
  if (typeof str === "string") {
    isMatch = _modDef1277.test(str);
  }
  return isMatch;
}
