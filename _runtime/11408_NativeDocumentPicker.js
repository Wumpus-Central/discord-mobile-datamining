// _runtime/11408_NativeDocumentPicker.js
import _mod11409 from "metro/11409__.js";

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11409.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
