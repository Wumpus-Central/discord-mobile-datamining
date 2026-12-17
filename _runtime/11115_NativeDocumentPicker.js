// _runtime/11115_NativeDocumentPicker.js
import _mod11116 from "metro/11116__.js";

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11116.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
