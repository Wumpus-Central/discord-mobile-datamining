// _runtime/16533_CanonicalizeUValue.js
import _mod16527 from "metro/16527__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16527.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
