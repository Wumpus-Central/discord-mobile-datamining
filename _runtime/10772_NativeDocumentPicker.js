// _runtime/10772_NativeDocumentPicker.js
import _mod10773 from "metro/10773__.js";

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod10773.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
