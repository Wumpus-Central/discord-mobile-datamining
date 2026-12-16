// _runtime/11105_NativeDocumentPicker.js
import _mod11106 from "metro/11106__.js";

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11106.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
