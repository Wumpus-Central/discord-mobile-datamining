// _runtime/10842_NativeDocumentPicker.js
import _mod10843 from "metro/10843__.js";

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod10843.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
