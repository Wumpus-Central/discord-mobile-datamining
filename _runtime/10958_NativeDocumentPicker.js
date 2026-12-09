// _runtime/10958_NativeDocumentPicker.js
import _mod10959 from "metro/10959__.js";

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod10959.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
