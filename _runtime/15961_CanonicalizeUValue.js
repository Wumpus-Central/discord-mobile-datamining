// _runtime/15961_CanonicalizeUValue.js
import _mod15955 from "metro/15955__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod15955.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
