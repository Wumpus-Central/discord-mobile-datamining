// _runtime/16836_CanonicalizeUValue.js
import _mod16830 from "metro/16830__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16830.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
