// _runtime/11464_NativeDocumentPicker.js
import _mod11465 from "metro/11465__.js";

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11465.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
