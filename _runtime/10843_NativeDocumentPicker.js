// _runtime/10843_NativeDocumentPicker.js
import _mod10844 from "metro/10844__.js";

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod10844.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
