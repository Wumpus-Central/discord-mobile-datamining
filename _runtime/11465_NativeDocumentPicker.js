// _runtime/11465_NativeDocumentPicker.js
import _mod11466 from "metro/11466__.js";

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11466.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
