// _runtime/15690_CanonicalizeUValue.js
import _mod15684 from "metro/15684__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod15684.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
