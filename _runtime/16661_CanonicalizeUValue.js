// _runtime/16661_CanonicalizeUValue.js
import _mod16655 from "metro/16655__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16655.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
