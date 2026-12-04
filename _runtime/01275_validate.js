// _runtime/01275_validate.js
import _modDef1276 from "metro/01276__.js";

importDefault = arg2;
const dependencyMap = arg6;

export default function validate(str) {
  let isMatch = typeof str === "string";
  if (typeof str === "string") {
    isMatch = _modDef1276.test(str);
  }
  return isMatch;
}
