// _runtime/10776_NativeDocumentPicker.js
import _mod10777 from "metro/10777__.js";

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod10777.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
