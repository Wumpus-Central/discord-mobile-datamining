// _runtime/11019_NativeDocumentPicker.js
import _mod11020 from "metro/11020__.js";

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11020.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
