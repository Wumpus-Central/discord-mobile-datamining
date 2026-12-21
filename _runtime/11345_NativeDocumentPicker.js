// _runtime/11345_NativeDocumentPicker.js
import _mod11346 from "metro/11346__.js";

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11346.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
