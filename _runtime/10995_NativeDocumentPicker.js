// _runtime/10995_NativeDocumentPicker.js
import _mod10996 from "metro/10996__.js";

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod10996.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
