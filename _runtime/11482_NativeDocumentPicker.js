// _runtime/11482_NativeDocumentPicker.js
import _mod11483 from "metro/11483__.js";

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11483.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
