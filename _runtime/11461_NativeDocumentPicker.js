// _runtime/11461_NativeDocumentPicker.js
import _mod11462 from "metro/11462__.js";

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11462.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
