// _runtime/16088_CanonicalizeUValue.js
import _mod16082 from "metro/16082__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16082.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
