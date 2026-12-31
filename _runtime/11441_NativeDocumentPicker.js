// _runtime/11441_NativeDocumentPicker.js
import _mod11442 from "metro/11442__.js";

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11442.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
