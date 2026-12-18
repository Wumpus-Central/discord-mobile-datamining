// _runtime/11136_NativeDocumentPicker.js
import _mod11137 from "metro/11137__.js";

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11137.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
