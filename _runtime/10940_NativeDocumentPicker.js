// _runtime/10940_NativeDocumentPicker.js
import _mod10941 from "metro/10941__.js";

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod10941.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
