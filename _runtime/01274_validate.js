// _runtime/01274_validate.js
import _modDef1275 from "metro/01275__.js";

importDefault = arg2;
const dependencyMap = arg6;

export default function validate(str) {
  let isMatch = typeof str === "string";
  if (typeof str === "string") {
    isMatch = _modDef1275.test(str);
  }
  return isMatch;
}
