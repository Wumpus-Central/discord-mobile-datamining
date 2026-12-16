// _runtime/11103_NativeDocumentPicker.js
import _mod11104 from "metro/11104__.js";

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11104.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
