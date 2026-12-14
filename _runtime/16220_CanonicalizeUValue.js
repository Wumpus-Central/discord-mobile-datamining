// _runtime/16220_CanonicalizeUValue.js
import _mod16214 from "metro/16214__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16214.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
