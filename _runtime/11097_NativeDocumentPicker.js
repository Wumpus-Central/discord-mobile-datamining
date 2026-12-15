// _runtime/11097_NativeDocumentPicker.js
import _mod11098 from "metro/11098__.js";

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11098.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
