// _runtime/16663_CanonicalizeUValue.js
import _mod16657 from "metro/16657__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16657.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
