// _runtime/10930_NativeDocumentPicker.js
import _mod10931 from "metro/10931__.js";

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod10931.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
