// _runtime/11302_NativeDocumentPicker.js
import _mod11303 from "metro/11303__.js";

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11303.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
