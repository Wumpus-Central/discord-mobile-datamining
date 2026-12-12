// _runtime/16216_CanonicalizeUValue.js
import _mod16210 from "metro/16210__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16210.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
