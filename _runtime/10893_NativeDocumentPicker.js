// _runtime/10893_NativeDocumentPicker.js
import _mod10894 from "metro/10894__.js";

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod10894.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
