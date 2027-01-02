// _runtime/11405_NativeDocumentPicker.js
import _mod11406 from "metro/11406__.js";

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11406.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
